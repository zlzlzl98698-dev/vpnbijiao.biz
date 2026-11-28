import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const PUB = path.join(DOCS, 'public');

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

function routeExists(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DOCS, 'index.md'));
  const rel = clean.replace(/^\/+/, '').replace(/\/+$/, '');
  if (fs.existsSync(path.join(PUB, rel))) return true;
  if (fs.existsSync(path.join(DOCS, rel + '.md'))) return true;
  if (fs.existsSync(path.join(DOCS, rel, 'index.md'))) return true;
  return false;
}

const files = walk(DOCS);
const broken = [];

for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/\]\((\/[^)\s]+)\)/g)) {
    const target = m[1];
    if (!routeExists(target)) {
      broken.push({ file: path.relative(ROOT, f), target });
    }
  }
}

console.log(`Internal Link Audit: checked ${files.length} pages, broken=${broken.length}`);
if (broken.length) {
  console.error(broken);
  process.exit(1);
}
