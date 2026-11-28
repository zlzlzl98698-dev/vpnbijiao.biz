import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist');
const SITE_URL = (process.env.VITE_SITE_URL || 'https://vpnbijiao.biz').replace(/\/+$/, '');

const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf8')).items;
const vpns = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'vpn-products.json'), 'utf8')).items;
const pairs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'comparison-pairs.json'), 'utf8')).items;

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const items = [
  ...brands.slice(0, 16).map(b => ({
    title: `${b.brandName} 深度评测与套餐价格档案`,
    link: `${SITE_URL}/brands/${b.slug}/`,
    desc: b.positioning,
    pubDate: new Date(`${b.updatedAt}T08:00:00+08:00`).toUTCString()
  })),
  ...vpns.slice(0, 8).map(v => ({
    title: `${v.brandName} 隐私管辖、协议审计与成本分析`,
    link: `${SITE_URL}/vpn/reviews/${v.slug}/`,
    desc: `${v.jurisdiction} · ${v.protocols.join('/')}`,
    pubDate: new Date(`${v.verifiedAt}T08:00:00+08:00`).toUTCString()
  })),
  ...pairs.slice(0, 12).map(p => ({
    title: p.targetKeyword,
    link: `${SITE_URL}${p.targetUrl}`,
    desc: `多维度横向对比：${p.comparisonDimensions.join('、')}`,
    pubDate: new Date(`${p.updatedAt}T08:00:00+08:00`).toUTCString()
  }))
];

const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>VPN比较 (VPN Compare)</title>
  <link>${SITE_URL}/</link>
  <description>VPN比较提供 VPN 产品对比、机场品牌评测、套餐价格与选购工具。</description>
  <language>zh-CN</language>
  <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  ${items
    .map(
      i => `<item>
    <title>${esc(i.title)}</title>
    <link>${esc(i.link)}</link>
    <guid>${esc(i.link)}</guid>
    <pubDate>${i.pubDate}</pubDate>
    <description>${esc(i.desc)}</description>
  </item>`
    )
    .join('\n  ')}
</channel>
</rss>
`;

fs.mkdirSync(DIST, { recursive: true });
fs.writeFileSync(path.join(DIST, 'rss.xml'), rss, 'utf8');
console.log(`Generated RSS feed with ${items.length} items -> docs/.vitepress/dist/rss.xml`);
