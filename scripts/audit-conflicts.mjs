import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf8')).items;
const conflicts = brands.filter(b => b.conflicts.length > 0);
console.log(`Conflict Audit: ${conflicts.length} brands have documented conflicts/gaps.`);
