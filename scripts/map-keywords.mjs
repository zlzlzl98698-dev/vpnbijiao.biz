import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const db = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'keyword-database.json'), 'utf8'));
const DOCS = path.join(ROOT, 'docs');

let unmapped = 0;
for (const item of db.items) {
  const rel = item.targetUrl.replace(/^\/+/, '').replace(/\/+$/, '');
  const exists = !rel
    ? fs.existsSync(path.join(DOCS, 'index.md'))
    : fs.existsSync(path.join(DOCS, rel + '.md')) || fs.existsSync(path.join(DOCS, rel, 'index.md'));
  if (!exists) {
    console.error('Unmapped keyword target:', item.keyword, item.targetUrl);
    unmapped++;
  }
}
console.log(`Keyword URL map check: total=${db.items.length}, unmapped=${unmapped}`);
if (unmapped > 0) process.exit(1);
