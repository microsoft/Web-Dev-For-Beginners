# Lesson tests

Automated checks for every lesson. They live here, not in the lesson folders, so the code learners open stays free of test tooling.

| What | Tool | Where |
|---|---|---|
| Browser checks: page loads, no console errors, the core interaction works | [Playwright](https://playwright.dev/) (Chromium) | `specs/<lesson>.spec.ts` |
| Python backends with the LLM call replaced by a local fake | [pytest](https://docs.pytest.org/) | `python/test_<lesson>.py` |
| Markdown style rules that change how a page renders | [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | `.markdownlint-cli2.jsonc` |
| Links between files in the repository | [lychee](https://lychee.cli.rs/) | run by CI |
| Which lessons exist and how CI runs them | | `lessons.json` |

The [Lesson CI workflow](../.github/workflows/lesson-ci.yml) runs these checks on every pull request for the lessons that changed, and for every lesson each Monday. Its **CI summary** job shows a pass/fail table for each lesson.

## Run the tests on your computer

You need [Node.js](https://nodejs.org/) 26 (the current LTS) and, for the Python lessons, Python 3.12 or newer. The commands work in PowerShell, Command Prompt, macOS Terminal and Linux shells.

```bash
cd tests
npm ci
npx playwright install chromium
```

Some lessons must be installed or built before their browser test can run:

| Lesson | Run first (from the repository root) |
|---|---|
| `5-browser-extension` | `npm ci` and `npm run build` in `5-browser-extension/start` and `5-browser-extension/solution` |
| `7-bank-project` | `npm ci` in `7-bank-project/api` |
| `quiz-app` | `npm ci` and `npm run build` in `quiz-app` |
| `memory-game` | `npm ci` and `npm run build` in `memory-game` |
| `9-chat-project`, `10-ai-framework-project` | `pip install -r tests/python/requirements.txt` |

Then, from the `tests` folder:

```bash
npx playwright test                            # every browser test
npx playwright test specs/06-space-game.spec.ts # one lesson
npx playwright show-report                     # open the HTML report of the last run
```

Python lessons, from the repository root:

```bash
python -m pytest tests/python -m "not live"
```

Lint Markdown and check local links for one lesson, from the repository root:

```bash
npx --prefix tests markdownlint-cli2 --config tests/.markdownlint-cli2.jsonc "3-terrarium/**/*.md"
lychee --offline --root-dir . --exclude-path translations --exclude-path /translation/ "3-terrarium/**/*.md"
```

Install lychee from its [releases page](https://github.com/lycheeverse/lychee/releases). The Docsify job also checks root guides, GitHub Markdown templates and this README; generated translations are out of scope. The browser test opens the core lessons from the sidebar and checks their quiz links against the course order.

### Tests that call a real LLM

The tests marked `live` send one real request to an OpenAI-compatible endpoint. They are skipped unless all three environment variables are set:

| Variable | Example |
|---|---|
| `LLM_API_KEY` | your key (never commit it) |
| `LLM_BASE_URL` | the endpoint's `/v1` base URL |
| `LLM_MODEL` | a model name that endpoint serves |

```bash
python -m pytest tests/python -m live -rs
```

CI runs them only on the weekly schedule and on manual runs, never on pull requests. To turn them on, add a repository secret `LLM_API_KEY` and repository variables `LLM_BASE_URL` and `LLM_MODEL`. Without them the tests report "skipped", not "failed".

### Browser tests that call a real API

Playwright tests tagged `@live` use the real network instead of mocks. The browser extension's live test asks the free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) for the `SW1A` postcode area. It needs no key and is skipped unless `LIVE_NETWORK=1`:

```bash
cd tests
LIVE_NETWORK=1 npx playwright test --grep @live
```

On Windows PowerShell, run `$env:LIVE_NETWORK = "1"` first, then `npx playwright test --grep @live`. CI runs them on the weekly schedule and on manual runs.

### Working offline

- CDN files (Font Awesome, docsify) are served from `node_modules`, so the browser tests do not need the internet. Each CDN version a lesson loads needs a matching alias in `package.json`, for example `"cdn-font-awesome-6.4.2": "npm:@fortawesome/fontawesome-free@6.4.2"`. Dependabot ignores these aliases on purpose: update them together with the lesson's HTML.
- `npm run build` in `memory-game` downloads Google Fonts. Without internet, point Next.js at the bundled fake font:

  ```bash
  NEXT_FONT_GOOGLE_MOCKED_RESPONSES="$PWD/tests/helpers/next-font-google-mock.cjs" npm run build --prefix memory-game
  ```

## Add a test for a new lesson

1. Add the lesson to `lessons.json`:

   ```json
   { "id": "11-my-lesson", "path": "11-my-lesson", "type": "static", "spec": "11-my-lesson.spec.ts" }
   ```

   `type` decides which CI steps run:

   | Type | Install | Lint code | Build | Unit tests | Browser test |
   |---|---|---|---|---|---|
   | `content` (no code) | | | | | |
   | `static` (HTML, CSS, JS) | | | | | ✓ |
   | `docsify` (the site) | `npm ci` at the root | | `npm run convert` (the lessons PDF) | | ✓ |
   | `extension` | `npm ci` in each of `packages` | | `npm run build` | | ✓ |
   | `node-api` | `npm ci` in each of `packages` | `eslint .` | | `npm test` | ✓ |
   | `vite`, `next` | `npm ci` in each of `packages` | `eslint .` | `npm run build` | | ✓ |
   | `python` | `pip install -r tests/python/requirements.txt` | | | `pytest` file in `pytest` | if `spec` is set |

   Every lesson also gets the markdown lint and the link check. Optional fields: `packages` (npm project folders), `pytest` (a file in `python/`), `markdown` (globs to lint, default `<path>/**/*.md`) and `watch` (globs that trigger the lesson, default `<path>/**`).

2. Write `specs/11-my-lesson.spec.ts`. Import `test` and `expect` from `../helpers/fixtures`: the fixture fails the test on any uncaught error or console error, and serves CDN files locally. Check that the page loads and that the main thing the lesson builds works. Copy the closest existing spec as a starting point.

3. Add `'11-my-lesson/**'` to both `paths` lists in [`lesson-ci.yml`](../.github/workflows/lesson-ci.yml), so pull requests that change the lesson start the workflow.

4. Run the new spec locally, then open your pull request. The **CI summary** table shows your lesson.
