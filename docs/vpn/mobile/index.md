---
title: 手机 VPN 深度对比：Android 与 iPhone/iPad 选型、防锁机与省电保活指南
description: 全面对比手机端传统商业 VPN App 与移动代理客户端（Shadowrocket、Stash、Quantumult X、Surge 5、Streisand、Hiddify、Karing、v2rayNG、FlClash、CMFA 及 NekoBox Play 商店警示），详解 iOS 外区防锁机铁律、Android 后台保活与分应用代理、Kill Switch 及 WireGuard 续航行为。
author: VPN比较研究编辑部
schemaType: Article
primaryKeyword: 手机VPN对比
secondaryKeywords:
  - iPhone VPN选择
  - Android VPN选择
  - Shadowrocket与Stash对比
  - 外区Apple ID防锁机
  - 安卓分应用代理与保活
  - WireGuard手机耗电
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
faq:
  - q: 手机上使用传统商业 VPN App 和 Shadowrocket、FlClash、v2rayNG 这类代理客户端有什么区别？
    a: 传统商业 VPN App（如 NordVPN、Proton VPN、Mullvad 官方移动版）是账号与服务器绑定的系统级全局加密工具，核心解决海外公共 Wi-Fi 防监听与隐私审计，中国内地连通性在本站统一标注为 not_tested；而 Shadowrocket、Stash、FlClash、v2rayNG、Hiddify、Karing 属于不含任何节点的不收费或一次买断“空壳客户端”，需导入第三方通用订阅或自建节点，支持精细规则分流，适合国内跨境分流与多机场聚合管理。
  - q: iPhone / iPad 下载 Shadowrocket、Stash 或传统 VPN 时，怎样防止被远程锁机？
    a: 绝对禁止在手机系统“设置”最顶部的 Apple ID / iCloud 界面登录任何他人分享或购买的共享外区账号，一旦对方开启“查找我的 iPhone”即可远程将设备标记丢失并勒索锁机。正确且唯一的合规做法是只打开 App Store 应用商店本身，点击右上角头像拉到底部退出当前账号，登录外区账号完成下载后再立即切回自己的主力 Apple ID，长期使用建议自行注册专用外区账号。
  - q: iOS 端不想花钱买 Shadowrocket、Stash 或 Quantumult X，有哪些正规免费替代客户端？
    a: 如果使用的机场服务商支持标准通用订阅，iOS 用户可以在外区 App Store 免费下载 Streisand（支持 VLESS-Reality 等现代协议）、Hiddify（基于 sing-box、上手简单）或 Karing（基于 sing-box、支持多订阅统一管理）以及 Clash Mi（轻量 Clash YAML 支持）。但需先确认服务商并非“仅限专属客户端”的封闭架构。
  - q: 为什么官方特别警告千万不要在 Google Play 下载 NekoBox？安卓手机应该从哪里下客户端？
    a: NekoBox for Android（MatsuriDayo/NekoBoxForAndroid）官方项目明确提醒其维护资源有限，并发布高危警告指出 Google Play 商店中同名 NekoBox 应用已被第三方控制，存在严重安全风险。Android 用户应优先选用活跃维护的 FlClash、v2rayNG、Clash Meta for Android（CMFA）、Hiddify、Karing 或官方 sing-box（SFA），并且务必通过作者唯一的 GitHub Releases 页面下载安装包，避开国内流氓下载站与网盘整合包。
  - q: 为什么安卓手机熄屏几分钟后代理或 VPN 就会自动断网，怎么解决后台保活？
    a: 国产 Android 定制系统（如澎湃 OS、ColorOS、OriginOS 等）普遍带有激进的后台省电查杀机制，会挂起长时间保持网络连接的服务进程。解决办法是在系统“设置 → 电池 / 应用耗电管理”中将 VPN 或代理客户端设为“无限制 / 允许后台高耗电”，在最近任务界面向下锁定应用卡片防止一键清理，并关闭系统的“长期不用自动休眠”限制。
  - q: Android 的分应用代理和 iPhone 的分流规则有什么不同？为什么手机上不能同时开两个 VPN？
    a: Android 系统接口允许针对单个 App 精细放行或拦截（Split Tunneling / 分应用代理），建议将微信、支付宝、银行及国内生活类 App 设为直连（绕过代理），既能降低耗电与国内延迟，又能防止风控；iOS 受系统沙盒隔离限制，通常无法像安卓那样按单个 App 简单白名单排除，主要依赖代理客户端内置的域名列表与 GeoIP 规则完成国内外分流。此外，Android 和 iOS 同一时刻都只允许存在 1 个活动的系统 VPN 虚拟网卡通道，后开启的 VPN、代理软件或本地 VPN 去广告工具会直接挤掉前者。
  - q: 手机端用 WireGuard 真的比 OpenVPN 更省电吗？开启 Kill Switch 会有什么副作用？
    a: 是的。WireGuard（以及基于其改造的 NordLynx 或轻量级的 Lightway）代码极简且支持无状态连接漫游，当手机在室外 4G/5G 蜂窝网络与室内 Wi-Fi 之间切换时通常能在 1 秒内无感重连，后台心跳与 CPU 唤醒次数明显低于传统 OpenVPN，待机耗电和发热更低。移动端开启系统级 Kill Switch（例如 Android 系统的“始终开启的 VPN + 阻止未使用 VPN 的连接”或 iOS 的“随选连接”）可防止断网瞬间真实 IP 泄漏，但需注意一旦你在 Android 上打开了“阻止未使用 VPN 的连接”，手动关闭 VPN 后整部手机将完全无法联网，直到重新连上 VPN 或关闭该系统开关。
