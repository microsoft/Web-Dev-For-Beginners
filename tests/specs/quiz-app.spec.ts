import fs from 'node:fs';
import path from 'node:path';
import { test, expect, openLesson, repoRoot } from '../helpers/fixtures';
import { startServer, type Server } from '../helpers/process';

// CI runs `npm ci && npm run build` in quiz-app first; this serves the build.
const appDir = path.join(repoRoot, 'quiz-app');
const dataDir = path.join(appDir, 'src', 'assets', 'locales');
const port = process.env.QUIZ_PORT ?? '4173';
const base = `http://localhost:${port}`;

type Option = { answerText: string; isCorrect: string };
type Quiz = { id: number; title: string; quiz: { questionText: string; answerOptions: Option[] }[] };
type LocaleFile = { title: string; complete: string; error: string; quizzes: Quiz[] };

const load = (file: string): LocaleFile => JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'))[0];
const en = load('en.json');

let server: Server;

test.describe('quiz-app', () => {
  test('every locale file is valid and every question has exactly one correct answer', () => {
    const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.json'));
    expect(files.length).toBeGreaterThan(10);
    for (const file of files) {
      const data = load(file);
      expect(data.quizzes.map((q) => q.id), `${file} quiz ids`).toEqual(en.quizzes.map((q) => q.id));
      for (const quiz of data.quizzes) {
        // QuizComponent.vue assumes three questions per quiz.
        expect(quiz.quiz, `${file} quiz ${quiz.id}`).toHaveLength(3);
        quiz.quiz.forEach((question, i) => {
          const correct = question.answerOptions.filter((o) => o.isCorrect === 'true');
          expect(correct, `${file} quiz ${quiz.id} question ${i + 1} correct answers`).toHaveLength(1);
        });
      }
    }
  });

  test.describe('built app', () => {
    test.beforeAll(async () => {
      expect(fs.existsSync(path.join(appDir, 'dist', 'index.html')), 'run `npm run build` in quiz-app first').toBe(true);
      server = await startServer({
        command: 'node',
        args: [path.join(appDir, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', port, '--strictPort'],
        cwd: appDir,
        url: `${base}/`,
      });
    });
    test.afterAll(async () => {
      await server?.stop();
    });

    test.use({ locale: 'en-US' });

    test('lists every quiz and completes one, with a wrong answer first', async ({ page }) => {
      await openLesson(page, `${base}/`);
      await expect(page.locator('.question a')).toHaveCount(en.quizzes.length);

      const quiz = en.quizzes[0];
      await page.getByRole('link', { name: quiz.title }).click();
      await expect(page).toHaveURL(`${base}/quiz/${quiz.id}`);
      await expect(page.getByRole('heading', { name: quiz.title })).toBeVisible();

      for (const [i, question] of quiz.quiz.entries()) {
        await expect(page.getByRole('heading', { name: question.questionText })).toBeVisible();
        const wrong = question.answerOptions.find((o) => o.isCorrect !== 'true')!;
        const right = question.answerOptions.find((o) => o.isCorrect === 'true')!;
        if (i === 0) {
          await page.getByRole('button', { name: wrong.answerText, exact: true }).click();
          await expect(page.locator('.error')).toHaveText(en.error);
        }
        await page.getByRole('button', { name: right.answerText, exact: true }).click();
      }
      await expect(page.locator('.message')).toHaveText(en.complete);
    });

    test('a quiz URL opened directly loads', async ({ page }) => {
      const quiz = en.quizzes.at(-1)!;
      await openLesson(page, `${base}/quiz/${quiz.id}`);
      await expect(page.getByRole('heading', { name: quiz.title })).toBeVisible();
    });

    for (const [locale, file] of [['fr-FR', 'fr.json'], ['zh-CN', 'zh_cn.json'], ['pt-BR', 'pt-BR.json']] as const) {
      test.describe(locale, () => {
        test.use({ locale });
        test(`shows the ${file} quizzes`, async ({ page }) => {
          await openLesson(page, `${base}/`);
          await expect(page.locator('.question a').first()).toHaveText(load(file).quizzes[0].title);
        });
      });
    }

    test.describe('unsupported locale', () => {
      test.use({ locale: 'de-DE' });
      test('falls back to English', async ({ page }) => {
        await openLesson(page, `${base}/`);
        await expect(page.locator('.question a')).toHaveCount(en.quizzes.length);
        await expect(page.locator('.question a').first()).toHaveText(en.quizzes[0].title);
      });

    });

    test.describe('Persian', () => {
      test.use({ locale: 'fa-IR' });
      test('loads only the Persian quiz chunk and displays it right to left', async ({ page }) => {
        const chunks: string[] = [];
        page.on('request', request => {
          const name = new URL(request.url()).pathname.match(/\/assets\/([a-z]{2}(?:[-_][A-Za-z]{2})?)-[^/]+\.js$/);
          if (name) chunks.push(name[1]);
        });
        const quiz = load('fa.json').quizzes[0];
        await openLesson(page, `${base}/`);
        await page.getByRole('link', { name: quiz.title }).click();
        await expect(page.getByRole('heading', { name: quiz.quiz[0].questionText })).toHaveCSS('direction', 'rtl');
        expect(chunks).toEqual(['fa']);
      });
    });
  });
});
