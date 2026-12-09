import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { test, expect, openLesson, repoRoot } from '../helpers/fixtures';

// docs/_sidebar.md lists every lesson. Turn "../3-terrarium/1-intro-to-html/README.md"
// into the docsify route "#/3-terrarium/1-intro-to-html/README".
const sidebarRoutes = [...fs.readFileSync(path.join(repoRoot, 'docs/_sidebar.md'), 'utf8').matchAll(/\]\(\.\.\/([^)]+)\.md\)/g)].map(
  (m) => m[1],
);

// docs/_navbar.md links each language to its file, "/translations/<lang>/README.md".
const navbarLinks = [...fs.readFileSync(path.join(repoRoot, 'docs/_navbar.md'), 'utf8').matchAll(/\]\((\/[^)]+)\)/g)].map(
  (m) => m[1],
);

test.describe('docsify site', () => {
  test('home page renders with the site config, navbar and sidebar', async ({ page }) => {
    await openLesson(page, '/');
    await expect(page.locator('.markdown-section h1').first()).toBeVisible();
    expect(await page.evaluate(() => document.compatMode), 'standards mode, not quirks').toBe('CSS1Compat');
    await expect(page.locator('.app-name')).toContainText('Web Development for Beginners');
    await expect(page.locator('.app-nav')).toContainText('Translations');
    const pdf = page.getByRole('link', { name: 'Download the 24 core lessons as a PDF' });
    const download = new URL(await pdf.evaluate((link: HTMLAnchorElement) => link.href));
    expect(download.pathname).toMatch(/\/pdf\/readme\.pdf$/);
    expect(download.hash).toBe('');
    const response = await page.request.head(download.href);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');

    const ids = await page.locator('.sidebar-nav a').evaluateAll((links) =>
      links.map((a) => new URLSearchParams((a.getAttribute('href') ?? '').split('?')[1]).get('id')).filter(Boolean),
    );
    expect(ids.length).toBeGreaterThan(5);
    for (const id of ids) {
      expect(await page.locator(`[id="${id}"]`).count(), `sidebar anchor #${id}`).toBeGreaterThan(0);
    }
  });

  test('every lesson listed in docs/_sidebar.md exists and renders', async ({ page }) => {
    expect(sidebarRoutes.length).toBeGreaterThan(20);
    await openLesson(page, '/');
    for (const [index, route] of sidebarRoutes.entries()) {
      expect(fs.existsSync(path.join(repoRoot, `${route}.md`)), `${route}.md exists`).toBe(true);
      await page.goto(`/#/${route}`);
      await expect(page.locator('.markdown-section h1').first(), route).toBeVisible();
      await expect(page.locator('.markdown-section'), route).not.toContainText('404 - Not found');
      const quizzes = page.locator('.markdown-section a:not(.anchor)').filter({ hasText: /quiz/i });
      for (const [offset, kind] of ['pre', 'post'].entries()) {
        await expect(quizzes.filter({ hasText: new RegExp(`${kind}[- ]`, 'i') }), `${route} ${kind}-lesson quiz`)
          .toHaveAttribute('href', `https://ff-quizzes.netlify.app/web/quiz/${2 * index + offset + 1}`);
      }
      await expect(page.locator('.app-nav'), `navbar on ${route}`).toContainText('Translations');
    }
  });

  test('every language in docs/_navbar.md opens a page that exists', async ({ page }) => {
    expect(navbarLinks.length).toBeGreaterThan(10);
    // CI checks out without translations/, so ask git which files are tracked.
    const files = navbarLinks.map((link) => link.slice(1));
    const tracked = execFileSync('git', ['ls-tree', '-r', '--name-only', 'HEAD', '--', ...files], {
      cwd: repoRoot,
      encoding: 'utf8',
    }).split('\n');
    for (const file of files) expect(tracked, `${file} is in the repository`).toContain(file);

    // docsify turns the file links into routes. They are absolute, so they work from nested lesson pages too.
    await openLesson(page, '/');
    await page.goto('/#/3-terrarium/1-intro-to-html/README');
    await expect(page.locator('.markdown-section h1').first()).toBeVisible();
    await expect(page.locator('.app-nav a', { hasText: 'Español' })).toHaveAttribute('href', '#/translations/es/README');

    for (const route of files.filter((f) => fs.existsSync(path.join(repoRoot, f))).map((f) => f.replace(/\.md$/, ''))) {
      await page.goto(`/#/${route}`);
      await expect(page.locator('.markdown-section h1').first(), route).toBeVisible();
      await expect(page.locator('.markdown-section'), route).not.toContainText('404 - Not found');
    }
  });
});
