# 三级长尾文章生产与质量验收报告（Article Production Report）

> 验收时间：2026-11-27｜统计基准：`docs/articles/*/index.md` 去除 Frontmatter、围栏代码块与 HTML 标签后的纯正文汉字数

## 1. 总体交付量与指标达成度

- **总索引页**：`/articles/`（[index.md](file:///c:/Users/Pro%20User/Desktop/vpnbijiao.biz/docs/articles/index.md)）
- **已上线长尾正文页**：**38 篇**（首批 22 篇 P0 + 本期补齐原 16 篇 P1/P2）
- **汉字总数**：**123,915 汉字**
- **长度区间**：最短 **2,665 汉字**，最长 **5,250 汉字**（`vpn-speed-drop-benchmark`），**100% 超过 2,500 汉字最低门槛**
- **排版星号净化**：38 篇文章 `boldStars = 0`，全站构建产物 `docs/.vitepress/dist` 检查无任何可见 `**` 残留

## 2. 逐篇字数与内容结构清单

| 序号 | 文章 URL | 主关键词方向 | 纯正文汉字数 | 排版 `**` 风险 | 结构要素校验 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `/articles/hong-kong-vs-japan-vs-singapore-nodes/` | 港日新三区节点差异与路由策略 | 3,225 | 0 | Answer-First + `<SourceNote>` + 运营商实测引用 |
| 2 | `/articles/clash-verge-rev-import-subscribe/` | Clash Verge Rev 订阅与 TUN 排错 | 3,122 | 0 | Answer-First + 分步骤 + 中立教程（无 CTA） |
| 3 | `/articles/airport-shutdown-emergency-plan/` | 跑路/失联停服应急与热备清单 | 3,067 | 0 | Answer-First + 72 小时迁移验证清单 |
| 4 | `/articles/vpn-vs-proxy-client-vs-game-booster/` | VPN、代理客户端与游戏加速器边界 | 3,067 | 0 | Answer-First + L3/L4/L7 协议层级对比 |
| 5 | `/articles/chatgpt-region-not-supported-fix/` | ChatGPT 地区不支持分层修复 | 2,907 | 0 | Answer-First + Mihomo 固定分流 YAML 示例 |
| 6 | `/articles/mihomo-vs-clash-history/` | Mihomo 内核延续与旧 Clash 迁移 | 2,884 | 0 | Answer-First + 三步安全迁移卸载方案 |
| 7 | `/articles/how-to-judge-airport-evening-peak/` | 晚高峰 20:00–23:30 稳定度判断 | 2,851 | 0 | Answer-First + DNS/TLS/TTFB 分层拆解 |
| 8 | `/articles/v2rayn-vs-v2rayng-setup/` | v2rayN 桌面与 v2rayNG 安卓配置 | 2,851 | 0 | Answer-First + 多内核切换与后台保活 |
| 9 | `/articles/100gb-vs-300gb-traffic-usage/` | 100GB 与 300GB 月流量估算决策 | 2,840 | 0 | Answer-First + 三类用户能耗估算与防偷跑 |
| 10 | `/articles/all-nodes-timeout-checklist/` | 所有节点超时无响应四层排查 | 2,827 | 0 | Answer-First + 端口/时钟/DNS/TLS 日志查表 |
| 11 | `/articles/shadowrocket-iphone-setup-errors/` | Shadowrocket iOS 设置与断流排错 | 2,787 | 0 | Answer-First + 低电量/On Demand/iCloud 私密中继 |
| 12 | `/articles/iepl-vs-bgp-transit/` | IEPL 专线与 BGP 中转架构差异 | 2,766 | 0 | Answer-First + 入口单跳与封装开销解析 |
| 13 | `/articles/20-yuan-monthly-airport-guide/` | 20 元主力月付档横向挑选指南 | 2,755 | 0 | Answer-First + 真实月付 vs 年付折算揭秘 |
| 14 | `/articles/one-yuan-airport-truth/` | 一元机场成本底线与高危信号识别 | 2,752 | 0 | Answer-First + 成本结构核算与退出清单 |
| 15 | `/articles/wifi-ok-or-blocked-vs-cellular/` | Wi-Fi 与蜂窝移动网络割裂排障 | 2,742 | 0 | Answer-First + Captive Portal 与 IPv6 劫持隔离 |
| 16 | `/articles/native-ip-vs-datacenter-ip/` | 原生住宅 IP 与机房 IP 识别方法 | 2,728 | 0 | Answer-First + 四维风控与 DNS 解锁边界 |
| 17 | `/articles/netflix-youtube-slow-or-cn/` | Netflix 自制剧限制与 YouTube 送中 | 2,716 | 0 | Answer-First + QUIC UDP443 降级与统计信息核查 |
| 18 | `/articles/gemini-something-went-wrong-fix/` | Gemini 出错与香港地区限制修复 | 2,715 | 0 | Answer-First + QUIC/账号国家关联/域名分流 |
| 19 | `/articles/unlimited-time-pack-limits/` | 不限时按量套餐算账与冷备场景 | 2,714 | 0 | Answer-First + 5GB–60GB 盈亏平衡表 |
| 20 | `/articles/how-to-read-airport-speedtest/` | 测速图 Mbps/MB 换算与误导辨别 | 2,685 | 0 | Answer-First + 突发 Max 幻觉与多线程遮蔽识别 |
| 21 | `/articles/subscription-200-empty-fix/` | 订阅 HTTP 200 但空节点修复全表 | 2,674 | 0 | Answer-First + UA/专属端/Merge Override 排查 |
| 22 | `/articles/airport-traffic-multiplier-explained/` | 流量倍率加权计算与分流规则 | 2,665 | 0 | Answer-First + 0.5x/2x/3x 加权公式与仪表盘校准 |

## 3. 内容审计脚本结果

`node scripts/audit-content.mjs` 在最终全量文章之上执行校验：`checked=217, errors=0, warnings=0, boldRiskPages=0`（明确检验 2,500 字底线、光速云 9,000 字底线、Answer-First 存在性、重复 H1 检测及汉字标点 `**` 风险）。
