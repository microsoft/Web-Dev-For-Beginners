// Writes the per-lesson pass/fail table for the "CI summary" job.
//
//   node tests/ci/summary.mjs <results-dir>
//
// Each lesson job uploads <results-dir>/<lesson>.json (see _lesson-ci.yml).
// MATRIX is the list of lessons that were meant to run. Exits 1 if any lesson
// failed or did not report, so this job can be the one required status check.
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] ?? 'ci-results';
const matrix = JSON.parse(process.env.MATRIX || '[]');
const icon = { success: '✅', failure: '❌', cancelled: '⚪', skipped: '—', '': '—' };
const columns = [
  ['markdown', 'Markdown'],
  ['links', 'Links'],
  ['install', 'Install'],
  ['lint', 'Lint'],
  ['build', 'Build'],
  ['unit', 'Unit tests'],
  ['e2e', 'Browser tests'],
  ['live', 'Live services'],
];

const lines = ['## Lesson CI', ''];
let failed = 0;

if (process.env.CHANGES_RESULT && process.env.CHANGES_RESULT !== 'success') {
  lines.push(`❌ Picking the lessons to run failed (${process.env.CHANGES_RESULT}).`);
  failed++;
} else if (matrix.length === 0) {
  lines.push('No lesson changed, so no lesson ran.');
} else {
  lines.push(`| Lesson | Type | ${columns.map(([, title]) => title).join(' | ')} | Result |`);
  lines.push(`|---|---|${columns.map(() => ':-:').join('|')}|:-:|`);
  for (const { lesson, type } of matrix) {
    const file = path.join(dir, `${lesson}.json`);
    if (!fs.existsSync(file)) {
      lines.push(`| ${lesson} | ${type} | ${columns.map(() => '?').join(' | ')} | ❌ no result |`);
      failed++;
      continue;
    }
    const result = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (result.result !== 'success') failed++;
    const cells = columns.map(([key]) => icon[result.steps?.[key] ?? ''] ?? result.steps[key]);
    lines.push(`| ${lesson} | ${type} | ${cells.join(' | ')} | ${icon[result.result] ?? ''} ${result.result} |`);
  }
  lines.push('', `${matrix.length - failed} of ${matrix.length} lessons passed. "—" means the step does not apply to that lesson.`);
}

for (const [label, result] of [['Native backends', process.env.NATIVE_RESULT], ['Course dev container', process.env.CONTAINER_RESULT]]) {
  if (!result || result === 'skipped') continue;
  lines.push('', `${label}: ${result}`);
  if (result !== 'success') failed++;
}

const text = `${lines.join('\n')}\n`;
process.stdout.write(text);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
process.exit(failed ? 1 : 0);
