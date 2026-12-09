// Builds one PDF of the lessons listed in docs/_sidebar.md, in sidebar order.
//
//   npm ci
//   npx playwright install chromium
//   npm run convert                      # writes pdf/readme.pdf
//   npm run convert -- --out my.pdf      # or any other path
//
// Mermaid diagrams stay as code blocks, as on the docsify site.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { marked } from 'marked';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sidebarFile = path.join(root, 'docs', '_sidebar.md');
const repoUrl = 'https://github.com/microsoft/Web-Dev-For-Beginners/blob/main/';

const outIndex = process.argv.indexOf('--out');
const outArg = outIndex > -1 ? process.argv[outIndex + 1] : path.join(root, 'pdf', 'readme.pdf');
if (!outArg) {
  console.error('usage: npm run convert -- [--out <file.pdf>]');
  process.exit(2);
}
const out = path.resolve(outArg);

// "- Section" lines start a group; "  - [n](../path/README.md)" lines are lessons.
async function readSidebar() {
  const lessons = [];
  let section = '';
  for (const line of (await fs.readFile(sidebarFile, 'utf8')).split(/\r?\n/)) {
    const link = line.match(/^\s+-\s+\[[^\]]*\]\(([^)]+\.md)\)/);
    const heading = line.match(/^-\s+(.+?)\s*$/);
    if (link) lessons.push({ section, file: path.resolve(path.dirname(sidebarFile), link[1]) });
    else if (heading) section = heading[1];
  }
  return lessons;
}

const isRelative = (url) => !/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(url);

// Images are embedded from disk; links to other repository files go to GitHub.
function fixUrls(html, file) {
  const dir = path.dirname(file);
  return html.replace(/\b(src|href)="([^"]+)"/g, (match, attr, url) => {
    if (!isRelative(url)) return match;
    const [filePart, hash] = url.split('#');
    const target = path.resolve(dir, decodeURI(filePart));
    if (attr === 'src') return `src="${pathToFileURL(target).href}"`;
    const fromRoot = path.relative(root, target).split(path.sep).join('/');
    return `href="${repoUrl}${encodeURI(fromRoot)}${hash ? `#${hash}` : ''}"`;
  });
}

const css = `
  body { font: 11pt/1.5 system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #1f2328; }
  .cover { break-after: page; text-align: center; padding-top: 35vh; }
  .lesson { break-before: page; }
  .section { color: #59636e; font-size: 10pt; text-transform: uppercase; letter-spacing: .05em; }
  img { max-width: 100%; height: auto; }
  pre { white-space: pre-wrap; word-break: break-word; background: #f6f8fa; padding: .75em; border-radius: 6px; font-size: 9pt; }
  code { font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace; }
  table { border-collapse: collapse; }
  th, td { border: 1px solid #d1d9e0; padding: .3em .6em; }
  blockquote { border-left: 4px solid #d1d9e0; margin-left: 0; padding-left: 1em; color: #59636e; }
`;

async function main() {
  const lessons = await readSidebar();
  if (lessons.length === 0) throw new Error(`No lessons found in ${sidebarFile}`);

  const parts = [];
  for (const { section, file } of lessons) {
    const markdown = await fs.readFile(file, 'utf8');
    const html = fixUrls(marked.parse(markdown), file);
    // In print, label the video link instead of downloading its remote thumbnail.
    const printable = html.replace(/(<a href="https:\/\/(?:www\.)?youtube\.com\/watch\?[^"]+"[^>]*>)<img src="https:\/\/img\.youtube\.com\/[^"]+" alt="([^"]*)">(<\/a>)/g, '$1Watch: $2$3');
    parts.push(`<section class="lesson"><p class="section">${section}</p>${printable}</section>`);
  }
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Web Development for Beginners</title>
<style>${css}</style></head><body>
<div class="cover"><h1>Web Development for Beginners</h1><p>A curriculum by Microsoft Cloud Advocates</p></div>
${parts.join('\n')}
</body></html>`;

  // Load from a file so the browser may read the lesson images from disk.
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'wdfb-pdf-'));
  const browser = await chromium.launch();
  try {
    const htmlFile = path.join(tmp, 'lessons.html');
    await fs.writeFile(htmlFile, html);
    const page = await browser.newPage();
    await page.goto(pathToFileURL(htmlFile).href, { waitUntil: 'load', timeout: 120_000 });
    const missing = await page.locator('img').evaluateAll(images =>
      images.filter(image => !image.complete || !image.naturalWidth).map(image => image.src));
    if (missing.length) throw new Error(`PDF images did not load:\n${missing.join('\n')}`);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await page.pdf({
      path: out,
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' },
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate:
        '<div style="font-size:8pt;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    });
  } finally {
    await browser.close();
    await fs.rm(tmp, { recursive: true, force: true });
  }
  console.log(`Wrote ${lessons.length} lessons to ${out}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
