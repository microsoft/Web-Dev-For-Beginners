import { test, expect, chromium, type BrowserContext, type Worker } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { collectErrors, repoRoot, stubExternalRequests } from '../helpers/fixtures';

// Loads each extension unpacked from its dist/ folder (what learners load in
// edge://extensions or chrome://extensions) and drives the popup page.
async function loadExtension(folder: string) {
  const extensionPath = path.join(repoRoot, '5-browser-extension', folder, 'dist');
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    args: [`--disable-extensions-except=${extensionPath}`, `--load-extension=${extensionPath}`],
  });
  const worker: Worker = context.serviceWorkers()[0] ?? (await context.waitForEvent('serviceworker'));
  const extensionId = new URL(worker.url()).host;
  return { context, worker, extensionId, extensionPath };
}

function checkManifest(extensionPath: string) {
  const manifest = JSON.parse(fs.readFileSync(path.join(extensionPath, 'manifest.json'), 'utf8'));
  expect(manifest.manifest_version).toBe(3);
  expect(manifest.background?.service_worker).toBeTruthy();
  expect(manifest.background?.scripts, 'MV3 must not use background.scripts').toBeUndefined();
  expect(manifest.browser_action, 'MV3 uses "action", not "browser_action"').toBeUndefined();
  for (const file of [manifest.background.service_worker, manifest.action?.default_popup]) {
    expect(fs.existsSync(path.join(extensionPath, file)), `${file} exists`).toBe(true);
  }
}

