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
| Browser tests (Playwright, Chromium) | none | 39: 38 passing, plus 1 live test that runs only on weekly and manual runs |
| Python tests with the LLM mocked | none | 11 passing, 4 live tests that skip cleanly without secrets |
| npm audit findings in learner packages (extension start and solution, bank API, quiz-app, memory-game) | 56 (0 low, 26 moderate, 24 high, 6 critical) | 0 |
| npm audit findings in the root package (PDF tooling) | 17 (1 low, 5 moderate, 11 high, 0 critical) | 0 |
| Lessons that depend on a retired external service | 3 (5, 9, 10) | 0 |
| Workflows with an explicit `permissions` block | 3 / 5 | 6 / 6 (includes `curriculum-build-validation.yml`, added upstream during the audit) |
| Hand-written workflows using actions on deprecated Node runtimes (node12, node16, node20) | 4 / 4 | 0 / 6 |
| Workflows with every action pinned to a full SHA | 5 / 5 | 6 / 6 |

- **Fixed:** 11 of the 15 runnable units had at least one bug that stopped them from installing, rendering or working. They're listed in [Per-sample results](#per-sample-results). Each fix is a separate commit and is covered by a test in `tests/`.
- **Removed:** the never-triggered Azure deployment and the broken daily repository-status automation. The latter's generated workflow and Markdown source were both removed; it provided no lesson checks. See [Workflow inventory](#workflow-inventory) for failure evidence and the reason for removal.
- **Still failing:** no unit fails its checks.
- **Retired services replaced** (second round, see [Second round: top risks](#second-round-top-risks)):
  - Lessons 9 and 10 used GitHub Models, retired on 2026-07-30. They now read `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` and document Microsoft Foundry and Ollama (free, local).
  - Lesson 5 used the CO2 Signal API, which no longer resolves. It now calls the free, key-less [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/).

### How this was validated

1. **Locally.** Each unit was installed from a clean state (`npm ci`), then linted, built and tested. The full Playwright and pytest suites were run (Node v26.13.0, Ubuntu 24.04).
2. **[act](https://github.com/nektos/act) v0.2.99.** Every lesson job of `lesson-ci.yml` was run as `workflow_dispatch`, one lesson per run: 14 of 14 green, 61–127 s each. Two extra act runs:
   - A **negative test**: removing the `<script>` tag from the space game's lesson 2 solution makes the job fail at "Browser tests". It also uploads the `playwright-06-space-game` trace artifact, and the summary renders `❌ failure`.
   - A **push simulation** of `dorny/paths-filter`: a README-only push selects only `00-docsify-site`, and a quiz-data-only push selects only `quiz-app`.
3. **A real GitHub run.** The branch was pushed to the fork `leestott/Web-Dev-For-Beginners`, and draft PR [leestott/Web-Dev-For-Beginners#1](https://github.com/leestott/Web-Dev-For-Beginners/pull/1) triggered `pull_request`. [Lesson CI run 48306290037](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48306290037) (attempt 2, head `f0608119`) passed all 16 jobs in about 2 minutes: Pick lessons, 14 lessons and CI summary. The branch could not be pushed to `microsoft/Web-Dev-For-Beginners` (HTTP 403: the token is not SAML-authorized for the org).
4. **The final GitHub run, after the second round.** [Lesson CI run 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) (`workflow_dispatch`, head `04f9b8c6`) passed all 16 jobs, including the live Carbon Intensity test against the real API. The run before it, [48316689943](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48316689943) at `31a8fc33`, failed only on that live test, because the API rejects `SW1`; `04f9b8c6` fixed it.
5. **After the security round.** [Lesson CI run 48324959775](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48324959775) (`workflow_dispatch`, head `9bb3257d`) passed all 16 jobs, including the live test. Fork PR [#2](https://github.com/leestott/Web-Dev-For-Beginners/pull/2) also ran both pull-request workflows green at `6c7d3933`: [Lesson CI 48320004383](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004383) and [Curriculum build validation 48320004291](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48320004291).

### Documentation follow-up after #1988 (2026-12-09)

Upstream merged [#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988) at `b48f085c`. The follow-up covers all 98 English Markdown files, including the changelog, agent guide, GitHub templates and test guide. Generated translations are excluded. All 98 passed the course lint rules and a local file, image and heading-fragment check. All 24 core lessons rendered in Chromium with links to the corresponding 48 quizzes. We ran the chat lesson's two documented Python files together against a fake provider, including two successive messages and a blank-message error.

The checks caught problems that file-existence checks alone cannot: ten quiz links went to an index rather than the quiz, game code fences swallowed later instructions, and chat examples called Flask functions in a FastAPI app. The repaired game examples also ran together and moved the ship in response to the documented events. [Fork Lesson CI](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665910) passed all 16 jobs at `0b932011`.

A successful local check **does not** establish that an external service is reachable or that every illustrative code fragment is a standalone program. The [runner's full link report](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48329665826#summary-148394324990) checked Markdown and HTML: 1,047 link occurrences, 24 errors and one timeout. Most errors were HTTP 403 or 429; one was a local development URL. The two signed-out badge targets returned 404 (see #1968 below), and the IoT short link in the generated course list returned 400. Do not count blocked requests as verified links. Issues are disabled on the fork, so the report lives in the run summary rather than a fork issue.

**Upstream triage at `b48f085c`:** 43 previously identified issues had closed; 16 remained open. Do not close a request just because its files were touched. For example, moving the quiz data did not supply the languages requested in #1681. The optional self-study checklist addresses #1840 **when this follow-up merges**.

| Open PRs reviewed | Recommended disposition | Evidence on upstream `main` |
| --- | --- | --- |
| #1971 | Close as superseded | The bank lesson already links to `codepen.io`. |
| #1969, #1936, #1961, #1798 | Close as superseded | The English lessons already point to the working Narrator guide and KF6 Konsole handbook. |
| #1962, #1802, #1775 | Close as superseded | The chat lesson no longer uses the Models playground; Docsify has a leading doctype and an HTTPS script; the affected workflows were removed or no longer have the unpinned steps. |
| #1968 | Merge candidate after required upstream checks and review | The entire diff changes two badge targets. Both old URLs returned 404 signed out; the proposed repository homepage is accessible. The patch applies cleanly. |
| #1799, #1931 | Do not close as duplicates | The first also clears stale error styling; the second changes translated links as well as English. Those changes are not all on `main`. |

This is a triage record, not a claim that PR states were changed: the upstream credential could not close even the verified CodePen duplicate (HTTP 403). Check the current state before acting, particularly for Dependabot PRs that are closing automatically.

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
  8. Live service tests (schedule and dispatch only): the LLM tests and the `@live` browser tests.
  9. Upload traces on failure.
  10. Record the result.
- [`.github/workflows/lesson-ci.yml`](.github/workflows/lesson-ci.yml):
  - **Triggers:** `pull_request` and `push` to `main`, with `paths` scoped to the lesson folders, root site files and `tests/**`. Plus a weekly `schedule` (Mondays 03:17 UTC) and `workflow_dispatch` with an optional `lessons` list. Translation folders are excluded. The quiz questions live in `quiz-app/src/assets/locales/`, so the exclusion never drops them.
  - **Jobs:** `changes` (paths-filter), `lesson` (matrix, `fail-fast: false`) and `ci-summary` (`if: always()`). `ci-summary` writes the per-lesson table to `$GITHUB_STEP_SUMMARY` and fails if any lesson failed or didn't report.
  - Every action is pinned to a full commit SHA with a version comment.
  - Permissions: `contents: read` at the top. The `changes` job also gets `pull-requests: read`, which paths-filter needs to list a PR's files.
  - `concurrency` cancels superseded PR runs.
  - npm and pip caches are keyed on the lockfiles and requirements.
  - Checkouts use `persist-credentials: false` and skip the translation folders.
- **Live service tests** run only on `schedule` and `workflow_dispatch`, with `LIVE_NETWORK=1`. The LLM tests read `secrets.LLM_API_KEY`, `vars.LLM_BASE_URL` and `vars.LLM_MODEL`, and skip with a reason when any is missing. The `@live` browser test calls the real Carbon Intensity API, which needs no key. Pull requests never need secrets and never call real services.
- The docsify job also builds the lessons PDF (`npm run convert`) and reports it in the Build column.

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

All rows use `lesson-ci.yml` → `_lesson-ci.yml`. External links are also checked weekly by `links.yml`. The last-run column is [GitHub run 48318451537](https://github.com/leestott/Web-Dev-For-Beginners/actions/runs/48318451537) on the final code, and the act runs from the first round.

| Lesson / unit | Type | Build | Test | Lint | Link check | PR-triggered | Last run |
|---|---|---|---|---|---|:-:|---|
| 00-docsify-site | docsify | `npm ci` (root) + `npm run convert` (PDF) | 3 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 01-getting-started | content | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 02-js-basics | content | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 03-terrarium | static | n/a (no build) | 1 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 04-typing-game | static | n/a (no build) | 2 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 05-browser-extension | extension | `npm ci` + webpack build (start and solution) | 3 Playwright (unpacked MV3), +1 live | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 06-space-game | static | n/a (no build) | 12 Playwright | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 07-bank-project | node-api | `npm ci` (api) | `npm test` + 4 Playwright | ESLint + markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 08-code-editor | content | n/a | n/a | markdown | offline | ✅ | ✅ GitHub, ✅ act |
| 09-chat-project | python | pip install | 8 pytest + 2 Playwright (+1 live) | markdown | offline | ✅ | ✅ GitHub, ✅ act |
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
| `curriculum-build-validation.yml` | Added upstream in [#1982](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1982) while this branch was open. On PRs that touch quiz-app, memory-game or the extension, it rebuilds each production bundle and checks the output with `.github/tests/build-output.test.mjs` | setup-node v7.1.0 → v7.2.0 and Node 22.23.5 → 26, to match the other workflows and the `engines` fields | `contents: read` (unchanged) | **Fixed.** All 10 upstream runs on 2026-12-09 failed, including #1982's own: the starter extension's `src/index.js` holds only comments for learners, so webpack emits an empty `dist/main.js` and the non-empty check failed. The starter row now sets `allow-empty`, which still requires the build to regenerate the file. It overlaps with Lesson CI, which also builds and browser-tests these units. |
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
| axios (extension) | ^1.15.0 | removed (first round: ^1.22.0). The extension now uses the built-in `fetch`. | 1.22.0 | npm |
| vue (quiz-app) | ^3.4.29 (lock 3.4.38) | ^3.5.47 | 3.5.47 | npm |
| vue-router | ^4.3.3 | ^5.6.1 | 5.6.1 | npm |
| vite | ^6.4.2 | ^8.4.2 | 8.4.2 | npm |
| @vitejs/plugin-vue | ^5.2.4 | ^6.1.1 | 6.1.1 | npm |
| eslint-plugin-vue | ^9.23.0 | ^10.13.0 | 10.13.0 | npm |
| next (memory-game) | 16.2.3 | 16.5.1 | 16.5.1 | npm |
| react / react-dom | 19.1.0 | 19.3.1 | 19.3.1 | npm |
| eslint-config-next | 15.5.2 | 16.5.1 | 16.5.1 | npm |
| tailwindcss / @tailwindcss/postcss | ^4 (4.1.12) | ^4.3.5 | 4.3.5 | npm |
| docsify (CDN, root site) | unversioned `cdn.jsdelivr.net/npm/docsify/lib/docsify.min.js`. In docsify 5.x, `lib/` holds a legacy 4.13.1 build, so the site ran docsify 4 code | `docsify@5.1.0/dist/docsify.min.js`, pinned with SRI (first round pinned 4.13.1) | 5.1.0 | npm `docsify` dist-tags and the 5.1.0 tarball, 2026-12-09 |
| docsify-themeable (CDN) | `docsify-themeable@0` (floating) | pinned 0.9.0 with SRI | 0.9.0 | npm |
| docsify-to-pdf (root devDependency) | 0.0.5 | removed: replaced by `scripts/build-pdf.mjs` | 0.0.5, last published 2020-04-03 (unmaintained) | npm |
| marked (root, PDF) | — | ^18.4.1 | 18.4.1 | npm |
| playwright (root, PDF) | — | 1.65.2 (exact, same as `tests/`, so both use Chromium revision 1255) | 1.65.2 | npm |
| Font Awesome (CDN) | 5.15.4, 6.4.2, 6.5.1, 6.6.0 | 6.4.2, 6.5.1, 6.6.0, all with SRI | 7.3.1 (major; maintainer decision) | npm `@fortawesome/fontawesome-free` |
| lite-server (bank READMEs) | 2.6.1 | 2.6.1 | 2.6.1, last release 2020 | npm |

### Python packages, AI model and actions

| Component | Was | Now | Latest available | Source |
|---|---|---|---|---|
| openai / fastapi / uvicorn / python-dotenv | unpinned in READMEs | READMEs unchanged; CI pins 3.66.0 / 0.166.0 / 0.56.0 / 1.2.4 | same | PyPI |
| langchain / langchain-openai / requests | unpinned | CI pins 1.5.3 / 1.8.8 / 2.34.2 | same | PyPI |
| AI endpoint and model (9, 10) | `https://models.github.ai/inference`, `openai/gpt-4o-mini`, `GITHUB_TOKEN` | `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`. The READMEs show Microsoft Foundry (`https://<resource>.services.ai.azure.com/openai/v1/`, `gpt-5-mini`) and Ollama (`http://localhost:11434/v1/`, `gemma4:e4b`) | GitHub Models fully retired on 2026-07-30 | GitHub changelog, 2026-07-01; Foundry `/openai/v1` endpoint and `gpt-5-mini`: langchain-ai/langchain-azure `libs/azure-ai/README.md`; `gemma4`: ollama/ollama `README.md`, and `gemma4:e4b` in its `integration/reg_release_test.go` (all read 2026-12-09) |
| Carbon data API (5) | CO2 Signal `https://api.co2signal.com/v1/latest` (DNS no longer resolves) | Carbon Intensity API `https://api.carbonintensity.org.uk/regional/postcode/{outward}`: free, no key, CORS (`access-control-allow-origin: *`), CC BY 4.0. Example area `SW1A` | Electricity Maps, the CO2 Signal successor, needs a paid plan or a 14-day trial | docs.carbonintensity.org.uk (carbon-intensity/api-definitions), read 2026-12-09; live responses from a GitHub runner on 2026-12-09 |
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
| `index.html` + `docs/` (docsify site) | root `npm ci`: ❌ EINTEGRITY → ✅ | lessons PDF: `npm run convert` ✅ (24 lessons, 449 pages) | ✅ | 3/3 ✅ | ❌ → ✅. A Google Fonts `<link>` before `<!DOCTYPE>` forced quirks mode. An HTML tag inside the config `<script>` stopped `window.$docsify` (name, navbar, aliases) from running. All 18 non-English navbar links opened the 404 page. docsify was unpinned (now 5.1.0 `dist/` with SRI). The PDF tool was replaced (root npm audit 17 → 0). |
| `3-terrarium/solution` | n/a | n/a | ✅ | 1/1 ✅ (plants load, drag into jar) | ✅ → ✅. SRI added to Font Awesome. README: Windows alternative to `touch`. |
| `4-typing-game/solution` | n/a | n/a | ✅ | 2/2 ✅ (play twice, wrong-letter message) | ❌ → ✅. Duplicated `<body>`/`<h1>` and `...existing code...` placeholders; the input stayed disabled after the first game. |
| `5-browser-extension/start` | `npm ci` ✅ | webpack ✅ | ✅ | 1/1 ✅ (loads unpacked, popup renders) | ✅ → ✅. npm audit 9 → 0. |
| `5-browser-extension/solution` | `npm ci` ✅ | webpack ✅ | ✅ | 2/2 ✅ (popup renders and shows carbon data from a mocked API; friendly message when the API rejects the postcode) + 1 `@live` test against the real API | ❌ → ✅. `calculateColor is not defined` in the strict-mode bundle, so submitting did nothing. npm audit 8 → 0. The CO2 Signal API it called no longer exists: it now uses the free Carbon Intensity API, `fetch` instead of axios, and `host_permissions` for that host only instead of `<all_urls>`. The API docs give `SW1` as an example, but the live API rejects it (400 "No postcode match can be found."); the lessons use `SW1A`, which works. |
| `6-space-game/2-drawing-to-canvas/solution` | n/a | n/a | ✅ | ✅ (hero and enemies drawn) | ❌ → ✅. `<script src="app.js">` was missing, so the canvas stayed blank. The star used a font that never rendered. |
| `6-space-game/{3,4,5,6}-*/solution` and all `your-work` starters | n/a | n/a | ✅ | 10/10 ✅ (render, arrow keys move the hero, game end and restart) | ✅ → ✅. |
| `6-space-game/solution` (enhanced) | n/a | n/a | ✅ | 1/1 ✅ (starts, responds to keys, pauses) | ❌ → ✅. A wrong SRI hash blocked Font Awesome; manifest and 3 mp3 files returned 404; `<style>` was outside `<head>`. |
| `7-bank-project/api` | `npm ci`: ❌ (lockfile was invalid JSON) → ✅ | n/a | ✅ | `npm test` ✅; API register, login, transaction ✅; CORS ✅ | ❌ → ✅. Express 5, ESLint 10 flat config, npm audit 5 → 0. `prettier --check` still reports pre-existing style differences. |
| `7-bank-project/solution` (frontend) | n/a | n/a | ✅ | 2/2 ✅ (register, log in, dashboard and a transaction, all checked in the API; the sample `test` account logs in; unknown users get the API's error) | ❌ → ✅. A fresh browser threw `Cannot read properties of null (reading 'find')` on registration. The local Font Awesome path was a 404 (now cdnjs with SRI). Second round: the solution stored every account in `localStorage` instead of calling the API that lessons 2–4 build against. It now calls the API. The forms were wired twice, so each submit sent two requests. The invisible Font Awesome Pro `fa-squirrel` icon was removed. |
| `9-chat-project/solution/backend/python` | pip ✅ | n/a | `python api.py`: ❌ exit 3 → ✅ | 8 pytest ✅ (LLM mocked by a local fake server) | ❌ → ✅. `uvicorn.run(app, reload=True)` exits; `.env` was never loaded. Second round: the retired GitHub Models endpoint was replaced by `LLM_*` settings, and optional sampling parameters are sent only when set (reasoning models reject them). |
| `9-chat-project/solution/frontend` | n/a | n/a | ✅ | 2/2 ✅ (send message, reply shown; Enter; empty rejected) | ❌ → ✅. `BASE_URL` was one contributor's Codespace URL with a trailing slash. A missing manifest returned 404. |
| `10-ai-framework-project/code/python` | pip ✅ | n/a | ✅ against the fake server | 3 pytest ✅ (`app.py`, `app-chat.py`, `app-tools.py`) | ❌ → ✅. The hard-coded GitHub Models endpoint is retired, so it failed for learners. The scripts now read `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL`. |
| `quiz-app` | `npm ci`: ❌ ERESOLVE → ✅ | `vite build` ✅ (warning: chunk larger than 500 kB) | ✅ | 7/7 ✅ (data valid, quiz completed, deep link, fr-FR / zh-CN / pt-BR, fallback) | ❌ 3/7 → ✅ 7/7. zh-CN browsers and unsupported locales got an empty quiz list. Quiz 33 Q2 had no correct answer in el, id and it. `fa.json` was invalid JSON. npm audit 16 → 0. The quiz data moved from `src/assets/translations/` to `src/assets/locales/` so "clone without translations" commands keep it. |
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
| `9-chat-project`, `10-ai-framework-project`: `export LLM_…=…` | Bash-only | **Fixed**: PowerShell (`$env:LLM_…`) shown next to each, and a `.env` file option |
| `9-chat-project`, `10-ai-framework-project`: `python -m venv` | On many macOS and Linux systems the command is `python3` | **Open issue 5** |
| `tests/README.md` | Uses only cross-platform commands, and notes `${PWD}` for PowerShell | — |

CI runs on `ubuntu-latest` only. A Windows and macOS matrix for the setup-heavy lessons (9, 10, 7 API) is recommended in the open issues but wasn't added: it would triple their runtime and I couldn't validate it locally.

## Security

### npm audit (total, low / moderate / high / critical)

| Package | Before | After | Notes |
|---|---|---|---|
| root (PDF tooling) | 17 (1 / 5 / 11 / 0) | **0** | Every finding came from docsify-to-pdf 0.0.5 (Puppeteer 1.x) and its docsify-cli 4.4.4 and docsify 4 dependencies, and `npm audit fix` made it worse. docsify-to-pdf was replaced by `scripts/build-pdf.mjs` (marked + Playwright). |
| `5-browser-extension/start` | 9 (0 / 3 / 5 / 1) | **0** | |
| `5-browser-extension/solution` | 8 (0 / 2 / 5 / 1) | **0** | |
| `7-bank-project/api` | 5 (0 / 5 / 0 / 0) | **0** | |
| `quiz-app` | 16 (0 / 7 / 8 / 1) | **0** | |
| `memory-game` | 18 (0 / 9 / 6 / 3) | **0** | including a critical finding in next |
| `tests` (new) | — | **0** | The second-round audit found 6 (4 / 1 / 1 / 0): the `cdn-docsify-4.13.1` alias pulled in marked 1.2.9 (three ReDoS advisories, e.g. [GHSA-4r62-v4vq-hr96](https://github.com/advisories/GHSA-4r62-v4vq-hr96)), and markdownlint-cli2 pulled in katex 0.16.47 ([GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7), fixed in 0.18.2). The site and alias moved to docsify 5.1.0 (marked 18), and an npm `overrides` entry pins katex 0.19.1 until micromark-extension-math allows it. |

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
- The browser extension's `host_permissions` went from `<all_urls>` to `https://api.carbonintensity.org.uk/*` only.

### Subresource Integrity

Every pinned CDN `<link>`/`<script>` in English HTML now has `integrity` and `crossorigin`.

The docsify site loads `docsify@5.1.0/dist/docsify.min.js`. The package's `lib/docsify.min.js` reports version 4.13.1: it is a legacy v4 build that still bundles the old marked, so pinning 5.1.0 with the `lib/` path would satisfy `npm audit` without removing the vulnerable code. Screenshots of the home page and a lesson with 4.13.1 and 5.1.0 match, except that docsify 5 no longer hides the first line of content under the navbar. Google Fonts CSS is left without SRI on purpose: it differs per browser, so no fixed hash can match. No retired libraries are loaded from CDNs.

## Dead links found

English files only. Local links (file to file): **0 broken**, checked with lychee 0.24.2 `--offline` with `--include-fragments` on the docs.

| Link | Where | Status |
|---|---|---|
| `/translations/<lang>/README` (18 navbar entries) | `docs/_navbar.md` | **Fixed**: every non-English entry opened the docsify 404 page |
| `https://github.com/marketplace/models/azure-openai/gpt-4o-mini/playground` | `9-chat-project/README.md` lines 27, 133 | 404 (GitHub Models retired). **Fixed**: replaced by Microsoft Foundry and Ollama setup |
| `https://models.github.ai/inference` | 9-chat README (×6), `llm.py`; 10-ai README (×10), `app.py`, `app-chat.py`, `app-tools.py` | Service retired on 2026-07-30; DNS doesn't resolve. **Fixed**: replaced by `LLM_BASE_URL` |
| `https://api.co2signal.com/v1/latest` | `5-browser-extension/2-forms-browsers-local-storage/README.md` lines 412, 420; `solution/src/index.js` line 37 | DNS doesn't resolve. Its successor, Electricity Maps, needs a paid plan or a 14-day trial. **Fixed**: replaced by the free Carbon Intensity API |
| `https://channel9.msdn.com/Series/Beginners-Series-to-JavaScript/`, `…/Beginners-Series-to-Nodejs/` | `README.md` lines 202, 206 | Retired domain. The JavaScript series is at learn.microsoft.com/shows/beginners-series-to-javascript/ |
| `https://open.vscode.dev/microsoft/Web-Dev-For-Beginners` | `README.md` line 56 (Open in VS Code badge, issue #1587) | No DNS record from a GitHub runner. **Fixed**: `https://vscode.dev/github/microsoft/Web-Dev-For-Beginners` (HTTP 200) |
| `https://docs.kde.org/trunk5/en/konsole/konsole/index.html` | lesson 1-1 line 668 | 404. **Fixed**: `docs.kde.org/stable_kf6/…` (200; `stable5` is also 404) |
| `https://support.microsoft.com/windows/complete-guide-to-narrator-…/?WT.mc_id=…` | lesson 1-3 line 78 | 404 because of the `/` before `?`. **Fixed**: slash removed (200) |
| `https://codepen.com` | `7-bank-project/2-forms/README.md` line 956 | 404. **Fixed**: `https://codepen.io` |
| `https://www.nomensa.com/blog/2017/how-structure-headings-web-accessibility` | `7-bank-project/3-data/README.md` line 654 | 404 after Nomensa's rebrand. **Fixed**: WebAIM's semantic structure guide (200) |
| `http://numbersapi.com/`, `https://quotable.io/` | lesson 5-2 assignment | Numbers API returns 404 on every path; Quotable's certificate expired. **Fixed**: Useless Facts API and DummyJSON Quotes, both free and key-less (JSON 200) |
| `https://docs.carbonintensity.org.uk/` | lesson 5 (5 files), `tests/` | Timed out or reset in three runner checks on 2026-12-09. **Fixed**: the official docs build on GitHub Pages, `https://carbon-intensity.github.io/api-definitions/` (200) |
| `https://aka.ms/iot-beginners` | `README.md` "Other courses" block | The short link falls through to Bing. Not edited: the block is generated by co-op-translator. The aka.ms owner should point it at `https://github.com/microsoft/IoT-For-Beginners` |
| `…/stargazers/`, `…/watchers/` | `README.md` badges | 404 for signed-out visitors, with or without the slash. GitHub behaviour; left as is |
| `docs.microsoft.com/...` (21 links in 16 files) | lessons 1, 2, 3, 5, 6, 7; README, AGENTS, SECURITY | Old domain that redirects to learn.microsoft.com; not broken, but worth updating |

The same lychee command as `links.yml` was then run from a GitHub runner against this branch (English files only): 1,007 links, 29 errors. The table above covers every error except sites that answer 403 to automated clients (codepen.io, stackoverflow.com, npmjs.com, researchgate.net, portal.azure.com), which work in a browser, and `localhost` examples. Run `links.yml` once by hand after merging (Actions → Links → Run workflow).

## Open issues needing a maintainer decision

Ranked by learner impact.

| # | Issue | Impact | Recommendation |
|---|---|---|---|
| 1 | **Lessons 9 and 10 need a model provider.** Microsoft Foundry needs an Azure subscription and a model deployment. Ollama is free but runs the model on the learner's machine (`gemma4:e4b` is a multi-GB download). | Some learners can't use either option easily. | Keep both paths. Consider a short note on model size and hardware for Ollama. To enable the weekly live LLM check, add `secrets.LLM_API_KEY` and `vars.LLM_BASE_URL` / `vars.LLM_MODEL`. |
| 2 | **The Carbon Intensity API covers Great Britain only** (not Northern Ireland). It is the only free, key-less carbon API found. Electricity Maps, the CO2 Signal successor, needs a paid plan or a 14-day trial. Its docs also list `SW1` as an example, which the live API rejects. | Learners outside Great Britain see data for a UK postcode area, not their own region. The lesson says so. | Accept for now. Optionally add a challenge that adapts the extension to a regional API the learner has access to. |
| 3 | **Incomplete READMEs.** `10-ai-framework-project/solution/README.md` is empty. The `6-space-game/solution/README.md` is a placeholder. `memory-game/README.md` is the create-next-app boilerplate (no lesson link or Node version). The typing-game README file names don't match the code. | Learners lack guidance. | Write the missing content. |
| 4 | **The published PDF is from 2021.** `pdf/readme.pdf` (27.9 MB) was last regenerated on 2021-11-24 (`d91c4952`), and the README links to it. It wasn't regenerated here because remote images can't load in the sandbox. | Readers of the PDF get 2021 lessons. | Run `npm run convert` on a machine with internet access and commit the result, or publish the PDF as a release asset instead of committing a 28 MB file. |
| 5 | **Python setup docs.** The required Python version isn't stated, and `python` is `python3` on many macOS and Linux systems. | Setup friction. | State "Python 3.12 or newer" (CI uses 3.15) and show `python3`. Consider a `windows-latest` / `macos-latest` matrix for lessons 7 API, 9 and 10. |
| 6 | **Bank solution leftovers.** The theme button (`#themeToggle`) has no handler, so the theme only follows `prefers-color-scheme`. `#account-info` is never filled. The Amount header shows a rupee icon (`fa-indian-rupee-sign`) while the sample account uses `$`. | Cosmetic, but a button that does nothing confuses learners. | Wire up or remove the toggle, fill or remove `#account-info`, and use a neutral icon. |
| 7 | **Major upgrade available:** Font Awesome 7.3.1 (lessons use 6.x). docsify moved to 5.1.0 in the security round. | None today; class names change. | Upgrade in a dedicated PR with screenshots. |
| 8 | **quiz-app details.** `fa.json` (Persian) is valid now but not wired into `locales/index.js`, which needs an RTL decision. All 15 locales are bundled eagerly (chunk warning). The `?loc=` query parameter is read but unused, and a `console.log` is left in. | Minor. | Wire up `fa` with `dir="rtl"`, lazy-load the locales, and remove the dead code. |
| 9 | **memory-game.** `next dev` 16.5 writes `memory-game/AGENTS.md`. `next build` warns about the inferred workspace root (the root `package-lock.json`). ESLint 10 is blocked by eslint-plugin-react, -import and -jsx-a11y peer ranges. | Minor; an unexpected file appears for learners. | Set `turbopack.root`, then gitignore or commit the generated file. Revisit ESLint 10 when the plugins support it. |
| 10 | **Old link domains:** channel9 (2) and docs.microsoft.com (21). | Two dead links; the rest redirect. | Update them to learn.microsoft.com. |
| 11 | **The co-op-translator README template still uses the unanchored `'!translations'` pattern** (Azure/co-op-translator `src/co_op_translator/templates/languages_table.md`, checked 2026-12-09). Since the quiz data moved to `locales/`, it only skips translated READMEs, which is the intent. | None now. | Optionally anchor the pattern upstream (`'!/translations/' '!/translated_images/'`) to match this README. |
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

## Second round: top risks

After the first report, the five highest-risk open issues were fixed on the same branch.

| Risk | What changed | Checked by |
|---|---|---|
| GitHub Models, used by lessons 9 and 10, was retired on 2026-07-30 | `llm.py` and the three lesson 10 scripts read `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL` and fail with a clear message when one is missing. Lesson 9's `call_llm` sends `temperature`, `max_tokens` and `top_p` only when set, because reasoning models reject them. The READMEs replace the token and playground steps with Microsoft Foundry and Ollama setup, for bash and PowerShell. The root `.gitignore` ignores `.env`. | 11 pytest tests with a local fake OpenAI server; 4 live tests on weekly and manual runs |
| The CO2 Signal API used by lesson 5 no longer exists | The extension calls the free [Carbon Intensity API](https://carbon-intensity.github.io/api-definitions/) with `fetch`, so there's no API key and no axios. The popup asks for one UK postcode area, saved as `regionName`. `host_permissions` covers only that host. Lessons 1–3 and the overview, start and solution READMEs match the code, and the two popup screenshots were regenerated. | 2 mocked browser tests, plus an `@live` test against the real API on weekly and manual runs. The first live run failed: the docs' example `SW1` is rejected by the live API. A probe from a GitHub runner showed `SW1A`, `RG41`, `TF8` and 19 other areas work, while `SW1` and Northern Ireland's `BT1` don't, so the lessons switched to `SW1A` and the mock uses a real response |
| "Clone without translations" skipped the quiz data | `quiz-app/src/assets/translations/` was renamed to `locales/`, so both the anchored and the translator's unanchored patterns keep it. The CI path exception for the old folder was removed. | A sparse clone with `'/*' '!translations' '!translated_images'` keeps all 17 quiz data files, and quiz-app builds in it; quiz-app spec 7/7 |
| The bank solution didn't match lessons 2–4 | The solution calls the bank API again, as the lessons teach, and keeps only `savedAccount` in `localStorage`. The login and register forms were wired twice, so each submit sent two requests; now it's once. The invisible Pro icon was removed. | Bank spec 4/4: data reaches the API, the sample `test` account logs in, unknown users see the API's error |
| Root PDF tooling had 17 npm audit findings | `docsify-to-pdf` and `docsifytopdf.js` were replaced by `scripts/build-pdf.mjs` (marked + Playwright), with the same `npm run convert` command. Lesson CI builds the PDF in the docsify job. | Root `npm audit`: 0. Local run: 24 lessons, 449 pages, 57 embedded images |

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
| `0aa2734b` ci(daily-repo-status) | remove the broken daily reporting workflow and its source |
| `5890587b` fix(9-chat-project) | Microsoft Foundry or Ollama instead of GitHub Models |
| `5e6cfba2` fix(10-ai-framework-project) | `LLM_*` settings |
| `1a1d7b6c` fix(5-browser-extension) | Carbon Intensity API |
| `8401e8c5` ci(tests) | `@live` browser tests on weekly and manual runs |
| `682af5cc` fix(quiz-app) | quiz data in `locales/` |
| `6b61167b` fix(7-bank-project) | solution uses the bank API |
| `d37ddec2` chore(root) | PDF script replaces docsify-to-pdf |
| `31a8fc33` docs | report update for the second round |
| `04f9b8c6` fix(5-browser-extension) | `SW1A`, an area the live API accepts |
| `c9d339b6` docs | final run and SW1A finding |
| `eab976ff` merge | microsoft/main (#1982) |
| `1eb3bfc4` ci(curriculum-build-validation) | allow the empty starter bundle, Node 26 |
| `141460f1` docs | curriculum build validation fix |
| (security round) fix(docsify-site) | docsify 5.1.0 `dist/` build and a katex override clear the `tests/` audit |
| (security round) fix(docs) | dead English links from the runner link check, including the VS Code badge (#1587) |
