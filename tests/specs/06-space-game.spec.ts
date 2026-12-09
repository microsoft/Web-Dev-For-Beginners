import type { Page } from '@playwright/test';
import { test, expect, openLesson, paintedPixels, canvasSignature } from '../helpers/fixtures';

const base = '/6-space-game';
const subLessons = ['2-drawing-to-canvas', '3-moving-elements-around', '4-collision-detection', '5-keeping-score', '6-end-condition'];

async function expectCanvasDrawn(page: Page, selector = 'canvas', minPixels = 10_000) {
  await expect.poll(() => paintedPixels(page, selector), { message: 'canvas should be drawn' }).toBeGreaterThan(minPixels);
}

/** Press and release a key; the lessons move the hero on keyup. */
async function tap(page: Page, key: string) {
  await page.keyboard.down(key);
  await page.keyboard.up(key);
}

test.describe('6-space-game', () => {
  test('2-drawing-to-canvas solution draws the hero and enemies', async ({ page }) => {
    await openLesson(page, `${base}/2-drawing-to-canvas/solution/index.html`);
    await expectCanvasDrawn(page);
    // The power-up star is drawn with the Font Awesome solid font.
    await expect.poll(() => page.evaluate(async () =>
      (await document.fonts.load('900 38px "Font Awesome 7 Free"', '\uf005')).length)).toBeGreaterThan(0);
  });

  for (const lesson of subLessons.slice(1)) {
    test(`${lesson} solution renders and the hero moves with the arrow keys`, async ({ page }) => {
      await openLesson(page, `${base}/${lesson}/solution/index.html`);
      await expectCanvasDrawn(page);
      await expect.poll(() => page.evaluate('typeof hero !== "undefined" && hero !== null')).toBe(true);

      const startX = (await page.evaluate('hero.x')) as number;
      await tap(page, 'ArrowLeft');
      await expect.poll(() => page.evaluate('hero.x')).toBeLessThan(startX);
      const startY = (await page.evaluate('hero.y')) as number;
      await tap(page, 'ArrowUp');
      await expect.poll(() => page.evaluate('hero.y')).toBeLessThan(startY);

      if (lesson !== '3-moving-elements-around') {
        await tap(page, ' ');
        await expect.poll(() => page.evaluate('gameObjects.some((go) => go.type === "Laser")'), { message: 'space fires a laser' }).toBe(true);
      }
    });
  }

  test('6-end-condition ends the game and Enter starts a new one', async ({ page }) => {
    await openLesson(page, `${base}/6-end-condition/solution/index.html`);
    await expect.poll(() => page.evaluate('typeof hero !== "undefined" && hero !== null')).toBe(true);
    // Shoot down every enemy through the game's own collision event.
    await page.evaluate(`(() => {
      window.__result = null;
      eventEmitter.on(Messages.GAME_END_WIN, () => (window.__result = 'win'));
      for (const enemy of gameObjects.filter((go) => go.type === 'Enemy')) {
        eventEmitter.emit(Messages.COLLISION_ENEMY_LASER, { first: { dead: false }, second: enemy });
      }
    })()`);
    await expect.poll(() => page.evaluate('window.__result'), { message: 'destroying every enemy wins' }).toBe('win');
    expect(await page.evaluate('hero.points')).toBeGreaterThan(0);

    await tap(page, 'Enter');
    await expect.poll(() => page.evaluate('gameObjects.filter((go) => go.type === "Enemy").length')).toBeGreaterThan(0);
    expect(await page.evaluate('hero.life')).toBe(3);
    expect(await page.evaluate('hero.points')).toBe(0);
  });

  for (const lesson of subLessons) {
    test(`${lesson} your-work starter page loads cleanly`, async ({ page }) => {
      await openLesson(page, `${base}/${lesson}/your-work/index.html`);
      await expect(page.locator('canvas#canvas')).toBeVisible();
    });
  }

  test('enhanced solution starts, responds to keys and pauses', async ({ page }) => {
    await openLesson(page, `${base}/solution/index.html`);
    const canvas = '#myCanvas';
    await expect(page.locator(canvas)).toBeVisible();
    await page.locator('[data-action="start"]').click();
    // This version draws on a transparent canvas, so only stars and ships are painted.
    await expectCanvasDrawn(page, canvas, 500);

    await page.keyboard.down('ArrowLeft');
    await page.keyboard.press(' ');
    await page.waitForTimeout(300);
    await page.keyboard.up('ArrowLeft');

    await page.keyboard.press('p');
    const paused = await canvasSignature(page, canvas);
    await page.waitForTimeout(400);
    expect(await canvasSignature(page, canvas), 'canvas is frozen while paused').toBe(paused);

    await page.keyboard.press('p');
    await expect.poll(() => canvasSignature(page, canvas), { message: 'game resumes' }).not.toBe(paused);
  });
});
