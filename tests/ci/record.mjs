// Saves one lesson's step outcomes for the "CI summary" job.
//
//   node tests/ci/record.mjs <dir>  ->  <dir>/<LESSON>.json
//
// _lesson-ci.yml passes RESULT (job.status) and S_<STEP> (steps.<id>.outcome).
import fs from 'node:fs';
import path from 'node:path';

const env = process.env;
const dir = process.argv[2] ?? 'ci-result';
const steps = Object.fromEntries(
  ['markdown', 'links', 'install', 'lint', 'build', 'unit', 'e2e', 'live'].map((step) => [step, env[`S_${step.toUpperCase()}`] ?? '']),
);
const result = { lesson: env.LESSON, type: env.LESSON_TYPE, result: env.RESULT, steps };

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, `${env.LESSON}.json`), `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result));
