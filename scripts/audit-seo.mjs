import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.vitepress' || e.name === 'public') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

const files = walk(DOCS);
const titles = new Map();
const descs = new Map();
const errors = [];

for (const f of files) {
  const rel = path.relative(DOCS, f).replace(/\\/g, '/');
  if (rel === '404.md') continue;
  const txt = fs.readFileSync(f, 'utf8');
  const fmMatch = txt.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) {
    errors.push(`Missing frontmatter: ${rel}`);
    continue;
  }
  const fm = fmMatch[1];
  const t = fm.match(/^title:\s*(.+)$/m)?.[1]?.trim();
  const d = fm.match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (!t) errors.push(`Missing title: ${rel}`);
  if (!d) errors.push(`Missing description: ${rel}`);
  if (t) {
    if (titles.has(t)) errors.push(`Duplicate title "${t}" in ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }
  if (d) {
    if (descs.has(d)) errors.push(`Duplicate description in ${rel} and ${descs.get(d)}`);
    descs.set(d, rel);
  }
  const body = txt.slice(fmMatch[0].length);
  if (!rel.endsWith('index.md') || rel !== 'index.md') {
    if (!/^#\s+.+/m.test(body)) {
      errors.push(`Missing H1 heading in ${rel}`);
    }
  }
}

console.log(`SEO Audit: checked ${files.length} markdown files, errors=${errors.length}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
