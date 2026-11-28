# 10 大一级专题内部链接矩阵（Pillar Internal Links）

核验日期：2026-11-27  
全站内链检查工具：`npm run audit:links`（`checked 161 pages, broken=0`）

## 一、四级内容与跨专题转化通路

```
10 大一级专题首页 → 二级专题 → 三级文章/品牌评测/比较专题 → 交互计算工具/品牌入口
```

| 来源专题 | 唯一内链数 | 主要承接的二级专题与关键目标页 | 跨一级专题联动路径 |
|---|---:|---|---|
| `/recommend/` | 53 | `/recommend/budget/`、`/recommend/iepl-iplc/`、`/recommend/beginners/`、`/recommend/ai-streaming/`、16+ 品牌评测与光速云对比页 | → `/pricing/`、`/brands/`、`/network/`、`/risk/` |
| `/pricing/` | 50 | `/pricing/billing-cycles/`、`/pricing/cost-per-gb/`、`/pricing/vpn-renewal/`、`/pricing/budget-tiers/`、4 个成本计算器与多档品牌/VPN 页 | → `/recommend/`、`/brands/`、`/risk/refund-cancellation/` |
| `/brands/` | 47 | 全 32 个 `/brands/<slug>/`、光速云对比页、`/compare/`、`/lab/`、`/tools/compatibility/`、`/tools/alternative-selector/` | → `/recommend/`、`/pricing/`、`/risk/`、`/disclosure/` |
| `/vpn/` | 49 | `/vpn/free-vs-paid/`、`/vpn/mobile/`、`/vpn/protocols/`、全部 11 个 `/vpn/reviews/<slug>/`、6 个 VPN 对比页、`/compare/vpn-vs-airport/` | → `/clients/`、`/pricing/vpn-renewal/`、`/risk/pitfalls-free-vpn/` |
| `/clients/` | 75 | `/clients/desktop/`、`/clients/mobile-router/`、全部 24 个 `/clients/<slug>/`、5 个客户端对比页、`/tools/client-compare/`、`/tools/compatibility/` | → `/guides/`、`/troubleshooting/`、`/brands/` |
| `/services/` | 26 | `/services/ai-tools/`、`/services/streaming/`、`/services/tiktok-remote/`、光速云/速界/可信云/灵动云及 Mullvad/NordVPN/ExpressVPN | → `/network/routes-and-ips/`、`/network/regions/`、`/guides/rules-tun-dns/`、`/lab/` |
| `/network/` | 22 | `/network/routes-and-ips/`、`/network/regions/`、`/compare/network/iepl-vs-iplc/`、`/lab/`、`/methodology/testing/`、`/tools/speed-loss/` | → `/pricing/cost-per-gb/`、`/services/`、`/recommend/iepl-iplc/`、`/troubleshooting/` |
| `/guides/` | 26 | `/guides/desktop-setup/`、`/guides/mobile-setup/`、`/guides/rules-tun-dns/`、主流客户端页、`/tools/compatibility/`、`/services/ai-tools/` | → `/clients/`、`/troubleshooting/`、`/brands/guangsu/`、`/risk/` |
| `/troubleshooting/` | 16 | `/troubleshooting/connection-timeout/`、`/troubleshooting/subscription-errors/`、`/troubleshooting/tun-dns-conflicts/`、Nikki/NekoBox 安全页 | → `/guides/`、`/services/ai-tools/`、`/network/`、`/risk/alternatives/` |
| `/risk/` | 22 | `/risk/pitfalls-free-vpn/`、`/risk/privacy-audits/`、`/risk/refund-cancellation/`、`/risk/alternatives/`、`/tools/alternative-selector/`、`/tools/renewal-cost/` | → `/brands/`、`/vpn/free-vs-paid/`、`/recommend/`、`/disclosure/`、`/editorial-standards/` |

> 说明：全站所有推广入口均通过 `<AffiliateCTA />` 从 `data/affiliate-links.json` 集中调用，正文零硬编码推广链接。
