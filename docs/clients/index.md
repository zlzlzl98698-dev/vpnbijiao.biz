---
title: 2026 六大平台代理客户端软件选择指南与全量数据库（24 款对比与安全规范）
description: 覆盖 Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt 软路由 24 款主流代理客户端的内核、配置格式、专属客户端 vs 通用订阅对比、官方下载安全核验及兼容性全表。
schemaType: CollectionPage
primaryKeyword: 代理客户端
secondaryKeywords:
  - Clash Verge Rev
  - v2rayN
  - Shadowrocket
  - FlClash
  - OpenClash
  - sing-box
pubDate: 2026-11-27
updatedDate: 2026-11-27
faq:
  - q: 代理客户端是买了就能直接翻墙吗？它和机场订阅、传统 VPN 有什么区别？
    a: 不能。本页收录的 24 款第三方开源或商业代理客户端（如 Clash Verge Rev、v2rayN、Shadowrocket 等）都是不包含服务器节点的“空壳协议工具”，必须配合支持第三方通用订阅的机场订阅链接或自建服务器节点才能联网；而传统商业 VPN 通常是账号与服务器绑定的闭源一体端。
  - q: 为什么飞猫云、隐形人、SOGO云等机场的账号无法导入 Clash Verge Rev 或 Shadowrocket？
    a: 因为部分服务商采用“仅限专属客户端”的封闭模式。根据本站兼容性数据库审计，飞猫云、隐形人、无忧链接（2026 年 10 月起）、Firefly、灵猫网络、SOGO云、闪跃、全球云共 8 家品牌在资料中不提供第三方通用订阅链接，只能使用其官方专用登录器，无法接入 Clash、Shadowrocket 或 OpenWrt 软路由。
  - q: Windows、macOS、Android、iOS、Linux 和 OpenWrt 六大系统分别首选哪款客户端？
    a: Windows 与 macOS 新手及常规 Clash 订阅用户首选 Clash Verge Rev，自建或混用协议选 v2rayN，追求电脑与安卓统一界面选 FlClash；Android 端 Xray/Base64 路线选 v2rayNG，Clash YAML 路线选 FlClash 或 Clash Meta for Android；iOS/iPadOS 通用兼容首选付费的 Shadowrocket，复用桌面 Clash 配置选 Stash，免费方案可选 Streisand、Hiddify 或 Karing；Linux 无桌面选 v2rayA；OpenWrt 软路由主力选 OpenClash 或 PassWall2，OpenWrt 24.10+ 新固件可选 Nikki。
  - q: 为什么在 Google Play 搜到的 NekoBox for Android 不能下载？
    a: NekoBox for Android（MatsuriDayo/NekoBoxForAndroid）官方项目明确提醒其维护资源有限，并发布高危警告称 Google Play 上同名 NekoBox 应用已被第三方控制，切勿从 Google Play 下载。安卓用户如需使用应严格核对 GitHub 原仓库发布页，或直接改用活跃维护的 Hiddify、Karing 或官方 sing-box for Android (SFA)。
  - q: Mihomo Party 还能继续作为首选桌面客户端使用吗？
    a: 不建议未经核实直接作为新手首选。本站资料特别提示，Mihomo Party 的项目维护活跃度与归档/迁移动态需要单独核实，目前在 Windows、macOS 与 Linux 桌面端应优先选用活跃维护的 Clash Verge Rev、FlClash 或 v2rayN。
  - q: OpenWrt 软路由安装 Nikki 为什么经常失败或无法启动？
    a: Nikki（OpenWrt-nikki）对固件版本有硬性限制，明确要求 OpenWrt 24.10 及以上版本并围绕新版 nftables/fw4 防火墙架构设计，老版本 OpenWrt 固件无法直接安装运行。部署前应先检查系统版本、CPU 架构及包管理器（opkg 或 apk）匹配情况。
  - q: macOS 安装 Clash Verge Rev 或 FlClash 时如何避免下错安装包？
    a: Apple 电脑存在两种截然不同的处理器架构：M1 至 M4 等 Apple Silicon 芯片必须下载后缀包含 arm64 或 aarch64 的安装包，而老款 Intel 芯片 Mac 必须下载 x64（或 x86_64）安装包。下载前应在苹果左上角“关于本机”中确认芯片类型，避免无法打开或依赖异常转译。
  - q: iPhone / iPad 下载 Shadowrocket、Stash 或 Quantumult X 时怎样防止被锁机？
    a: 这几款软件均未在中国区 App Store 上架，且属外区付费应用。防锁机的铁律是绝不在手机系统“设置”顶部的 iCloud 账户中登录任何他人或来历不明的共享 Apple ID；仅应在 App Store 应用内部点击头像退出并切换自备外区账号下载，下载完毕后立即切回主用账号。
  - q: Clash YAML、Base64 节点订阅和 sing-box JSON 三种订阅格式可以混用吗？
    a: 不可以直接混用。Clash Verge Rev、FlClash、Clash Mi、Stash 与 OpenClash 原生依赖 Clash YAML 配置；v2rayNG 等经典 Xray 客户端原生读取单节点链接或 Base64 订阅；sing-box 官方客户端（SFA/SFI/SFM）则原生要求 sing-box JSON。而 v2rayN、Hiddify、Karing 与 Shadowrocket 对多种格式兼容性更宽，混用格式前需确认客户端是否内置解析转换能力，切勿把机场订阅直接粘贴到来源不明的在线转换站以防令牌泄漏。
  - q: 什么是客户端内核？Mihomo 和 sing-box 选哪个更好？
    a: 客户端图形界面只是外壳，真正负责流量转发、协议加解密与规则匹配的是底层代理内核。Mihomo（Clash.Meta）围绕 Clash YAML 与策略组生态构建，国内机场原生下发适配率极高；sing-box 则是下一代高性能统一内核，对 VLESS-Reality、Hysteria 2、TUIC 与多协议原生支持完整、内存占用低，适合原生 JSON 用户或配合 Karing/Hiddify 使用。
  - q: 在网页搜索“Clash 下载”或“v2rayN 中文版”找到的网盘整合包有什么风险？
    a: 搜索引擎广告位、第三方下载站与不明网盘分享的所谓“绿色整合版”“汉化破解版”极易被植入木马、窃取剪贴板加密货币地址或回传机场订阅令牌。所有开源客户端必须认准作者唯一官方 GitHub Releases 页面或官方应用商店入口核验发布者后再下载。
---

# 六大操作系统代理客户端软件选择指南与全量数据库

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  :sources="['第三方代理客户端.txt', 'data/clients.json (24款)', 'data/compatibility.json (32家机场)', 'GitHub Releases 与 App Store 官方页面']"
  :limitations="[
    '本页聚焦客户端工具选型、内核差异、兼容性核查与下载安全规范，完整安装实操步骤请前往 /guides/ 分平台教程',
    'NekoBox for Android 存在官方维护受限及 Google Play 同名应用被第三方控制的高危风险提示',
    'Mihomo Party 须单独核实最新维护动态，Nikki 硬性要求 OpenWrt 24.10 及以上版本'
  ]"
/>

## 1. 核心选型结论（Answer-First）

选择代理客户端只有一条铁律：<strong>先看您的服务商是否开放第三方通用订阅，再按操作系统、内核生态与官方安全渠道选型，绝不在非官方渠道下载任何整合安装包。</strong>

如果您购买的服务支持第三方订阅导入（例如 [光速云](/brands/guangsu/)、[梯子云](/brands/tiziyun/)、[速界](/brands/sujie/)、[小明Cloud](/brands/xiaoming/) 等），六大操作系统的核心首选推荐如下：