---

# 手机 VPN 深度对比：Android 与 iPhone/iPad 选型、防锁机与省电保活指南

在桌面端配置网络工具，用户往往只需要关心协议吞吐量和端口监听；但在手机和平板（Android 与 iPhone/iPad）上，网络体验受制于一套完全不同的操作系统规则——<strong>应用商店区域下架隔离、严苛的移动端沙盒机制、后台省电杀进程策略、4G/5G 与 Wi-Fi 频繁切换重连，以及只能容纳单一虚拟网卡的系统互斥限制</strong>。

更让新手容易踩坑的是，手机端不仅存在“传统商业 VPN 官方 App”与“第三方开源/买断代理客户端”两大阵营的路线分裂，在获取渠道上还潜伏着<strong>iOS 共享 Apple ID 远程锁机勒索</strong>与 <strong>Google Play 仿冒版 NekoBox 第三方劫持</strong>等直接威胁设备与资金安全的高危风险。

本专题依据 `data/vpn-products.json`（11 款主流传统 VPN 档案）、`data/clients.json`（24 款客户端数据库）与本站移动端运维核查记录，系统梳理 Android 与 iOS/iPadOS 平台上的工具选型、获取安全铁律、后台保活与分应用代理配置逻辑，以及 Kill Switch 与 WireGuard 续航表现。

> <strong>事实边界与零虚构声明</strong>：11 款主流传统商业 VPN（NordVPN、ExpressVPN、Surfshark、Proton VPN、Mullvad 等）在中国内地三网环境下的移动端连通性统一标注为 `not_tested`，<strong>不虚构任何国内移动网络延迟或跑分</strong>；本站对所有传统 VPN 均未配置返佣合作链接（`affiliateUrl: null`），客户端官网与商店说明均核对自项目官方发布页。如需了解各品牌客户端与机场订阅格式兼容矩阵，请结合 [客户端选型数据库](/clients/) 与 [移动端与软路由指南](/clients/mobile-router/) 查看。

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['data/clients.json (24款客户端)', 'data/vpn-products.json (11款传统VPN)', 'docs/clients/mobile-router/index.md', 'docs/guides/mobile-setup/index.md']"
  :limitations="[
    '传统商业 VPN 在中国内地移动蜂窝/宽带下的实测状态统一为 not_tested',
    'App Store 外区买断应用价格（如 Shadowrocket 约 $2.99）随汇率与商店区域实价浮动，以购买页面实时标价为准',
    'Android 后台保活操作路径因 MIUI/HyperOS、ColorOS、OriginOS、HarmonyOS 等定制 ROM 版本略有差异'
  ]"
/>

---

## 一、Answer-First 核心结论：手机端该选传统 VPN App 还是第三方代理客户端？

如果您正准备在 iPhone 或 Android 手机上部署加密或跨境访问工具，请先记住以下五条直接结论：

