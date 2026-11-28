import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf8')).items;
const vpns = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'vpn-products.json'), 'utf8')).items;
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'clients.json'), 'utf8')).items;
const pairs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'comparison-pairs.json'), 'utf8')).items;

const report = `# QA 与建设质量总结报告

生成时间：${new Date().toISOString()}

- 已建档机场品牌：${brands.length} 家（第一主推：光速云）
- 已建档传统 VPN：${vpns.length} 款（全部标注国内实测 not_tested）
- 已建档代理客户端：${clients.length} 款（覆盖 6 大平台）
- 已建档静态比较专题：${pairs.length} 组（含跨类型 VPN vs 机场与 IEPL vs IPLC）
- 冲突披露品牌数：${brands.filter(b => b.conflicts.length > 0).length} 家
- 含 2026-08-11 原始测速图品牌：${brands.filter(b => b.hasMeasuredScreenshot).length} 家
`;

fs.writeFileSync(path.join(ROOT, 'reports', 'qa-summary.md'), report, 'utf8');
console.log('Generated reports/qa-summary.md');
