# Working on Web Development for Beginners

Start with the [course index](./README.md) and [contribution guidelines](./CONTRIBUTING.md). The 24 core lessons are ordered in the [sidebar](./docs/_sidebar.md). The code editor, AI projects, quiz app and memory game have their own entry points. Each project is independent: a root `npm ci` installs the PDF tools, not every sample.

## Edit the source learners use

- Work on a branch. Read the lesson, its assignment and the corresponding starter and solution before changing instructions. Keep commands, file names, code samples and what the learner sees in sync.
- Keep HTML, CSS and JavaScript lessons framework-free. A `your-work/` folder may be intentionally incomplete; do not replace it with the solution. Keep test tools in [`tests/`](./tests/README.md).
- Edit the English source, **not** generated `translations/`, `translation/`, `translated_images/` or marked Co-op Translator blocks. Quiz data is different: [`quiz-app/src/assets/locales/`](../../quiz-app/src/assets/locales) contains application inputs and must remain available in an English-only checkout.
- Use relative links to the actual lesson README or asset (respect case). Give images alt text. Check a fenced example in its intended context; if it belongs inside a function or class, say so.
- Never commit credentials. Use the [local echo server](./10-ai-framework-project/solution/README.md#practice-without-a-model) for practice and tests; live calls are opt-in. Do not expose a learner's credential-backed development server publicly.

## Run the relevant project

Use the Node major in [the dev container](../../.devcontainer/devcontainer.json) and run `npm ci` in the project that owns the lockfile. Do not delete lockfiles to repair an install. See the linked instructions for prerequisites and first-run steps.

| Project | Where to start |
| --- | --- |
| Docsify site | Serve the repository root, not `docs/`. For example, run `python -m http.server 3000 --bind 127.0.0.1` and open `http://127.0.0.1:3000/`. |
| Terrarium and typing game | Open the solution's `index.html` with a static server such as VS Code Live Server. No package install or build. |
| Space Game | In [`6-space-game/solution`](./6-space-game/solution/README.md), run `npm start`. The individual lessons also have their own starter and solution folders. |
| Browser extension | In [`5-browser-extension/solution`](./5-browser-extension/solution/README.md), run `npm ci` and `npm run build`. Load `dist/` unpacked in developer mode. Build `start/` separately when checking the starter. |
| Bank | Start the [API](./7-bank-project/api/README.md) and serve the [frontend](./7-bank-project/solution/README.md) in a second terminal. Run `npm test` in `7-bank-project/api`. |
| Quiz and memory game | In [`quiz-app`](./quiz-app/README.md) or [`memory-game`](./memory-game/README.md), run `npm ci`, then `npm run dev`. Both have a production build (`npm run build`). |
| AI projects | Use the [chat backend and frontend](./9-chat-project/solution/README.md) or the [AI framework solution](./10-ai-framework-project/solution/README.md). Set `LLM_BASE_URL`, `LLM_MODEL` and `LLM_API_KEY` only for the chosen provider. |

## Before opening a pull request

Follow [the local test instructions](./tests/README.md) for the affected unit. [`tests/lessons.json`](../../tests/lessons.json) defines which files trigger each lesson and which checks apply. Content-only lessons get Markdown lint and local link checks; runnable units also get the applicable build and tests. Use the existing spec for the unit when changing behavior.

For a new lesson, update its course links, the test manifest and workflow filters as described in [Add a test for a new lesson](./tests/README.md#add-a-test-for-a-new-lesson). The [weekly link check](../../.github/workflows/links.yml) also visits external sites; a blocked request is not proof a page was removed. Record learner-visible changes in the [changelog](./CHANGELOG.md). Describe what changed and what you verified in the PR.

When refreshing the published course PDF, run `npm run convert` from the root after installing its dependencies and Playwright Chromium. Commit `pdf/readme.pdf` with the corresponding lesson changes. The generator fails on a missing illustration; linked video thumbnails are printed as video links. Describe what changed and what you verified in the PR.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->