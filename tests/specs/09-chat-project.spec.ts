import path from 'node:path';
import { test, expect, openLesson, repoRoot } from '../helpers/fixtures';
import { startServer, type Server } from '../helpers/process';

// Python used to run the backend. CI sets this after actions/setup-python.
const python = process.env.PYTHON ?? (process.platform === 'win32' ? 'python' : 'python3');
const fakeLlmPort = process.env.FAKE_LLM_PORT ?? '5099';
const frontendPort = process.env.CHAT_FRONTEND_PORT ?? '3000';
const solution = path.join(repoRoot, '9-chat-project', 'solution');

const servers: Server[] = [];

test.describe('9-chat-project', () => {
  test.beforeAll(async () => {
    // An OpenAI-compatible fake, so no API key or network is needed.
    servers.push(
      await startServer({
        command: python,
        args: [path.join(import.meta.dirname, '..', 'python', 'fake_llm.py'), '--port', fakeLlmPort],
        cwd: repoRoot,
        url: `http://127.0.0.1:${fakeLlmPort}/`,
      }),
    );
    // The backend exactly as its README starts it: `python api.py` (port 5000).
    servers.push(
      await startServer({
        command: python,
        args: ['api.py'],
        cwd: path.join(solution, 'backend', 'python'),
        url: 'http://127.0.0.1:5000/health',
        env: {
          LLM_API_KEY: 'test-key',
          LLM_BASE_URL: `http://127.0.0.1:${fakeLlmPort}/v1`,
          LLM_MODEL: 'test-model',
          PYTHONDONTWRITEBYTECODE: '1',
        },
      }),
    );
    // The frontend README serves its folder with `npx http-server -p 3000`.
    servers.push(
      await startServer({
        command: 'node',
        args: [path.join(import.meta.dirname, '..', 'node_modules', 'http-server', 'bin', 'http-server'), '.', '-p', frontendPort, '-c-1', '-s'],
        cwd: path.join(solution, 'frontend'),
        url: `http://localhost:${frontendPort}/index.html`,
      }),
    );
  });

  test.afterAll(async () => {
    for (const server of servers.reverse()) await server.stop();
  });

  test('frontend sends a message to the backend and shows the reply', async ({ page }) => {
    await openLesson(page, `http://localhost:${frontendPort}/`);
    await expect(page.locator('.message.ai').first()).toContainText('Hello!');

    await page.getByRole('textbox', { name: 'Message input' }).fill('What is HTML?');
    await page.getByRole('button', { name: 'Send' }).click();

    await expect(page.locator('.message.user').last()).toContainText('What is HTML?');
    await expect(page.locator('.message.ai').last()).toContainText('Echo: What is HTML?');
    await expect(page.getByRole('button', { name: 'Send' })).toBeEnabled();
  });

  test('Enter sends and the backend rejects empty messages', async ({ page, request }) => {
    await openLesson(page, `http://localhost:${frontendPort}/`);
    const input = page.getByRole('textbox', { name: 'Message input' });
    await input.fill('Hi');
    await input.press('Enter');
    await expect(page.locator('.message.ai').last()).toContainText('Echo: Hi');

    const empty = await request.post('http://127.0.0.1:5000/hello', { data: { message: ' ' } });
    expect(empty.status()).toBe(400);
  });
});
