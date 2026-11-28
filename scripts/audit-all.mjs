import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

function run(cmd) {
  console.log(`> ${cmd}`);
  execSync(cmd, { cwd: ROOT, stdio: 'inherit' });
}

run('node scripts/audit-conflicts.mjs');
run('node scripts/audit-seo.mjs');
run('node scripts/audit-content.mjs');
run('node scripts/audit-links.mjs');
run('node scripts/audit-affiliate-links.mjs');

const distDir = path.join(ROOT, 'docs', '.vitepress', 'dist');
if (fs.existsSync(distDir)) {
  const checks = ['sitemap.xml', 'robots.txt', 'rss.xml', '.htaccess', 'llms.txt', '404.html', 'pagefind/pagefind.js'];
  const missing = checks.filter(c => !fs.existsSync(path.join(distDir, c)));
  console.log(`Dist Artifact Check: missing=${missing.length}`);
  if (missing.length) {
    console.error('Missing build artifacts:', missing);
    process.exit(1);
  }

  // Verify built HTML: 0 Hidden FAQPage Schema, 0 external links missing nofollow, 0 literal **
  const distHtmls = [];
  (function walkHtml(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walkHtml(p);
      else if (e.name.endsWith('.html')) distHtmls.push(p);
    }
  })(distDir);

  let hiddenFaqViolations = [];
  let missingNofollowLinks = [];
  let literalAsteriskPages = 0;

  for (const f of distHtmls) {
    const s = fs.readFileSync(f, 'utf8');
    const relUrl = '/' + path.relative(distDir, f).replace(/\\/g, '/').replace(/index\.html$/, '');

    // Check external <a> rel="nofollow..."
    for (const m of s.matchAll(/<a\b([^>]*)>/gi)) {
      const attrs = m[1];
      const href = (attrs.match(/href="([^"]*)"/i) || [])[1];
      if (href && /^https?:\/\//i.test(href) && !href.startsWith('https://vpnbijiao.biz')) {
        const rel = ((attrs.match(/rel="([^"]*)"/i) || [])[1] || '').toLowerCase();
        if (!rel.includes('nofollow')) {
          missingNofollowLinks.push({ url: relUrl, href });
        }
      }
    }

    // Check FAQPage JSON-LD parity with visible <main> DOM text
    const mainM = s.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const mainNorm = (mainM ? mainM[1] : '')
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/[\s？?：:（）()“”"']/g, '');
    for (const b of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const obj = JSON.parse(b[1]);
        if (obj['@type'] === 'FAQPage' && Array.isArray(obj.mainEntity)) {
          for (const qa of obj.mainEntity) {
            const qNorm = (qa.name || '').replace(/[\s？?：:（）()“”"']/g, '');
            if (qNorm && !mainNorm.includes(qNorm.slice(0, 12))) {
              hiddenFaqViolations.push({ url: relUrl, question: qa.name });
            }
          }
        }
      } catch (err) {
        console.error(`Invalid JSON-LD in ${relUrl}: ${err.message}`);
        process.exit(1);
      }
    }

    // Check visible literal ** in .vp-doc
    const docM = s.match(/<div data-pagefind-body class="vp-doc[\s\S]*?<\/main>/);
    if (docM) {
      const stripped = docM[0].replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code[\s\S]*?<\/code>/g, '');
      if (stripped.includes('**')) literalAsteriskPages++;
    }
  }

  console.log(
    `Dist DOM/Schema Guard: html=${distHtmls.length}, hiddenFaq=${hiddenFaqViolations.length}, missingNofollow=${missingNofollowLinks.length}, literalStars=${literalAsteriskPages}`
  );
  if (hiddenFaqViolations.length || missingNofollowLinks.length || literalAsteriskPages > 0) {
    if (hiddenFaqViolations.length) console.error('Hidden FAQ violations:', hiddenFaqViolations.slice(0, 10));
    if (missingNofollowLinks.length) console.error('Missing nofollow links:', missingNofollowLinks.slice(0, 10));
    process.exit(1);
  }
}
console.log('ALL AUDITS PASSED.');
