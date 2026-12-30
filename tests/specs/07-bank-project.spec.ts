import path from 'node:path';
import { test, expect, openLesson, repoRoot } from '../helpers/fixtures';
import { startServer, type Server } from '../helpers/process';

const port = process.env.BANK_API_PORT ?? '5000';
// The lessons call the API on localhost:5000 from a page served on another port.
const api = `http://localhost:${port}/api`;
const appPort = process.env.BANK_APP_PORT ?? '3000';
const app = `http://localhost:${appPort}`;
const user = `learner${Date.now() % 100000}`;
const appUser = `ada${Date.now() % 100000}`;

let server: Server;
let appServer: Server;

test.describe('7-bank-project', () => {
  test.beforeAll(async () => {
    server = await startServer({
      command: 'node',
      args: ['server.js'],
      cwd: path.join(repoRoot, '7-bank-project', 'api'),
      url: `${api}/`,
      env: { PORT: port },
    });
    // The app uses history.pushState('/login'), so, as its README says, it is
    // served from its own folder rather than from the repository root.
    appServer = await startServer({
      command: 'node',
      args: [path.join(import.meta.dirname, '..', 'node_modules', 'http-server', 'bin', 'http-server'), '.', '-a', 'localhost', '-p', appPort, '--proxy', `${app}?`, '-c-1', '-s'],
      cwd: path.join(repoRoot, '7-bank-project', 'solution'),
      url: `${app}/index.html`,
    });
  });
  test.afterAll(async () => {
    await server?.stop();
    await appServer?.stop();
  });

  test('API: register, log in and add a transaction', async ({ request }) => {
    expect(await (await request.get(`${api}/`)).text()).toMatch(/^Bank API v\d/);

    const created = await request.post(`${api}/accounts`, {
      data: { user, currency: 'EUR', description: 'CI budget', balance: 100 },
    });
    expect(created.status()).toBe(201);
    expect((await request.post(`${api}/accounts`, { data: { user, currency: 'EUR' } })).status()).toBe(409);

    const login = await request.get(`${api}/accounts/${user}`);
    expect(login.ok()).toBe(true);
    expect(await login.json()).toMatchObject({ user, balance: 100, transactions: [] });

    const tx = await request.post(`${api}/accounts/${user}/transactions`, {
      data: { date: '2026-01-02', object: 'Book', amount: -20 },
    });
    expect(tx.status()).toBe(201);
    const { id } = await tx.json();
    expect((await (await request.get(`${api}/accounts/${user}`)).json()).balance).toBe(80);

    expect((await request.delete(`${api}/accounts/${user}/transactions/${id}`)).status()).toBe(204);
    expect((await (await request.get(`${api}/accounts/${user}`)).json()).balance).toBe(100);
    expect((await request.get(`${api}/accounts/nobody-here`)).status()).toBe(404);
  });

  test('API: a page on another port can call it (CORS), as in lessons 2-forms and 3-data', async ({ page }) => {
    await openLesson(page, `${app}/`);
    const result = await page.evaluate(async (apiUrl) => {
      const register = await fetch(`${apiUrl}/accounts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: 'cors-check', currency: '$' }),
      });
      const login = await fetch(`${apiUrl}/accounts/${encodeURIComponent('test')}`);
      return { register: register.status, account: await login.json() };
    }, api);
    expect([201, 409]).toContain(result.register);
    expect(result.account).toMatchObject({ user: 'test', balance: expect.any(Number) });
  });

  test('solution app: register, log in and load the dashboard through the API', async ({ page, request }) => {
    await openLesson(page, `${app}/`);
    await expect(page.locator('#loginForm')).toBeVisible();
    await expect(page.locator('img.brand-logo')).toHaveJSProperty('complete', true);
    expect(await page.locator('img.brand-logo').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

    await page.locator('#user').fill(appUser);
    await page.locator('#currency').fill('EUR');
    await page.locator('#description').fill('Pocket money');
    await page.locator('#current-balance').fill('50');
    await page.locator('#registerForm button[type=submit]').click();

    await expect(page.locator('#balance')).toContainText('50');
    await expect(page).toHaveTitle('My Account');
    await page.reload();
    await expect(page.locator('#account-info')).toHaveText(appUser);

    await page.getByRole('button', { name: /add transaction/i }).click();
    await page.locator('#date').fill('2026-03-04');
    await page.locator('#object').fill('Sandwich');
    await page.locator('#amount').fill('-5');
    await page.locator('#transactionForm button[type=submit]').click();
    await expect(page.locator('#transactions tr')).toHaveCount(1);
    await expect(page.locator('#transactions tr')).toContainText('Sandwich');
    await expect(page.locator('#balance')).toContainText('45');

    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page.locator('#loginForm')).toBeVisible();
    await page.locator('#username').fill(appUser);
    await page.locator('#loginForm button[type=submit]').click();
    await expect(page.locator('#balance')).toContainText('45');
    await expect(page.locator('#transactions tr')).toHaveCount(1);

    // The account lives in the API, as lessons 2-4 teach, not in the browser.
    const saved = await (await request.get(`${api}/accounts/${appUser}`)).json();
    expect(saved).toMatchObject({ user: appUser, balance: 45, transactions: [{ object: 'Sandwich', amount: -5 }] });
    expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['savedAccount']);
  });

  test.describe('transaction dates', () => {
    test.use({ locale: 'en-US', timezoneId: 'America/Los_Angeles' });

    test('shows the saved calendar date and defaults to today locally', async ({ page }) => {
      // March 4 in Los Angeles, already March 5 in UTC.
      await page.clock.setFixedTime(new Date('2026-03-05T03:30:00Z'));
      await openLesson(page, `${app}/`);
      await page.locator('#username').fill('test');
      await page.locator('#loginForm button[type=submit]').click();

      const row = page.getByRole('row').filter({ hasText: 'Pocket money' });
      await expect.soft(row.getByRole('cell').first()).toHaveText('Oct 1, 2020');
      await page.getByRole('button', { name: /add transaction/i }).click();
      await expect(page.locator('#date')).toHaveValue('2026-03-04');
    });
  });

  test.describe(() => {
    // Chromium logs the API's expected 404 reply for an unknown user.
    test.use({ allowedErrors: [/status of 404 \(Not Found\) \(http:\/\/localhost:\d+\/api\/accounts\/nobody-here\)/] });

    test('solution app: the sample "test" account from lesson 3 logs in, unknown users get an error', async ({ page }) => {
      await openLesson(page, `${app}/`);
      await page.locator('#username').fill('nobody-here');
      await page.locator('#loginForm button[type=submit]').click();
      await expect(page.locator('#loginError')).toHaveText('User does not exist');

      await page.locator('#username').fill('test');
      await page.locator('#loginForm button[type=submit]').click();
      await expect(page).toHaveTitle('My Account');
      await expect(page.locator('#transactions tr')).toHaveCount(3);
      await expect(page.locator('#transactions')).toContainText('Pocket money');
    });
  });
});
