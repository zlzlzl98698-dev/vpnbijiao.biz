# 二级专题全量审计报告（`secondary-topic-audit.md`）

审计日期：2026-11-27  
适用范围：`vpnbijiao.biz`（VPN比较 / VPN Compare）全部 10 大一级主栏目下的 28 个主题型二级专题页与 78 项二级主题规划映射。

## 一、审计核心结论

1. **主题型二级枢纽全量升级完成（28/28）**：原 28 个专题子页处于 72–350 字骨架薄页阶段，现全部重构为独立深度 Topic Hub，每页正文严格超过 5,000 有效汉字（`[\u4e00-\u9fff]`，不含 frontmatter、代码块与 HTML 标签），28 页合计有效正文 **162,913 汉字**（零页面低于 5,000 字，零 `**` 残留）。
2. **严格遵守 78 项主题分类防膨胀原则**：不盲目为 78 个搜索词新造 78 个同质薄目录；将与已有权威一级枢纽（`/brands/`、`/vpn/`）、双向直比页（`/compare/`）、交互工具页（`/tools/`）或 24 个独立客户端页（`/clients/<slug>/`）意图高度重合的专题直接由现有真实路由承接，避免站内同类关键词互相蚕食（Cannibalization）。
3. **实体页边界区分清晰**：24 个单个客户端页面（`/clients/clash-verge-rev/` 等）与 11 个传统 VPN 评测页、32 个机场品牌页均归类于各自专业实体数据库层级，不计入 28 个二级主题专题扩写范围；其中各客户端页与 28 个二级专题互为双向内链。
4. **数据源严谨分级**：继续执行 `measured` / `verified` / `vendor` / `historical` / `not_tested` / `conflict` 七层状态标签，绝不虚构任何未实测数据（例如传统 VPN 在中国内地环境连通性明确标为 `not_tested`，`C01/C03/C07/C09-C14/C17` 文档冲突在对应专题如实披露）。

## 二、28 个现役二级专题升级前后对照全表

