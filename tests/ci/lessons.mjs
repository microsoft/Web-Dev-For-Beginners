// Turns tests/lessons.json into the inputs .github/workflows/lesson-ci.yml needs.
//
//   node tests/ci/lessons.mjs filters  -> dorny/paths-filter YAML, one filter per lesson
//   node tests/ci/lessons.mjs matrix   -> "matrix=<json>" for $GITHUB_OUTPUT
//
// The matrix command reads EVENT_NAME, CHANGED (the paths-filter "changes"
// output) and SELECTED (comma-separated lesson ids from workflow_dispatch).
import fs from 'node:fs';
import path from 'node:path';

const { lessons } = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'lessons.json'), 'utf8'));

// A change to any of these can break every lesson, so it runs them all.
const SHARED = [
  '.github/workflows/_lesson-ci.yml',
  '.github/workflows/lesson-ci.yml',
  'tests/.markdownlint-cli2.jsonc',
  'tests/ci/**',
  'tests/helpers/**',
  'tests/lessons.json',
  'tests/package-lock.json',
  'tests/package.json',
  'tests/playwright.config.ts',
];

function watched(lesson) {
  const files = [...(lesson.watch ?? [`${lesson.path}/**`])];
  if (lesson.spec) files.push(`tests/specs/${lesson.spec}`);
  if (lesson.pytest) {
    files.push(`tests/python/${lesson.pytest}`, 'tests/python/conftest.py', 'tests/python/fake_llm.py', 'tests/python/requirements.txt');
  }
  return [...files, ...SHARED, '!**/translations/**', '!**/translation/**', '!**/translated_images/**'];
}

function matrixEntry(lesson) {
  return {
    lesson: lesson.id,
    path: lesson.path,
    type: lesson.type,
    spec: lesson.spec ?? '',
    pytest: lesson.pytest ?? '',
    packages: (lesson.packages ?? []).join(' '),
    markdown: (lesson.markdown ?? [`${lesson.path}/**/*.md`]).join(' '),
  };
}

function pick() {
  const event = process.env.EVENT_NAME ?? '';
  const selected = (process.env.SELECTED ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const unknown = selected.filter((id) => !lessons.some((l) => l.id === id));
  if (unknown.length) throw new Error(`Unknown lesson id(s): ${unknown.join(', ')}. See tests/lessons.json.`);
  if (selected.length) return lessons.filter((l) => selected.includes(l.id));
  if (event === 'schedule' || event === 'workflow_dispatch') return lessons;
  const changed = JSON.parse(process.env.CHANGED || '[]');
  return lessons.filter((l) => changed.includes(l.id));
}

const command = process.argv[2];
if (command === 'filters') {
  console.log("devcontainer:\n  - '.devcontainer/**'\n  - '.github/workflows/lesson-ci.yml'");
  for (const lesson of lessons) {
    console.log(`${lesson.id}:`);
    for (const file of watched(lesson)) console.log(`  - '${file}'`);
  }
} else if (command === 'matrix') {
  const chosen = pick().map(matrixEntry);
  console.error(`Lessons to run: ${chosen.map((l) => l.lesson).join(', ') || '(none)'}`);
  console.log(`matrix=${JSON.stringify(chosen)}`);
} else {
  console.error('usage: node tests/ci/lessons.mjs filters|matrix');
  process.exit(2);
}
