# Changelog

This log highlights changes that affect how learners and contributors use the English course. For the detailed audit, including dependency sources and test results, see the [validation report](./VALIDATION_REPORT.md).

## Unreleased

- Added an optional weekly study checklist and made the code editor and both AI projects discoverable from the course index. The first five lessons now link directly to their own pre- and post-lesson quizzes.
- Replaced placeholder game instructions, repaired broken Markdown code examples, and aligned the chat setup and troubleshooting guide with the FastAPI solution.
- Updated [contributor instructions for agents](./AGENTS.md) and included contributor Markdown and GitHub templates in the course documentation checks.

## 2026-12-09 — Curriculum validation ([#1988](https://github.com/microsoft/Web-Dev-For-Beginners/pull/1988))

- Added per-lesson pull request checks and a weekly full run. The [test guide](./tests/README.md) explains how to run the same checks locally.
- Switched the browser extension to a free, keyless carbon-intensity lookup for Great Britain. The AI labs now support an OpenAI-compatible endpoint, including local Ollama.
- Connected the bank solution to the course API, kept quiz data available in sparse checkouts, and fixed learner-facing game and quiz interactions.
- Replaced the PDF generator, pinned the Docsify site assets and updated dependencies. The [audit results](./VALIDATION_REPORT.md) record the findings at the time of validation.
