# 二级专题全站内链与决策路径矩阵（`secondary-internal-links.md`）

更新日期：2026-11-27  
架构目标：确保 28 个升级后的二级专题彻底打破孤岛状态，形成 **“一级支柱导流 → 二级专题深入拆解 → 品牌/VPN/客户端实体、两两直比页、交互计算器与风控转化”** 的双向网状闭环，且站内所有链接严格匹配真实已建成的有效路由（经 `scripts/audit-links.mjs` 全站校核 0 死链）。

## 一、核心内链路由规则（四层闭环规范）

1. **向上回流（Upward Pillar Links）**：每个二级专题页文末“延伸阅读 / 上级中心”区均回链至所属一级支柱首页（`/recommend/`、`/pricing/`、`/brands/`、`/vpn/`、`/clients/`、`/services/`、`/network/`、`/guides/`、`/troubleshooting/`、`/risk/`）。
2. **横向关联（Cross-Pillar Sibling Links）**：
   - `/recommend/` 选型页 → 横链至 `/pricing/cost-per-gb/`、`/network/routes-and-ips/`、`/services/ai-tools/` 与 `/risk/pitfalls-free-vpn/`；
   - `/pricing/` 算账页 → 横链至 `/recommend/budget/`、`/risk/refund-cancellation/` 与 `/risk/alternatives/`；
   - `/guides/` 配置教程 → 全部互相串联（电脑 ↔ 手机 ↔ 规则 TUN DNS），并单向精准报错导流至 `/troubleshooting/` 对应排障页；
   - `/troubleshooting/` 排障页 → 在定位硬件/账户无法恢复时，向下引导至 `/risk/alternatives/` 与 `/tools/compatibility/`；
   - `/risk/` 风控页 → 与 `/vpn/free-vs-paid/`、`/pricing/vpn-renewal/` 形成“成本 + 隐私 + 退订 + 平替”商业转化四联环。
3. **实体与直比锚点挂载（Entity & Comparison Links）**：
   - 机场主体主要指向 `/brands/guangsu/`、`/brands/muguang/`、`/brands/ermao/`、`/brands/kexin/`、`/brands/tiziyun/`、`/brands/sujie/`、`/brands/xiaoming/`、`/brands/feimao/`、`/brands/wuyou/`、`/brands/firefly/`、`/brands/dalaoyun/`、`/brands/shandianshu/` 等核心档案及 18 组 `/compare/airports/` 页面；
   - 传统 VPN 主体精准指向 11 个 `/vpn/reviews/<slug>/` 档案与 6 组 `/compare/vpn/` 对比页；
   - 客户端全面挂载 24 个 `/clients/<slug>/` 专页与 5 组 `/compare/clients/` 页面。
4. **交互式工具嵌合（Workbench Integration）**：全面引流至 `/tools/airport-compare/`、`/tools/vpn-compare/`、`/tools/vpn-or-airport/`、`/tools/plan-calculator/`、`/tools/cost-per-gb/`、`/tools/renewal-cost/`、`/tools/compatibility/`、`/tools/speed-loss/`、`/tools/traffic-calculator/`、`/tools/alternative-selector/`，且在 `/risk/privacy-audits/` 与 `/risk/alternatives/` 页直接内嵌 `<ObservatoryReport mode="security" />` 与 `<ToolWorkbench tool-id="alternative-selector" />`。

## 二、高权重商业与决策回流路径示例

- **流量关键词入站转化链路**：搜索引擎进入 `/vpn/free-vs-paid/`（7,745 汉字） → 比对免费层极限与安全陷阱 → 跳转 `/tools/vpn-or-airport/` 判定自身适用分类 → 进入 `/recommend/budget/`（6,383 汉字）与 `/brands/guangsu/` 等档案完成选型。
- **排障报错急救回流链路**：搜索引擎进入 `/troubleshooting/tun-dns-conflicts/`（5,003 汉字）或 `/troubleshooting/subscription-errors/`（5,026 汉字） → 排查发现原机场已改为“仅限专属客户端” → 跳转 `/tools/compatibility/` 核对并迁移至 `/risk/alternatives/`（5,009 汉字）。
- **高续费传统 VPN 挽留替换链路**：搜索引擎进入 `/pricing/vpn-renewal/`（5,469 汉字） → 查看 11 家 3 年持有成本账单 → 通过 `/risk/refund-cancellation/`（5,186 汉字）取消自动续费 → 转向 `/vpn/reviews/mullvad/` 或 `/brands/` 方案库。

## 三、严禁未建链接白名单自查

所有规划在 `reports/secondary-article-backlog.md` 中的 **224 个未来三级长尾选题**均未作为 Markdown 链接写入任何已发布 `.md` 页面正文，确保静态站点 `0` 死链、零空页面跳转。
