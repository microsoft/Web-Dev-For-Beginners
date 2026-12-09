# Validation report: lessons, samples and CI

| | |
|---|---|
| Repository | microsoft/Web-Dev-For-Beginners, branch `main` at `93b9967a` |
| Work branch | `chore/validate-and-update-2026-12-09` |
| Date of every check and version lookup | 2026-12-09 (UTC) |
| Scope | English lessons and code. `translations/` and `translated_images/` were not checked out or edited. |

## Summary

| | Before | After |
|---|---|---|
| Lessons and projects tracked by CI ([`tests/lessons.json`](tests/lessons.json)) | 14 | 14 |
| Lessons with build and test CI that runs on pull requests | **0 / 14** | **14 / 14** |
| Runnable units that install, build and pass their browser or API checks | 4 / 15 | **15 / 15** |
| Browser tests (Playwright, Chromium) | none | 36, all passing |
| Python tests with the LLM mocked | none | 10 passing, 4 live tests that skip cleanly without secrets |
| npm audit findings in learner packages (extension start and solution, bank API, quiz-app, memory-game) | 56 (0 low, 26 moderate, 24 high, 6 critical) | 0 |
| Workflows with an explicit `permissions` block | 3 / 5 | 5 / 5 |
| Hand-written workflows using actions on deprecated Node runtimes (node12, node16, node20) | 4 / 4 | 0 / 5 |
| Workflows with every action pinned to a full SHA | 5 / 5 | 5 / 5 |

- **Fixed:** 11 of the 15 runnable units had at least one bug that stopped them from installing, rendering or working. They're listed in [Per-sample results](#per-sample-results). Each fix is a separate commit and is covered by a test in `tests/`.
- **Removed:** the never-triggered Azure deployment and the broken daily repository-status automation. The latter's generated workflow and Markdown source were both removed; it provided no lesson checks. See [Workflow inventory](#workflow-inventory) for failure evidence and the reason for removal.
- **Still failing:** no unit fails its checks. Two lessons depend on retired external services: GitHub Models (lessons 9 and 10) and the CO2 Signal API (lesson 5). The code is correct, but a learner can't get a real answer until a maintainer picks a replacement. Their tests mock those services. See [Open issues](#open-issues-needing-a-maintainer-decision).

### How this was validated