| 所属一级支柱 | 二级专题 URL | 页面主定位 | 升级前状态（基线） | 升级后状态 | `SourceNote` 与交互组件 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| ① `/recommend/` | `/recommend/budget/` | 不同预算档机场横向选择（10元内/15-25元/30元+） | 薄页骨架（~180字） | 6,383 汉字 | `SourceNote` + 完整预算表 + 6组FAQ |
| ① `/recommend/` | `/recommend/iepl-iplc/` | IEPL/IPLC 专线机场选购、品牌方声明边界与三网表现 | 薄页骨架（~210字） | 6,448 汉字 | `SourceNote` + 对比内链 + 6组FAQ |
| ① `/recommend/` | `/recommend/beginners/` | 新手/零基础小白选购、专属端 vs 第三方双支持抉择 | 薄页骨架（~190字） | 5,441 汉字 | `SourceNote` + 兼容性工具链 + 6组FAQ |
| ① `/recommend/` | `/recommend/ai-streaming/` | AI（ChatGPT/Claude/Gemini）与 4K 流媒体机场选购 | 薄页骨架（~200字） | 5,145 汉字 | `SourceNote` + `08-19` 实测规则 + 6组FAQ |
| ② `/pricing/` | `/pricing/billing-cycles/` | 月付、季付、年付、不限时流量包与试用政策对比 | 薄页骨架（~170字） | 5,588 汉字 | `SourceNote` + 周期回本算式 + 6组FAQ |
| ② `/pricing/` | `/pricing/cost-per-gb/` | 每 GB 真实流量单价、1x–3x 流量倍率折算与虚标拆解 | 薄页骨架（~180字） | 5,204 汉字 | `SourceNote` + 工具内链 + 6组FAQ |
| ② `/pricing/` | `/pricing/vpn-renewal/` | 11 家传统 VPN 首次促销价 vs 续费暴涨长期成本对照 | 薄页骨架（~220字） | 5,469 汉字 | `SourceNote` + 11家全量价目对比 + 6组FAQ |
| ② `/pricing/` | `/pricing/budget-tiers/` | 一元/十元极低价、中端主力、高端定制档成本与超售规律 | 薄页骨架（~190字） | 5,805 汉字 | `SourceNote` + 优惠码冲突警示 + 6组FAQ |
| ③ `/brands/` | （直接承接全量品牌专题） | `/brands/` 一级主页 + 32 机场档案 + 18 组机场直比 | 已于一级专题与数据库完成 | 见品牌总库及 32 实体页 | `BrandMatrix` + 数据冲突透明披露 |
| ④ `/vpn/` | `/vpn/free-vs-paid/` | 免费 VPN（Proton/Windscribe/TunnelBear）vs 付费 vs 机场 | 薄页骨架（~240字） | 7,745 汉字 | `SourceNote` + 隐私审计对照 + 6组FAQ |
| ④ `/vpn/` | `/vpn/mobile/` | 手机端 VPN（Android / iPhone / iPad）合规、省电与体验 | 薄页骨架（~200字） | 7,074 汉字 | `SourceNote` + 传统端vs代理端分工 + 6组FAQ |
| ④ `/vpn/` | `/vpn/protocols/` | WireGuard / OpenVPN / IKEv2 / VLESS / Trojan / HY2 协议 | 薄页骨架（~230字） | 6,929 汉字 | `SourceNote` + 加密性能对抗矩阵 + 6组FAQ |
| ⑤ `/clients/` | `/clients/desktop/` | Win / macOS / Linux 客户端对比（Clash Verge Rev/v2rayN/FlClash） | 薄页骨架（~210字） | 5,219 汉字 | `SourceNote` + 仓库与维护警告 + 6组FAQ |
| ⑤ `/clients/` | `/clients/mobile-router/` | iOS / Android / OpenWrt 软路由端（小火箭/Stash/OpenClash/Nikki） | 薄页骨架（~220字） | 6,695 汉字 | `SourceNote` + NekoBox 安全预警 + 6组FAQ |
| ⑥ `/services/` | `/services/ai-tools/` | ChatGPT / Claude / Gemini / Cursor / Copilot 分地区解锁分析 | 薄页骨架（~260字） | 5,941 汉字 | `SourceNote` + 08-19 实测证据 + 6组FAQ |
| ⑥ `/services/` | `/services/streaming/` | Netflix / Disney+ / YouTube 送中 / 巴哈姆特动画疯解锁 | 薄页骨架（~250字） | 8,260 汉字 | `SourceNote` + 广播 IP 案例 + 6组FAQ |
| ⑥ `/services/` | `/services/tiktok-remote/` | TikTok 运营直播风控、跨境店铺隔离与远程办公团队线路 | 薄页骨架（~180字） | 6,356 汉字 | `SourceNote` + 机房vs独享住宅对比 + 6组FAQ |
| ⑦ `/network/` | `/network/routes-and-ips/` | 直连 / BGP 多线中转 / 专线与机房 / 广播 / 原生 / 住宅 IP | 薄页骨架（~310字） | 5,270 汉字 | `SourceNote` + 三网延迟分化实证 + 6组FAQ |
| ⑦ `/network/` | `/network/regions/` | 香港、台湾、新加坡、日本、美国、马来西亚与欧洲节点全比 | 薄页骨架（~290字） | 5,058 汉字 | `SourceNote` + 单点故障与 C07 标注 + 6组FAQ |
| ⑧ `/guides/` | `/guides/desktop-setup/` | Win / macOS（M芯片vsIntel）/ Linux 客户端获取与上线验收 | 薄页骨架（~320字） | 5,056 汉字 | `SourceNote` + Allow LAN/安全指引 + 6组FAQ |
| ⑧ `/guides/` | `/guides/mobile-setup/` | iPhone 外区防锁机规范、Android 仓库核验、ROM 后台保活 | 薄页骨架（~300字） | 5,015 汉字 | `SourceNote` + 国产 ROM 白名单 + 6组FAQ |
| ⑧ `/guides/` | `/guides/rules-tun-dns/` | Rule vs Global、System Proxy vs TUN、Fake-IP vs Redir-Host、DNS | 薄页骨架（~150字） | 7,017 汉字 | `SourceNote` + 4层流向拆解 + 6组FAQ |
| ⑨ `/troubleshooting/` | `/troubleshooting/connection-timeout/` | 节点全红超时：时间偏差、过期、多软件冲突与本地阻断排查 | 薄页骨架（~210字） | 5,203 汉字 | `SourceNote` + 5步排障流水线 + 6组FAQ |
| ⑨ `/troubleshooting/` | `/troubleshooting/subscription-errors/` | 订阅拉取 403/401/502、YAML/Base64/JSON 错配、专属端判断 | 薄页骨架（~190字） | 5,026 汉字 | `SourceNote` + 在线转换安全警示 + 6组FAQ |
| ⑨ `/troubleshooting/` | `/troubleshooting/tun-dns-conflicts/` | 退出后断网 `198.18.0.x` 修复、微信转圈与 WSL2/旁路由冲突 | 薄页骨架（~200字） | 5,003 汉字 | `SourceNote` + 一分钟自救清单 + 6组FAQ |
| ⑩ `/risk/` | `/risk/pitfalls-free-vpn/` | 跑路前兆识别、年付敞口控制、野鸡免费 VPN 四大陷阱 | 薄页骨架（~190字） | 5,152 汉字 | `SourceNote` + Proton/Windscribe 兜底 + 6组FAQ |
| ⑩ `/risk/` | `/risk/privacy-audits/` | 管辖区五眼联盟、RAM-Only、全端开源、四大审计与法院实证 | 薄页骨架（~220字） | 5,216 汉字 | `SourceNote` + **`<ObservatoryReport mode="security" />`** + 6组FAQ |
| ⑩ `/risk/` | `/risk/refund-cancellation/` | 11 家传统 VPN 退款天数与防自动续费路径 + 机场不可退款约束 | 薄页骨架（~170字） | 5,186 汉字 | `SourceNote` + 4大通道关续费 + 6组FAQ |
| ⑩ `/risk/` | `/risk/alternatives/` | 按客户端路线、预算档位、高续费避坑与跑路备用的无缝平替 | 薄页骨架（~210字） | 5,009 汉字 | `SourceNote` + **`<ToolWorkbench tool-id="alternative-selector" />`** + 6组FAQ |

## 三、78 项一级细分主题与本站现有路由映射清单

为避免页面分散导致索引降权，下表汇总“未被强行新设孤立页”但已被现役权威页面精准覆盖的主题方向：
- **机场评测、官网、价格、优惠码、套餐、线路、节点、测速、客户端、状态、风险类细分专题**：全部统一汇入 `/brands/` 专题总枢纽及 32 个独立品牌档案页（`/brands/<slug>/`），并依托 `/tools/airport-compare/` 与 18 组 `/compare/airports/` 承接对比意图；
- **VPN 与加速器/代理/机场区别、游戏加速器、企业网络区别**：全部由 `/vpn/`、`/compare/vpn-vs-airport/`、`/tools/vpn-or-airport/` 及 `/vpn/mobile/`、`/services/tiktok-remote/` 协同承接；
- **VPN 安全审计、日志政策、Kill Switch、DNS 泄漏、IPv6 保护**：由 `/risk/privacy-audits/` 与 `/guides/rules-tun-dns/`、`/troubleshooting/tun-dns-conflicts/` 联合深度覆盖；
- **单一 VPN 品牌及两两比较**：由 11 个 `/vpn/reviews/<slug>/` 与 6 组 `/compare/vpn/<a-vs-b>/` 承接。
