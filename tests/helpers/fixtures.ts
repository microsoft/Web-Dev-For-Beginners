import { test as base, expect, type BrowserContext, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export const repoRoot = path.resolve(import.meta.dirname, '..', '..');
const nodeModules = path.resolve(import.meta.dirname, '..', 'node_modules');

/**
 * By default every request that leaves 127.0.0.1 is answered locally, so the
 * tests are fast, deterministic and work without internet access:
 *  - CDN files we know about are served from the matching npm package in
 *    tests/node_modules (byte-identical, so SRI hashes are still verified);
 *  - web fonts and analytics are answered with empty bodies;
 *  - anything else gets an empty 204 and is reported as an annotation.
 * Set LIVE_NETWORK=1 to load the real CDN files instead. The weekly and manual
 * CI runs set it for tests tagged @live. Analytics are always stubbed.
 */
const live = process.env.LIVE_NETWORK === '1';

// CDN URL -> npm package installed under an exact-version alias in tests/package.json
// (for example "cdn-font-awesome-7.3.1": "npm:@fortawesome/fontawesome-free@7.3.1").
// If a lesson moves to a new CDN version, add a matching alias there.
const mirrors: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^https:\/\/cdn\.jsdelivr\.net\/npm\/@fortawesome\/fontawesome-free@([\d.]+)\/([^?#]+)/, (m) => path.join(nodeModules, `cdn-font-awesome-${m[1]}`, m[2])],
  [/^https:\/\/cdn\.jsdelivr\.net\/npm\/(docsify|docsify-themeable)@([\d.]+)\/([^?#]+)/, (m) => path.join(nodeModules, `cdn-${m[1]}-${m[2]}`, m[3])],
];

const contentTypes: Record<string, string> = {
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

export async function stubExternalRequests(target: Page | BrowserContext, unexpected: string[]) {
  await target.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, async (route) => {
    const url = route.request().url();
    if (/clarity\.ms|google-analytics|googletagmanager/.test(url)) {
      return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
    }
    if (live) return route.continue();
    for (const [pattern, toFile] of mirrors) {
      const m = url.match(pattern);
      if (m) {
        const file = toFile(m);
        if (fs.existsSync(file)) {
          return route.fulfill({
            status: 200,
            body: fs.readFileSync(file),
            headers: {
              'content-type': contentTypes[path.extname(file)] ?? 'application/octet-stream',
              'access-control-allow-origin': '*',
            },
          });
        }
      }
    }
    if (/fonts\.googleapis\.com/.test(url)) {
      return route.fulfill({ status: 200, contentType: 'text/css', body: '', headers: { 'access-control-allow-origin': '*' } });
    }
    unexpected.push(url);
    return route.fulfill({ status: 204, body: '', headers: { 'access-control-allow-origin': '*' } });
  });
}

/** Collects uncaught exceptions and console.error output from a page. */
export function collectErrors(page: Page, errors: string[]) {
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()} (${msg.location().url})`);
  });
}

type Fixtures = {
  /** Regexes for console errors a spec expects and accepts. Keep this empty if you can. */
  allowedErrors: RegExp[];
  pageErrors: string[];
};

export const test = base.extend<Fixtures>({
  allowedErrors: [[], { option: true }],
  pageErrors: async ({}, use) => {
    await use([]);
  },
  page: async ({ page, allowedErrors, pageErrors }, use, testInfo) => {
    const unexpected: string[] = [];
    await stubExternalRequests(page, unexpected);
    collectErrors(page, pageErrors);
    await use(page);
    for (const url of new Set(unexpected)) {
      testInfo.annotations.push({ type: 'stubbed external request', description: url });
    }
    const real = pageErrors.filter((e) => !allowedErrors.some((re) => re.test(e)));
    expect(real, 'page must not log uncaught errors or console errors').toEqual([]);
  },
});

/** Opens a lesson page and checks it was served with HTTP 200. */
export async function openLesson(page: Page, urlPath: string) {
  const response = await page.goto(urlPath);
  expect(response, `no response for ${urlPath}`).not.toBeNull();
  expect(response!.status(), `HTTP status for ${urlPath}`).toBe(200);
  return response!;
}

/** Returns how many canvas pixels are not fully transparent. */
export async function paintedPixels(page: Page, selector = 'canvas') {
  return page.locator(selector).evaluate((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d')!;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let painted = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] !== 0) painted++;
    return painted;
  });
}

/** A cheap fingerprint of the canvas so tests can tell when the picture changes. */
export async function canvasSignature(page: Page, selector = 'canvas') {
  return page.locator(selector).evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
}

export { expect };
