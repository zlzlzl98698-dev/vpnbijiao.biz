import fs from 'node:fs';
import path from 'node:path';

/**
 * Helper script to merge real Search Console (GSC / Bing Webmaster) exported CSV
 * metrics (query, impressions, searchVolume / clicks) into data/keywords/longtail-master.csv
 * without inventing metrics.
 *
 * Usage:
 *   node scripts/import-gsc-metrics.mjs path/to/gsc-queries.csv
 * Expected input headers (case-insensitive): query/keyword, impressions, clicks (optional), volume (optional)
 */

const ROOT = path.resolve(import.meta.dirname, '..');
const MASTER = path.join(ROOT, 'data', 'keywords', 'longtail-master.csv');
const inputPath = process.argv[2];

if (!inputPath || !fs.existsSync(inputPath)) {
  console.log('No external GSC/Bing CSV supplied. Usage: node scripts/import-gsc-metrics.mjs <gsc-export.csv>');
  process.exit(0);
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') {
      cur += '"';
      i++;
    } else if (ch === '"') {
      inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function csvEsc(v) {
  return `"${String(v ?? '').replace(/"/g, '""')}"`;
}

const extRaw = fs.readFileSync(inputPath, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
const extHead = parseCsvLine(extRaw[0]).map((h) => h.trim().toLowerCase());
const qIdx = extHead.findIndex((h) => h.includes('query') || h.includes('keyword') || h.includes('词'));
const impIdx = extHead.findIndex((h) => h.includes('impression') || h.includes('展示'));
const volIdx = extHead.findIndex((h) => h.includes('volume') || h.includes('search') || h.includes('搜索量'));

if (qIdx === -1 || impIdx === -1) {
  console.error('Input CSV must include query/keyword and impressions columns.');
  process.exit(1);
}

const gscMap = new Map();
for (const line of extRaw.slice(1)) {
  if (!line.trim()) continue;
  const cols = parseCsvLine(line);
  const kw = (cols[qIdx] || '').trim().toLowerCase();
  if (!kw) continue;
  gscMap.set(kw, {
    impressions: (cols[impIdx] || '').trim() || 'unverified',
    searchVolume: volIdx !== -1 && cols[volIdx] ? cols[volIdx].trim() : 'unverified'
  });
}

const masterRaw = fs.readFileSync(MASTER, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
const header = parseCsvLine(masterRaw[0]);
let matched = 0;
const updated = [header.map(csvEsc).join(',')];

for (const line of masterRaw.slice(1)) {
  const cols = parseCsvLine(line);
  const kw = (cols[0] || '').trim().toLowerCase();
  const pk = (cols[1] || '').trim().toLowerCase();
  const hit = gscMap.get(kw) || gscMap.get(pk);
  if (hit) {
    cols[9] = hit.searchVolume;
    cols[10] = hit.impressions;
    matched++;
  }
  updated.push(cols.map(csvEsc).join(','));
}

fs.writeFileSync(MASTER, '\uFEFF' + updated.join('\n'), 'utf8');
console.log(`Updated ${matched} keyword rows in data/keywords/longtail-master.csv from ${path.basename(inputPath)}`);
