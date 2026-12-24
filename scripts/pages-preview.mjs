/*
 * Prepares a copy of dist/ for the GitHub Pages preview at
 * https://zeyaullahkhan.github.io/enn-website/
 *
 * The site is written for the root of its own domain (links like /about/).
 * GitHub Pages serves it from a sub-folder, so this copies dist/ to the
 * given folder and prefixes every root-relative URL with that sub-folder.
 * It also marks the pages noindex so search engines do not index the
 * preview in place of the real domain.
 *
 * Usage: node scripts/pages-preview.mjs <out-dir> [/sub-folder]
 */
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
const base = (process.argv[3] ?? '/enn-website').replace(/\/$/, '');
if (!out) throw new Error('Give the output folder as the first argument.');

for (const name of readdirSync(out)) {
  if (name !== '.git') rmSync(join(out, name), { recursive: true, force: true });
}
cpSync('dist', out, { recursive: true });
writeFileSync(join(out, '.nojekyll'), '');

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return n === '.git' ? [] : statSync(p).isDirectory() ? walk(p) : [p];
  });

/* "/x" but not "//x" and not already prefixed */
const rooted = `/(?!/|${base.slice(1)}/)`;
let pages = 0;
for (const file of walk(out)) {
  if (file.endsWith('.html')) {
    let s = readFileSync(file, 'utf8');
    s = s
      .replace(new RegExp(`\\b(href|src|poster|action|data-full|data-mark)="${rooted}`, 'g'), `$1="${base}/`)
      .replace(/\bsrcset="([^"]*)"/g, (_, v) =>
        `srcset="${v.split(',').map((u) => u.replace(new RegExp(`^(\\s*)${rooted}`), `$1${base}/`)).join(',')}"`,
      )
      .replace(new RegExp(`(content="\\d+;\\s*url=)${rooted}`, 'g'), `$1${base}/`)
      .replace(new RegExp(`url\\(${rooted}`, 'g'), `url(${base}/`)
      .replace('<head>', '<head><meta name="robots" content="noindex">');
    writeFileSync(file, s);
    pages++;
  } else if (file.endsWith('.css')) {
    const s = readFileSync(file, 'utf8');
    writeFileSync(file, s.replace(new RegExp(`url\\((["']?)${rooted}`, 'g'), `url($1${base}/`));
  }
}
console.log(`Prepared ${pages} pages in ${out} for ${base}/`);