test.describe('5-browser-extension', () => {
  let context: BrowserContext | undefined;
  test.afterEach(async () => {
    await context?.close();
  });

  // The real response for GET /regional/postcode/SW1A, recorded on 2026-12-09
  // from https://api.carbonintensity.org.uk (docs: https://carbon-intensity.github.io/api-definitions/).
  const londonReading = {
    data: [
      {
        regionid: 13,
        dnoregion: 'UKPN London',
        shortname: 'London',
        postcode: 'SW1A',
        data: [
          {
            from: '2026-12-09T13:00Z',
            to: '2026-12-09T13:30Z',
            intensity: { forecast: 224, index: 'high' },
            generationmix: [
              { fuel: 'biomass', perc: 4.4 },
              { fuel: 'coal', perc: 0 },
              { fuel: 'imports', perc: 6.2 },
              { fuel: 'gas', perc: 48.1 },
              { fuel: 'nuclear', perc: 8.7 },
              { fuel: 'other', perc: 0 },
              { fuel: 'hydro', perc: 0.1 },
              { fuel: 'solar', perc: 4.3 },
              { fuel: 'wind', perc: 28.2 },
            ],
          },
        ],
      },
    ],
  };

  test('solution loads unpacked, popup renders and shows carbon data', async () => {
    const ext = await loadExtension('solution');
    context = ext.context;
    checkManifest(ext.extensionPath);
    expect(ext.worker.url()).toContain('background.js');

    const errors: string[] = [];
    const unexpected: string[] = [];
    const requested: string[] = [];
    await stubExternalRequests(context, unexpected);
    await context.route('https://api.carbonintensity.org.uk/**', (route) => {
      requested.push(route.request().url());
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: { 'access-control-allow-origin': '*' },
        body: JSON.stringify(londonReading),
      });
    });

    const popup = await context.newPage();
    collectErrors(popup, errors);
    const popupUrl = `chrome-extension://${ext.extensionId}/index.html`;
    await popup.goto(popupUrl);
    await expect(popup.locator('h1')).toContainText('Carbon Trigger');
    await expect(popup.locator('.form-data')).toBeVisible();
    await expect(popup.locator('.api-key'), 'this API needs no key').toHaveCount(0);
    expect(errors, 'popup script must load without errors').toEqual([]);

    await popup.locator('.region-name').fill(' sw1a ');
    await popup.locator('.search-btn').click();

    await expect(popup.locator('.result-container')).toBeVisible();
    expect(requested).toEqual(['https://api.carbonintensity.org.uk/regional/postcode/SW1A']);
    await expect(popup.locator('.my-region')).toHaveText('London (SW1A)');
    await expect(popup.locator('.carbon-usage')).toContainText('224 grams');
    await expect(popup.locator('.fossil-fuel')).toContainText('48.10%');
    await expect(popup.locator('.clear-btn')).toBeVisible();

    // Reopening the popup reads the saved area from localStorage.
    await popup.goto(popupUrl);
    await expect(popup.locator('.my-region')).toHaveText('London (SW1A)');
    await expect(popup.locator('.form-data')).toBeHidden();
    const storedRegion = await popup.evaluate(() => ({ ...localStorage }));
    expect(Object.keys(storedRegion)).toEqual(['regionNameEncrypted']);
    expect(storedRegion.regionNameEncrypted).not.toContain('SW1A');

    // "Change region" forgets the area and shows the form again.
    await popup.locator('.clear-btn').click();
    await expect(popup.locator('.form-data')).toBeVisible();
    expect(await popup.evaluate(() => localStorage.getItem('regionName'))).toBeNull();
    expect(await popup.evaluate(() => localStorage.getItem('regionNameEncrypted'))).toBeNull();
    expect(errors).toEqual([]);
    expect(unexpected).toEqual([]);
  });

  test('solution shows a friendly message when the API rejects the postcode', async () => {
    const ext = await loadExtension('solution');
    context = ext.context;
    const errors: string[] = [];
    await stubExternalRequests(context, []);
    await context.route('https://api.carbonintensity.org.uk/**', (route) =>
      route.fulfill({
        status: 400,
        contentType: 'application/json',
        headers: { 'access-control-allow-origin': '*' },
        body: JSON.stringify({ error: { code: '400 Bad Request', message: 'No postcode match can be found.' } }),
      }),
    );
    const popup = await context.newPage();
    collectErrors(popup, errors);
    await popup.goto(`chrome-extension://${ext.extensionId}/index.html`);
    await popup.locator('.region-name').fill('NOPE');
    await popup.locator('.search-btn').click();
    await expect(popup.locator('.errors')).toContainText('check the postcode area');
    await expect(popup.locator('.result-container')).toBeHidden();
    // Chromium itself logs the 400 response; the extension's script must not throw.
    expect(errors.filter((e) => !/Failed to load resource: .* 400 /.test(e))).toEqual([]);
  });

  // Calls the real API. Runs only with LIVE_NETWORK=1 (weekly and manual CI runs).
  test('solution shows live data from the Carbon Intensity API', { tag: '@live' }, async () => {
    test.skip(process.env.LIVE_NETWORK !== '1', 'Set LIVE_NETWORK=1 to call the real API');
    const ext = await loadExtension('solution');
    context = ext.context;
    const errors: string[] = [];
    await stubExternalRequests(context, []);
    const popup = await context.newPage();
    collectErrors(popup, errors);
    await popup.goto(`chrome-extension://${ext.extensionId}/index.html`);
    await popup.locator('.region-name').fill('SW1A');
    await popup.locator('.search-btn').click();
    await expect(popup.locator('.loading')).toBeHidden({ timeout: 20_000 });
    await expect(popup.locator('.errors'), 'the real API call should succeed').toHaveText('');
    await expect(popup.locator('.result-container')).toBeVisible();
    await expect(popup.locator('.my-region')).toContainText('(SW1A)');
    await expect(popup.locator('.carbon-usage')).toHaveText(/^\d+ grams/);
    await expect(popup.locator('.fossil-fuel')).toHaveText(/^\d+\.\d\d%/);
    expect(errors).toEqual([]);
  });

  test('start project loads unpacked and its popup renders', async () => {
    const ext = await loadExtension('start');
    context = ext.context;
    checkManifest(ext.extensionPath);
    const errors: string[] = [];
    const popup = await context.newPage();
    collectErrors(popup, errors);
    await popup.goto(`chrome-extension://${ext.extensionId}/index.html`);
    await expect(popup.locator('h1')).toContainText('Carbon Trigger');
    expect(errors).toEqual([]);
  });
});