| 操作系统 | 常规首选（新手 / 主流机场） | 进阶 / 多协议 / 替代首选 | 高危避坑与关键前提 | 分区专题与实操入口 |
|---|---|---|---|---|
| <strong>Windows</strong> | [Clash Verge Rev](/clients/clash-verge-rev/)（Mihomo 内核，界面现代且 TUN 完善） | [v2rayN](/clients/v2rayn/)（Xray/sing-box 多核心）、[FlClash](/clients/flclash/) | 勿信搜索引擎广告整合包；[Mihomo Party](/clients/mihomo-party/) 需先核实维护状态 | [桌面端架构对比](/clients/desktop/) · [Win/Mac 配置教程](/guides/desktop-setup/) |
| <strong>macOS</strong> | [Clash Verge Rev](/clients/clash-verge-rev/)（原生适配 Apple Silicon 与 Intel） | [FlClash](/clients/flclash/)、[Stash](/clients/stash/)、[Surge Mac](/clients/surge/)、[SFM](/clients/sing-box/) | 严格区分 `arm64 / aarch64`（M 系列芯片）与 `x64`（Intel 芯片） | [桌面端架构对比](/clients/desktop/) · [Win/Mac 配置教程](/guides/desktop-setup/) |
| <strong>Android</strong> | [FlClash](/clients/flclash/)（Clash 生态）或 [v2rayNG](/clients/v2rayng/)（Xray/Base64） | [CMFA](/clients/clash-meta-for-android/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[SFA](/clients/sing-box/) | <strong>严禁下载 Google Play 上已被第三方控制的同名 NekoBox</strong> | [移动端指南](/clients/mobile-router/) · [手机配置教程](/guides/mobile-setup/) |
| <strong>iOS / iPadOS</strong> | [Shadowrocket（小火箭）](/clients/shadowrocket/)（外区付费，兼容最广） | [Stash](/clients/stash/)（Clash YAML）、[Streisand](/clients/streisand/) / [Hiddify](/clients/hiddify/) / [Karing](/clients/karing/)（免费） | 外区付费应用；<strong>切勿在系统设置登录不明共享 iCloud 以防锁机</strong> | [移动端指南](/clients/mobile-router/) · [手机配置教程](/guides/mobile-setup/) |
| <strong>Linux</strong> | [Clash Verge Rev](/clients/clash-verge-rev/)（桌面 `.deb`/`.rpm`/`.AppImage`） | [v2rayA](/clients/v2raya/)（无桌面服务器/Web 控制台）、[FlClash](/clients/flclash/)、[v2rayN](/clients/v2rayn/) | 无图形界面的服务器或 NAS 环境建议用 v2rayA 并限制 Web 端口访问 | [桌面端架构对比](/clients/desktop/) · [规则与 TUN 设置](/guides/rules-tun-dns/) |
| <strong>OpenWrt</strong> | [OpenClash](/clients/openclash/)（Clash YAML）或 [PassWall2](/clients/passwall2/)（Xray/sing-box） | [Nikki](/clients/nikki/)（仅限 ≥24.10）、[HomeProxy](/clients/homeproxy/)（ImmortalWrt 原生） | <strong>Nikki 硬性要求 OpenWrt ≥24.10</strong>；部署前核对 CPU 架构与 `nftables/fw4` | [移动端与软路由](/clients/mobile-router/) · [OpenClash vs PassWall2](/compare/clients/openclash-vs-passwall2/) |

反之，如果您使用的是[飞猫云](/brands/feimao/)、[隐形人](/brands/yinxingren/)、[SOGO云](/brands/sogo/)等<strong>仅限专属客户端</strong>的服务商，则<strong>不需要也不能够</strong>安装上述第三方通用客户端，直接前往服务商官网下载其自带登录器即可。全站 32 家机场的支持边界可随时通过[客户端兼容性查询工具](/tools/compatibility/)即时检索。

---

## 2. 代理客户端是什么？厘清“空壳工具”、机场订阅与传统 VPN 的关系

很多初学者容易把“下载安装好 Clash Verge Rev 或 Shadowrocket”误认为“已经买好了网络加速服务”，打开软件后却发现列表为空、无法连接。理解客户端与后端服务的关系，是避免踩坑的第一步。

### 2.1 空壳协议工具 vs 节点订阅服务

本数据库收录的 24 款客户端软件，本质上都是<strong>不含任何自有服务器线路的“空壳网络代理工具”</strong>。它们运行在您的手机、电脑或路由器上，负责完成四件事：解析节点配置、接管系统代理或虚拟网卡（TUN）流量、按规则分流国内外域名请求，以及使用特定加密代理协议与远端服务器通信。

真正决定连接速度、晚高峰稳定性、跨境专线质量（如 IEPL / IPLC / 中转）以及流媒体和 AI 解锁能力的，是后端的<strong>代理服务器节点与订阅服务</strong>（常见形式为机场套餐提供的订阅链接，或用户自己在海外 VPS 上部署的节点）。换言之，<strong>客户端软件就像播放器，订阅链接才是片源</strong>——只有播放器没有片源无法联网，片源不兼容播放器的解码格式同样会报错。

### 2.2 与传统商业 VPN 客户端的本质区别

与代理机场生态不同，[VPN 与加速器专题](/vpn/)中所收录的传统商业 VPN（例如 NordVPN、ExpressVPN、Surfshark、Proton VPN、Mullvad 等）采用的是“服务商绑定式一体客户端”。您无需寻找第三方通用工具，也无需处理 Clash YAML 或 Base64 订阅链接，只要下载品牌官方应用程序并输入会员账号密码即可连接其自有服务器。然而，传统商业 VPN 往往针对全球公共互联网加密隐私设计，在面对中国内地复杂的跨境网络环境下通常缺少针对性的中转优化，且协议灵活性与自定义分流能力远不如基于 Mihomo 或 sing-box 内核的开源代理客户端。关于两类服务的底层架构差异，可参阅[传统 VPN 与机场区别](/compare/vpn-vs-airport/)。

---

## 3. 专属客户端模式 vs 第三方通用订阅模式深度对比

在挑选客户端之前，您必须先确认自己所购买（或准备购买）的服务商属于哪一种客户端分发模式。根据本站对 32 家机场品牌数据库（`data/compatibility.json`）的逐条审计，目前行业内存在三种截然不同的支持格局：

### 3.1 两种核心模式的架构与体验差异

| 比较维度 | 纯专属客户端模式（封闭登录器） | 第三方通用订阅模式（及“双支持”模式） |
|---|---|---|
| <strong>代表服务形式</strong> | 服务商自行封装图形客户端，登录账号即下发内置节点 | 后台生成标准订阅 URL（YAML / Base64 / JSON），由用户自行导入第三方软件 |
| <strong>新手上手门槛</strong> | 极低：无需理解内核、配置格式、规则覆写或订阅转换 | 中等：需自行从 GitHub 或外区 App Store 下载客户端并粘贴订阅地址 |
| <strong>软路由与 Linux 支持</strong> | 普遍受限：绝大多数专属端不提供 OpenWrt 固件插件（极少数如 SOGO云声明覆盖主流软路由除外） | 极佳：支持 OpenClash、PassWall2、Nikki、HomeProxy 与 v2rayA 全屋透明代理 |
| <strong>多机场切换与备份</strong> | 极差：无法在一个客户端内同时管理多家机场节点或设置故障自动切换 | 极佳：可在 Clash Verge Rev、Karing、Shadowrocket 中聚合多个备用订阅 |
| <strong>自定义规则与调试</strong> | 极低：分流策略、DNS 设置与节点测速逻辑由官方写死 | 极高：支持自定义规则集、Fake-IP / Redir-Host 切换、TUN 接管命令行工具 |
| <strong>风险提示</strong> | 封闭端源代码通常不开源，安全性与日志行为依赖厂商信用；换机场需重装新客户端 | 订阅链接含鉴权令牌，切勿粘贴至来源不明的在线订阅转换网站 |

### 3.2 32 家品牌兼容性审计名单拆解

根据 `data/compatibility.json` 的核实结果，32 家品牌按客户端支持形态明确划分为以下四组：

1. <strong>8 家纯专属客户端品牌（`proprietaryClient: true, thirdPartySubscription: false`，不可导入 Clash/Shadowrocket）</strong>：
   - [飞猫云](/brands/feimao/)：仅走专属客户端模式，下载登录即用，不需配 Clash/订阅链接。
   - [隐形人](/brands/yinxingren/)：明确不提供第三方订阅链接，必须使用自带专属客户端（Clash/Shadowrocket 不可用）。
   - [无忧链接](/brands/wuyou/)：资料标注 <strong>2026 年 10 月起</strong>改用官方专属客户端登录即用（汇总表旧备注曾写“订阅无需转换”，存在版本演进差异）。
   - [Firefly](/brands/firefly/)：<strong>2026 年 10 月起</strong>改用专属客户端下载登录即用，不提供订阅链接。
   - [灵猫网络](/brands/lingmao/)：<strong>2026 年 10 月起</strong>采用专属客户端下载登录即用，不提供订阅链接。
   - [SOGO云](/brands/sogo/)：仅自研客户端（资料标注覆盖 Win/macOS/iOS/Android/主流软路由），不提供订阅链接。
   - [闪跃](/brands/shanyue/)：专属客户端下载登录即用，不提供订阅链接。
   - [全球云](/brands/quanqiu/)：专属客户端下载登录即用，不提供订阅链接。

2. <strong>11 家“自研客户端 + 第三方订阅”双支持品牌（兼顾小白一键上手与进阶自由度）</strong>：
   - [光速云](/brands/guangsu/)、[大佬云](/brands/dalaoyun/)、[极连云](/brands/jilian/)、[光年梯](/brands/guangnian/)、[速界](/brands/sujie/)、[闪电鼠](/brands/shandianshu/)、[云界线](/brands/yunjiexian/)、[榴莲云](/brands/liulianyun/)、[神行加速](/brands/shenxing/)、[环球梯](/brands/huanqiuti/)、[梯子云](/brands/tiziyun/)。其中梯子云以“自研全平台一键登录客户端 + 支持通用订阅双支持”为核心卖点，光速云则同时覆盖自研客户端与 Clash、Shadowrocket、OpenClash 等主流工具。

3. <strong>已明确支持第三方订阅（无自研或自研形态未明）的 2 家品牌</strong>：
   - [小明Cloud](/brands/xiaoming/)：不主打自研客户端，明确支持 Clash、Shadowrocket 等第三方订阅导入。
   - [可信云](/brands/kexin/)：资料明确标注支持第三方客户端。

4. <strong>客户端形态待核实 / 存在口径说明的 11 家品牌（`dataStatus: unverified`）</strong>：
   - [暮光加速](/brands/muguang/)（覆盖五端但形态待官网核实）、[微风网络](/brands/weifeng/)、[星岛梦](/brands/xingdaomeng/)、[唯兔云](/brands/weitu/)、[二猫云](/brands/ermao/)（配备独家定制客户端，是否支持第三方订阅未写明）、[宇宙云](/brands/yuzhou/)（正文待核实，汇总表曾提自研客户端）、[U1S1](/brands/u1s1/)、[一翻云](/brands/yifan/)（备注提兼容主流第三方客户端但主数据状态仍待核实）、[灵动云](/brands/lingdong/)、[浪网](/brands/langwang/)、[边缘节点 EdgeNova](/brands/edgenova/)。

> <strong>选型行动建议</strong>：如果您明确计划在软路由（OpenClash / PassWall2）或自购的 Shadowrocket / Surge 中使用，购买前务必先进入[客户端兼容性查询工具](/tools/compatibility/)或[品牌数据库](/brands/)核验，避开上述 8 家纯专属客户端品牌，优先从双支持品牌中筛选。

---

## 4. 操作系统 × 24 款客户端全量静态兼容总表

下表依据 `data/clients.json` 完整收录全部 <strong>24 款代理客户端</strong>的独立档案入口。无论您的设备是否开启 JavaScript，均可直接按覆盖系统、核心内核、配置格式、收费授权及维护风险状态进行静态速查与跳转：

| 客户端档案 | 核心内核 | 覆盖操作系统 | 主要配置格式 | 开源与付费属性 | 维护状态与核心风险提醒 |
|---|---|---|---|---|---|
| [Clash Verge Rev](/clients/clash-verge-rev/) | Mihomo (Clash.Meta) | Windows / macOS / Linux | Clash YAML | GPL-3.0 开源免费 | 活跃维护；macOS 区分芯片，谨防钓鱼安装包 |
| [v2rayN](/clients/v2rayn/) | Xray-core / sing-box / Mihomo | Windows / macOS / Linux | 节点链接 / Base64 / JSON / Clash YAML | GPL-3.0 开源免费 | 活跃维护；仅从官方 GitHub 下载，避开第三方整合包 |
| [FlClash](/clients/flclash/) | Mihomo | Windows / Android / macOS / Linux | Clash YAML | GPL-3.0 开源免费 | 活跃维护；暂未上架 iOS App Store |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | Mihomo / Clash-rs / Clash | Windows / macOS / Linux | Clash YAML | GPL-3.0 开源免费 | 活跃维护；下载时核对校验和 |
| [Hiddify](/clients/hiddify/) | sing-box | Windows / Android / iOS / macOS / Linux | sing-box JSON / Clash YAML / Base64 | GPL-3.0 开源免费 | 活跃维护；与个别老旧 Clash 复杂覆写脚本可能存在差异 |
| [Karing](/clients/karing/) | sing-box | Windows / Android / iOS / macOS / Linux | Clash YAML / sing-box / Base64 | 开源（见仓库协议） | 活跃维护；iOS 需核对官方商店发布者 |
| [Clash Mi](/clients/clash-mi/) | Mihomo | Windows / Android / iOS / macOS / Linux | Clash YAML | 开源免费 | 活跃维护；功能轻量聚焦，高阶脚本调试较少 |
| [Mihomo Party](/clients/mihomo-party/) | Mihomo | Windows / macOS / Linux | Clash YAML | 开源 | <strong>需核实维护状态</strong>：须单独关注归档/迁移动态，新手首选 CVR 或 FlClash |
| [v2rayNG](/clients/v2rayng/) | Xray-core | Android | 节点链接 / Base64 订阅 | GPL-3.0 开源免费 | 活跃维护；不支持完整 Clash YAML 策略组，避开流氓下载站 APK |
| [Clash Meta for Android](/clients/clash-meta-for-android/) | Mihomo | Android | Clash YAML | GPL-3.0 开源免费 | 活跃维护；认准 MetaCubeX 仓库，需配电池白名单保活 |
| [NekoBox for Android](/clients/nekobox/) | sing-box | Android | 节点链接 / sing-box / Base64 | GPL-3.0 开源 | <strong>维护受限 + 高危警告</strong>：严禁下载已被第三方控制的 Google Play 版 |
| [sing-box 官方客户端](/clients/sing-box/) | sing-box | Android / iOS / macOS / Linux | 原生 sing-box JSON | GPL-3.0 开源 | 活跃维护；原生仅吃 JSON，不熟悉配置的新手建议用 Karing/Hiddify |
| [Shadowrocket（小火箭）](/clients/shadowrocket/) | 自研规则引擎 | iOS / iPadOS | 节点链接 / Base64 / 通用订阅 / 模块 | 商业闭源付费（约 \$2.99） | 活跃维护；需外区 App Store 购买，严禁在系统设置登录共享 iCloud |
| [Stash](/clients/stash/) | Clash 兼容引擎 | iOS / iPadOS / macOS | Clash YAML | 商业闭源付费 | 活跃维护；售价高于 Shadowrocket，需外区 App Store 购买 |
| [Quantumult X（圈 X）](/clients/quantumult-x/) | 自研引擎 | iOS / iPadOS | Quantumult X 专属配置 | 商业闭源付费 | 活跃维护；勿导入来历不明的 MITM 远程重写脚本 |
| [Surge (Surge 5 / Surge Mac)](/clients/surge/) | Surge 自研引擎 | iOS / iPadOS / macOS | Surge INI 配置 | 高价商业授权（含内购/升级） | 活跃维护；面向开发者与网络调试，普通用户购买成本过高 |
| [Streisand](/clients/streisand/) | Xray / sing-box 多协议 | iOS / iPadOS | 节点链接 / Base64 | 免费（商店说明为准） | 活跃维护；需从外区 App Store 获取，复杂策略组弱于 Stash |
| [Potatso](/clients/potatso/) | 自研轻量引擎 | iOS / iPadOS | 基础节点与规则 | 免费/内购 | <strong>老旧协议向</strong>：仅支持 SS/SSR/SOCKS/HTTP，不适用 VLESS/Hysteria2 |
| [OneClick](/clients/oneclick/) | 基础多协议内核 | iOS / iPadOS | 订阅链接 | 免费（含基础功能） | 活跃维护；仅支持 VMess/SS/Trojan 基础订阅，高阶分流有限 |
| [v2rayA](/clients/v2raya/) | Xray-core / v2ray-core | Linux / OpenWrt | 订阅链接 / 节点链接 | AGPL-3.0 开源 | 活跃维护；Web 控制台勿直接暴露至公网，须设强密码 |
| [OpenClash](/clients/openclash/) | Mihomo / Clash | OpenWrt | Clash YAML | GPL-3.0 开源 | 活跃维护；内存/闪存占用偏高，安装前核实架构与防火墙依赖 |
| [PassWall2](/clients/passwall2/) | Xray / sing-box / Hysteria | OpenWrt | 节点订阅 / 分流规则 | GPL-3.0 开源 | 活跃维护；不能直接套用高度定制的 Clash 策略组 YAML 脚本 |
| [Nikki](/clients/nikki/) | Mihomo | OpenWrt (≥24.10) | Clash YAML | GPL-3.0 开源 | 活跃维护；<strong>硬性要求 OpenWrt 24.10 及以上版本</strong>，依赖 `nftables/fw4` |
| [HomeProxy](/clients/homeproxy/) | sing-box | OpenWrt / ImmortalWrt | sing-box 规则配置 | GPL-3.0 开源 | 活跃维护；与 ImmortalWrt 集成度高，需确认路由器剩余闪存空间 |

如需同时挑选任意两款软件并排查看差异，可直接使用[客户端横向比较器](/tools/client-compare/)或浏览下方分平台深度对比。

---

## 5. Windows 电脑客户端推荐与对比

Windows 是代理客户端生态最丰富的桌面平台，目前共有 <strong>8 款主力或备选桌面客户端</strong>纳入数据库，全部开源免费（或基于开源项目发布），主要沿 <strong>Mihomo</strong>、<strong>Xray / 多核心</strong> 与 <strong>sing-box</strong> 三条技术路线分化。

### 5.1 桌面主力与进阶梯队选型

1. <strong>常规机场订阅首选 —— [Clash Verge Rev](/clients/clash-verge-rev/)</strong>：
   基于 Rust / Tauri 框架与 Mihomo 内核打造，兼顾现代化的界面交互与较低的内存占用。它完整支持 TUN 虚拟网卡模式、可视化规则覆写（Merge / Script）、批量延迟测速与策略组切换，对国内绝大部分提供 Clash YAML 订阅的机场做到开箱即用。对于需要让命令行终端（Git、npm、pip）、Docker 或桌面 AI 客户端走代理的 Windows 用户，其 TUN 模式引导最为成熟。
2. <strong>多核心与自建节点主力 —— [v2rayN](/clients/v2rayn/)</strong>：
   Windows 平台老牌且持续活跃的开源管理端，能够同时调度 Xray-core、sing-box 与 Mihomo 多种核心。与只吃 Clash YAML 的软件不同，v2rayN 原生支持单节点分享链接（如 `vless://`、`vmess://`）、Base64 批量订阅、原生 JSON 与 Clash 配置，对关注 VLESS-Reality 最新特性、或需要把自建 VPS 节点与商用机场混编在同一面板里的技术用户极其友好。缺点是界面信息密度偏高，零基础新手初次接触容易在核心路由选项中迷路。
3. <strong>跨端统一体验 —— [FlClash](/clients/flclash/)</strong>：
   基于 Flutter 与 Mihomo 内核开发，最大价值在于与 Android 端保持高度一致的界面逻辑与操作手势。如果您的主力设备刚好是 Windows 电脑配安卓手机，使用 FlClash 可以省去两套完全不同的菜单学习成本。
4. <strong>多内核切换与高级脚本 —— [Clash Nyanpasu](/clients/clash-nyanpasu/)</strong>：
   同样支持 Windows，特点是支持 Mihomo、Clash-rs 等多内核切换对比，并提供增强的配置覆写与合并脚本能力，适合熟悉规则编写与脚本调试的桌面玩家；相对 Clash Verge Rev，其面向纯新手的社区图文教程体量略小。

### 5.2 全平台 sing-box 系与轻量化补充

- <strong>[Hiddify](/clients/hiddify/)</strong>：基于 sing-box 内核，支持自动解析 sing-box JSON、Clash YAML 与 Base64 混合订阅并自动选点，零基础新手上手极快，但在细粒度自定义策略组方面不如 Mihomo 生态丰富。
- <strong>[Karing](/clients/karing/)</strong>：同样基于 sing-box，核心特色是能够同时导入多个备用机场的订阅并在同一套规则集下统一路由分流，非常适合持有两三家备用机场的用户。
- <strong>[Clash Mi](/clients/clash-mi/)</strong>：由 KaringX 团队基于 Mihomo 打造的极简 Clash 客户端，功能聚焦基础订阅导入与规则分流，适合只需稳定上网、不需要复杂覆写脚本的轻度 Windows 用户。

### 5.3 Windows 平台重点警示：Mihomo Party 与安装包陷阱

- <strong>[Mihomo Party](/clients/mihomo-party/) 维护核实警示</strong>：虽然 Mihomo Party 的配置与覆写界面曾受到不少桌面用户欢迎，但本站资料特别提醒其项目的当前维护活跃度与归档、迁移动态<strong>需要用户独立核实</strong>，不宜未经确认就直接当作长期首选推荐；新装机建议优先考虑 Clash Verge Rev 或 FlClash。
- <strong>Windows 安装包与安全规范</strong>：常规 64 位 Windows 电脑在 GitHub Releases 下载时应选择对应 `x64-setup.exe`（或便携版压缩包，视官方仓库发布命名而定）。<strong>绝对不要</strong>通过百度等搜索引擎点击排名靠前的“Clash 中文网”“v2rayN 绿色破解版”下载任何第三方打包程序，具体安装与权限细节见[桌面端配置教程](/guides/desktop-setup/)。

---

## 6. macOS 苹果电脑客户端选型与芯片架构区分

macOS 生态在延续 Windows 开源主力阵容的同时，还拥有 Stash、Surge Mac 与官方 sing-box for macOS (SFM) 等苹果生态专属选择，目前共覆盖 <strong>10 款兼容工具</strong>。

### 6.1 必须前置确认：Apple Silicon (`arm64`) vs Intel (`x64`)

macOS 下载客户端最常见的新手报错就是“已损坏，无法打开”或架构不匹配导致的异常耗电。下载任何 `.dmg` 或 `.pkg` 安装包前，请务必点击屏幕左上角苹果图标 →「关于本机」，查看处理器信息：

- <strong>M1 / M2 / M3 / M4 等 Apple Silicon 芯片</strong>：必须下载文件名标注 `aarch64`、`arm64` 或 `apple-silicon` 的原生安装包（部分官方包会提供 `universal` 通用包）。
- <strong>早期 Intel 芯片 Mac</strong>：必须下载明确标注 `x64`、`x86_64` 或 `intel` 的安装包。切勿混用架构，否则即便依赖 Rosetta 2 强行转译也可能引发 TUN 虚拟网卡权限异常或核心启动失败。

### 6.2 macOS 各路线客户端推荐

1. <strong>开源桌面三强与进阶多核</strong>：
   - [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 与 [Clash Nyanpasu](/clients/clash-nyanpasu/) 在 macOS 上均提供原生支持，其中 Clash Verge Rev 的系统代理托管、TUN 虚拟网卡（需配合授权脚本）与菜单栏切换最为成熟。
   - [v2rayN](/clients/v2rayn/) 同样提供 macOS 版本，适合习惯用单节点链接或 Xray-core / sing-box 多核心调试的跨平台用户。
   - [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 与 [Clash Mi](/clients/clash-mi/) 为苹果电脑用户提供了轻量化的跨端替代方案，其中 Karing 和 Clash Mi 还同步覆盖了 iOS 商店渠道，便于苹果全家桶保持相似操作逻辑。
2. <strong>原生苹果生态商业与官方客户端</strong>：
   - <strong>[sing-box for macOS (SFM)](/clients/sing-box/)</strong>：由 sing-box 官方团队直接维护，直接对接 macOS Network Extension 体系，内存控制与运行效率极高，适合熟悉原生 sing-box JSON 配置文件的技术用户。
   - <strong>[Stash](/clients/stash/)</strong>：不仅支持 iOS / iPadOS，也提供 macOS 版本。它的最大优势是可以直接复用桌面端 Clash Verge Rev / Mihomo 的 Clash YAML 配置和覆写规则，并具备 HTTPS 解密调试能力，属于商业付费软件。
   - <strong>[Surge Mac](/clients/surge/)</strong>：面向 macOS 开发者、前端与网络工程师的旗舰级网络调试与代理工具。它拥有行业顶尖的 HTTP/HTTPS 抓包分析、增强网关模式（Gateway）与极高稳定度，但采用高价商业授权与版本升级机制，且部分普通机场不原生提供 Surge INI 订阅，对于单纯浏览网页和看视频的日常用户而言成本过高。

关于 macOS 首次打开未公证开源软件或授权系统代理的完整操作路径，请参考[桌面端配置教程](/guides/desktop-setup/)与[分流规则及 TUN 模式教程](/guides/rules-tun-dns/)。

---

## 7. Android 安卓客户端推荐与高危仿冒警告

Android 系统无需越狱或切换外区账号即可直接安装开源 APK 安装包，因此免费开源客户端极为丰富，共涵盖 <strong>8 款产品</strong>。但开放安装包生态也带来了更严峻的<strong>仿冒 APK 与应用商店劫持风险</strong>。

### 7.1 安卓三大技术路线对比

1. <strong>Xray / 单节点与 Base64 订阅主力 —— [v2rayNG](/clients/v2rayng/)</strong>：
   Android 端历史最久、系统占用最低且稳定性极佳的开源代理客户端。它基于 Xray-core，支持摄像头扫描节点二维码、粘贴 Base64 订阅以及精细的“分应用代理”（例如仅让海外 App 走代理，国内银行、微信、外卖完全直连不经过代理内核）。局限在于它不支持完整的 Clash YAML 策略组可视化界面，若机场仅提供复杂 Clash 策略组配置，改用 FlClash 或 CMFA 会更顺手。
2. <strong>Mihomo / Clash YAML 规则派 —— [FlClash](/clients/flclash/) 与 [Clash Meta for Android](/clients/clash-meta-for-android/)</strong>：
   - <strong>FlClash</strong>：新一代跨平台热门选择，界面现代清爽，能与 Windows/macOS/Linux 保持统一的操作习惯，完整支持 Mihomo 规则分流与节点测速。
   - <strong>Clash Meta for Android（简称 CMFA）</strong>：MetaCubeX 官方仓库维护的安卓主力 Clash 客户端，完整兼容机场提供的 Clash YAML 策略组、自动测速优选与分应用代理，在老旧与主流机型上积累了大量实操验证。
3. <strong>sing-box 生态与多订阅整合 —— [sing-box for Android (SFA)](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 与 [Clash Mi](/clients/clash-mi/)</strong>：
   - <strong>SFA</strong> 为 sing-box 官方原生安卓客户端，协议最全、性能极高，但要求标准 sing-box JSON 配置；
   - <strong>Hiddify</strong> 与 <strong>Karing</strong> 基于 sing-box 内核封装了友好的图形界面与 Clash/Base64 混合解析能力，新手无需手写 JSON 即可享受 sing-box 的 Hysteria 2 / TUIC / Reality 等新协议红利；
   - <strong>Clash Mi</strong> 则适合只需导入标准 Clash YAML 的轻度安卓用户。

### 7.2 高危安全警告：严禁下载 Google Play 同名 NekoBox！

- <strong>[NekoBox for Android](/clients/nekobox/) 高危提示</strong>：虽然 NekoBox 曾因支持协议广泛和调试能力强而受到极客玩家关注，但必须高度警惕两项现实风险：第一，原开源项目（`MatsuriDayo/NekoBoxForAndroid`）官方明确提示<strong>当前维护资源有限</strong>；第二，官方发出严肃警告——<strong>Google Play 商店中出现的同名“NekoBox”应用已被第三方控制，切勿在 Google Play 下载使用！</strong>
- <strong>安全替代方案</strong>：普通安卓用户请勿冒险寻找第三方搬运的 NekoBox APK，建议直接改用活跃维护的 [FlClash](/clients/flclash/)、[v2rayNG](/clients/v2rayng/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 或官方 [sing-box (SFA)](/clients/sing-box/)。此外，国内搜索引擎搜出的“v2rayNG 破解版”“高速下载站”极易夹带广告木马，所有 APK 均须从 GitHub Releases 核验发布者下载，并在手机系统电池管理中设置后台保活白名单（详见[手机端配置指南](/guides/mobile-setup/)）。

---

## 8. iPhone / iPad 客户端推荐、付费门槛与防锁机规范

由于苹果系统对 VPN 扩展（Network Extension）与国区 App Store 的严格上架审核政策，中国区 App Store 通常无法搜索到主流代理客户端。数据库共收录 <strong>11 款适配 iOS / iPadOS 的软件</strong>，它们在<strong>收费模式</strong>、<strong>配置格式兼容度</strong>与<strong>协议支持深度</strong>上差异巨大。

### 8.1 iOS 四大付费核心 vs 七款免费方案

| 客户端 | 付费 / 授权状态 | 核心定位与配置格式 | 适用人群与限制 |
|---|---|---|---|
| [Shadowrocket（小火箭）](/clients/shadowrocket/) | <strong>外区 App Store 付费</strong>（约 \$2.99 一次性买断，以商店实价为准） | 自研规则引擎；兼容节点链接、Base64、通用订阅与模块 | <strong>绝大多数 iPhone/iPad 首选</strong>，全网支持第三方订阅的机场几乎 100% 优先适配 |
| [Stash](/clients/stash/) | <strong>外区 App Store 付费</strong>（售价高于小火箭） | Clash 兼容引擎；原生支持 <strong>Clash YAML</strong> | 电脑用 Clash Verge Rev / Mihomo，希望 iOS 直接无缝复用同一套 YAML 与覆写规则的用户 |
| [Quantumult X（圈 X）](/clients/quantumult-x/) | <strong>外区 App Store 付费</strong> | 自研引擎；专属配置格式，以<strong>请求重写（Rewrite）与 MITM 脚本</strong>闻名 | 追求深度抓包、网页去广告/脚本重写的高阶玩家；普通机场通常需订阅转换 |
| [Surge 5](/clients/surge/) | <strong>高价商业授权</strong>（含应用内购买 / 版本升级机制） | Surge 自研引擎；Surge INI 配置，专业级抓包与网络诊断 | iOS/macOS 开发者与网络工程师；普通个人翻墙使用性价比过低 |
| [sing-box for iOS (SFI)](/clients/sing-box/) | 免费（官方原生维护） | sing-box 内核；原生 <strong>sing-box JSON</strong> | 懂 JSON 配置或使用原生 sing-box 下发机场的进阶用户 |
| [Hiddify](/clients/hiddify/) | 免费开源 | sing-box 内核；兼容 sing-box JSON / Clash YAML / Base64 | 不愿付费购买小火箭、追求全平台统一自动选点的新手 |
| [Karing](/clients/karing/) | 免费开源 | sing-box 内核；兼容 Clash YAML / sing-box / Base64 | 拥有多个机场订阅并希望在免费 iOS 客户端中统一分流管理的用户 |
| [Clash Mi](/clients/clash-mi/) | 免费开源 | Mihomo 内核；原生 <strong>Clash YAML</strong> | 只需免费导入标准 Clash 订阅的轻度 iOS 用户 |
| [Streisand](/clients/streisand/) | 免费（具体以商店内说明为准） | Xray / sing-box 相关多协议（含 VLESS-Reality / Hysteria） | 零付费门槛体验现代 VLESS/Reality 节点订阅，复杂策略组不如 Stash |
| [OneClick](/clients/oneclick/) | 免费（含基础功能） | 基础多协议内核；仅主打 VMess / Shadowsocks / Trojan | 轻度基础协议订阅用户，高阶分流与新传输协议支持有限 |
| [Potatso](/clients/potatso/) | 免费 / 内购 | 自研轻量引擎；<strong>仅支持 Shadowsocks / SSR / SOCKS / HTTP(S)</strong> | <strong>老协议限定</strong>：不支持 VLESS、Hysteria 2 等 2026 年主流机场协议，新买机场勿选 |

### 8.2 iOS 下载的唯一安全铁律：切号不登 iCloud，严防远程锁机

每年都有大量新手因为贪图方便，在淘宝、闲鱼或不明网页借用“免费共享外区 Apple ID”下载小火箭，并在<strong>手机系统“设置”最顶部的 iCloud 账户</strong>中登录，结果被账号原主人通过“查找我的 iPhone”直接远程锁死手机并遭到勒索。

<strong>绝对安全的下载操作边界</strong>：
1. 必须自行注册或持有自己可控的外区（如美区、港区、台区等）Apple ID；
2. 切换账号时，<strong>只打开 App Store 应用</strong>，点击右上角头像滑到底部退出商店登录，输入外区账号密码完成下载后<strong>立即退回原账号</strong>；
3. 若弹出“Apple ID 安全”提示要求升级双重认证或绑定手机，务必点击「其他选项 → 不升级」，绝不在系统级设置里登录任何非本人掌控的 ID。完整图文流程逻辑见[手机端配置指南](/guides/mobile-setup/)。

---

## 9. Linux 客户端与无桌面环境方案

Linux 用户群既包含 Ubuntu、Arch、Fedora 等桌面工作站开发者，也包含大量只通过 SSH 管理的无图形界面服务器、树莓派与 NAS 设备。数据库共收录 <strong>9 款支持 Linux 的客户端</strong>，选型关键在于区分“有图形桌面”还是“纯命令行 / Headless 环境”。

### 9.1 图形桌面环境：DEB / RPM / AppImage 格式选择

拥有 GNOME、KDE 等桌面环境的 Linux 用户，在 GitHub Releases 选择安装包时应按发行版体系对应选取：
- <strong>Debian / Ubuntu / Linux Mint 系</strong>：优先下载 `.deb` 安装包，便于包管理器追踪依赖与系统菜单集成；
- <strong>Fedora / RHEL / openSUSE 系</strong>：优先下载 `.rpm` 安装包；
- <strong>Arch Linux / 跨发行版免安装便携运行</strong>：可直接选择 `.AppImage`（赋予执行权限后运行），部分主流仓库亦可通过 AUR 获取。

功能选型上，<strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong>、<strong>[FlClash](/clients/flclash/)</strong>、<strong>[Clash Nyanpasu](/clients/clash-nyanpasu/)</strong>、<strong>[v2rayN](/clients/v2rayn/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong>、<strong>[Karing](/clients/karing/)</strong> 与 <strong>[Clash Mi](/clients/clash-mi/)</strong> 均提供 Linux 桌面端版本；其中 Clash Verge Rev 对桌面系统代理与 TUN 模式的配置最为省心，v2rayN 则方便同时测试 Xray 与 sing-box 核心。<strong>需要留意的是，[Mihomo Party](/clients/mihomo-party/) 虽列有 Linux 支持，但同样存在“需单独核实维护状态”的提示，不建议作为新部署的首选。</strong>

### 9.2 无桌面服务器、NAS 与命令行方案

当目标 Linux 主机没有安装桌面环境（或需要作为局域网旁路由/透明网关服务其他设备）时，图形化桌面软件无法运行：
- <strong>[v2rayA](/clients/v2raya/)（首选 Web 控制台方案）</strong>：基于 Xray-core / v2ray-core 与 AGPL-3.0 协议开源，专门提供浏览器访问的 Web 管理后台。您只需在服务器上启动 v2rayA 服务进程，即可从另一台电脑的浏览器中导入订阅、配置透明代理并接管主机流量。<strong>安全红线</strong>：v2rayA 依赖系统 `iptables` / `nftables` 内核网络环境，若在公网 VPS 或开放局域网部署，务必为 Web 管理端口设置高强度密码并禁止直接暴露至公网。
- <strong>[sing-box](/clients/sing-box/) 官方客户端 / 核心</strong>：针对极简内核与自动化运维场景，Linux 用户可直接运行 sing-box 原生桌面/守护进程并配合 JSON 配置文件实现极低内存占用的全局或策略路由代理。

---

## 10. OpenWrt / 软路由客户端与版本依赖规范

将代理客户端直接部署在 OpenWrt 软路由上，可以让家里的电视机顶盒、游戏主机（PS5 / Switch / Xbox）、Apple TV 以及访客设备免装任何软件即享透明代理。数据库共收录 <strong>5 款 OpenWrt 生态核心方案</strong>，但在软路由上“装错包”或“防火墙冲突”往往会导致全屋断网。

### 10.1 五大软路由透明代理方案对比

1. <strong>[OpenClash](/clients/openclash/)（Mihomo / Clash 生态主力）</strong>：
   OpenWrt 生态中应用最广泛、文档最齐全的 LuCI 透明代理插件。它与国内机场下发的 Clash YAML 订阅生态无缝衔接，支持复杂策略组分流、Fake-IP 与 Redir-Host 双模式以及全屋设备流量控制。代价是内存与闪存占用较高，对百元级小闪存硬路由不够友好，更推荐运行在 x86 软路由或大内存 ARM 设备上。
2. <strong>[PassWall2](/clients/passwall2/)（Xray / sing-box 多核心主力）</strong>：
   天然兼容 Xray、sing-box 与 Hysteria 等多核心，支持基于节点的负载均衡、多协议混用与设备访问控制，对使用 Base64 / 节点链接订阅或同时挂载自建节点的软路由玩家极其友好。其局限在于不能直接套用高度定制的 Clash 策略组 YAML 脚本。两者的详细架构取舍可对照[OpenClash 与 PassWall2 对比](/compare/clients/openclash-vs-passwall2/)。
3. <strong>[Nikki](/clients/nikki/)（面向新版 OpenWrt 的现代化 Mihomo 插件）</strong>：
   围绕 OpenWrt 新一代防火墙设计，架构相比传统插件更精简现代，同样使用 Clash YAML 配置。<strong>硬性限制警示：Nikki 明确要求 OpenWrt 24.10 及以上版本，老版本（如 21.02 / 22.03 / 23.05）固件无法直接安装运行！</strong>
4. <strong>[HomeProxy](/clients/homeproxy/)（ImmortalWrt / 原生 sing-box 方案）</strong>：
   由 ImmortalWrt 生态原生维护、基于 sing-box 内核的轻量路由代理插件。界面干净、与 ImmortalWrt 集成度极高，依托 sing-box 实现强劲性能；若用于标准 OpenWrt 23/24，需严格按官方说明确认防火墙依赖及路由器剩余存储空间是否满足 sing-box 二进制体积。
5. <strong>[v2rayA](/clients/v2raya/)（通用 Web 透明代理备选）</strong>：
   除常规 Linux 外亦支持 OpenWrt，适合习惯统一 Web 后台管理 Xray / v2ray 透明代理的用户。

### 10.2 软路由部署前必核查的三项底层参数

在下载任何 `.ipk` 或 `.apk` 软件包前，务必通过 SSH 或后台状态页确认三件事，缺一不可：
1. <strong>CPU 指令集架构</strong>：软路由可能是 `x86_64`（Intel/AMD 工控机）、`aarch64_cortex-a53` / `aarch64_generic`（主流 ARM 设备如 R2S/R4S/硬路由）或 `mipsel` 等架构，错装架构将直接拒绝安装或报错 `Exec format error`。
2. <strong>固件版本与包管理器类型</strong>：通过查看 `/etc/openwrt_release` 确认系统版本号。早期 OpenWrt 使用 `opkg` 包管理器（`.ipk`），而 OpenWrt 24.10+ 与部分快照版本已开始向 `apk` 包管理器演进，安装命令与包格式不能混用；尤其是部署 <strong>Nikki</strong> 时必须确认固件 ≥24.10。
3. <strong>防火墙后端（`nftables/fw4` vs `iptables/fw3`）</strong>：OpenWrt 22.03 及后续新版普遍转向基于 `nftables` 的 `fw4` 防火墙，而部分旧版定制固件仍停留在 `iptables`（`fw3`）。安装 OpenClash、Nikki 或 HomeProxy 时必须确保其内核模块（如 `kmod-nft-tproxy` 或对应兼容包）与当前防火墙架构完全吻合，否则将出现“插件显示运行但全屋网页打不开”的死循环。

---

## 11. Clash Verge Rev 核心专题入口与适用场景

作为当前桌面端（Windows / macOS / Linux）综合认可度最高的开源客户端，[Clash Verge Rev](/clients/clash-verge-rev/) 几乎已经成为判断机场第三方兼容性的基准工具。

- <strong>技术底色与核心能力</strong>：基于 Tauri（WebView + Rust）构建，底层运行 <strong>Mihomo (Clash.Meta)</strong> 内核，采用 GPL-3.0 协议开源免费。支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、TUIC 与 WireGuard 全主流协议，原生读取 Clash YAML 订阅。支持通过全局脚本/Merge 覆写机场默认分流规则，而无需每次更新订阅后重新手动修改。
- <strong>典型适用场景</strong>：绝大多数使用双支持或第三方支持机场的 Windows / macOS / Linux 新手及进阶用户；需要稳定运行 TUN 模式以接管终端工具、游戏或桌面 AI 应用的用户。
- <strong>不适用边界</strong>：不支持 Android 和 iOS 移动端；不能用于仅提供专属登录器的 8 家封闭式机场；不直接解析单条 `vless://` 分享链接（需配合订阅格式）。
- <strong>深度横向对比入口</strong>：
  - 纠结于纯桌面优化还是电脑手机统一体验？查看 [Clash Verge Rev 与 FlClash 对比](/compare/clients/clash-verge-rev-vs-flclash/)；
  - 纠结于 Clash YAML 策略组生态还是 Xray/sing-box 多核心自建混合？查看 [Clash Verge Rev 与 v2rayN 区别](/compare/clients/clash-verge-rev-vs-v2rayn/)。

---

## 12. v2rayN / v2rayNG 核心专题入口（Xray 与多核心路线）

在机场 Clash 生态之外，以 `2dust` 系列为核心的 <strong>[v2rayN](/clients/v2rayn/)</strong>（桌面端）与 <strong>[v2rayNG](/clients/v2rayng/)</strong>（Android 端）代表了另一条经久不衰的技术路线：<strong>以 Xray-core 为根基，向 sing-box 等多核心演进，强调节点级精细控制与最低系统开销</strong>。

- <strong>桌面端 [v2rayN](/clients/v2rayn/) 的不可替代性</strong>：它同时支持 Windows、macOS 与 Linux，底层可按需切换 Xray-core、sing-box 与 Mihomo 核心。除了导入机场的 Base64 或 Clash YAML 订阅外，它极度擅长直接粘贴单条节点分享链接、导入原生 JSON 配置，在面对机场与自建 VPS（尤其是 VLESS-Reality 最新传输特性）混用场景时，调试透明度和新协议跟进速度通常快于纯 GUI 封装工具。
- <strong>移动端 [v2rayNG](/clients/v2rayng/) 的轻量优势</strong>：在安卓端以极低的内存占用与稳定可靠的后台连接著称，支持二维码秒扫导入与精细的分应用代理。缺点是不提供 Clash YAML 的多策略组可视化选择界面，适合本身提供 Base64/Xray 订阅的机场或个人自建服务器用户。
- <strong>对比与排错联动</strong>：桌面端对比详见 [Clash Verge Rev 与 v2rayN 区别](/compare/clients/clash-verge-rev-vs-v2rayn/)；若导入订阅后全节点超时，可优先对照[连接超时排查手册](/troubleshooting/connection-timeout/)检查系统时间偏差与本地端口冲突。

---

## 13. Shadowrocket / Stash / Quantumult X / Surge 选型差异

在 iOS / iPadOS 生态中，付费代理客户端往往被新手统称为“苹果梯子软件”，但实际上四款主流商业应用的底层引擎、配置门槛与目标用户完全不同（其中 Stash 与 Surge 亦跨界支持 macOS）：

1. <strong>[Shadowrocket（小火箭）](/clients/shadowrocket/) — 大众全能与性价比之王</strong>：
   约 \$2.99 一次性买断（以商店实价为准）。自研规则引擎对节点链接、Base64、通用订阅与各类专属模块“来者不拒”，几乎全网所有开放第三方订阅的机场都在后台提供小火箭一键导入按钮，内存控制优秀，适合 <strong>90% 以上的普通 iPhone / iPad 用户</strong>。
2. <strong>[Stash](/clients/stash/) — Clash 生态的苹果原生映射</strong>：
   采用 Clash 兼容引擎，原生直接读取 <strong>Clash YAML</strong>。如果您在 Windows / macOS / OpenWrt 上已经精心调校了一套 Clash Verge Rev 分流规则与策略组，选择 Stash 可以实现配置的跨端无缝同步，无需再学习另一套规则语法；代价是售价高于小火箭。两者的详细对比见 [Shadowrocket 与 Stash 比较](/compare/clients/shadowrocket-vs-stash/)。
3. <strong>[Quantumult X（圈 X）](/clients/quantumult-x/) — 脚本重写与分流美学专家</strong>：
   使用 Quantumult X 专属配置格式，核心护城河在于极其强大的 HTTP 请求重写（Rewrite）、MITM 解密脚本生态以及直观的流量视觉统计。但它的配置与 Clash YAML 不通用，订阅往往依赖机场后台或可靠转换，且新协议跟进节奏与 Mihomo 不同；同时由于脚本权限极高，切勿盲目导入来历不明的远程 MITM 脚本。
4. <strong>[Surge 5 / Surge Mac](/clients/surge/) — 开发者与网络工程师的专业仪表盘</strong>：
   拥有行业顶尖的抓包诊断、网关转发与极高稳定性，但采用高价商业授权与内购/版本升级机制，且很多普通机场不原生下发 Surge INI 配置。除非您本身从事开发测试或重度网络工程调试，否则不必为过剩的专业功能支付高额授权费。

---

## 14. Mihomo 与 sing-box 两大内核生态对比

现代开源代理客户端已经从早期的“各写各的协议栈”全面演进为围绕 <strong>Mihomo (Clash.Meta)</strong> 与 <strong>sing-box</strong> 两大主流通用内核竞争的格局。选对内核生态，决定着您未来跨设备迁移配置与获取新协议支持的顺畅程度。

| 对比维度 | Mihomo (Clash.Meta) 内核生态 | sing-box 内核生态 |
|---|---|---|
| <strong>代表客户端阵容</strong> | [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[Clash Mi](/clients/clash-mi/)、[CMFA](/clients/clash-meta-for-android/)、[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) | [sing-box 官方 (SFA/SFI/SFM)](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[HomeProxy](/clients/homeproxy/)、[PassWall2](/clients/passwall2/)（多核心之一）、[NekoBox](/clients/nekobox/)（维护受限） |
| <strong>原生配置格式</strong> | <strong>Clash YAML</strong>（含完整 `proxy-groups` 策略组与 `rules` 语法） | <strong>原生 sing-box JSON</strong>（部分封装端如 Hiddify / Karing 兼容解析 Clash YAML） |
| <strong>机场生态适配度</strong> | 极高：国内支持第三方订阅的机场几乎 100% 原生下发 Clash YAML | 逐步普及中：原生下发 JSON 的机场仍少于 Clash，多靠 Karing/Hiddify 兼容解析 |
| <strong>架构与性能特征</strong> | 延续 Clash 规则体系并补齐现代协议，社区覆写脚本与现成规则集最丰富 | 架构现代无历史包袱、内存占用极低、协议最全（含 ShadowTLS 等），性能表现强劲 |
| <strong>选型建议</strong> | 购买标准国内机场、喜欢可视化切换延迟测速策略组与现成规则的用户首选 | 自建多协议节点、追求原生极简高性能或使用 Hiddify/Karing 聚合多机场的用户首选 |

更详尽的两大内核对比请阅读 [Mihomo 与 sing-box 对比](/compare/clients/mihomo-vs-sing-box/)；针对软路由的内核路线抉择可参考 [OpenClash 与 PassWall2 比较](/compare/clients/openclash-vs-passwall2/)。

---

## 15. 不同协议与客户端 / 配置格式兼容性矩阵

代理链路能否连通，取决于“<strong>机场/节点提供的传输协议</strong>”、“<strong>订阅下发的文件格式</strong>”与“<strong>客户端内核能力</strong>”三者严丝合缝。根据本站对 32 家机场资料及 `2026-08-11` 实测数据的审计，现代主流协议包括 VLESS（含 Reality）、Shadowsocks、Trojan、VMess，以及部分机场或自建节点使用的 Hysteria 2、TUIC 与 WireGuard。

### 15.1 主流协议 × 核心客户端兼容对照

| 代理协议 | Clash Verge Rev / FlClash / OpenClash (Mihomo) | v2rayN / v2rayNG (Xray) | sing-box / Hiddify / Karing | Shadowrocket / Stash | 老旧端 Potatso / OneClick |
|---|---|---|---|---|---|
| <strong>Shadowsocks (SS)</strong> | 原生全支持 | 原生全支持 | 原生全支持 | 原生全支持 | 支持（基础核心兼容） |
| <strong>VMess</strong> | 原生全支持 | 原生全支持 | 原生全支持 | 原生全支持 | OneClick 支持；Potatso 主打 SS/SSR |
| <strong>Trojan</strong> | 原生全支持 | 原生全支持 | 原生全支持 | 原生全支持 | OneClick 支持；Potatso 不主打 |
| <strong>VLESS (含 Reality)</strong> | 原生支持（Mihomo 核心） | 原生支持（Xray 核心最先跟进） | 原生全支持 | Shadowrocket / Stash 支持 | <strong>不支持</strong>（Potatso/OneClick 均不覆盖） |
| <strong>Hysteria 2</strong> | 原生支持 | v2rayN/NG 视核心及版本支持 | 原生全支持 | Shadowrocket / Stash 支持 | <strong>不支持</strong> |
| <strong>TUIC</strong> | 原生支持 | v2rayN 切 sing-box 支持；v2rayNG 不主打 | 原生全支持 | Shadowrocket / Stash 支持 | <strong>不支持</strong> |
| <strong>WireGuard</strong> | Clash Verge Rev 支持 | v2rayNG 支持 | 原生全支持 | Shadowrocket 支持 | <strong>不支持</strong> |

> <strong>典型踩坑案例</strong>：像 [一翻云](/brands/yifan/) 标注支持 Hysteria 2 / VLESS-Reality / Shadowsocks 三协议，[光速云](/brands/guangsu/) 与 [小明Cloud](/brands/xiaoming/) 等主流节点包含 VLESS，如果您在 iOS 上误下载了仅支持老协议的 [Potatso](/clients/potatso/) 或 [OneClick](/clients/oneclick/)，就会出现订阅导入报错或节点全部不可用的情况。

### 15.2 三大主流配置格式边界

1. <strong>Clash YAML</strong>：包含服务器节点、策略组（自动选择、故障转移、地区分组）与数千条分流规则的 YAML 文本。原生适配 Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Mi、CMFA、Stash、OpenClash 与 Nikki。
2. <strong>节点分享链接 / Base64 订阅</strong>：将 `vless://`、`ss://`、`trojan://` 等单条节点 URI 进行 Base64 编码的纯节点列表，不含复杂的策略组规则（需靠客户端内置路由表分流）。原生适配 v2rayNG、v2rayN、Shadowrocket 与 Streisand。
3. <strong>原生 sing-box JSON</strong>：结构严谨、字段规范的 JSON 配置文件，是官方 sing-box (SFA/SFI/SFM)、HomeProxy 的唯一原生输入格式；而 <strong>Hiddify</strong> 与 <strong>Karing</strong> 虽然内核是 sing-box，但客户端外壳额外提供了对 Clash YAML 与 Base64 订阅的自动兼容解析，大幅降低了新手门槛。

---

## 16. 官方来源验证与安装包下载安全规范

代理客户端接管着设备全部网络流量甚至虚拟网卡权限，一旦安装了被篡改的第三方客户端，攻击者可以轻松劫持网页流量、窃取机场订阅链接（导致流量被盗刷）或替换剪贴板地址。以下五条下载安全规范必须严格执行：

1. <strong>只认准作者唯一 GitHub Releases 官方仓库</strong>：
   下载桌面或安卓开源客户端时，务必核对仓库所有者与项目名，切勿点击搜索引擎推广链接、所谓“中文官网（如假冒 clashverge.xxx 等钓鱼域名）”或百度网盘/蓝奏云搬运包。核心仓库精确对应关系如下：
   - Clash Verge Rev：`clash-verge-rev/clash-verge-rev`
   - v2rayN / v2rayNG：`2dust/v2rayN`、`2dust/v2rayNG`
   - FlClash：`chen08209/FlClash`
   - Clash Nyanpasu：`libnyanpasu/clash-nyanpasu`
   - Hiddify：`hiddify/hiddify-app`
   - Karing / Clash Mi：`KaringX/karing`、`KaringX/clashmi`
   - Clash Meta for Android：`MetaCubeX/ClashMetaForAndroid`
   - v2rayA：`v2rayA/v2rayA`
   - OpenWrt 插件：`vernesong/OpenClash`、`Openwrt-Passwall/openwrt-passwall2`、`nikkinikki-org/OpenWrt-nikki`、`immortalwrt/homeproxy`
   - sing-box 官方：`https://sing-box.sagernet.org/`
2. <strong>高度警惕应用商店“李鬼”劫持</strong>：
   除前文重点警示的 <strong>Google Play 第三方控制同名 NekoBox</strong> 绝对不可下载外，在苹果 App Store 搜索付费软件时也要仔细核对开发者名称、价格与图标（例如假冒低价高仿版“小火箭”常借相似名称和图标诱导内购），最稳妥的方式是从机场后台可信引导或本站各客户端档案页核对商店直达链接。
3. <strong>坚持 iOS“仅切换 App Store、绝不登录系统 iCloud”原则</strong>：
   购买或下载外区 iOS 客户端时，仅在 App Store 内部切换自备外区 Apple ID，严禁在系统设置登录他人共享 ID，彻底杜绝远程锁机。
4. <strong>谨慎对待在线订阅转换网站与陌生 MITM 脚本</strong>：
   如果您需要将机场给的节点链接转换成 Quantumult X、Stash 或 Surge 格式，切勿随便百度一个陌生“在线订阅转换”就把包含个人秘钥（UUID / Password / Token）的订阅链接贴进去。同样，使用 Quantumult X 或 Surge 时，不要无脑导入来历不明的远程重写/MITM HTTPS 解密脚本，以防敏感 Cookie 或支付凭证泄漏。
5. <strong>核验文件完整性与权限边界</strong>：
   Windows 安装前建议查看杀毒软件非误报特征或校验文件 SHA256 哈希；macOS 下载核对芯片架构（`arm64` vs `x64`）；OpenWrt 部署前确认固件版本与 `apk/opkg` 包格式。

---

## 17. 订阅导入路线、常见配置错误与全库交互筛选

选定官方正版客户端并确认机场支持第三方订阅后，实际配置遵循“<strong>确认格式 → 复制订阅 → 导入更新 → 开启 Rule 分流 → 按需启用 TUN</strong>”的标准路线。本页不重复冗长的逐屏点击截图教程，请按您的设备直接前往对应实操页：

- <strong>桌面端分步实操</strong>：[Windows 与 macOS 客户端安装配置教程](/guides/desktop-setup/)
- <strong>手机端分步实操</strong>：[iPhone / iPad 与 Android 配置指南](/guides/mobile-setup/)
- <strong>分流原理与进阶开关</strong>：[分流规则、TUN 模式、Fake-IP 与 DNS 安全设置](/guides/rules-tun-dns/)（解析为何日常应使用 `Rule` 规则模式而非长期开 `Global` 全局，以及何时需要开启 TUN 虚拟网卡）

### 17.1 四类最高频配置故障快速定位

当出现无法导入或连不上网时，直接对照[故障排查手册](/troubleshooting/)定位原因，避免盲目重装软件：

1. <strong>导入订阅报 `Fetch failed` / `Parse error`</strong>：首要排查该品牌是否为 8 家纯专属客户端机场之一；其次核对格式是否匹配（例如把 Base64 节点链接直接导入 Clash Verge Rev）；若本地运营商对机场订阅域名进行了 DNS 污染，可尝试切换手机热点更新或开启客户端代理更新（详查[订阅失败排查](/troubleshooting/subscription-errors/)）。
2. <strong>全部节点延迟显示 `Timeout` 或 `-1`</strong>：最常见元凶是<strong>电脑或手机系统时间与标准时间偏差超过 60–90 秒</strong>，导致 VLESS / Trojan / VMess TLS 握手被服务器直接拒绝；其次排查订阅流量耗尽或本地同时开启了杀毒软件网页防护、网游加速器或浏览器代理扩展造成端口抢占（详查[连接超时排查](/troubleshooting/connection-timeout/)）。
3. <strong>退出客户端后电脑彻底断网（Ping 域名返回 `198.18.0.x`）</strong>：这是 Fake-IP 缓存未清理或强行杀死客户端进程未还原系统代理所致，需关闭系统残留的 `127.0.0.1` 代理并刷新本地 DNS 缓存（详查[TUN 与 DNS 冲突修复](/troubleshooting/tun-dns-conflicts/)）。
4. <strong>开启 TUN 后微信转圈、国内网站变慢</strong>：检查 Clash 配置文件是否启用了正确的国内直连 DNS 分流策略，避免国内域名被误发往海外 DNS 解析后绕路海外 CDN。

### 17.2 24 款客户端实时交互检索目录

使用下方 `<ClientDirectory />` 可按操作系统（Windows / Android / iOS / macOS / Linux / OpenWrt）、代理内核（Mihomo / sing-box / Xray-core / 商业独立内核）或协议关键词即时过滤 24 款客户端：

<ClientDirectory />

---

## 18. 客户端软件常见问题 FAQ

### Q1：代理客户端是买了就能直接翻墙吗？它和机场订阅、传统 VPN 有什么区别？
不能。本页收录的 24 款第三方开源或商业代理客户端（如 Clash Verge Rev、v2rayN、Shadowrocket 等）都是不包含服务器节点的“空壳协议工具”，必须配合支持第三方通用订阅的机场订阅链接或自建服务器节点才能联网；而传统商业 VPN 通常是账号与服务器绑定的闭源一体端。

### Q2：为什么飞猫云、隐形人、SOGO云等机场的账号无法导入 Clash Verge Rev 或 Shadowrocket？
因为部分服务商采用“仅限专属客户端”的封闭模式。根据本站兼容性数据库审计，飞猫云、隐形人、无忧链接（2026 年 10 月起）、Firefly、灵猫网络、SOGO云、闪跃、全球云共 8 家品牌在资料中不提供第三方通用订阅链接，只能使用其官方专用登录器，无法接入 Clash、Shadowrocket 或 OpenWrt 软路由。

### Q3：Windows、macOS、Android、iOS、Linux 和 OpenWrt 六大系统分别首选哪款客户端？
Windows 与 macOS 新手及常规 Clash 订阅用户首选 Clash Verge Rev，自建或混用协议选 v2rayN，追求电脑与安卓统一界面选 FlClash；Android 端 Xray/Base64 路线选 v2rayNG，Clash YAML 路线选 FlClash 或 Clash Meta for Android；iOS/iPadOS 通用兼容首选付费的 Shadowrocket，复用桌面 Clash 配置选 Stash，免费方案可选 Streisand、Hiddify 或 Karing；Linux 无桌面选 v2rayA；OpenWrt 软路由主力选 OpenClash 或 PassWall2，OpenWrt 24.10+ 新固件可选 Nikki。

### Q4：为什么在 Google Play 搜到的 NekoBox for Android 不能下载？
NekoBox for Android（`MatsuriDayo/NekoBoxForAndroid`）官方项目明确提醒其维护资源有限，并发布高危警告称 Google Play 上同名 NekoBox 应用已被第三方控制，切勿从 Google Play 下载。安卓用户如需使用应严格核对 GitHub 原仓库发布页，或直接改用活跃维护的 Hiddify、Karing 或官方 sing-box for Android (SFA)。

### Q5：Mihomo Party 还能继续作为首选桌面客户端使用吗？
不建议未经核实直接作为新手首选。本站资料特别提示，Mihomo Party 的项目维护活跃度与归档/迁移动态需要单独核实，目前在 Windows、macOS 与 Linux 桌面端应优先选用活跃维护的 Clash Verge Rev、FlClash 或 v2rayN。

### Q6：OpenWrt 软路由安装 Nikki 为什么经常失败或无法启动？
Nikki（OpenWrt-nikki）对固件版本有硬性限制，明确要求 OpenWrt 24.10 及以上版本并围绕新版 `nftables/fw4` 防火墙架构设计，老版本 OpenWrt 固件无法直接安装运行。部署前应先检查系统版本、CPU 架构及包管理器（`opkg` 或 `apk`）匹配情况。

### Q7：macOS 安装 Clash Verge Rev 或 FlClash 时如何避免下错安装包？
Apple 电脑存在两种截然不同的处理器架构：M1 至 M4 等 Apple Silicon 芯片必须下载后缀包含 `arm64` 或 `aarch64` 的安装包，而老款 Intel 芯片 Mac 必须下载 `x64`（或 `x86_64`）安装包。下载前应在苹果左上角“关于本机”中确认芯片类型，避免无法打开或依赖异常转译。

### Q8：iPhone / iPad 下载 Shadowrocket、Stash 或 Quantumult X 时怎样防止被锁机？
这几款软件均未在中国区 App Store 上架，且属外区付费应用。防锁机的铁律是绝不在手机系统“设置”顶部的 iCloud 账户中登录任何他人或来历不明的共享 Apple ID；仅应在 App Store 应用内部点击头像退出并切换自备外区账号下载，下载完毕后立即切回主用账号。

### Q9：Clash YAML、Base64 节点订阅和 sing-box JSON 三种订阅格式可以混用吗？
不可以直接混用。Clash Verge Rev、FlClash、Clash Mi、Stash 与 OpenClash 原生依赖 Clash YAML 配置；v2rayNG 等经典 Xray 客户端原生读取单节点链接或 Base64 订阅；sing-box 官方客户端（SFA/SFI/SFM）则原生要求 sing-box JSON。而 v2rayN、Hiddify、Karing 与 Shadowrocket 对多种格式兼容性更宽，混用格式前需确认客户端是否内置解析转换能力，切勿把机场订阅直接粘贴到来源不明的在线转换站以防令牌泄漏。

### Q10：什么是客户端内核？Mihomo 和 sing-box 选哪个更好？
客户端图形界面只是外壳，真正负责流量转发、协议加解密与规则匹配的是底层代理内核。Mihomo（Clash.Meta）围绕 Clash YAML 与策略组生态构建，国内机场原生下发适配率极高；sing-box 则是下一代高性能统一内核，对 VLESS-Reality、Hysteria 2、TUIC 与多协议原生支持完整、内存占用低，适合原生 JSON 用户或配合 Karing/Hiddify 使用。

### Q11：在网页搜索“Clash 下载”或“v2rayN 中文版”找到的网盘整合包有什么风险？
搜索引擎广告位、第三方下载站与不明网盘分享的所谓“绿色整合版”“汉化破解版”极易被植入木马、窃取剪贴板加密货币地址或回传机场订阅令牌。所有开源客户端必须认准作者唯一官方 GitHub Releases 页面或官方应用商店入口核验发布者后再下载。
