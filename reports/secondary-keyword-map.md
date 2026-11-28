# 二级专题 SEO/GEO/AEO 关键词映射表（`secondary-keyword-map.md`）

更新日期：2026-11-27  
规划原则：每页严格限定 **1 个核心主词（Primary Keyword） + 4–5 个辅助长尾词（Secondary Keywords）**，主词在全站范围内互不重叠，不与一级主栏目主页及对比页抢占同一核心检索意图。

## 全站 28 个二级专题关键词定位矩阵

| 二级专题 URL | 核心主词（Primary） | 核心辅助长尾词（Secondary） | 搜索意图分类 | 与一级/对比页的边界防冲突说明 |
| :--- | :--- | :--- | :--- | :--- |
| `/recommend/budget/` | 不同预算机场推荐 | 10元内机场对比 / 15到25元性价比机场 / 30元以上主力机场 / 低预算防踩坑 | 商业比选 | 一级 `/recommend/` 承接泛“机场推荐/排行”；本页专攻按金额梯队分层决策 |
| `/recommend/iepl-iplc/` | IEPL与IPLC专线机场对比 | IPLC专线机场 / IEPL机场推荐 / 真假专线辨别 / 三网晚高峰专线 | 商业比选 / 技术选型 | `/compare/network/iepl-vs-iplc/` 专注协议技术定义；本页专注品牌与预算选型 |
| `/recommend/beginners/` | 新手买机场怎么选 | 零基础VPN怎么选 / 专属客户端机场 / 小白翻墙配置门槛 / 新手防跑路 | 决策指导 | 与 `/guides/desktop-setup/`（实操安装）隔离，本页解决“买前挑类型” |
| `/recommend/ai-streaming/` | AI与流媒体机场选购 | ChatGPT可用机场 / Gemini解锁机场 / Netflix迪士尼流媒体机场 / 送中排查 | 场景选型 | 与 `/services/ai-tools/`（工具故障深度机理）互补，本页专攻选购落地品牌 |
| `/pricing/billing-cycles/` | 机场月付年付与不限时对比 | 按量计费机场 / 月付机场推荐 / 年付风险 / 免费试用机场 | 价格决策 | `/pricing/` 承接全局算账入口；本页专攻付费时间周期与资金灵活性对比 |
| `/pricing/cost-per-gb/` | 机场每GB流量价格对比 | 机场流量倍率怎么算 / 2x3x倍率陷阱 / 每GB流量单价计算 / 流量虚标识别 | 价格拆解 | 与交互页 `/tools/cost-per-gb/` 互补，提供全面文字算例与品牌档位标尺 |
| `/pricing/vpn-renewal/` | VPN首次购买与续费价格对比 | 国外VPN续费涨价 / NordVPN续费价格 / Surfshark续费贵 / Mullvad固定月费 | 价格比对 | 专攻 11 家传统商业 VPN 的“首购促销 vs 续费原价”长期 TCO |
| `/pricing/budget-tiers/` | 一元机场与各预算梯队价格分析 | 便宜机场靠谱吗 / 一分机场风险 / 10元20元机场对比 / 机场优惠码核对 | 价格与风控 | 专注各价格带背后的硬件/带宽成本结构与优惠码核实规范 |
| `/vpn/free-vs-paid/` | 免费VPN与付费VPN对比 | 靠谱免费VPN对比 / Proton VPN免费版 / Windscribe 10GB免费 / 免费VPN安全吗 | 核心比较流量词 | `/vpn/` 承接“VPN推荐/VPN哪个好”；本页承接高搜索量“免费 vs 付费 VPN” |
| `/vpn/mobile/` | 手机VPN对比与选购指南 | Android VPN对比 / iPhone VPN对比 / iPad VPN / 手机VPN与机场区别 | 核心设备流量词 | 与 `/guides/mobile-setup/`（具体怎么装）区分，本页专攻手机端产品比较决策 |
| `/vpn/protocols/` | VPN加密协议对比与选择 | WireGuard与OpenVPN区别 / IKEv2协议 / VLESS与Trojan区别 / Hysteria2速度 | 技术协议词 | 覆盖传统 VPN 协议与现代代理协议的统一加密与抗封锁对比 |
| `/clients/desktop/` | 电脑桌面代理客户端对比 | Windows代理软件 / macOS VPN客户端 / Clash Verge Rev vs v2rayN / FlClash对比 | 软件选型 | `/clients/` 承接全平台索引；本页专注桌面三大系统软件对比与仓库安全 |
| `/clients/mobile-router/` | 手机与路由器代理客户端对比 | Shadowrocket与Stash对比 / 安卓开源代理App / OpenClash与Passwall2 / 软路由代理 | 软件选型 | 覆盖 iOS/Android 移动 App 与 OpenWrt 软路由端（含 Nikki/HomeProxy） |
| `/services/ai-tools/` | ChatGPT Claude Gemini网络环境分析 | Claude封号原因 / Gemini地区不支持 / AI节点选香港还是美国 / Cursor代理要求 | 垂直应用排障 | 深度剖析各大 AI 模型风控模型与 `08-19` 逐平台实测解锁表现 |
| `/services/streaming/` | Netflix Disney+ YouTube流媒体解锁对比 | YouTube送中解决 / 动画疯台湾节点 / 广播IP跨区问题 / 4K流媒体码率带宽 | 垂直娱乐场景 | 覆盖流媒体版权区识别、`送中(CN)` 与 `ES` 漂移等实证机理 |
| `/services/tiktok-remote/` | TikTok跨境电商与远程办公网络 | TikTok节点要求 / 跨境电商防关联IP / 独享原生IP定制 / 远程团队协同线路 | 商业办公场景 | 严苛划分民用机房节点与独享原生/住宅商用线的合规成本与用途界限 |
| `/network/routes-and-ips/` | BGP中转与原生住宅IP区别 | 中转线路与直连区别 / 原生IP和住宅IP区别 / 广播IP原理 / 三网优化实测 | 网络工程解析 | 与 `/compare/network/iepl-vs-iplc/` 配合，深挖 ASN/IPType 与三网分化 |
| `/network/regions/` | 香港日本新加坡美国节点对比 | 香港节点能用ChatGPT吗 / 新加坡节点延迟 / 美国节点用途 / 欧洲德国节点速度 | 地区选择 | 系统对比 7 大地理区域节点延迟下限、用途分工与测速故障实例 |
| `/guides/desktop-setup/` | 电脑代理客户端配置教程 | Clash Verge Rev教程 / v2rayN教程 / macOS M芯片架构安装 / Allow LAN共享 | 实操教程 | 专攻 Win/macOS/Linux 从获取正版软件到首次通网验收的完整步骤 |
| `/guides/mobile-setup/` | 手机VPN与代理配置教程 | Shadowrocket导入教程 / 外区Apple ID防锁机 / v2rayNG与FlClash设置 / 安卓保活 | 实操教程 | 专攻 iPhone/iPad 与 Android 实操导入、防锁机与国产系统后台保活 |
| `/guides/rules-tun-dns/` | 分流规则与TUN模式设置 | Clash Rule与Global区别 / TUN模式是什么 / Fake-IP与Redir-Host / DNS防泄漏 | 进阶配置原理 | 专攻客户端三大中枢开关与“国内不绕路 + 海外不泄漏”DNS 架构 |
| `/troubleshooting/connection-timeout/` | VPN连接不上与节点超时排查 | 节点全部Timeout / Clash延迟全红 / 系统时间偏差TLS失败 / 手机开热点能连宽带连不上 | 故障排障 | 遵循“现象→原因→顺序→解决→验证”排查节点全红不通问题 |
| `/troubleshooting/subscription-errors/` | 机场订阅导入失败与更新排查 | Clash解析YAML报错 / 403禁止拉取订阅 / 仅限专属客户端限制 / 订阅转换风险 | 故障排障 | 专攻订阅拉取、格式（YAML/Base64/JSON）匹配与 Token 安全警告 |
| `/troubleshooting/tun-dns-conflicts/` | DNS错误与TUN/Fake-IP冲突修复 | 退出Clash后断网 / Ping返回198.18.0.x / 开代理微信打不开 / 多软件抢路由冲突 | 故障排障 | 专攻卸载/强退残留断网、`198.18.x.x` 清理、WSL2/旁路由与加速器冲突 |
| `/risk/pitfalls-free-vpn/` | 机场跑路风险与免费VPN陷阱 | 机场跑路前兆 / 一元机场靠谱吗 / 免费VPN隐私窃取与肉鸡风险 / 年付资金避坑 | 风险科普 | 与 `/vpn/free-vs-paid/` 协同，侧重跑路盘商业逻辑识别与安全底线防踩坑 |
| `/risk/privacy-audits/` | VPN隐私政策与第三方安全审计 | 零日志VPN核查 / 五眼联盟法律影响 / RAM-Only无盘服务器 / 司法扣押实证 | 合规信任核心 | 搭载 `<ObservatoryReport mode="security" />`，以四维审计证据建立权威 |
| `/risk/refund-cancellation/` | VPN退款天数与取消自动续费 | 11家VPN退款保证期 / 怎么取消App Store订阅 / PayPal关闭自动扣费 / 机场不能退款 | 售后维权防坑 | 专攻传统 VPN 冷静期规则及国内预付机场默认不退的事前防亏策略 |
| `/risk/alternatives/` | VPN与机场品牌替代方案中心 | 专属客户端机场平替 / 高续费VPN替代 / 20元IEPL备选 / 停服跑路平滑迁移 | 迁移留存转化 | 搭载 `<ToolWorkbench tool-id="alternative-selector" />`，完成最终替代转化闭环 |
