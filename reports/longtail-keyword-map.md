# 长尾关键词地图与集群覆盖报告（Longtail Keyword Map）

> 数据源：`data/keywords/longtail-master.csv`、`data/keywords/article-keyword-map.json`、`data/keywords/cluster-map.json`、`data/keywords/content-priority.csv`

## 1. 统一关键词库总体统计

通过 `scripts/build-keyword-matrix.mjs` 将站点既有一/二级关键词与三级长尾任务库合并去重，最新跑批结果如下：
- **统一词库总条目（unifiedMap）**：`133` 条
- **已落地映射状态（published）**：**`133` 条全量已发布**（含全部 **38 篇三级长尾文章** + 32 家独立评测 + 32 家商业详情 + 31 组对比等）
- **远期规划队列（planned Backlog）**：`0` 条（原 16 条 P1/P2 Backlog 已全部编写发布并自动转正）
- **关键词冲突 / 食人现象（cannibalization）**：`0`（`scripts/cluster-keywords.mjs` 校验通过）
- **未映射 URL（unmapped）**：`0`（`scripts/map-keywords.mjs` 校验通过）
- **已发布条目 `existingUrl` 缺失率**：`0`
- **Search Console 导入支持**：已内置 `scripts/import-gsc-metrics.mjs`，可在上线后直接导入 GSC/Bing CSV 覆盖更新 `longtail-master.csv` 的真实展示与搜索量（当前保持 `unverified` 不虚构）。

## 2. 已发布 22 篇三级长尾主关键词分布

| 主题集群 | 目标 URL | 主关键词 | 所属二级母专题 | 搜索意图 |
| :--- | :--- | :--- | :--- | :--- |
| 预算选购 | `/articles/20-yuan-monthly-airport-guide/` | 20元左右机场怎么选 | `/recommend/budget/` | Commercial |
| 预算与陷阱 | `/articles/one-yuan-airport-truth/` | 一元机场能用吗与低价陷阱 | `/pricing/cheap/` | Informational / Risk |
| 计费与流量 | `/articles/unlimited-time-pack-limits/` | 不限时按量机场套餐划算吗 | `/pricing/cycles/` | Commercial |
| 计费与流量 | `/articles/airport-traffic-multiplier-explained/` | 机场流量倍率是什么意思 | `/pricing/cost-per-gb/` | Informational |
| 计费与流量 | `/articles/100gb-vs-300gb-traffic-usage/` | 每月100GB和300GB流量怎么选 | `/pricing/cost-per-gb/` | Commercial |
| 线路与性能 | `/articles/how-to-judge-airport-evening-peak/` | 机场晚高峰稳定度怎么判断 | `/network/speedtest/` | Informational |
| 线路与性能 | `/articles/iepl-vs-bgp-transit/` | IEPL专线与BGP中转区别 | `/network/routes/` | Informational |
| 线路与性能 | `/articles/native-ip-vs-datacenter-ip/` | 原生IP与机房IP区别 | `/network/regions/` | Informational |
| 线路与性能 | `/articles/hong-kong-vs-japan-vs-singapore-nodes/` | 香港日本新加坡节点怎么选 | `/network/regions/` | Commercial |
| 线路与性能 | `/articles/how-to-read-airport-speedtest/` | 机场测速图怎么看懂真假 | `/network/speedtest/` | Informational |
| 横向定义对比 | `/articles/vpn-vs-proxy-client-vs-game-booster/` | VPN与代理软件及加速器区别 | `/vpn/` | Informational |
| 客户端与内核 | `/articles/mihomo-vs-clash-history/` | Mihomo与Clash区别及迁移指南 | `/clients/windows/` | Informational |
| 客户端教程 | `/articles/clash-verge-rev-import-subscribe/` | Clash Verge Rev怎么导入订阅 | `/guides/desktop/` | How-to |
| 客户端教程 | `/articles/shadowrocket-iphone-setup-errors/` | iPhone小火箭Shadowrocket设置与断流 | `/guides/mobile/` | How-to |
| 客户端教程 | `/articles/v2rayn-vs-v2rayng-setup/` | v2rayN与v2rayNG怎么选与配置 | `/clients/android/` | How-to |
| AI 工具兼容 | `/articles/chatgpt-region-not-supported-fix/` | ChatGPT提示地区不支持怎么解决 | `/ai/chatgpt/` | Troubleshooting |
| AI 工具兼容 | `/articles/gemini-something-went-wrong-fix/` | Gemini提示出错Something went wrong | `/ai/chatgpt/` | Troubleshooting |
| 流媒体解锁 | `/articles/netflix-youtube-slow-or-cn/` | Netflix黑屏与YouTube送中卡顿排查 | `/streaming/netflix/` | Troubleshooting |
| 故障排查 | `/articles/all-nodes-timeout-checklist/` | 所有节点超时连不上怎么办 | `/troubleshooting/subscription/` | Troubleshooting |
| 故障排查 | `/articles/subscription-200-empty-fix/` | 订阅更新失败200但无节点怎么修 | `/troubleshooting/subscription/` | Troubleshooting |
| 故障排查 | `/articles/wifi-ok-or-blocked-vs-cellular/` | WiFi能连手机流量不行怎么排查 | `/troubleshooting/tun-dns/` | Troubleshooting |
| 风险与应急 | `/articles/airport-shutdown-emergency-plan/` | 机场失联跑路应急与热备方案 | `/risk/shutdowns/` | Informational / Risk |

## 3. 原 16 项 P1/P2 队列现已全量转正上线（38 / 38）

以下 16 篇 P1/P2 选题现已完成撰写与校验并全部转为 `published`：
- **原 P1（12 篇已发布）**：`/articles/airport-selection-metrics/`、`/articles/10-yuan-airport-guide/`、`/articles/annual-monthly-price-calc/`、`/articles/verify-official-airport-domain/`、`/articles/maintenance-vs-shutdown/`、`/articles/wireguard-vs-openvpn-speed/`、`/articles/clash-verge-tun-permission/`、`/articles/flclash-vs-clash-verge-detail/`、`/articles/nikki-vs-openclash-openwrt/`、`/articles/claude-ban-prevention-ip/`、`/articles/cursor-copilot-tun-setup/`、`/articles/subscription-token-leak-recovery/`。
- **原 P2（4 篇已发布）**：`/articles/more-nodes-better-myth/`、`/articles/coupon-code-not-working/`、`/articles/vpn-speed-drop-benchmark/`、`/articles/node-packet-loss-testing/`。
- 所有条目 `searchVolume` 字段目前均诚实保留 `unverified`，可通过 `node scripts/import-gsc-metrics.mjs <gsc.csv>` 实时回填真实数据。
