# 品牌横向比较与对比页扩建报告（Brand Comparison Plan）

> 涉及生成器：`scripts/generate-entity-pages.mjs`｜数据源：`data/comparison-pairs.json`｜总量：**31 组独立静态对比页面** + 交互式比较中心 `/compare/`

## 1. 31 组横向对比结构分布

| 对比品类 | 数量 | 典型页面与结构特色 |
| :--- | :--- | :--- |
| **机场 vs 机场 (`airport`)** | 18 组 | 以光速云为核心对照轴（`guangsu-vs-feimao`、`guangsu-vs-muguang`、`guangsu-vs-xingdaomeng` 等 10 组）+ 8 组同梯队对位对比（`feimao-vs-firefly`、`ermao-vs-xingdaomeng`、`weifeng-vs-wuyou`、`jilian-vs-guangnian`、`kexin-vs-sujie`、`lingmao-vs-feimao`、`dalaoyun-vs-shandianshu`、`yunjiexian-vs-huanqiuti`） |
| **传统 VPN vs VPN (`vpn`)** | 6 组 | `nordvpn-vs-expressvpn`、`nordvpn-vs-surfshark`、`expressvpn-vs-surfshark`、`proton-vpn-vs-mullvad`、`proton-vpn-vs-windscribe`、`purevpn-vs-surfshark` |
| **代理客户端对比 (`client`)** | 5 组 | `clash-verge-rev-vs-flclash`、`clash-verge-rev-vs-v2rayn`、`shadowrocket-vs-stash`、`mihomo-vs-sing-box`、`openclash-vs-passwall2` |
| **跨品类对比 (`cross`)** | 1 组 | `/compare/vpn-vs-airport/`（VPN 与机场根本架构及用途区别） |
| **网络架构对比 (`network`)** | 1 组 | `/compare/network/iepl-vs-iplc/`（IEPL 与 IPLC 跨境内网专线差异） |

## 2. 本次三级升级中的比较页改进点

1. **双轨互链注入**：已升级 `scripts/generate-entity-pages.mjs` 中机场对位模板（并完成 29 个生成页重跑），将原来单一指向 `/brands/<slug>/` 的链接，扩展为**先链接客观独立评测 `/reviews/<slug>/`、再附带商业套餐详情 `/brands/<slug>/`**。
2. **决策维度与防误导告警强化**：
   - 新增「入门预算与容错成本」对比维度（明确月付起步门槛、折算最低价、不限时按量包有无及月付先试原则）。
   - 对 `guangsu-vs-xiaoming` 页面显式输出 `> 重大数据审计警示` 区块，防止读者误用 `2026-10-19` 重复测速文本下结论。
   - 在对比末尾接入延伸指南（如 `/articles/20-yuan-monthly-airport-guide/` 与 `/articles/how-to-judge-airport-evening-peak/`）与交互比较中心预填 URL（`/compare/?type=airport&ids=...`）。
3. **动态 SSR 自动关联桥接**：全站 `/compare/*` 页面通过主题组件 `<AutoLinkBridge />` 自动补出 `/reviews/` 总索引及核心长尾入门指南，消除末端页面断层。
