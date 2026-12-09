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

  test('solution loads unpacked, popup renders and shows carbon data', async () => {
    const ext = await loadExtension('solution');
    context = ext.context;
    checkManifest(ext.extensionPath);
    expect(ext.worker.url()).toContain('background.js');

    const errors: string[] = [];
    const unexpected: string[] = [];
    await stubExternalRequests(context, unexpected);
    // The real CO2 Signal endpoint is mocked; see VALIDATION_REPORT.md for its status.
    await context.route('https://api.co2signal.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: { 'access-control-allow-origin': '*' },
        body: JSON.stringify({ countryCode: 'FR', data: { carbonIntensity: 250.4, fossilFuelPercentage: 40.123 } }),
      }),
    );

    const popup = await context.newPage();
    collectErrors(popup, errors);
    await popup.goto(`chrome-extension://${ext.extensionId}/index.html`);
    await expect(popup.locator('h1')).toContainText('Carbon Trigger');
    await expect(popup.locator('.form-data')).toBeVisible();
    expect(errors, 'popup script must load without errors').toEqual([]);

    await popup.locator('.region-name').fill('FR');
    await popup.locator('.api-key').fill('test-key');
    await popup.locator('.search-btn').click();

    await expect(popup.locator('.result-container')).toBeVisible();
    await expect(popup.locator('.my-region')).toHaveText('FR');
    await expect(popup.locator('.carbon-usage')).toContainText('250 grams');
    await expect(popup.locator('.fossil-fuel')).toContainText('40.12%');
    await expect(popup.locator('.clear-btn')).toBeVisible();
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
