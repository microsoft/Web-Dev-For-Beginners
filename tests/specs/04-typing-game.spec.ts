import type { Page } from '@playwright/test';
import { test, expect, openLesson } from '../helpers/fixtures';

async function playOneRound(page: Page) {
  await page.locator('#start').click();
  const words = (await page.locator('#quote span').allTextContents()).map((w) => w.trim());
  expect(words.length).toBeGreaterThan(3);
  const input = page.locator('#typed-value');
  await expect(input).toBeEnabled();
  for (let i = 0; i < words.length; i++) {
    const last = i === words.length - 1;
    await input.pressSequentially(last ? words[i] : `${words[i]} `);
    if (!last) await expect(page.locator('#quote span').nth(i + 1)).toHaveClass(/highlight/);
  }
  await expect(page.locator('#message')).toContainText('Congratulations');
}

test.describe('4-typing-game', () => {
  test('solution can be played from start to finish, twice', async ({ page }) => {
    await openLesson(page, '/4-typing-game/solution/index.html');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('#typed-value')).toBeDisabled();
    await expect(page.locator('#current-date')).toHaveText(/\d{2}\/\d{2}\/\d{4}/);

    await playOneRound(page);
    await playOneRound(page);
  });

  test('a wrong letter shows the error message', async ({ page }) => {
    await openLesson(page, '/4-typing-game/solution/index.html');
    await page.locator('#start').click();
    await page.locator('#typed-value').pressSequentially('#');
    await expect(page.locator('#typed-value')).toHaveClass(/error/);
    await expect(page.locator('#message')).toContainText('mistake');
  });
});
