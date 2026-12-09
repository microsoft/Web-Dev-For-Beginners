import { test, expect, openLesson } from '../helpers/fixtures';

test.describe('3-terrarium', () => {
  test('solution loads every plant and lets you drag one into the jar', async ({ page }) => {
    await openLesson(page, '/3-terrarium/solution/index.html');

    const plants = page.locator('img.plant');
    await expect(plants).toHaveCount(14);
    for (const plant of await plants.all()) {
      await expect(plant).toBeVisible();
      expect(await plant.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    }

    const plant = page.locator('#plant1');
    const jar = (await page.locator('#terrarium').boundingBox())!;
    const before = (await plant.boundingBox())!;

    await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2);
    await page.mouse.down();
    await page.mouse.move(jar.x + jar.width / 2, jar.y + jar.height / 2, { steps: 15 });
    await page.mouse.up();

    const after = (await plant.boundingBox())!;
    expect(Math.abs(after.x - before.x) + Math.abs(after.y - before.y)).toBeGreaterThan(100);
    const centreX = after.x + after.width / 2;
    expect(centreX).toBeGreaterThan(jar.x);
    expect(centreX).toBeLessThan(jar.x + jar.width);
  });
});
