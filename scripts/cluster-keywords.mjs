import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const kwPath = path.join(ROOT, 'data', 'keyword-database.json');
const db = JSON.parse(fs.readFileSync(kwPath, 'utf8'));

// Deduplicate canonical target conflicts across clusters
const seen = new Map();
const cannibalization = [];
for (const row of db.items) {
  const k = row.primaryKeyword.toLowerCase();
  if (seen.has(k) && seen.get(k) !== row.targetUrl) {
    cannibalization.push({ keyword: row.primaryKeyword, a: seen.get(k), b: row.targetUrl });
  }
  seen.set(k, row.targetUrl);
}
console.log(`Keyword cluster check: total=${db.items.length}, cannibalization=${cannibalization.length}`);