1. <strong>先分场景定阵营，不要把工具用反</strong>：身处海外留学、出差或看重公共 Wi-Fi 防窃听与独立无日志审计，应直接下载 [Proton VPN](/vpn/reviews/proton-vpn/)、[NordVPN](/vpn/reviews/nordvpn/)、[Mullvad VPN](/vpn/reviews/mullvad/)、[Surfshark](/vpn/reviews/surfshark/) 或 [ExpressVPN](/vpn/reviews/expressvpn/) 等<strong>传统商业 VPN 官方移动 App</strong>；若身处中国内地并需要高稳定性低延迟访问海外 AI、流媒体且同时兼顾微信支付宝直连，则应评估基于规则分流的代理服务，并配合 <strong>Shadowrocket / Stash / FlClash / v2rayNG / Hiddify / Karing</strong> 等移动代理客户端（具体可先用 [VPN 与机场对照](/compare/vpn-vs-airport/) 确认路线）。
2. <strong>iPhone / iPad 安全下载只有一条铁律</strong>：无论传统 VPN 还是 Shadowrocket、Stash、Quantumult X、Streisand、Hiddify、Karing，均未在中国区 App Store 上架。<strong>绝不在手机“系统设置 → Apple ID / iCloud”登录来历不明的共享账号</strong>，只允许在 App Store 应用右上角单独切换外区账号下载，防被远程锁定砖机。
3. <strong>Android 获取开源客户端只认 GitHub Releases，严防商店仿冒</strong>：Android 端首选活跃维护的 [FlClash](/clients/flclash/)、[v2rayNG](/clients/v2rayng/)、[Clash Meta for Android](/clients/clash-meta-for-android/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 或官方 [sing-box (SFA)](/clients/sing-box/)。<strong>切勿下载 Google Play 上已被第三方控制的 NekoBox 同名版本</strong>，也不要在搜索引擎第三方下载站获取整合 APK。
4. <strong>安卓必做“电池白名单 + 分应用代理”，苹果依赖规则分流</strong>：国产安卓系统杀后台极其频繁，必须将客户端设为“不受限制 / 允许后台高耗电”并开启分应用代理放行国内软件；iOS 受系统沙盒限制，主要通过客户端内置域名与 GeoIP 规则区分国内外流量。
5. <strong>协议优先 WireGuard，注意单 VPN 通道互斥</strong>：手机端使用传统 VPN 优先启用 <strong>WireGuard / NordLynx / Lightway</strong>，切网重连快且比 OpenVPN 省电；同时切记 iOS 与 Android 同一时刻<strong>只允许启用 1 个系统 VPN 通道</strong>，传统 VPN、代理工具与本地 VPN 去广告软件不能叠加同时开启。

---

## 二、移动端传统商业 VPN App vs 代理客户端生态全景对比

手机用户最容易混淆的，是“装好一个 App 就能直接联网”和“装好一个 App 后还要导入订阅才能联网”这两种完全不同的软件形态。根据 `data/vpn-products.json` 与 `data/clients.json`，移动端工具实际上分为三大类：

| 对比维度 | 传统商业 VPN 官方移动 App（11 款品牌） | 第三方移动代理客户端（空壳工具） | 机场专属移动客户端（封闭登录器） |
|---|---|---|---|
| <strong>代表应用</strong> | NordVPN、ExpressVPN、Surfshark、Proton VPN、Mullvad、Windscribe 等 | iOS：Shadowrocket、Stash、QX、Streisand、Hiddify、Karing<br>Android：v2rayNG、FlClash、CMFA、Hiddify、Karing、SFA | 部分封闭型机场官方提供的独立安卓 APK 或企业签名/外区专版 App |
| <strong>是否自带服务器</strong> | <strong>自带</strong>（登录品牌付费或正牌免费账号即连） | <strong>不自带</strong>（空壳协议解析器，必须导入通用订阅或自建节点） | <strong>自带</strong>（账号与内置线路强绑定） |
| <strong>应用本身价格</strong> | App 免费下载；服务端按月/年订阅（仅 Proton/Windscribe/TunnelBear 含免费层） | Android 开源免费；iOS 分一次买断（Shadowrocket/Stash/QX/Surge）与免费（Streisand/Hiddify/Karing） | 通常免客户端费，绑定该家套餐订阅 |
| <strong>底层协议</strong> | WireGuard、NordLynx、Lightway、OpenVPN、IKEv2、Stealth/GhostBear | Shadowsocks、VMess、VLESS (Reality)、Trojan、Hysteria 2、TUIC、WireGuard | 由具体服务商后端决定（多为私有封装或主流代理协议变体） |
| <strong>规则分流精度</strong> | 仅支持基础应用级 Split Tunneling（Android 较完整，iOS 受限） | <strong>极精细</strong>：支持国内域名/GeoIP 直连、AI 单独指定日本/美国节点、广告规则拦截 | 依赖官方预设分流策略，用户自定义自由度通常较低 |
| <strong>独立隐私审计</strong> | 头部品牌定期接受 Deloitte、PwC、Cure53、KPMG、Securitum 审计 | 客户端开源项目可自审源码（如 v2rayNG/FlClash/Hiddify/sing-box）；iOS 商业客户端多闭源 | 机场后端普遍缺失独立公开无日志审计（`unverified`） |
| <strong>国内三网表现</strong> | 本站统一标注为 `not_tested`（无境内中转专线） | 取决于所导入机场或自建线路质量 | 取决于该专属服务商自身链路质量 |

### 为什么手机上两者的日常体感差异这么大？

- <strong>网络切换与后台负载差异</strong>：传统商业 VPN 移动 App 默认在系统创建全局虚拟网卡，哪怕你只是刷一下国内短视频、回一条微信文字或者用支付宝扫码付款，数据包默认也要先穿过海外隧道（除非在 Android 手动把国内 App 加入 Split Tunneling 排除列表）。而第三方代理客户端借助 Mihomo（Clash.Meta）、sing-box 或自研规则引擎，在每次连接建立时自动识别目标域名：访问国内银行、网盘、地图与微信时直接走本地 5G/Wi-Fi（`DIRECT`），只有打开海外网页、AI 应用或流媒体时才触发远程节点转发，从根本上降低了不必要的海外转发功耗与国内软件异地登录风控。
- <strong>服务商兼容前提差异</strong>：如果你打算选用第三方移动代理客户端，第一步不是研究哪款软件界面好看，而是先去确认你要使用的服务商是否开放第三方通用订阅链接（例如全站兼容性审计中提到的 8 家仅限专属客户端的品牌就无法导入 Shadowrocket 或 FlClash）。完整支持边界可通过 [客户端兼容性查询工具](/tools/compatibility/) 一键核查。

---

## 三、iPhone / iPad（iOS / iPadOS）全解析：外区商店、防锁机铁律与客户端横向对比

苹果移动生态对网络扩展（Network Extension）有着极其严格的签名与商店审核机制，因此 iPhone 与 iPad 用户面临的两大核心课题是：<strong>如何安全合法地拿到 App</strong>，以及<strong>如何在付费买断工具与免费开源工具之间做出不花冤枉钱的选择</strong>。

### 1. iOS / iPadOS 主流代理客户端横向对比（核对自 `data/clients.json`）

| 客户端名称 | 引擎 / 内核 | 收费模式（外区 App Store） | 兼容配置格式与核心协议 | 优势与核心适用人群 | 风险提醒与主要局限 |
|---|---|---|---|---|---|
| <strong>[Shadowrocket（小火箭）](/clients/shadowrocket/)</strong> | 自研规则引擎 | 商业闭源付费（约 `$2.99` 一次性买断，以实价为准） | 节点链接 / Base64 / 通用订阅；支持 SS、VMess、VLESS、Trojan、Hy2、TUIC、WireGuard | iOS 生态普及率与兼容度最高，几乎所有支持通用订阅的机场均优先适配；内存占用控制出色 | 策略组交互习惯与桌面 Clash 略有差异；中国区商店未上架 |
| <strong>[Stash](/clients/stash/)</strong> | Clash 兼容引擎 | 商业闭源付费（iOS/iPadOS/macOS 生态） | <strong>原生 Clash YAML</strong>；支持 SS、VMess、VLESS、Trojan、Hy2、TUIC | 可直接复用桌面端 Clash Verge Rev / Mihomo 的配置文件与覆写规则，支持精细策略组与 HTTPS 调试 | 售价高于 Shadowrocket；纯专属客户端机场无法导入 |
| <strong>[Quantumult X（圈 X）](/clients/quantumult-x/)</strong> | 自研引擎 | 商业闭源付费（以实价为准） | Quantumult X 专属配置；支持 SS、VMess、VLESS、Trojan | Rewrite 重写脚本、MITM 抓包调试与流量分流可视化能力极强，深受进阶玩家喜爱 | 与 Clash 格式不通用常需订阅转换；新协议跟进节奏不同于 Mihomo；<strong>切勿导入来源不明远程 MITM 脚本</strong> |
| <strong>[Surge 5](/clients/surge/)</strong> | Surge 自研引擎 | 高价商业授权（含应用内购买/版本机制） | Surge INI 配置；支持 SS、VMess、Trojan、VLESS（随版本更新）、Hy2、WireGuard | 面向开发者与网络工程师，HTTPS 抓包、网络诊断与 Mac 网关联动能力顶尖 | 授权价格远高于其他工具，普通看视频用户性价比低；部分机场需格式转换 |
| <strong>[Streisand](/clients/streisand/)</strong> | Xray / sing-box 相关多协议支持 | <strong>免费</strong>（含商店内公开说明） | 节点链接 / Base64；支持 VLESS (Reality)、VMess、Trojan、SS、Hysteria | 零付费买断门槛即可体验 VLESS-Reality 等现代协议，适合不想买付费软件的入门用户 | 复杂 Clash 策略组与深度规则调试不如 Stash 或 Shadowrocket 完善 |
| <strong>[Hiddify](/clients/hiddify/)</strong> | sing-box | <strong>免费开源（GPL-3.0）</strong> | sing-box JSON / Clash YAML / Base64；支持 VLESS、VMess、Trojan、SS、Hy2、TUIC、SSH、WireGuard | 覆盖 iOS/Android/Win/Mac/Linux 全端，自动协议解析友好，新手导入订阅极快 | 细粒度自定义策略组不如 Mihomo/Surge 丰富；老旧 Clash 复杂覆写脚本可能有差异 |
| <strong>[Karing](/clients/karing/)</strong> | sing-box | <strong>免费开源</strong> | Clash YAML / sing-box / Base64；支持主流现代代理协议与 WireGuard | 支持同时导入多个机场订阅并统一路由，全平台界面一致 | 部分高级分流模板需要花时间熟悉其规则集逻辑 |
| <strong>[Clash Mi](/clients/clash-mi/)</strong> | Mihomo | <strong>免费开源</strong> | Clash YAML；支持 SS、VMess、VLESS、Trojan、Hy2 | 原生兼容标准 Clash 订阅，界面轻量直观，覆盖五大平台 | 侧重基础分流，缺少高阶抓包与重写调试功能 |
| <strong>[sing-box (SFI)](/clients/sing-box/)</strong> | 官方原生 sing-box | <strong>免费开源（GPL-3.0）</strong> | 原生 sing-box JSON；支持全栈现代协议及 ShadowTLS | 官方直接维护，性能与能效表现优异，无历史包袱 | 原生仅读取 sing-box JSON，仅发 Clash YAML 的机场需转换，新手门槛较高 |
| <strong>[Potatso](/clients/potatso/)</strong> | 自研轻量引擎 | 免费/内购 | 基础节点与规则；仅支持 SS、SSR、SOCKS、HTTP(S) | 界面极简，适合纯老式 Shadowsocks 备胎 | <strong>历史遗留架构</strong>：不支持 VLESS、Hysteria 2 等 2026 年主流协议 |

### 2. iOS 外区 App Store 获取与“防锁机”生死线

无论你选择传统商业 VPN 官方 iOS 版（如 Proton VPN、NordVPN、Mullvad），还是上述 Shadowrocket、Stash、Streisand 等第三方代理客户端，在中国大陆区 App Store 中均搜索不到。切换外区商店下载时，必须严格死守以下安全准则：

- <strong>绝对禁止在系统“设置”顶部登录陌生共享 Apple ID / iCloud</strong>：这是 iOS 用户中招率最高、损失最惨重的勒索陷阱。网上大量低价出售或免费分享的“已购小火箭共享账号”，一旦诱导你在 iPhone 的“设置 → 登录 iPhone（即 iCloud 主账户）”中登录，并默认开启“查找我的 iPhone（Find My）”，账号原主人只需在网页端点击“标记为丢失”或远程抹掉设备，你的整部手机就会瞬间变成无法激活的砖头，随后便会收到索要高额解锁费的勒索信息。
- <strong>唯一正确的临时切换方式（仅限 App Store 内操作）</strong>：打开桌面上的蓝色 <strong>App Store 图标</strong> → 点击右上角个人头像 → 滑动到页面最底部点击“退出登录” → 登录你自己的美区、港区或日区 Apple ID（注意跳过或拒绝任何要求“绑定手机双重认证到他人号码”的操作） → 搜索并下载所需应用 → <strong>下载完成立即在 App Store 内退出并切回自己的国区主力账号</strong>。
- <strong>长期最稳方案：自己注册一个专属外区 Apple ID</strong>：使用自己的全新邮箱即可免费注册美区或港区 Apple ID（配合礼品卡完成 Shadowrocket 等 `$2.99` 级别小额买断），账号归属权完全掌握在自己手里，以后软件更新版本也不用再到处求共享账号。详细图文操作步序可参考 [iPhone 与 Android 手机端配置指南](/guides/mobile-setup/)。

### 3. iOS 沙盒与客户端选型建议

很多习惯了电脑端 Clash Verge Rev 的用户转到 iPhone 后会纠结买哪个：
- 如果追求<strong>最省心且几乎所有机场客服教程都直接配好一键导入按钮</strong>，一次性买断 <strong>[Shadowrocket](/clients/shadowrocket/)</strong> 是目前容错率最高的选择；
- 如果你已经在电脑端精心调教了一套 Clash YAML 分流策略和覆写规则，希望在 iPhone/iPad 上原样同步而不折腾两套格式，选择 <strong>[Stash](/clients/stash/)</strong> 最为顺手；
- 如果你不需要复杂的 MITM 脚本，也不想额外购买外区付费应用，先从免费的 <strong>[Streisand](/clients/streisand/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong> 或 <strong>[Karing](/clients/karing/)</strong> 起步已经完全够用；
- 此外请注意 iOS 对内存的严格限制：当网络扩展插件（`NEPacketTunnelProvider`）内存占用超过系统配额时会被系统强杀断网，因此尽量不要在 iOS 客户端里塞入几十万条冗余的超大广告屏蔽规则集，保持精简的规则分流反而更稳定省电。

---

## 四、Android（安卓）全解析：官方渠道验证、NekoBox 高危警示与后台保活

与苹果封闭生态相反，Android 开放了 `VpnService` 系统接口与侧载 APK 安装权限，客户端生态百花齐放、全部开源免费，但同时也是<strong>钓鱼木马安装包、商店同名劫持以及国产系统杀后台</strong>的重灾区。

### 1. Android 主流代理客户端横向对比（核对自 `data/clients.json`）

| 客户端名称 | 底层内核 | 支持配置格式与协议 | 推荐下载渠道 | 核心优势 | 局限与高危安全提示 |
|---|---|---|---|---|---|
| <strong>[FlClash](/clients/flclash/)</strong> | Mihomo | Clash YAML；SS、VMess、VLESS、Trojan、Hy2、TUIC | <strong>GitHub Releases</strong>（`chen08209/FlClash`） | 基于 Flutter，Windows/macOS/Linux 与 Android 交互逻辑高度统一，界面干净 | 仅支持 Clash YAML 订阅格式；不支持 iOS |
| <strong>[v2rayNG](/clients/v2rayng/)</strong> | Xray-core | 节点链接 / Base64；VLESS、VMess、Trojan、SS、Hy2、WireGuard | <strong>GitHub Releases</strong>（`2dust/v2rayNG`） / 官方 Google Play | 安卓生态历史最久、内存占用极低、支持扫码导入与快速分应用代理 | 不支持完整 Clash YAML 策略组可视化界面 |
| <strong>[Clash Meta for Android (CMFA)](/clients/clash-meta-for-android/)</strong> | Mihomo | Clash YAML；SS、VMess、VLESS、Trojan、Hy2、TUIC | <strong>GitHub Releases</strong>（`MetaCubeX/ClashMetaForAndroid`） | 经典 Mihomo 安卓端，完整兼容机场策略组、自动测速与分应用代理 | 新机型必须配合电池白名单保活；需认准 MetaCubeX 官方仓库 |
| <strong>[Hiddify](/clients/hiddify/)</strong> | sing-box | sing-box JSON / Clash YAML / Base64；全栈现代协议 | <strong>GitHub Releases</strong> / 官方商店 | 自动协议解析极强，新手几乎零配置成本即可连上混合协议订阅 | 复杂策略组自定义细粒度不如 Mihomo 生态 |
| <strong>[Karing](/clients/karing/)</strong> | sing-box | Clash YAML / sing-box / Base64；主流协议 | <strong>GitHub Releases</strong>（`KaringX/karing`） / 官方商店 | 适合手里有多个备用订阅的用户在同一界面下聚合与规则路由 | 高级规则集配置需先熟悉其规则语法 |
| <strong>[sing-box (SFA)](/clients/sing-box/)</strong> | 官方 sing-box | 原生 sing-box JSON；全协议（含 ShadowTLS） | 官方文档 / GitHub / 官方商店 | 极低开销与原生性能，协议支持最前沿 | 原生只支持 JSON，普通用户不如用封装好的 Karing/Hiddify |
| <strong>[NekoBox for Android](/clients/nekobox/)</strong> | sing-box | 节点链接 / sing-box / Base64 | 仅限核对 GitHub 原仓库；<strong>严禁 Google Play 版本</strong> | 支持协议广泛、调试能力强 | <strong>高危警告</strong>：项目维护资源有限，且官方明确警示 <strong>Google Play 上同名 NekoBox 已被第三方控制</strong> |

### 2. Android 下载渠道安全防线与 NekoBox 商店高危警示

Android 新手最容易在下载安装第一步就踩中木马或劫持包，务必严格遵守以下三条渠道验证原则：

1. <strong>严禁下载 Google Play 上同名 NekoBox</strong>：根据 `data/clients.json` 收录的官方项目警示，[NekoBox for Android](/clients/nekobox/)（`MatsuriDayo/NekoBoxForAndroid`）本身已明确提示维护资源有限，且<strong>Google Play 商店上搜到的同名 NekoBox 应用已被第三方控制</strong>。直接从商店安装该同名应用存在严重的隐私与代码篡改风险。绝大多数安卓用户的稳妥替代方案是改用活跃维护的 [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[FlClash](/clients/flclash/)、[v2rayNG](/clients/v2rayng/) 或官方 [sing-box (SFA)](/clients/sing-box/)。
2. <strong>绝不从国内搜索引擎广告位或第三方软件站下载 APK</strong>：在国内浏览器搜索“v2rayNG 下载”或“Clash 安卓版”时，排在前面的第三方软件园、下载站和网盘整合包经常把开源客户端反编译后注入广告 SDK、远控木马或后台劫持剪贴板订阅令牌。开源工具必须核对作者唯一的 `github.com` 仓库 Releases 页面，下载对应手机 CPU 架构的安装包（现代主流安卓手机基本为 `arm64-v8a`）。
3. <strong>传统商业 VPN 请认准官方官网或官方 Play 页面</strong>：Proton VPN、Mullvad、Windscribe 等正规商业 VPN 在官网直接提供校验过的 Android APK（部分如 Mullvad 还提供 F-Droid 渠道），切勿下载所谓的“VIP 永久破解版 VPN APK”。

### 3. Android 后台保活与分应用代理（Split Tunneling）实操要点

很多安卓用户装好软件后发现“刚切出去回个微信还正常，锁屏放口袋十分钟再打开就彻底断网”，或者发现“开了 VPN 后微信收图片转圈圈、银行 App 提示安全环境异常”。这需要同时解决安卓特有的两项配置：

- <strong>第一步：解除系统电池优化与后台查杀（保活）</strong>
  国产定制 Android 系统（小米澎湃 OS / MIUI、OPPO ColorOS、vivo OriginOS、华为 HarmonyOS 等）为了跑出极限待机续航，会在屏幕熄灭数分钟后自动冻结或杀掉后台运行的服务进程。请按以下三步放行你的 VPN 或代理客户端：
  1. 进入系统“设置 → 应用管理 → 找到对应 VPN/代理软件 → 电池 / 耗电管理”，将策略从“智能限制/优化”改为<strong>“无限制 / 允许后台高耗电”</strong>；
  2. 打开应用权限中的<strong>“允许自启动 / 允许后台运行”</strong>（部分机型在安全中心或手机管家中）；
  3. 回到多任务最近使用界面，长按或下拉对应软件卡片点击<strong>“锁定（小锁图标）”</strong>，防止一键清理内存时把代理核心进程顺手清掉。
- <strong>第二步：开启分应用代理（Per-App Proxy，安卓核心优势）</strong>
  与 iOS 受沙盒限制不同，Android 的 `VpnService` 原生允许在启动隧道时精确指定“哪些 App 走代理、哪些 App 绕过代理直连”。无论是传统的 NordVPN/Surfshark/Proton VPN（内置 Split Tunneling），还是 v2rayNG/FlClash/CMFA/Hiddify（内置分应用代理黑/白名单），都强烈建议：
  - 将<strong>微信、支付宝、手机银行、政务 App、外卖打车以及国内视频网盘</strong>设为<strong>绕过代理（黑名单直连）</strong>。这样既能显著减少后台加密计算耗电、让国内 App 保持本地满速直连，又能避免网银和支付软件因为检测到海外 IP 或本地 VPN 虚拟网卡而触发安全弹窗风控；
  - 仅让浏览器、Telegram、X、YouTube、ChatGPT 等海外应用走加密通道（白名单模式更省电且更隔离）。

---

## 五、移动网络底层机制：WireGuard 省电漫游、Kill Switch 与单通道互斥

为什么有的手机开一天 VPN 几乎感觉不到额外耗电，有的手机开启后背壳发烫、电量肉眼可见往下掉？这背后的关键在于<strong>传输协议的移动端功耗模型</strong>与<strong>系统级断网保护（Kill Switch）配置方式</strong>。

### 1. 移动端协议功耗与网络切换（Roaming）对比

手机与插着网线的台式机最大的区别，是移动设备一天之内会在家里 Wi-Fi、电梯弱信号、室外 4G/5G 蜂窝网络和公司 Wi-Fi 之间切换十几次：

- <strong>传统 OpenVPN 的移动端短板</strong>：OpenVPN 诞生于早期的桌面互联网时代，握手步骤多、运行在用户态且需要持续维持长会话状态。每当手机从 Wi-Fi 切换到 5G 时，IP 地址发生变动，OpenVPN 往往需要数秒甚至十几秒重新协商 TLS 握手与密钥，频繁切网会引起显著的卡顿和 CPU 唤醒耗电。
- <strong>WireGuard / NordLynx / Lightway 的移动端优势</strong>：目前 11 款主流传统商业 VPN 几乎全部已把 <strong>WireGuard</strong>（以及 NordVPN 基于其改造的双 NAT 隐私版本 <strong>NordLynx</strong>、ExpressVPN 开源的轻量级 <strong>Lightway</strong>）作为移动端默认首选协议。WireGuard 的核心密码学设计极其精简（仅数千行核心代码），并且采用<strong>无状态漫游（Cryptokey Routing）</strong>机制：当你的手机网络从家庭 Wi-Fi 切到地铁 5G 信号时，服务端只要收到带着合法加密签名的新源 IP UDP 包就能立刻无缝续传，切换延迟通常在 1 秒以内；且在无数据传输的静默息屏状态下，WireGuard 可以进入几乎零心跳唤醒的休眠状态，待机续航明显优于 OpenVPN。
- <strong>代理协议在移动端的考量</strong>：在使用第三方移动代理客户端时，基于 TCP/TLS 的 <strong>VLESS (Reality)</strong> 与 <strong>Trojan</strong> 兼容性稳健，适合对流量伪装与稳定度要求高的场景；基于 QUIC/UDP 的 <strong>Hysteria 2</strong> 在高丢包率的弱网蜂窝信号（如高铁或信号边缘）下具有较强的拥塞控制抢带宽能力，但部分移动运营商在晚高峰可能对持续大流量 UDP 进行 QoS 限速，且 UDP 频繁建连保活在部分机型上略微费电，建议在机场订阅中保留 TCP/TLS 节点作为切换备选。更多协议底层对比可参考 [VPN 协议与代理协议对比](/vpn/protocols/)。

### 2. 移动端 Kill Switch（断网保护）与常见误锁坑

Kill Switch 的作用是：当 VPN 或代理隧道因为信号波动、切换服务器或应用被系统意外杀掉而突然断开时，立刻阻断设备的普通直连网络，防止手机在用户毫无察觉的情况下通过本地运营商网络把真实 IP 和明文 DNS 请求泄漏出去。

- <strong>iOS 端的断流防护</strong>：由于 iOS 沙盒隔离严格，部分传统商业 VPN（如 Proton VPN、NordVPN、Mullvad）在客户端内提供 Kill Switch 或借助系统级 <strong>“随选连接（Connect On Demand）”</strong> 实现自动拉起与防泄漏。但需注意，第三方代理客户端在开启类似“防泄漏严格阻断”或遭遇系统内存回收时，偶尔会出现切网后短暂无网现象，关闭重开客户端隧道即可恢复。
- <strong>Android 端的系统级 Kill Switch（原生最强但也最容易误踩）</strong>：在 Android 系统的“设置 → 网络和互联网 → VPN”中，点开你已安装的传统 VPN 或代理客户端右侧齿轮图标，可以看到两项系统级原厂开关：<strong>“始终开启的 VPN（Always-on VPN）”</strong> 与 <strong>“阻止未使用 VPN 的连接（Block connections without VPN）”</strong>。
  - <strong>优势</strong>：这是操作系统内核防火墙层面的硬性 Kill Switch，哪怕客户端进程本身崩溃闪退，系统也会死死掐断所有普通联网通道，直到隧道重建成功。
  - <strong>常见大坑警示</strong>：如果你开启了“阻止未使用 VPN 的连接”，某天你自己在客户端里手动点了“断开连接”（比如临时想测一下本地网速或连酒店门户 Wi-Fi 认证页面），你会发现整部手机<strong>彻底没有网络、所有 App 全部提示无互联网连接</strong>——很多人误以为手机坏了或被运营商断网，实际上只要回到 Android 系统设置 VPN 详情页，暂时关掉“阻止未使用 VPN 的连接”即可恢复直连。此外，系统原生的强制阻断开关有时会与客户端内的“分应用代理绕过”产生策略冲突，导致被排除直连的微信也一起断网，建议仅在高隐私刚需场景下开启。

### 3. 单一系统 VPN 通道互斥规则（重要常识）

无论是 iOS/iPadOS 还是 Android，操作系统底层在同一时刻<strong>只允许存在 1 个处于活动状态的系统级 VPN 虚拟网卡接口</strong>（iOS 为 `utun`，Android 为 `VpnService`）。这意味着：
- 你<strong>不能</strong>在手机上同时开启 NordVPN 和 Shadowrocket；
- 你<strong>不能</strong>在开启 FlClash 或 v2rayNG 的同时，又去启动一个同样靠创建本地 VPN 虚拟网卡来拦截广告的去广告工具（如本地版 AdGuard VPN 模式）或某些开启 VPN 接口的网游加速器——后启动的应用会直接向系统申请接管虚拟网卡，把前面正在运行的 VPN 或代理瞬间挤掉线。如果既要代理翻墙又要去广告，正确做法是在 Shadowrocket、Stash、Quantumult X、FlClash 或 Karing 内部直接加载相应的去广告规则集，让所有分流与拦截都在同一个虚拟网卡内核里一次性完成。

---

## 六、常见问题（FAQ）

### 1. 手机上使用传统商业 VPN App 和 Shadowrocket、FlClash、v2rayNG 这类代理客户端有什么区别？
传统商业 VPN App（如 NordVPN、Proton VPN、Mullvad 官方移动版）是账号与服务器绑定的系统级全局加密工具，核心解决海外公共 Wi-Fi 防监听与隐私审计，中国内地连通性在本站统一标注为 `not_tested`；而 Shadowrocket、Stash、FlClash、v2rayNG、Hiddify、Karing 属于不含任何节点的不收费或一次买断“空壳客户端”，需导入第三方通用订阅或自建节点，支持精细规则分流，适合国内跨境分流与多机场聚合管理。

### 2. iPhone / iPad 下载 Shadowrocket、Stash 或传统 VPN 时，怎样防止被远程锁机？
绝对禁止在手机系统“设置”最顶部的 Apple ID / iCloud 界面登录任何他人分享或购买的共享外区账号，一旦对方开启“查找我的 iPhone”即可远程将设备标记丢失并勒索锁机。正确且唯一的合规做法是只打开 App Store 应用商店本身，点击右上角头像拉到底部退出当前账号，登录外区账号完成下载后再立即切回自己的主力 Apple ID，长期使用建议自行注册专用外区账号。

### 3. iOS 端不想花钱买 Shadowrocket、Stash 或 Quantumult X，有哪些正规免费替代客户端？
如果使用的机场服务商支持标准通用订阅，iOS 用户可以在外区 App Store 免费下载 Streisand（支持 VLESS-Reality 等现代协议）、Hiddify（基于 sing-box、上手简单）或 Karing（基于 sing-box、支持多订阅统一管理）以及 Clash Mi（轻量 Clash YAML 支持）。但需先确认服务商并非“仅限专属客户端”的封闭架构。

### 4. 为什么官方特别警告千万不要在 Google Play 下载 NekoBox？安卓手机应该从哪里下客户端？
NekoBox for Android（MatsuriDayo/NekoBoxForAndroid）官方项目明确提醒其维护资源有限，并发布高危警告指出 Google Play 商店中同名 NekoBox 应用已被第三方控制，存在严重安全风险。Android 用户应优先选用活跃维护的 FlClash、v2rayNG、Clash Meta for Android（CMFA）、Hiddify、Karing 或官方 sing-box（SFA），并且务必通过作者唯一的 GitHub Releases 页面下载安装包，避开国内流氓下载站与网盘整合包。

### 5. 为什么安卓手机熄屏几分钟后代理或 VPN 就会自动断网，怎么解决后台保活？
国产 Android 定制系统（如澎湃 OS、ColorOS、OriginOS 等）普遍带有激进的后台省电查杀机制，会挂起长时间保持网络连接的服务进程。解决办法是在系统“设置 → 电池 / 应用耗电管理”中将 VPN 或代理客户端设为“无限制 / 允许后台高耗电”，在最近任务界面向下锁定应用卡片防止一键清理，并关闭系统的“长期不用自动休眠”限制。

### 6. Android 的分应用代理和 iPhone 的分流规则有什么不同？为什么手机上不能同时开两个 VPN？
Android 系统接口允许针对单个 App 精细放行或拦截（Split Tunneling / 分应用代理），建议将微信、支付宝、银行及国内生活类 App 设为直连（绕过代理），既能降低耗电与国内延迟，又能防止风控；iOS 受系统沙盒隔离限制，通常无法像安卓那样按单个 App 简单白名单排除，主要依赖代理客户端内置的域名列表与 GeoIP 规则完成国内外分流。此外，Android 和 iOS 同一时刻都只允许存在 1 个活动的系统 VPN 虚拟网卡通道，后开启的 VPN、代理软件或本地 VPN 去广告工具会直接挤掉前者。

### 7. 手机端用 WireGuard 真的比 OpenVPN 更省电吗？开启 Kill Switch 会有什么副作用？
是的。WireGuard（以及基于其改造的 NordLynx 或轻量级的 Lightway）代码极简且支持无状态连接漫游，当手机在室外 4G/5G 蜂窝网络与室内 Wi-Fi 之间切换时通常能在 1 秒内无感重连，后台心跳与 CPU 唤醒次数明显低于传统 OpenVPN，待机耗电和发热更低。移动端开启系统级 Kill Switch（例如 Android 系统的“始终开启的 VPN + 阻止未使用 VPN 的连接”或 iOS 的“随选连接”）可防止断网瞬间真实 IP 泄漏，但需注意一旦你在 Android 上打开了“阻止未使用 VPN 的连接”，手动关闭 VPN 后整部手机将完全无法联网，直到重新连上 VPN 或关闭该系统开关。

---

## 七、延伸阅读与移动端配置入口

- <strong>核心专题与协议</strong>：[VPN 推荐与比较中心](/vpn/) · [免费 VPN 与付费 VPN 深度对比](/vpn/free-vs-paid/) · [VPN 协议与代理协议对比](/vpn/protocols/) · [传统 VPN vs 代理机场深度对照](/compare/vpn-vs-airport/)
- <strong>移动端实操与客户端专题</strong>：[iPhone / Android 手机配置指南](/guides/mobile-setup/) · [移动端与软路由客户端全览](/clients/mobile-router/) · [代理客户端全量数据库](/clients/)
- <strong>iOS 客户端单页档案</strong>：[Shadowrocket](/clients/shadowrocket/) · [Stash](/clients/stash/) · [Quantumult X](/clients/quantumult-x/) · [Surge 5](/clients/surge/) · [Streisand](/clients/streisand/) · [Hiddify](/clients/hiddify/) · [Karing](/clients/karing/) · [Clash Mi](/clients/clash-mi/)
- <strong>Android 客户端单页档案</strong>：[v2rayNG](/clients/v2rayng/) · [FlClash](/clients/flclash/) · [Clash Meta for Android](/clients/clash-meta-for-android/) · [sing-box (SFA)](/clients/sing-box/) · [NekoBox 风险档案](/clients/nekobox/)
- <strong>安全与账单避坑</strong>：[免费 VPN 隐私陷阱分析](/risk/pitfalls-free-vpn/) · [传统 VPN 首购与续费成本全解](/pricing/vpn-renewal/)
