# Changelog

This log highlights changes that affect how learners and contributors use the English course. For the detailed audit, including dependency sources and test results, see the [validation report](./VALIDATION_REPORT.md).

## Unreleased

- Quizzes now download only the selected language and display Persian questions right to left. Refreshing the bank dashboard keeps the account visible. The memory game builds without fetching fonts.
- Refreshed the downloadable PDF of all 24 core lessons. Course CI also saves the PDF it builds. Updated the icon assets, typing-game filenames, Microsoft Learn links and extension test instructions.
- Added a no-account, no-model-download practice path for the AI projects and shell-specific Python setup. Full CI now exercises the backends on Windows and macOS and builds the configured dev container.

- Added an optional weekly study checklist and made the code editor and both AI projects discoverable from the course index. The first five lessons now link directly to their own pre- and post-lesson quizzes.
- Replaced placeholder game instructions, repaired broken Markdown code examples, and aligned the chat setup and troubleshooting guide with the FastAPI solution.
- Updated [contributor instructions for agents](./AGENTS.md) and included contributor Markdown and GitHub templates in the course documentation checks.

## 2026-12-09 — Curriculum validation ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))

- Added per-lesson pull request checks and a weekly full run. The [test guide](./tests/README.md) explains how to run the same checks locally.
- Switched the browser extension to a free, keyless carbon-intensity lookup for Great Britain. The AI labs now support an OpenAI-compatible endpoint, including local Ollama.
- Connected the bank solution to the course API, kept quiz data available in sparse checkouts, and fixed learner-facing game and quiz interactions.
- Replaced the PDF generator, pinned the Docsify site assets and updated dependencies. The [audit results](./VALIDATION_REPORT.md) record the findings at the time of validation.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->