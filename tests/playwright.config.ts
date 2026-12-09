import { defineConfig, devices } from '@playwright/test';

// One static server serves the whole repository, so every spec can open
// lesson pages by path, for example /3-terrarium/solution/index.html.
// Lessons that need their own server (bank API, quiz-app, memory-game,
// chat backend) start it from inside their spec with helpers/process.ts.
const STATIC_PORT = Number(process.env.STATIC_PORT ?? 8080);

export default defineConfig({
  testDir: './specs',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL: `http://127.0.0.1:${STATIC_PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // -c-1 disables caching, -s keeps the log quiet. Served from the repo root.
    command: `npx http-server .. -p ${STATIC_PORT} -a 127.0.0.1 -c-1 -s`,
    url: `http://127.0.0.1:${STATIC_PORT}/README.md`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
