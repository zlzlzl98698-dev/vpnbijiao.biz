import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const affList = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'affiliate-links.json'), 'utf8')).items;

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

const affDomains = affList
  .filter(a => a.affiliateUrl)
  .map(a => {
    try {
      return new URL(a.affiliateUrl).hostname;
    } catch {
      return null;
    }
  })
  .filter(Boolean);

const mdFiles = walk(DOCS);
const hardcoded = [];
for (const f of mdFiles) {
  const content = fs.readFileSync(f, 'utf8');
  for (const host of affDomains) {
    if (content.includes(host)) {
      hardcoded.push({ file: path.relative(ROOT, f), host });
    }
  }
}

// Also verify dist HTML has nofollow sponsored noopener on aff links if dist exists
const distDir = path.join(DOCS, '.vitepress', 'dist');
let missingRel = [];
if (fs.existsSync(distDir)) {
  const htmlFiles = [];
  const walkDist = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walkDist(p);
      else if (e.name.endsWith('.html')) htmlFiles.push(p);
    }
  };
  walkDist(distDir);
  for (const hf of htmlFiles) {
    const html = fs.readFileSync(hf, 'utf8');
    const matches = html.matchAll(/<a[^>]+href="([^"]+)"[^>]*>/g);
    for (const m of matches) {
      const href = m[1];
      if (affDomains.some(h => href.includes(h))) {
        if (!m[0].includes('sponsored') || !m[0].includes('nofollow')) {
          missingRel.push({ file: path.relative(ROOT, hf), href });
        }
      }
    }
  }
}

console.log(`Affiliate Audit: hardcoded_md=${hardcoded.length}, missing_sponsored_rel=${missingRel.length}`);
if (hardcoded.length || missingRel.length) {
  console.error({ hardcoded, missingRel });
  process.exit(1);
}
