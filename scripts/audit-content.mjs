import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const DATA = path.join(ROOT, 'data');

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
const h1Map = new Map();
const errors = [];
const warnings = [];
let boldStarPages = 0;

for (const f of files) {
  const rel = path.relative(DOCS, f).replace(/\\/g, '/');
  if (rel === '404.md' || rel === 'index.md') continue;
  const raw = fs.readFileSync(f, 'utf8');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) continue;
  const body = raw.slice(fmMatch[0].length);

  // 1. Check duplicate H1
  const h1 = body.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (h1) {
    if (h1Map.has(h1)) {
      errors.push(`Duplicate H1 "${h1}" in ${rel} and ${h1Map.get(h1)}`);
    }
    h1Map.set(h1, rel);
  }

  // 2. Check stub/empty content in published articles & reviews
  const plain = body.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '');
  const han = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
  if ((rel.startsWith('articles/') || rel.startsWith('reviews/')) && rel !== 'articles/index.md' && rel !== 'reviews/index.md') {
    if (rel.startsWith('articles/') && han < 2500) {
      errors.push(`Tier-3 article below 2,500 Hanzi threshold (${han} Hanzi): ${rel}`);
    } else if (rel === 'reviews/guangsu/index.md' && han < 9000) {
      errors.push(`Flagship guangsu review below 9,000 Hanzi (${han} Hanzi): ${rel}`);
    } else if (han < 1000) {
      errors.push(`Thin published Tier-3/Review page (${han} Hanzi): ${rel}`);
    }
    // Check Answer-First presence
    if (!body.includes('核心结论') && !body.includes('核心评测结论') && !body.includes('Answer-First')) {
      warnings.push(`Missing Answer-First lead indicator in ${rel}`);
    }
    // Check bold literal asterisk bug risk near CJK punctuation/quotes
    const riskBold = plain.match(/\*\*[“”（）《》【】「」：、，。]|[“”（）《》【】「」：、，。]\*\*/g);
    if (riskBold && riskBold.length > 0) {
      boldStarPages++;
      errors.push(`Unsafe markdown ** touching CJK punctuation in ${rel}: ${riskBold.slice(0, 2).join(', ')}`);
    }
  }
}

// 3. Verify published entries in article-keyword-map.json match real markdown files
const mapPath = path.join(DATA, 'keywords', 'article-keyword-map.json');
if (fs.existsSync(mapPath)) {
  const mapDb = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
  const kwSeen = new Map();
  for (const row of mapDb.items) {
    if (row.contentStatus === 'published') {
      const targetRel = row.targetUrl.replace(/^\/+/, '').replace(/\/+$/, '');
      const mdExists = fs.existsSync(path.join(DOCS, targetRel, 'index.md')) || fs.existsSync(path.join(DOCS, `${targetRel}.md`));
      if (!mdExists) {
        errors.push(`Published keyword entry points to missing page: ${row.targetUrl}`);
      }
    }
    const pk = String(row.primaryKeyword || '').toLowerCase();
    if (pk && kwSeen.has(pk) && kwSeen.get(pk) !== row.targetUrl) {
      errors.push(`Primary keyword cannibalization: "${row.primaryKeyword}" -> ${kwSeen.get(pk)} vs ${row.targetUrl}`);
    }
    if (pk) kwSeen.set(pk, row.targetUrl);
  }
}

// 4. Verify all 32 brands have both /brands/<slug>/ and /reviews/<slug>/ when reviews exist
const brands = JSON.parse(fs.readFileSync(path.join(DATA, 'brands.json'), 'utf8')).items;
if (fs.existsSync(path.join(DOCS, 'reviews'))) {
  for (const b of brands) {
    if (!fs.existsSync(path.join(DOCS, 'reviews', b.slug, 'index.md'))) {
      errors.push(`Missing independent review page: docs/reviews/${b.slug}/index.md`);
    }
    if (!fs.existsSync(path.join(DOCS, 'brands', b.slug, 'index.md'))) {
      errors.push(`Missing commercial brand page: docs/brands/${b.slug}/index.md`);
    }
  }
}

console.log(`Content Quality Audit: checked=${files.length}, errors=${errors.length}, warnings=${warnings.length}, boldRiskPages=${boldStarPages}`);
if (warnings.length) console.log('Warnings:\n' + warnings.slice(0, 10).join('\n'));
if (errors.length) {
  console.error('Errors:\n' + errors.join('\n'));
  process.exit(1);
}
