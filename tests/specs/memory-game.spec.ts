import fs from 'node:fs';
import path from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { test, expect, openLesson, repoRoot } from '../helpers/fixtures';
import { startServer, type Server } from '../helpers/process';

// CI runs `npm ci && npm run build` in memory-game first; this serves the build.
const appDir = path.join(repoRoot, 'memory-game');
const port = process.env.MEMORY_GAME_PORT ?? '3100';
const base = `http://localhost:${port}`;

let server: Server;

const cards = (page: Page): Locator => page.locator('div.grid > div');

async function flip(card: Locator): Promise<number> {
  await card.click();
  await expect(card).not.toHaveText('?');
  return Number(await card.textContent());
}

// Learns each card by flipping two at a time, then matches every pair.
async function learnBoard(page: Page): Promise<Map<number, number[]>> {
  const all = cards(page);
  const total = await all.count();
  const positions = new Map<number, number[]>();
  for (let i = 0; i < total; i += 2) {
    const a = await flip(all.nth(i));
    const b = await flip(all.nth(i + 1));
    positions.set(a, [...(positions.get(a) ?? []), i]);
    positions.set(b, [...(positions.get(b) ?? []), i + 1]);
    if (a !== b) {
      await expect(all.nth(i)).toHaveText('?');
      await expect(all.nth(i + 1)).toHaveText('?');
    }
  }
  return positions;
}

async function matchPair(page: Page, [first, second]: number[]) {
  const all = cards(page);
  await all.nth(first).click();
  await all.nth(second).click();
  await expect(all.nth(first)).toHaveClass(/bg-green-500/);
  await expect(all.nth(second)).toHaveClass(/bg-green-500/);
}

test.describe('memory-game', () => {
  test.beforeAll(async () => {
    expect(fs.existsSync(path.join(appDir, '.next', 'BUILD_ID')), 'run `npm run build` in memory-game first').toBe(true);
    server = await startServer({
      command: 'node',
      args: [path.join(appDir, 'node_modules', 'next', 'dist', 'bin', 'next'), 'start', '--port', port],
      cwd: appDir,
      url: `${base}/`,
      env: { NEXT_TELEMETRY_DISABLED: '1' },
    });
  });
  test.afterAll(async () => {
    await server?.stop();
  });

  test('renders a 2x2 board of hidden cards', async ({ page }) => {
    await openLesson(page, `${base}/`);
    await expect(page).toHaveTitle('Memory Game');
    await expect(page.getByRole('heading', { name: 'Memory Game' })).toBeVisible();
    await expect(cards(page)).toHaveCount(4);
    for (const card of await cards(page).all()) await expect(card).toHaveText('?');
  });

  test('a 4x4 game can be played to a win', async ({ page }) => {
    await openLesson(page, `${base}/`);
    await page.getByRole('spinbutton').fill('4');
    await expect(cards(page)).toHaveCount(16);

    const positions = await learnBoard(page);
    expect([...positions.values()].every((p) => p.length === 2)).toBe(true);
    for (const pair of positions.values()) {
      if (!(await cards(page).nth(pair[0]).getAttribute('class'))?.includes('bg-green-500')) {
        await expect(page.getByText('You Won!')).toHaveCount(0);
        await matchPair(page, pair);
      }
    }
    await expect(page.getByText('You Won!')).toBeVisible();

    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByText('You Won!')).toHaveCount(0);
    for (const card of await cards(page).all()) await expect(card).toHaveText('?');
  });

  test('clicking an already matched pair again does not win the game', async ({ page }) => {
    await openLesson(page, `${base}/`);
    const all = cards(page);
    // Find card 0's partner on the 2x2 board without matching the other pair.
    const first = await flip(all.nth(0));
    let partner = -1;
    for (const candidate of [1, 2]) {
      if ((await flip(all.nth(candidate))) === first) {
        partner = candidate;
        break;
      }
      await expect(all.nth(candidate)).toHaveText('?');
      await all.nth(0).click();
    }
    if (partner === -1) {
      partner = 3;
      await all.nth(partner).click();
    }
    await expect(all.nth(0)).toHaveClass(/bg-green-500/);
    await expect(all.nth(partner)).toHaveClass(/bg-green-500/);
    const unmatched = [1, 2, 3].filter((i) => i !== partner);
    for (const i of unmatched) await expect(all.nth(i)).toHaveText('?');

    await all.nth(0).click();
    await all.nth(partner).click();
    await page.waitForTimeout(300);
    await expect(page.getByText('You Won!')).toHaveCount(0);

    await matchPair(page, unmatched);
    await expect(page.getByText('You Won!')).toBeVisible();
  });

  test('rejects an odd grid size', async ({ page }) => {
    await openLesson(page, `${base}/`);
    await page.getByRole('spinbutton').fill('3');
    await expect(page.getByText('Please enter a grid size where size is even')).toBeVisible();
    await expect(cards(page)).toHaveCount(4);
  });
});