1. **Locally.** Each unit was installed from a clean state (`npm ci`), then linted, built and tested. The full Playwright and pytest suites were run (Node v26.13.0, Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** Every lesson job of `lesson-ci.yml` was run as `workflow_dispatch`, one lesson per run: 14 of 14 green, 61–127 s each. Two extra act runs:
   - A **negative test**: removing the `<script>` tag from the space game's lesson 2 solution makes the job fail at "Browser tests". It also uploads the `playwright-06-space-game` trace artifact, and the summary renders `❌ failure`.
   - A **push simulation** of `dorny/paths-filter`: a README-only push selects only `00-docsify-site`, and a quiz-data-only push selects only `quiz-app`.
3. **A real GitHub run.** The branch was pushed to the fork `leestott/Web-Dev-For-Beginners`, and draft PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) triggered `pull_request`. [Lesson CI run 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (attempt 2, head `f0608119`) passed all 16 jobs in about 2 minutes: Pick lessons, 14 lessons and CI summary. The branch could not be pushed to `microsoft/Web-Dev-For-Beginners` (HTTP 403: the token is not SAML-authorized for the org).

## Workflow design

**Choice: one matrix workflow with `dorny/paths-filter` plus a reusable workflow, not one caller file per lesson.**

- [`tests/lessons.json`](tests/lessons.json) is the only list of lessons. [`tests/ci/lessons.mjs`](tests/ci/lessons.mjs) turns it into the paths-filter filters and the job matrix, so adding a lesson is one JSON entry plus a spec file. Fourteen near-identical caller files would drift.
- A pull request gets one required status check, **CI summary**, instead of 14. Unchanged lessons don't run.
- [`.github/workflows/_lesson-ci.yml`](.github/workflows/_lesson-ci.yml) (`workflow_call`) takes the required inputs `lesson-path`, `type`, `node-version` and `python-version`, plus `lesson`, `spec`, `pytest`, `packages`, `markdown` and `live`. Its steps run in this order:
  1. Lint the markdown.
  2. Check links between files (offline).
  3. Install with `npm ci` (or pip).
  4. Lint the code.
  5. Build.
  6. Unit tests.
  7. Playwright.
  8. Live LLM tests (schedule and dispatch only).
  9. Upload traces on failure.
  10. Record the result.
- [`.github/workflows/lesson-ci.yml`](.github/workflows/lesson-ci.yml):
  - **Triggers:** `pull_request` and `push` to `main`, with `paths` scoped to the lesson folders, root site files and `tests/**`. Plus a weekly `schedule` (Mondays 03:17 UTC) and `workflow_dispatch` with an optional `lessons` list. Translation folders are excluded except `quiz-app/src/assets/translations/`, which holds the quiz questions.
  - **Jobs:** `changes` (paths-filter), `lesson` (matrix, `fail-fast: false`) and `ci-summary` (`if: always()`). `ci-summary` writes the per-lesson table to `$GITHUB_STEP_SUMMARY` and fails if any lesson failed or didn't report.
  - Every action is pinned to a full commit SHA with a version comment.
  - Permissions: `contents: read` at the top. The `changes` job also gets `pull-requests: read`, which paths-filter needs to list a PR's files.
  - `concurrency` cancels superseded PR runs.
  - npm and pip caches are keyed on the lockfiles and requirements.
  - Checkouts use `persist-credentials: false` and skip the translation folders.
- **Live LLM tests** run only on `schedule` and `workflow_dispatch`. They read `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` and `vars.LLM_MODEL`, and skip with a reason when any is missing. Pull requests never need secrets.

How to run the tests locally and add a lesson: [`tests/README.md`](tests/README.md) and the new "CI and testing" section in [CONTRIBUTING.md](CONTRIBUTING.md).

## Workflow coverage matrix

### Before

The only workflow that touched lesson content was `links.yml`. It runs weekly, not on pull requests, and checked all translations too, so a run took about 1 h 27 min. No workflow installed, built, linted or tested any lesson.

| Lesson / unit | Build | Test | Lint | Link check | PR-triggered | Workflow file | Last run status |
|---|:-:|:-:|:-:|:-:|:-:|---|---|
| 00 docsify site (root) | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | ✅ success, 2026-12-06 ([run 47682495482](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/47682495482)) |
| 1-getting-started-lessons | n/a | n/a | ❌ | weekly | ❌ | links.yml | same |
| 2-js-basics | n/a | n/a | ❌ | weekly | ❌ | links.yml | same |
| 3-terrarium | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |
| 4-typing-game | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |
| 5-browser-extension | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |
| 6-space-game | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |
| 7-bank-project (+ api) | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |
| 8-code-editor | n/a | n/a | ❌ | weekly | ❌ | links.yml | same |
| 9-chat-project | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |
| 10-ai-framework-project | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |
| Git-Basics | n/a | n/a | ❌ | weekly | ❌ | links.yml | same |
| quiz-app | ❌ | ❌ | ❌ | weekly | ❌ | links.yml; SWA workflow never ran | 0 runs |
| memory-game | ❌ | ❌ | ❌ | weekly | ❌ | links.yml | same |

### After

All rows use `lesson-ci.yml` → `_lesson-ci.yml`. External links are also checked weekly by `links.yml`. The last-run column is both [GitHub run 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) and the act run.

| Lesson / unit | Type | Build | Test | Lint | Link check | PR-triggered | Last run |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci --ignore-scripts` (root) | 3 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | content | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | content | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | static | n/a (no build) | 1 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | static | n/a (no build) | 2 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | extension | `npm ci` + webpack build (start and solution) | 2 Playwright (unpacked MV3) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | static | n/a (no build) | 12 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 3 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | content | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | pip install | 7 pytest + 2 Playwright (+1 live) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 10-ai-framework-project | python | pip install | 3 pytest (+3 live) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| git-basics | content | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| quiz-app | vite | `npm ci` + `vite build` | 7 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub, ✅ act |
| memory-game | next | `npm ci` + `next build` | 4 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub, ✅ act |

The 7-bank-project sub-lessons 1–4 and the 5-browser-extension lessons 1–3 are content-only. They're covered by their lesson's markdown and link checks; the runnable code lives in `api/`, `solution/` and `start/`.

## Workflow inventory

| Workflow | Purpose | Action changes | Permissions | Status |
|---|---|---|---|---|
| `_lesson-ci.yml` | Reusable install, lint, build and test job for one lesson | checkout v7.0.1, setup-node v7.2.0, setup-python v7.1.0, lychee-action v2.9.0, upload-artifact v7.0.2 (all SHA-pinned, node24 runtime) | `contents: read` | **Added** |
| `lesson-ci.yml` | Picks changed lessons, runs the matrix, writes the CI summary | checkout v7.0.1, dorny/paths-filter v4.0.3, download-artifact v8.0.2 | `contents: read`; `pull-requests: read` on `changes` only | **Added** |
| `links.yml` | Weekly external link check, opens an issue | checkout v4.4.0 → v7.0.1; create-issue-from-file v5.0.1 → v6.0.0; lychee-action v2.9.0 unchanged. English-only sparse checkout, `--root-dir`, 30-min timeout | was job-level `issues: write` only → top-level `contents: read`, job `contents: read` + `issues: write` | **Fixed** |
| `lock.yml` | Locks closed issues | `OSDKDev/lock-issues` v1.1 (node12 runtime, unmaintained) → `gh issue lock` with the preinstalled GitHub CLI | was none (repository default) → top-level `{}`, job `issues: write` | **Fixed** |
| `stale.yml` | Marks stale issues and PRs | actions/stale v6.0.1 (node16) → v11.0.0 (node24) | was job-level only → top-level `{}`, job `issues`/`pull-requests: write` | **Fixed** |
| `azure-static-web-apps-ashy-river-0debb7803.yml` | Deploy quiz-app to Azure SWA | — | had none | **Removed.** Its only trigger was `workflow_dispatch`, but its job's `if` required a `push` or `pull_request` event, so it could never run (0 runs ever). It also used checkout v3. Lesson CI now builds and tests quiz-app. |
| `daily-repo-status.lock.yml` / `.md` | gh-aw agentic daily status issue; daily schedule and manual dispatch, no path filters; activation, agent, detection, safe_outputs and conclusion jobs | Removed the generated workflow and its source, including its deprecated Node 20 download-artifact action | was top-level `{}`, agent read permissions, safe outputs `issues: write`, and conclusion `discussions`/`issues`/`pull-requests: write` → removed | **Removed.** [Run 48169467772](https://github.com/microsoft/Web-Dev-For-Beginners/actions/runs/48169467772) failed on 2026-12-08: "The action 'Execute GitHub Copilot CLI' has timed out after 20 minutes", followed by a missing `agent-output` artifact. This optional reporting workflow supplied no lesson build or test coverage. |
| `.github/dependabot.yml` | Weekly updates | **Added:** github-actions; npm for `/`, the extension `start` and `solution`, bank `api`, `memory-game`, `quiz-app` and `tests` (minor and patch grouped; CDN aliases and docsify majors ignored); pip for `tests/python`; devcontainers. 7-day cooldown. | n/a | **Added** |

All workflows pass actionlint 1.7.12 with shellcheck.

### Why the daily status automation was removed

The upstream run linked above was rechecked on 2026-12-09. It failed after 21 minutes 58 seconds, with a 20-minute Copilot CLI timeout and a downstream missing-artifact error. It also reported invalid checkout `depth` inputs and a deprecated Node 20 action. Its purpose was to create an AI-written status issue, not to validate curriculum content.

Both `.github/workflows/daily-repo-status.lock.yml` and `.github/workflows/daily-repo-status.md` are removed. Keeping the Markdown source would allow a later `gh aw compile` to regenerate the broken schedule. Removal stops recurring failures without guessing at a longer timeout, requiring `COPILOT_GITHUB_TOKEN`, or replacing the reporting feature with an unverified implementation. Lesson CI and the link, stale and issue-lock workflows remain.

After removal, all five remaining workflow definitions passed actionlint with shellcheck, the report passed markdownlint, and a search of `.github/workflows` found no remaining references to the deleted automation. No learner code or translation files changed in this repair.

This is a removal, not a passing repair of the old workflow. Historical failed runs remain visible, and the upstream daily schedule continues until the removal is merged into `main`. No default branch was pushed or repository workflow setting changed. Reintroducing optional AI status reports should be a separate, validated maintenance change.

## Version table

"Latest" values were read on 2026-12-09:

| Source | How it was read |
|---|---|
| **npm** | `npm view <pkg> version` |
| **Node** | `https://nodejs.org/dist/index.json` (newest entry with `lts` set; the newest non-prerelease entry is the same version) |
| **Python** | `actions/python-versions` `versions-manifest.json` |
| **PyPI** | `https://pypi.org/pypi/<pkg>/json` |
| **Actions** | each action's GitHub release tag resolved to its commit SHA |
| **devcontainer** | the devcontainers/images manifest and the `ghcr.io/devcontainers/features` tags |

### Runtimes and environment

| Component | Was | Now | Latest available | Source |
|---|---|---|---|---|
| Node.js (CI `node-version`) | no lesson CI | `26` | 26.15.0 "Lithium", Active LTS, released 2026-12-07 | nodejs.org |
| Node `engines` (extension start/solution) | `>=18.0.0`, npm `>=9.0.0` | `>=26`, npm `>=11` | 26.15.0 LTS | nodejs.org |
| Node `engines` (bank API) | `>=10` | `>=26` | 26.15.0 LTS | nodejs.org |
| Node `engines` (quiz-app, memory-game, tests) | none | `>=26` | 26.15.0 LTS | nodejs.org |
| Python (CI) | no lesson CI | `3.15` | 3.15.3 | python-versions manifest |
| Python (lesson READMEs) | not stated | not stated (see open issues) | 3.15.3 | python-versions manifest |
| Dev container image | `universal:2` | `universal:6` | 6.1.16 | devcontainers/images manifest |
| Dev container Node feature | none | `node:2` with `version: 26` (Node 26.15.0, npm 11.21.3 verified) | feature 2.1.2 | ghcr.io tags; `@devcontainers/cli` 0.92.0 build on `base:noble` |
| Dev container extensions | `GitHub.copilot`, `ms-vscode.azure-account` | `GitHub.copilot-chat`, `ritwickdey.LiveServer` | Copilot was merged into Copilot Chat in early 2026; Azure Account was deprecated in January 2025 | VS Code blog 2025-11-04; vscode-azure-account README |
| Browser extension manifest | MV3 | MV3 (no change needed) | MV3 is Chrome's current manifest version | Chrome extension docs (developer.chrome.com is blocked from the sandbox, so not re-read on this date) |

The full `universal:6` image (4.11 GB compressed) wasn't built here because of disk space. Its features were built and checked on `base:noble`.

### npm packages

| Component | Was | Now | Latest available | Source |
|---|---|---|---|---|
| express (bank API) | ^4.21.2 | ^5.3.0 | 5.3.0 | npm |
| body-parser | ^1.20.3 | ^2.4.0 | 2.4.0 | npm |
| cors | ^2.8.5 | ^2.8.6 | 2.8.6 | npm |
| eslint (bank API, quiz-app) | ^7.5.0 / ^8.57.0 | ^10.16.0 | 10.16.0 | npm |
| eslint (memory-game) | ^9 (9.34.0) | ^9.39.5 | 10.16.0. Blocked: eslint-plugin-react peer `eslint` is `^3 … ^9.7` | npm |
| prettier (bank API) | ^2.0.5 | ^3.10.2 | 3.10.2 | npm |
| webpack (extension) | ^5.105.0 / ^5.105.4 | ^5.113.0 | 5.113.0 | npm |
| webpack-cli (extension) | ^5.1.4 | ^7.3.3 | 7.3.3 | npm |
| axios (extension) | ^1.15.0 | ^1.22.0 | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (lock 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, root site) | unversioned `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js` (served whatever is latest, now 5.x) | pinned 4.13.1 with SRI | 5.1.0 (major; maintainer decision) | npm |
| docsify-themeable (CDN) | `docsify-themeable@0` (floating) | pinned 0.9.0 with SRI | 0.9.0 | npm |
| docsify-to-pdf (root devDependency) | 0.0.5 | 0.0.5 | 0.0.5, last published 2020-04-03 (unmaintained) | npm |
| Font Awesome (CDN) | 5.15.4, 6.4.2, 6.5.1, 6.6.0 | 6.4.2, 6.5.1, 6.6.0, all with SRI | 7.3.1 (major; maintainer decision) | npm `@fortawesome/fontawesome-free` |
| lite-server (bank READMEs) | 2.6.1 | 2.6.1 | 2.6.1, last release 2020 | npm |

### Python packages, AI model and actions

| Component | Was | Now | Latest available | Source |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | unpinned in READMEs | READMEs unchanged; CI pins 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | same | PyPI |
| langchain / langchain-openai / requests | unpinned | CI pins 1.5.3 / 1.8.8 / 2.34.2 | same | PyPI |
| AI endpoint and model (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini` | unchanged (teaching decision) | GitHub Models fully retired on 2026-07-30 | GitHub changelog, 2026-07-01 |
| Test tooling (new) | — | @playwright/test 1.65.2, http-server 14.1.1, markdownlint-cli2 0.24.2, pytest 9.2.0, httpx 0.29.0 | same | npm, PyPI |
| actions/checkout | v3.7.0, v4.4.0 | v7.0.1 `3d3c42e5…` | v7.0.1 | GitHub releases |
| actions/stale | v6.0.1 | v11.0.0 `4391f3da…` | v11.0.0 | GitHub releases |
| peter-evans/create-issue-from-file | v5.0.1 | v6.0.0 `fca9117c…` | v6.0.0 | GitHub releases |
| lycheeverse/lychee-action | v2.9.0 | v2.9.0 `e7477775…` | v2.9.0 | GitHub releases |
| OSDKDev/lock-issues | v1.1 (node12) | removed (`gh issue lock`) | — | — |
| actions/setup-node, setup-python, upload-artifact, download-artifact, dorny/paths-filter | — | v7.2.0, v7.1.0, v7.0.2, v8.0.2, v4.0.3 | same | GitHub releases |

## Per-sample results

"Before" is the result on `main` at `93b9967a`. Install and build ran from a clean folder. The browser checks are the Playwright specs in [`tests/specs/`](tests/specs/).

| Path | Install | Build | Run | Browser check | Before → after, and what was wrong |
|---|---|---|---|---|---|
| `index.html` + `docs/` (docsify site) | root `npm ci`: ❌ EINTEGRITY → ✅ | n/a | ✅ | 3/3 ✅ | ❌ → ✅. A Google Fonts `<link>` before `<!DOCTYPE>` forced quirks mode. An HTML tag inside the config `<script>` stopped `window.$docsify` (name, navbar, aliases) from running. All 18 non-English navbar links opened the 404 page. docsify was unpinned (now 4.13.1 with SRI). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (plants load, drag into jar) | ✅ → ✅. SRI added to Font Awesome. README: Windows alternative to `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (play twice, wrong-letter message) | ❌ → ✅. Duplicated `<body>`/`<h1>` and `...existing code...` placeholders; the input stayed disabled after the first game. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (loads unpacked, popup renders) | ✅ → ✅. npm audit 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (popup renders and shows carbon data from a mocked API) | ❌ → ✅. `calculateColor is not defined` in the strict-mode bundle, so submitting did nothing. npm audit 8 → 0. |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (hero and enemies drawn) | ❌ → ✅. `<script src="app.js">` was missing, so the canvas stayed blank. The star used a font that never rendered. |
| `6-space-game/{3,4,5,6}-*/solution` and all `your-work` starters | n/a | n/a | ✅ | 10/10 ✅ (render, arrow keys move the hero, game end and restart) | ✅ → ✅. |
| `6-space-game/solution` (enhanced) | n/a | n/a | ✅ | 1/1 ✅ (starts, responds to keys, pauses) | ❌ → ✅. A wrong SRI hash blocked Font Awesome; manifest and 3 mp3 files returned 404; `<style>` was outside `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (lockfile was invalid JSON) → ✅ | n/a | ✅ | `npm test` ✅; API register, login, transaction ✅; CORS ✅ | ❌ → ✅. Express 5, ESLint 10 flat config, npm audit 5 → 0. `prettier --check` still reports pre-existing style differences. |
| `7-bank-project/solution` (frontend) | n/a | n/a | ✅ | 1/1 ✅ (register, log in, dashboard) | ❌ → ✅. A fresh browser threw `Cannot read properties of null (reading 'find')` on registration. The local Font Awesome path was a 404 (now cdnjs with SRI). |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ exit 3 → ✅ | 7 pytest ✅ (LLM mocked by a local fake server) | ❌ → ✅. `uvicorn.run(app, reload=True)` exits; `.env` was never loaded. |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (send message, reply shown; Enter; empty rejected) | ❌ → ✅. `BASE_URL` was one contributor's Codespace URL with a trailing slash. A missing manifest returned 404. |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ against the fake server | 3 pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ✅ → ✅ with a mock. ⚠️ The hard-coded endpoint is retired, so it fails for learners (open issue 1). |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅ (warning: chunk larger than 500 kB) | ✅ | 7/7 ✅ (data valid, quiz completed, deep link, fr-FR / zh-CN / pt-BR, fallback) | ❌ 3/7 → ✅ 7/7. zh-CN browsers and unsupported locales got an empty quiz list. Quiz 33 Q2 had no correct answer in el, id and it. `fa.json` was invalid JSON. npm audit 16 → 0. |
| `memory-game` | `npm ci` ✅ | `next build` ✅ (warning: inferred workspace root) | ✅ | 4/4 ✅ (2x2 board, 4x4 win, matched-pair re-click, odd grid size) | ❌ 3/4 → ✅ 4/4. Re-clicking a matched pair showed "You Won!" with a pair still hidden. npm audit 18 → 0. |

Content-only lessons pass markdown lint and the offline link check:
- `1-getting-started-lessons`
- `2-js-basics`
- `8-code-editor`
- `Git-Basics`
- the bank sub-lessons
- the extension lessons 1–3

Two markdown bugs were fixed:
- Two bank lesson tables dropped their whole second column on GitHub (MD056).
- Six Git-Basics screenshots had no alt text (MD045).

### Commands in READMEs across Windows, macOS and Linux

| README command | Problem | Status |
|---|---|---|
| `3-terrarium/1-intro-to-html`: `touch index.html` | Fails in PowerShell and Command Prompt | **Fixed** (Windows alternative added) |
| `9-chat-project`: venv activation | Showed only `source ./venv/bin/activate` | **Fixed** earlier (`venv\Scripts\activate` added) |
| `9-chat-project`: `export GITHUB_TOKEN=…` | Bash-only | OK: the section is about Codespaces, which runs Linux |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | On many macOS and Linux systems the command is `python3` | **Open issue 11** |
| `tests/README.md` | Uses only cross-platform commands, and notes `${PWD}` for PowerShell | — |

CI runs on `ubuntu-latest` only. A Windows and macOS matrix for the setup-heavy lessons (9, 10, 7 API) is recommended in the open issues but wasn't added: it would triple their runtime and I couldn't validate it locally.

## Security

### npm audit (total, low / moderate / high / critical)

| Package | Before | After | Notes |
|---|---|---|---|
| root (`docsify-to-pdf`) | 17 (1 / 5 / 11 / 0) | 17 (1 / 9 / 7 / 0) | No fix in range. `npm audit fix` made it worse (added a high dompurify finding), so it wasn't applied. Every finding comes from docsify-to-pdf 0.0.5 (puppeteer 1.x) and its docsify-cli 4.4.4 and docsify 4 dependencies. This is a maintainer-only PDF tool, not learner code. |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | including a critical finding in next |
| `tests` (new) | — | 0 | |

### Workflow permissions

| Workflow | Before | After |
|---|---|---|
| links.yml | job `issues: write` | top `contents: read`; job `contents: read`, `issues: write` |
| lock.yml | **no block** (repository default token) | top `{}`; job `issues: write` |
| stale.yml | job `issues`, `pull-requests: write` | top `{}`; job unchanged |
| SWA deploy | **no block** | removed |
| daily-repo-status | top `{}`; agent read permissions; safe outputs `issues: write`; conclusion `discussions`/`issues`/`pull-requests: write` | generated workflow and source removed, including their Copilot secret dependency and write permissions |
| lesson-ci.yml / _lesson-ci.yml | — | `contents: read` (+ `pull-requests: read` for paths-filter) |

Other hardening:
- No workflow needs a secret on pull requests.
- All checkouts in changed workflows use `persist-credentials: false`.
- Every action reference is a full SHA.

### Subresource Integrity

Every pinned CDN `<link>`/`<script>` in English HTML now has `integrity` and `crossorigin`. Google Fonts CSS is left without SRI on purpose: it differs per browser, so no fixed hash can match. No retired libraries are loaded from CDNs.

## Dead links found

English files only. Local links (file to file): **0 broken**, checked with lychee 0.24.2 `--offline` with `--include-fragments` on the docs.

| Link | Where | Status |
|---|---|---|
| `/translations/<lang>/README` (18 navbar entries) | `docs/_navbar.md` | **Fixed**: every non-English entry opened the docsify 404 page |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` lines 27, 133 | 404 (GitHub Models retired) |
| `https://models.github.ai/inference` | 9-chat README (×6), `llm.py`; 10-ai README (×10), `app.py`, `app-chat.py`, `app-tools.py` | Service retired on 2026-07-30; DNS doesn't resolve |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` lines 412, 420; `solution/src/index.js` line 37 | DNS doesn't resolve. Replaced by Electricity Maps `https://api.electricitymaps.com/v4/carbon-intensity/latest` |
| `https://channel9.msdn.com/Series/Beginners-Series-to-JavaScript/`, `…/Beginners-Series-to-Nodejs/` | `README.md` lines 202, 206 | Retired domain. The JavaScript series is at learn.microsoft.com/shows/beginners-series-to-javascript/ |
| `docs.microsoft.com/...` (21 links in 16 files) | lessons 1, 2, 3, 5, 6, 7; README, AGENTS, SECURITY | Old domain that redirects to learn.microsoft.com; not broken, but worth updating |

The sandbox blocked MDN, aka.ms (16 unique links), learn.microsoft.com and YouTube, so their external status is unverified here. The updated weekly `links.yml` checks them from GitHub's network. Run it once by hand after merging (Actions → Links → Run workflow).

## Open issues needing a maintainer decision

Ranked by learner impact.

| # | Issue | Impact | Recommendation |
|---|---|---|---|
| 1 | **GitHub Models was fully retired on 2026-07-30.** 9-chat-project and 10-ai-framework-project default to `https://models.github.ai/inference` and `openai/gpt-4o-mini`. The READMEs walk learners through a GitHub token and a playground page that returns 404. | Learners can't finish lessons 9 and 10 as written. | Move both lessons to an OpenAI-compatible provider, such as a Microsoft Foundry model deployment. `9-chat-project/solution/backend/python/llm.py` already reads `LLM_BASE_URL`, `LLM_MODEL` and `LLM_API_KEY`. Make `10-ai-framework-project/code/python/*.py` read the same variables and rewrite the setup sections. The CI live tests use the same variables: add `secrets.LLM_API_KEY` and `vars.LLM_BASE_URL` / `vars.LLM_MODEL` to enable the weekly live check. |
| 2 | **The CO2 Signal API no longer exists.** The browser extension calls `api.co2signal.com`. | The finished extension always shows an error for learners. CI mocks the API. | Migrate to the Electricity Maps v4 API: new URL, `auth-token` header and a different response shape. This changes lesson 2's code walkthrough, so it needs an author. |
| 3 | **The co-op-translator README block reintroduces a sparse-checkout bug.** The unanchored pattern `!translations` also excludes `quiz-app/src/assets/translations` (the quiz questions) and the lesson-level translation folders. Fixed in `README.md` (`'!/translations/' '!/translated_images/'`), but the block is generated from Azure/co-op-translator `src/co_op_translator/templates/languages_table.md`. | Anyone using the README's "clone without translations" command gets a quiz-app that fails to build. The next translator run will undo the fix. | Fix the template upstream in Azure/co-op-translator. |
| 4 | **Bank project solution.** It stores accounts in `localStorage` while lessons 2–4 build against the API, and the logo uses `fa-squirrel`, a Font Awesome Pro icon that renders as nothing. | Confusing when learners compare their work with the solution; the icon is missing. | Decide whether the solution should call the API. Replace the icon with a free one. |
| 5 | **Incomplete READMEs.** `10-ai-framework-project/solution/README.md` is empty. The `6-space-game/solution/README.md` is a placeholder. `memory-game/README.md` is the create-next-app boilerplate (no lesson link or Node version). The typing-game README file names don't match the code. | Learners lack guidance. | Write the missing content. |
| 6 | **docsify-to-pdf 0.0.5 is unmaintained.** It causes all 17 root npm audit findings. | Maintainers only. | Drop the PDF build or replace it, for example with a Playwright print script. |
| 7 | **Major upgrades available:** docsify 5.1.0 (site uses 4.13.1) and Font Awesome 7.3.1 (lessons use 6.x). | None today; class names and plugins change. | Upgrade in a dedicated PR with screenshots. The docsify spec covers the site. |
| 8 | **quiz-app details.** `fa.json` (Persian) is valid now but not wired into `translations/index.js`, which needs an RTL decision. All 15 locales are bundled eagerly (chunk warning). The `?loc=` query parameter is read but unused, and a `console.log` is left in. | Minor. | Wire up `fa` with `dir="rtl"`, lazy-load the locales, and remove the dead code. |
| 9 | **memory-game.** `next dev` 16.5 writes `memory-game/AGENTS.md`. `next build` warns about the inferred workspace root (the root `package-lock.json`). ESLint 10 is blocked by eslint-plugin-react, -import and -jsx-a11y peer ranges. | Minor; an unexpected file appears for learners. | Set `turbopack.root`, then gitignore or commit the generated file. Revisit ESLint 10 when the plugins support it. |
| 10 | **Python setup docs.** The required Python version isn't stated, and `python` is `python3` on many macOS and Linux systems. | Setup friction. | State "Python 3.12 or newer" (CI uses 3.15) and show `python3`. Consider a `windows-latest` / `macos-latest` matrix for lessons 7 API, 9 and 10. |
| 11 | **Old link domains:** channel9 (2) and docs.microsoft.com (21). | Two dead links; the rest redirect. | Update them to learn.microsoft.com. |
| 12 | **Bank API `prettier --check` fails** on `server.js` and `server.test.js` (pre-existing). | None for learners. | Run `npm run format` once, then add `prettier --check` to `npm run lint`. |
| 13 | **The extension `npm test` is npm's placeholder** (`echo "Error: no test specified" && exit 1`). | Learners who run it see an error. | Remove the script or point it at a real check. |
| 14 | **lite-server 2.6.1** (last release 2020) is suggested in the bank READMEs. | Works, but unmaintained. | Suggest `npx http-server` or the Live Server extension (already in the dev container). |
| 15 | **Markdown rules MD001 and MD023 are off** in `tests/.markdownlint-cli2.jsonc` (heading levels; headings inside list items). | Style only. | Enable them after a clean-up PR. |
| 16 | **Repository settings.** | — | Make **CI summary** the required status check for `main`. Allow Dependabot. Run `links.yml` once by hand. |

### Notes for contributors using act

act v0.2.99 has three issues with these workflows. None of them happen on GitHub runners.

- `actions/upload-artifact` v7 fails against act's artifact server (unknown `mime_type` field; unpadded `sig`). The fix is a two-line patch to act, which isn't upstream yet.
- In host mode (`-P ubuntu-latest=-self-hosted`), reusable-workflow matrix jobs run concurrently even with `--concurrent-jobs 1`, so `playwright install --with-deps` can collide on the apt lock. Run one lesson per act invocation with `--input lessons=<id>`.
- act doesn't run a job with `if: always()` after a failed `needs` job, so the CI summary only appears for green runs. On GitHub it always runs.

## Commits on the branch

| Commit | Change |
|---|---|
| `15a179b9` fix(docsify) | site config, standards mode, pinned docsify |
| `da4d9c57` fix(4-typing-game) | duplicated markup, replay |
| `cca490aa` fix(5-browser-extension) | `calculateColor`, deps, engines |
| `68100be0` fix(6-space-game) | lesson 2 script, Font Awesome SRI, missing assets |
| `a0ee0f7d` fix(7-bank-project) | API lockfile, Express 5, ESLint 10 |
| `f5fe543d` fix(7-bank-project) | registration in the solution app |
| `0bd07c01` fix(9-chat-project) | `python api.py`, frontend URL |
| `b458db92` fix(quiz-app) | locale fallback and data |
| `667394de` chore(quiz-app) | Vite 8, Vue Router 5, ESLint 10 |
| `81bf086e` docs(quiz-app) | translation guide, example workflow |
| `e48b21e8` fix(memory-game) | matched-pair clicks |
| `bd5f58f4` chore(memory-game) | Next 16.5, React 19.3 |
| `1ab86527` fix(cdn) | SRI |
| `54d0647e` fix(root) | lockfile |
| `ef289f10` chore(devcontainer) | universal:6, Node 26 |
| `1dffdcc4`, `42d0d56f` fix(docs) | navbar |
| `fefd3870` fix(docs) | bank tables, alt text |
| `8dab9d74` test | Playwright and pytest harness |
| `1b39c04e` ci | Lesson CI |
| `528828cb` ci | existing workflows |
| `f72655c4` chore(deps) | Dependabot |
| `404d679a` docs | CI and testing |
| `da0cb08b` fix(readme) | sparse-checkout patterns |
| `f0608119` ci(quiz-app) | run CI when quiz data changes |
| `c901322e` docs(3-terrarium) | Windows command |
| `98bdebb7` docs | validation report |
| (this revision) ci(daily-repo-status) | remove the broken daily reporting workflow and its source; document failure evidence and removal |
