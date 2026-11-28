---
title: Android、iOS/iPadOS 与 OpenWrt 软路由客户端选型与部署指南（2026）
description: 深度对比 Android（v2rayNG、FlClash、CMFA、NekoBox 风险警示）、iOS/iPadOS（Shadowrocket、Stash、Quantumult X、Surge 5 与外区付费防锁机规则）及 OpenWrt（OpenClash、PassWall2、Nikki 24.10+ 硬性门槛、HomeProxy、v2rayA）客户端架构、固件兼容与选型。
schemaType: CollectionPage
author: VPN比较研究编辑部
primaryKeyword: 手机与软路由代理客户端
secondaryKeywords:
  - 安卓代理客户端
  - iOS 小火箭 Shadowrocket
  - OpenWrt 软路由代理
  - Nikki 24.10
  - NekoBox 风险
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
faq:
  - q: Android 端在 v2rayNG、FlClash、Clash Meta for Android 和 sing-box 之间怎么选？
    a: 先看机场下发的订阅格式与操作习惯：如果机场提供标准 Clash YAML 或您希望与桌面端保持一致界面，首选基于 Mihomo 内核的 FlClash 或经典的 Clash Meta for Android（CMFA）；如果机场仅提供 Base64 订阅、单节点分享链接或您混用自建 Xray 节点，首选轻量稳定的 v2rayNG；若追求统一多协议体验或聚合多家订阅，可选基于 sing-box 内核的 Hiddify、Karing 或官方 sing-box for Android（SFA）。
  - q: 为什么千万不要从 Google Play 下载 NekoBox for Android？
    a: 原项目 MatsuriDayo/NekoBoxForAndroid 官方明确提醒当前维护资源有限，并发布高危警告称 Google Play 上架的同名 NekoBox 应用已被第三方控制，存在严重安全隐患。安卓用户切勿在 Google Play 下载 NekoBox，建议直接改用活跃维护的 FlClash、v2rayNG、Hiddify、Karing 或官方 SFA。
  - q: iPhone 和 iPad 下载 Shadowrocket、Stash 或 Quantumult X 时如何防止被远程锁机？
    a: 这几款付费工具均未在中国区 App Store 上架，防锁机的铁律是绝不在手机系统“设置”最顶部的 iCloud 账户中登录他人或网络共享的 Apple ID。正确做法是自备外区（如美区、港区、台区）Apple ID，仅打开 App Store 应用内部点击右上角头像退出并切换账号下载，遇到双重认证绑定提示选择“其他选项 → 不升级”，下载完成后立即退回本人主用账号。
  - q: iOS 端付费客户端 Shadowrocket、Stash、Quantumult X 和 Surge 5 的定位区别是什么？
    a: Shadowrocket（约 2.99 美元一次性购买，以商店实价为准）兼容性最广、内存控制优秀，是绝大多数用户的首选；Stash 售价高于小火箭，核心优势是原生直接读取 Clash YAML，适合同步桌面端 Clash 配置；Quantumult X 擅长 HTTP 请求重写（Rewrite）与 MITM 抓包脚本，但配置不与 Clash 通用；Surge 5 面向开发者与网络工程师，授权价格极高且多周期升级收费，普通日常用户性价比过低。
  - q: 不想花钱买外区软件，iOS 有哪些免费且支持 VLESS / Hysteria 2 的客户端？
    a: 免费方案中可优先选择 Streisand、Hiddify、Karing、Clash Mi 或官方 sing-box for iOS（SFI），它们均支持现代协议且可通过外区 App Store 免费获取。但需特别避开老旧的 Potatso（仅支持 SS/SSR/SOCKS/HTTP）与功能精简的 OneClick（仅覆盖 VMess/SS/Trojan 基础订阅），这两款无法连接 VLESS 或 Hysteria 2 节点。
  - q: OpenWrt 软路由安装 Nikki 为什么经常提示不兼容或无法运行？
    a: Nikki（OpenWrt-nikki）对路由器固件版本有硬性限制，官方明确要求 OpenWrt 24.10 及以上版本，并围绕新版 nftables（fw4）防火墙架构设计。运行 OpenWrt 21.02、22.03 或 23.05 等老版本固件的设备无法直接安装运行 Nikki，只能选择 OpenClash、PassWall2 或升级系统固件。
  - q: 部署 OpenClash、PassWall2 或 HomeProxy 前，路由器硬件与固件必须核实哪些参数？
    a: 部署前必须核查四项指标：第一是 CPU 指令集架构（如 x86_64、aarch64_cortex-a53、mipsel），装错架构会直接报 Exec format error；第二是防火墙后端（OpenWrt 22.03+ 使用 nftables/fw4，旧版使用 iptables/fw3）；第三是包管理器格式（传统 opkg 的 .ipk 包与 OpenWrt 24.10+ 新版 apk 包不能混用）；第四是闪存与内存余量，OpenClash 加内核及地理数据库通常需要数十 MB 空间，8MB/16MB 小闪存硬路由极易空间耗尽导致全屋断网。
  - q: 为什么飞猫云、隐形人或 SOGO云 的账号无法导入 Shadowrocket 或 OpenClash？
    a: 因为代理客户端本身只是空壳工具，必须配合开放第三方通用订阅的机场才能运行。根据本站兼容性数据库审计，飞猫云、隐形人、无忧链接（2026 年 10 月起）、Firefly、灵猫网络、SOGO云、闪跃、全球云共 8 家品牌不提供第三方订阅链接，仅限使用官方专属客户端，无法导入 Shadowrocket、FlClash 或标准 OpenClash 插件。
---

# Android、iOS/iPadOS 与 OpenWrt 软路由客户端选型与部署指南

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['data/clients.json', 'data/compatibility.json', 'GitHub Releases 与 App Store 官方页面']"
  :limitations="[
    '本页聚焦 Android、iOS/iPadOS 与 OpenWrt/路由端的架构对比、付费与地区规则、固件门槛及安全避坑；桌面端对比请见 /clients/desktop/',
    'NekoBox for Android 官方提示维护资源有限且 Google Play 同名应用已被第三方控制，严禁从 Play 商店下载',
    'Nikki 硬性要求 OpenWrt 24.10 及以上版本；所有 iOS 付费/免费客户端均须外区 App Store 且严禁在系统设置登录共享 iCloud'
  ]"
/>

## 1. 核心选型结论（Answer-First）

移动端与软路由端挑选代理客户端，必须遵循<strong>“先查服务商兼容性 → 再按设备与配置格式定内核 → 最后核实官方渠道与系统权限”</strong>的三步逻辑。若您使用的是[飞猫云](/brands/feimao/)、[隐形人](/brands/yinxingren/)、[SOGO云](/brands/sogo/)等 <strong>8 家纯专属客户端机场</strong>，则无法导出通用订阅给任何第三方工具（其中 SOGO云 资料另注明其自研端覆盖主流软路由），购买前务必先通过[客户端兼容性查询工具](/tools/compatibility/)确认支持状态；若您选用[光速云](/brands/guangsu/)、[梯子云](/brands/tiziyun/)、[速界](/brands/sujie/)、[可信云](/brands/kexin/)等支持第三方订阅的服务，各终端的直接选型结论如下：

- <strong>Android 安卓手机/平板</strong>：机场下发 Clash YAML 且希望与电脑操作统一选 <strong>[FlClash](/clients/flclash/)</strong> 或 <strong>[Clash Meta for Android](/clients/clash-meta-for-android/)</strong>；偏爱 Xray/Base64 或自建节点选 <strong>[v2rayNG](/clients/v2rayng/)</strong>；多机场聚合或 sing-box 新协议选 <strong>[Karing](/clients/karing/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong> 或官方 <strong>[sing-box (SFA)](/clients/sing-box/)</strong>；<strong>严禁下载 Google Play 同名 NekoBox</strong>。
- <strong>iPhone / iPad（iOS / iPadOS）</strong>：绝大多数用户首选外区付费的 <strong>[Shadowrocket（小火箭）](/clients/shadowrocket/)</strong>（兼容度最高）；桌面端重度 Clash 用户无缝同步 YAML 选 <strong>[Stash](/clients/stash/)</strong>；脚本重写与抓包需求选 <strong>[Quantumult X](/clients/quantumult-x/)</strong>；开发者深度调试才考虑高价的 <strong>[Surge 5](/clients/surge/)</strong>；零付费门槛可选 <strong>[Streisand](/clients/streisand/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong>、<strong>[Karing](/clients/karing/)</strong>、<strong>[Clash Mi](/clients/clash-mi/)</strong> 或官方 <strong>[sing-box (SFI)](/clients/sing-box/)</strong>。
- <strong>OpenWrt 软路由 / Linux 网关</strong>：Clash 订阅生态与插件生态最全选 <strong>[OpenClash](/clients/openclash/)</strong>；Xray / sing-box 多核心与负载均衡选 <strong>[PassWall2](/clients/passwall2/)</strong>；OpenWrt 24.10 及以上新固件轻量 Mihomo 方案选 <strong>[Nikki](/clients/nikki/)</strong>；ImmortalWrt 原生 sing-box 用户选 <strong>[HomeProxy](/clients/homeproxy/)</strong>；无桌面 Linux 或旁路由浏览器管控选 <strong>[v2rayA](/clients/v2raya/)</strong>。

---

## 2. Android 安卓客户端深度对比与安全红线

Android 系统开放安装包权限，不需要外区商店账号即可通过 GitHub Releases 安装开源 APK，因此客户端生态最为活跃，但也最容易在搜索引擎与第三方商店中踩入恶意篡改包的陷阱。下表基于 `data/clients.json` 完整对比 8 款主流 Android 客户端：

### 2.1 Android 八款客户端静态技术矩阵

| 客户端 | 底层内核 | 原生配置格式 | 协议覆盖范围 | 官方获取渠道 | 维护状态与核心注意事项 |
|---|---|---|---|---|---|
| [FlClash](/clients/flclash/) | Mihomo | Clash YAML | SS / VMess / VLESS / Trojan / Hysteria2 / TUIC | GitHub `chen08209/FlClash` | 活跃维护；与 Win/macOS/Linux 界面逻辑一致，无 iOS 版 |
| [Clash Meta for Android](/clients/clash-meta-for-android/) | Mihomo | Clash YAML | SS / VMess / VLESS / Trojan / Hysteria2 / TUIC | GitHub `MetaCubeX/ClashMetaForAndroid` | 活跃维护；完整支持 Clash 策略组与测速，需设电池后台白名单 |
| [v2rayNG](/clients/v2rayng/) | Xray-core | 节点链接 / Base64 订阅 | VLESS / VMess / Trojan / SS / Hysteria2 / WireGuard | GitHub `2dust/v2rayNG` / Google Play | 活跃维护；极低占用、扫码快、分应用代理强，不支持复杂 Clash 策略组 |
| [sing-box (SFA)](/clients/sing-box/) | sing-box | 原生 sing-box JSON | VLESS / VMess / Trojan / SS / Hysteria2 / TUIC / WireGuard / ShadowTLS | 官方文档 / GitHub | 活跃维护；官方原生性能强、协议全，但只吃 JSON（无 Clash YAML 转换） |
| [Hiddify](/clients/hiddify/) | sing-box | sing-box JSON / Clash YAML / Base64 | VLESS / VMess / Trojan / SS / Hysteria2 / TUIC / SSH / WireGuard | GitHub `hiddify/hiddify-app` | 活跃维护；自动选点上手极快，细粒度自定义策略组少于 Mihomo |
| [Karing](/clients/karing/) | sing-box | Clash YAML / sing-box / Base64 | SS / VMess / VLESS / Trojan / Hysteria2 / TUIC / WireGuard | GitHub `KaringX/karing` | 活跃维护；支持多机场订阅合并统一路由，适合手持多家备用订阅用户 |
| [Clash Mi](/clients/clash-mi/) | Mihomo | Clash YAML | SS / VMess / VLESS / Trojan / Hysteria2 | GitHub `KaringX/clashmi` | 活跃维护；界面轻量直观，专注基础订阅导入与分流，无复杂脚本调试 |
| [NekoBox for Android](/clients/nekobox/) | sing-box | 节点链接 / sing-box / Base64 | VLESS / VMess / Trojan / SS / Hysteria2 / TUIC | 仅限原仓库 `MatsuriDayo/NekoBoxForAndroid` | <strong>维护受限 + 高危警告：严禁使用被第三方控制的 Google Play 同名版</strong> |

### 2.2 安卓三大技术路线如何取舍

1. <strong>Mihomo 规则分流派（FlClash vs Clash Meta for Android）</strong>：绝大多数商业机场默认下发 Clash YAML 配置文件，内含地区分组、自动延迟测速、故障转移以及精细的国内直连规则。<strong>[FlClash](/clients/flclash/)</strong> 凭借 Flutter 跨端框架把桌面与手机的操作面板统一到同一套逻辑，适合电脑用 Windows/macOS、手机用安卓的用户；而 <strong>[Clash Meta for Android（CMFA）](/clients/clash-meta-for-android/)</strong> 则保留了传统 Android Clash 客户端的经典菜单结构、独立覆写与后台状态栏控制习惯，在各类定制安卓系统上的长期稳定性口碑扎实。
2. <strong>Xray 轻量订阅派（v2rayNG）</strong>：<strong>[v2rayNG](/clients/v2rayng/)</strong> 是安卓端最经久不衰的 Xray-core 客户端。如果您使用的是自建 VPS 节点（特别是 VLESS-Reality 分享链接）或提供纯粹 Base64 节点列表的机场，v2rayNG 的冷启动速度、内存控制以及“扫码即连”效率远高于加载大体积 Clash 规则表的工具。不过在面对仅提供复杂策略组脚本的机场时，v2rayNG 无法渲染 Clash 策略组视图，此时应改用 FlClash 或 Karing。
3. <strong>sing-box 统一内核派（SFA vs Hiddify vs Karing vs Clash Mi）</strong>：官方 <strong>[sing-box for Android（SFA）](/clients/sing-box/)</strong> 拥有最纯粹的原生内核效率与最齐全的新协议支持，但硬性要求标准的 `sing-box JSON` 配置文件，对于只提供 Clash YAML 的普通机场需要额外转换。为了解决格式门槛，<strong>[Hiddify](/clients/hiddify/)</strong> 与 <strong>[Karing](/clients/karing/)</strong> 在 sing-box 内核外层内置了 Clash YAML 与 Base64 解析器，其中 Hiddify 擅长“一键导入并自动优选延迟最低节点”，Karing 则突出“同时导入两三家机场并统一套用一套规则集”；而同团队出品的 <strong>[Clash Mi](/clients/clash-mi/)</strong> 则退回 Mihomo 内核，专攻极简 Clash YAML 订阅，体积极其轻巧。

### 2.3 高危警示：NekoBox Google Play 劫持事件与安卓权限坑

- <strong>NekoBox 官方高危警告</strong>：<strong>[NekoBox for Android](/clients/nekobox/)</strong> 早期凭借 sing-box 多协议支持与极客向调试能力受到不少安卓玩家关注，但原开源作者（`MatsuriDayo/NekoBoxForAndroid`）已明确声明项目<strong>维护资源有限</strong>，同时发出严正警告：<strong>Google Play 商店中出现的同名 “NekoBox” 应用已被第三方控制，切勿从 Google Play 下载安装！</strong> 对于绝大多数安卓用户而言，目前完全没有必要承担来源核验失败的风险去折腾第三方搬运包，直接转向活跃维护的 <strong>[FlClash](/clients/flclash/)</strong>、<strong>[Karing](/clients/karing/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong> 或官方 <strong>[SFA](/clients/sing-box/)</strong> 即可覆盖全部同等甚至更新的协议能力。
- <strong>Android `VpnService` 单通道互斥</strong>：安卓系统在同一时刻只允许<strong>一个应用</strong>占用系统的 `VpnService` 虚拟网卡通道。如果您同时安装了商业 VPN、公司内网零信任客户端、去广告拦截工具（如通过本地 VPN 实现的广告过滤软件）以及代理客户端，启动后者会立刻把前者挤掉线。遇到“刚连上几秒自动断开”时，应先检查通知栏与系统“设置 → 网络 → VPN”中是否有其他应用正在抢占常驻 VPN 权限。
- <strong>分应用代理与国产 ROM 后台杀进程</strong>：小米澎湃 OS / MIUI、OPPO ColorOS、vivo OriginOS 与华为系统为了省电，会在息屏 10 分钟后强行冻结后台网络进程，导致手机一锁屏微信收不到海外消息或网页断流。部署后必须在系统电池管理中将该客户端设为<strong>“无限制 / 允许后台高耗电”</strong>并在多任务界面加锁（详见[手机端配置指南](/guides/mobile-setup/)）。此外，善用 v2rayNG、FlClash 或 CMFA 内置的<strong>分应用代理（白名单/黑名单模式）</strong>，将国内银行、政务、外卖与网约车应用排除在代理之外，既能避免网银风控报错，又能省下大量流量并保持国内应用毫秒级直连。
- <strong>APK 架构与防钓鱼核验</strong>：手机端绝大多数现代安卓机属于 `arm64-v8a`（64 位 ARM）架构，部分老旧机型或模拟器才需 `armeabi-v7a` 或 `x86_64`。如无法分辨可直接下载官方 GitHub Releases 提供的 `universal` 通用包，但<strong>切勿点击国内搜索引擎下载站或网盘里的所谓“汉化破解版”</strong>。

---

## 3. iOS / iPadOS 客户端矩阵、App Store 付费规则与防锁机铁律

苹果 iOS 与 iPadOS 生态的所有代理客户端均依赖系统 `NetworkExtension`（`NEPacketTunnelProvider`）框架运行，且因中国区 App Store 审核政策限制，<strong>全部 11 款主流应用均未在中国大陆区上架</strong>。选型时不仅要区分收费与免费门槛，更要彻底弄清配置格式兼容度、系统内存上限以及最致命的“共享账号锁机风险”。

### 3.1 iOS / iPadOS 十一款客户端付费与格式对照矩阵

| 客户端 | 商店获取与授权模式 | 底层引擎 | 支持配置格式 | 核心优势 | 关键限制与避坑提示 |
|---|---|---|---|---|---|
| [Shadowrocket（小火箭）](/clients/shadowrocket/) | 外区付费（约 2.99 美元一次性买断，以商店实价为准） | 自研规则引擎 | 节点链接 / Base64 / 通用订阅 / 模块 | 全网机场适配率近 100%，内存控制极佳，支持流量日志排查 | 中国区未上架；策略组交互逻辑与桌面 Clash 略有差异 |
| [Stash](/clients/stash/) | 外区付费（售价高于小火箭） | Clash 兼容引擎 | <strong>Clash YAML</strong> | 原生直接读取桌面端 Clash Verge Rev / Mihomo 配置与覆写 | 购买门槛较高；仅支持提供 Clash 订阅的机场 |
| [Quantumult X（圈 X）](/clients/quantumult-x/) | 外区付费（以商店实价为准） | 自研引擎 | Quantumult X 专属配置 | HTTP 请求重写（Rewrite）与 MITM 脚本生态行业最强 | 不原生吃 Clash YAML；勿导入来历不明的远程 MITM 脚本 |
| [Surge 5](/clients/surge/) | 高价商业授权（含内购与版本升级机制） | Surge 自研引擎 | Surge INI 配置 | 极高稳定度、专业级抓包分析与复杂网络诊断 | 个人单纯科学上网成本过高；部分机场不原生下发 Surge 配置 |
| [sing-box (SFI)](/clients/sing-box/) | 外区免费（官方团队直维） | sing-box | 原生 sing-box JSON | 性能强、协议全（含 Hysteria 2 / TUIC / ShadowTLS），与桌面 SFM 一致 | 仅接受标准 sing-box JSON，不懂 JSON 的新手上手成本高 |
| [Hiddify](/clients/hiddify/) | 外区免费开源 | sing-box | sing-box JSON / Clash YAML / Base64 | 零付费自动解析多格式订阅并优选延迟节点 | 高阶策略组自定义自由度不如 Stash / Surge / 小火箭 |
| [Karing](/clients/karing/) | 外区免费开源 | sing-box | Clash YAML / sing-box / Base64 | 支持同时导入多个机场订阅并统一套用规则分流 | 须核对外区 App Store 中的 `KaringX` 官方发布者 |
| [Clash Mi](/clients/clash-mi/) | 外区免费开源 | Mihomo | Clash YAML | 原生跑 Clash YAML 订阅，界面清爽极简 | 功能聚焦基础分流，缺少高阶抓包与重写脚本能力 |
| [Streisand](/clients/streisand/) | 外区免费（以商店说明为准） | Xray / sing-box 多协议 | 节点链接 / Base64 | 零付费即可支持 VLESS-Reality 与 Hysteria 等新协议 | 复杂多策略组调度弱于 Stash 与 Shadowrocket |
| [OneClick](/clients/oneclick/) | 外区免费（含基础功能） | 基础多协议内核 | 订阅链接 | 界面极简，适合只用基础协议的轻度用户 | <strong>仅主打 VMess / SS / Trojan</strong>，不支持 VLESS 与 Hysteria 2 |
| [Potatso](/clients/potatso/) | 外区免费 / 内购 | 自研轻量引擎 | 基础节点与规则 | 早期轻量备用方案 | <strong>老协议限定：不支持 VLESS、Hysteria 2 等 2026 主流协议</strong> |

### 3.2 付费客户端深度取舍：Shadowrocket vs Stash vs Quantumult X vs Surge 5

1. <strong>90% 普通用户闭眼选 [Shadowrocket（小火箭）](/clients/shadowrocket/)</strong>：小火箭在外区 App Store 长期保持约 2.99 美元（不同区服汇率略有差异）的一次性买断定价，性价比极高。几乎所有支持第三方订阅的机场后台都会把“一键导入 Shadowrocket”放在最显眼的位置，同时它对单节点 URI、Base64、Clash 转换链接与专属模块兼容性极宽，且在后台长时间挂机时内存控制十分稳健。若仍在小火箭与 Stash 间犹豫，可对照[Shadowrocket 与 Stash 对比](/compare/clients/shadowrocket-vs-stash/)。
2. <strong>跨设备配置强迫症选 [Stash](/clients/stash/)</strong>：如果您在 Windows、macOS 或 OpenWrt 软路由上已经精心调校好了 Clash YAML 规则集、自定义策略组和本地覆写逻辑，在 iPhone 上用 Shadowrocket 往往需要重新适应分流规则语法；而 Stash（同步支持 iOS / iPadOS / macOS）能够原汁原味读取 Clash YAML，直接把 AI 工具分流、流媒体指定地区分组带到手机上，代价是商店售价高于小火箭。
3. <strong>脚本重写玩家选 [Quantumult X（圈 X）](/clients/quantumult-x/)</strong>：圈 X 的核心竞争力并非单纯“翻墙”，而是极其精细的流量图表视觉呈现，以及围绕 HTTP/HTTPS 重写（Rewrite）和 MITM 中间人解密构建的社区脚本生态（例如去广告、签到或请求调试）。但因为其配置文件与 Clash YAML 互不兼容，多数机场订阅需要依赖转换，且新传输协议跟进节奏不同于 Mihomo；同时必须牢记，<strong>开启 MITM 等于允许脚本解密流量，绝对不要导入来历不明的远程脚本</strong>。
4. <strong>工程调试专用 [Surge 5](/clients/surge/)</strong>：Surge 5 配合 Surge Mac 属于苹果生态网络工程师与独立开发者的专业级工具，定价显著高于普通代理工具，通常不推荐仅以日常浏览、看 4K 视频或使用 ChatGPT 为目的的普通用户购买。

### 3.3 免费客户端避坑：警惕 Potatso 与 OneClick 的协议代差

不愿花费外区礼品卡购买付费软件的用户，在 2026 年完全可以通过外区 App Store 免费获取 <strong>[Streisand](/clients/streisand/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong>、<strong>[Karing](/clients/karing/)</strong>、<strong>[Clash Mi](/clients/clash-mi/)</strong> 或官方 <strong>[sing-box (SFI)](/clients/sing-box/)</strong>。这五款工具全面支持 VLESS-Reality、Hysteria 2 与 Trojan 等现代主力协议。

相反，务必避开两个常见新手误区：第一，老牌免费的 <strong>[Potatso](/clients/potatso/)</strong> 仅聚焦于 Shadowsocks、SSR、SOCKS 与 HTTP(S) 等早期基础协议，<strong>完全不支持 VLESS 与 Hysteria 2</strong>；第二，<strong>[OneClick](/clients/oneclick/)</strong> 同样仅覆盖 VMess、Shadowsocks 与 Trojan 基础订阅。如果您购买了基于 VLESS 或 Hysteria 2 构建的机场，导入这两款软件会出现报错或节点全灰不可用。此外，在外区商店搜索“小火箭”时常混杂大量名称相似、图标仿冒的高价周订阅“李鬼软件”，认准开发者名称与官方商店直达链接至关重要。

### 3.4 iOS 防锁机唯一铁律与 50MB 内存上限问题

- <strong>防锁机绝对红线（只切 App Store，严禁登录系统 iCloud）</strong>：国内用户下载外区软件最大的安全事故，源于在淘宝、闲鱼或网盘帖子里领取所谓的“免费共享美区 Apple ID”，并在手机<strong>系统“设置”最顶部的 Apple ID / iCloud 账户</strong>里点击登录。一旦他人账号开启了“查找我的 iPhone（Find My）”，原号主可以瞬间将您的手机远程抹除并设为丢失模式锁死，进而敲诈勒索解锁费。
  - <strong>唯一安全的操作步骤</strong>：第一，尽量自己注册或持有个人完全掌控（可改密码与密保）的外区（美区/港区/台区）Apple ID，付费应用通过正规外区礼品卡充值购买；第二，切换下载时，<strong>只打开蓝色的 App Store 应用</strong>，点击右上角头像滑到底部退出当前商店账号，登录外区账号完成软件下载后<strong>立刻退出并切回自己的国区主账号</strong>；第三，登录瞬间若系统弹出“Apple ID 安全”要求绑定手机或开启双重认证，务必点击<strong>“其他选项 → 不升级”</strong>。
- <strong>iOS `PacketTunnelProvider` 50MB 内存硬上限</strong>：苹果系统对第三方 VPN 扩展进程设置了极其严苛的运行内存上限（约 50MB 左右，随 iOS 版本与机型略有浮动）。如果您在 Stash、Clash Mi 或 Shadowrocket 中导入了机场下发的超大型全量直连规则表（包含上万条 `DOMAIN-KEYWORD` 或未压缩的庞大 GeoIP/GeoSite 数据库），VPN 扩展进程在匹配流量或同时并发大量请求时极易超出 50MB 内存被系统强制杀掉，表现为<strong>“开关刚打开几秒自动熄灭”或“突然断网需要手动重连”</strong>。解决方案是优先开启轻量化的远程规则集（Rule-Set / MRS 二进制规则），减少冗长的正则匹配规则并关闭不必要的全量日志记录。

---

## 4. OpenWrt 软路由客户端与硬件固件选型规范

当家里存在 Apple TV、PlayStation / Nintendo Switch / Xbox 游戏机、智能电视、Quest VR 头显等无法安装或不便配置代理软件的设备时，将代理内核直接部署在 OpenWrt 软路由或旁路由上可以实现<strong>全屋设备无感透明代理</strong>。但在路由器上“盲目刷插件”远比手机装错软件危险——一旦防火墙规则冲突或闪存写爆，会导致全家所有设备集体断网甚至路由器无法启动。

### 4.1 五大 OpenWrt / 路由方案静态对比矩阵

| 方案名称 | 底层核心 | 原生配置格式 | 目标固件与核心依赖 | 资源占用特征 | 适用场景与核心提醒 |
|---|---|---|---|---|---|
| [OpenClash](/clients/openclash/) | Mihomo / Clash | Clash YAML | OpenWrt（兼容 fw3 与 fw4） | <strong>较高</strong>（内核 + 面板 + Geo 数据库） | 生态最成熟、机场 Clash 订阅无缝衔接；小闪存硬路由慎装 |
| [PassWall2](/clients/passwall2/) | Xray / sing-box / Hysteria | 节点订阅 / 分流规则 | OpenWrt（多核心自由搭配） | 中等（随所选核心而定） | 擅长多协议节点混用、负载均衡与自建节点；不直接跑复杂 Clash 脚本 |
| [Nikki](/clients/nikki/) | Mihomo | Clash YAML | <strong>硬性要求 OpenWrt ≥ 24.10</strong>（`nftables/fw4`） | 较低至中等（架构精简） | 面向新一代固件的现代 Mihomo 方案；23.05 及更老固件直接不可用 |
| [HomeProxy](/clients/homeproxy/) | sing-box | sing-box 规则配置 | ImmortalWrt 原生 / OpenWrt 23–24 | 中等（需容纳 sing-box 二进制） | ImmortalWrt 集成度最高、界面极简；标准 OpenWrt 需核对防火墙依赖 |
| [v2rayA](/clients/v2raya/) | Xray-core / v2ray-core | 订阅链接 / 节点链接 | Linux / OpenWrt | 轻量（Web 服务模式） | 无桌面 Linux 主机、NAS 与旁路由浏览器统一管控；Web 端口禁公网裸奔 |

关于 OpenClash 与 PassWall2 的深度架构取舍，可进一步查阅[OpenClash 与 PassWall2 对比](/compare/clients/openclash-vs-passwall2/)。

### 4.2 Nikki 硬性版本门槛与五大插件场景定位

1. <strong>[OpenClash](/clients/openclash/)（生态霸主与高资源消耗）</strong>：几乎所有开放第三方订阅的机场在后台都有现成的 Clash 订阅链接，配合 OpenClash 强大的覆写功能、Fake-IP / Redir-Host 双模式以及基于设备 MAC/IP 的精细控制（例如仅让书房电脑和 Apple TV 走代理，客厅电视直连国内），上手与排错资料最为丰富。但代价是依赖包多、占用存储与内存偏高。
2. <strong>[Nikki](/clients/nikki/)（OpenWrt 24.10+ 现代化替代者）</strong>：由 `nikkinikki-org/OpenWrt-nikki` 维护，围绕新版 OpenWrt 完全弃用旧式 iptables 后的纯 `nftables (fw4)` 防火墙体系重构，代码干净且同样直接使用 Mihomo 内核与 Clash YAML 订阅。<strong>必须牢记的硬性门槛是：Nikki 明确要求 OpenWrt 24.10 及以上版本</strong>，如果您使用的是厂商定制的老旧 OpenWrt 21.02、22.03 或稳定版 23.05 固件，强行安装 Nikki 会直接因为缺少依赖与防火墙接口变动而无法启动。
3. <strong>[PassWall2](/clients/passwall2/)（Xray / sing-box 多核心与节点均衡专家）</strong>：PassWall2 直接围绕 Xray 与 sing-box 分流规则运行，非常擅长将机场 Base64 订阅与个人自建的 VLESS-Reality 节点、Hysteria 2 节点混编管理，并支持按分流规则灵活调度不同节点的负载均衡与故障切换。缺点是无法直接把机场下发的整份复杂 Clash YAML 策略组脚本照搬套用。
4. <strong>[HomeProxy](/clients/homeproxy/)（ImmortalWrt 生态原生 sing-box 方案）</strong>：由 `immortalwrt/homeproxy` 原生打造，界面清爽、没有历史冗余插件包袱，依托 sing-box 强劲的路由性能运行，是 ImmortalWrt 固件用户的极佳原生选择；若部署在标准原版 OpenWrt 23/24 上，则需严格按官方说明确认对应防火墙依赖并留足闪存空间。
5. <strong>[v2rayA](/clients/v2raya/)（Linux / NAS / 路由 Web 控制台）</strong>：以 AGPL-3.0 协议开源，更适合同时兼顾 Debian/Ubuntu 无桌面主机、NAS 旁路由与轻量 OpenWrt 网关的运维习惯。由于它通过浏览器端口管理透明代理，部署时<strong>务必设置强管理员密码并限制监听在内网地址</strong>，切勿直接将管理端口暴露到公网。

### 4.3 软路由部署前必检四项底层指标（防变砖与断网清单）

在下载 `.ipk`、`.apk` 安装包或执行在线安装命令前，请先通过 SSH 登录路由器执行基础核验（如读取 `/etc/openwrt_release` 与 `uname -m`、`df -h`、`free -m`）：

1. <strong>CPU 指令集架构精准匹配</strong>：家用与商用路由器的处理器架构五花八门，包括软路由常见的 `x86_64`（Intel N100/J4125 等工控机）、ARM 架构的 `aarch64_cortex-a53` / `aarch64_generic`（如 NanoPi R2S/R4S、红米/小米部分 ARM64 刷机型号），以及老式百元硬路由常用的 `mipsel_24kc` / `arm_cortex-a7`。如果把 `x86_64` 的 Mihomo 核心二进制文件放进 `aarch64` 路由器，启动时会直接报错 `Exec format error`。
2. <strong>防火墙架构（`nftables / fw4` vs `iptables / fw3`）</strong>：自 OpenWrt 22.03 起官方默认将防火墙切换为基于 `nftables` 的 `fw4`；而大量基于旧版 SDK 二次编译的国内定制固件仍停留在 `iptables (fw3)`。部署 OpenClash、PassWall2、Nikki 或 HomeProxy 前，必须确认对应的内核转发模块（如 `nftables` 环境下的 `kmod-nft-tproxy`、`kmod-nft-socket` 或 `iptables` 环境下的对应 `iptables-mod-tproxy`）以及 `dnsmasq-full`（完整版 DNS 解析器，用于支持 ipset/nftset 域名集）是否匹配。安装冲突会导致“插件显示运行中，但全屋设备任何网页都打不开”。
3. <strong>包管理器格式（`opkg` `.ipk` vs 新版 `apk`）</strong>：传统 OpenWrt 23.05 及以前版本使用 `opkg` 安装 `.ipk` 软件包；但自 OpenWrt 24.10 快照及后续新版路线起，官方逐步向 Alpine 体系的 `apk` 包管理器切换。在安装 Nikki 或新版软件源时，必须先确认当前固件究竟使用 `opkg` 还是 `apk`，下载对应扩展名的安装包。
4. <strong>闪存（Flash / Overlay）与内存（RAM）容量估算</strong>：这是硬路由刷机用户最容易忽略的硬件瓶颈：
   - <strong>为什么 8MB / 16MB 小闪存硬路由极易失败</strong>：单单一个 `mihomo` 或 `sing-box` 二进制核心文件解压后往往就达到 `15MB–30MB`，加上 `GeoIP.dat`、`GeoSite.dat` 或 `Country.mmdb` 地理规则数据库（动辄 `10MB–20MB+`）以及 LuCI 界面依赖包，整体需求常常超过 `35MB–60MB`。普通百元级 16MB SPI 闪存路由器刷完固件后剩余空间（Overlay）通常只有几 MB，安装中途就会报 `No space left on device` 并损坏配置分区。
   - <strong>合理的硬件规格基准</strong>：如果您打算长期稳定运行 OpenClash、PassWall2、Nikki 或 HomeProxy 并保留自动更新地理数据库能力，建议路由器具备 <strong>≥ 128MB 可用闪存空间（或通过 USB/EMMC 扩容 Overlay）与 ≥ 256MB（推荐 512MB 及以上）运行内存</strong>；若同时跑多条高并发连接、开启全量规则和 Fake-IP 缓存，配备 <strong>1GB+ 内存的 ARM64（如 R4S）或 x86 软路由</strong>会游刃有余。

### 4.4 主路由 vs 旁路由（透明网关）部署取舍

在家庭网络拓扑中，建议新手优先评估自身排错能力再决定代理插件部署位置：

- <strong>主路由模式（直接拨号 + 跑代理）</strong>：网络结构最简洁，延迟少一跳。但风险在于一旦升级插件出错、订阅规则语法写坏或软路由重启调试，全家网络（包括老人看电视、智能家居控制）会同步中断。
- <strong>旁路由 / 单臂透明网关模式（强烈推荐家庭稳妥方案）</strong>：保留一台稳定可靠的原厂硬路由或光猫负责拨号与常规 Wi-Fi 分发，将装有 OpenWrt 的旁路由接入局域网并关闭 DHCP（或仅针对需要科学上网的手机/电脑/Apple TV 手动把网关与 DNS 指向旁路由 IP）。这样即使您折腾 Nikki、OpenClash 或切换 PassWall2 内核导致配置报错，也完全不影响家里其他成员正常使用国内网络，拔掉旁路由网线或改回默认网关即可秒级恢复。

---

## 5. 多端协同实战：防冲突规则与分流建议

当您同时在电脑、手机和软路由上部署客户端时，最常被忽视的问题是<strong>“双重代理冲突”与“规则模式误用”</strong>：

1. <strong>手机连回家里软路由 Wi-Fi 时记得关掉手机端代理</strong>：如果家里已经开启了 OpenClash 或 PassWall2 全屋透明代理，回家后手机上又开着 Shadowrocket 或 FlClash，流量就会在手机加密封装一次、到了路由器再被二次分流甚至送进循环死锁，表现为网页极慢或完全断网。建议仅在出门使用蜂窝移动网络或公共 Wi-Fi 时开启手机客户端，或将家庭路由器网关段加入手机客户端的直连/跳过网络列表（例如 Shadowrocket 的 `SSID` 场景自动暂停规则）。
2. <strong>移动端同样坚持 `Rule（规则分流）` 而非 `Global（全局）`</strong>：在手机上长期开启全局代理，会导致微信发图慢、淘宝加载卡顿、打车定位漂移以及机场流量被国内高清视频瞬间耗空。日常应保持 `Rule` 规则分流模式，并在需要访问 ChatGPT、Claude 或 Gemini 时，通过策略组把 AI 域名单独指向新加坡、日本或美国节点（避开香港），完整原理与排错路径可配合阅读[手机端安装配置教程](/guides/mobile-setup/)及[分流规则、TUN 与 DNS 设置指南](/guides/rules-tun-dns/)。
3. <strong>多内核生态平滑迁移</strong>：如果您同时使用桌面端和移动端，优先在同内核体系内搭配——例如桌面用 [Clash Verge Rev](/clients/clash-verge-rev/) + 安卓用 [FlClash](/clients/flclash/) + iOS 用 [Stash](/clients/stash/) + 软路由用 [OpenClash](/clients/openclash/) 或 [Nikki](/clients/nikki/)，可以最大化复用同一套 Mihomo / Clash YAML 策略组逻辑；若偏好下一代统一轻量内核，则可用 [Karing](/clients/karing/) / [Hiddify](/clients/hiddify/) / [sing-box](/clients/sing-box/) 配合软路由 [HomeProxy](/clients/homeproxy/) 或 [PassWall2](/clients/passwall2/)。更多内核底层差异请参考[Mihomo 与 sing-box 对比](/compare/clients/mihomo-vs-sing-box/)。

---

## 6. 移动端与软路由常见问题（FAQ）

### Q1：Android 端在 v2rayNG、FlClash、Clash Meta for Android 和 sing-box 之间怎么选？
先看机场下发的订阅格式与操作习惯：如果机场提供标准 Clash YAML 或您希望与桌面端保持一致界面，首选基于 Mihomo 内核的 FlClash 或经典的 Clash Meta for Android（CMFA）；如果机场仅提供 Base64 订阅、单节点分享链接或您混用自建 Xray 节点，首选轻量稳定的 v2rayNG；若追求统一多协议体验或聚合多家订阅，可选基于 sing-box 内核的 Hiddify、Karing 或官方 sing-box for Android（SFA）。

### Q2：为什么千万不要从 Google Play 下载 NekoBox for Android？
原项目 `MatsuriDayo/NekoBoxForAndroid` 官方明确提醒当前维护资源有限，并发布高危警告称 Google Play 上架的同名 NekoBox 应用已被第三方控制，存在严重安全隐患。安卓用户切勿在 Google Play 下载 NekoBox，建议直接改用活跃维护的 FlClash、v2rayNG、Hiddify、Karing 或官方 SFA。

### Q3：iPhone 和 iPad 下载 Shadowrocket、Stash 或 Quantumult X 时如何防止被远程锁机？
这几款付费工具均未在中国区 App Store 上架，防锁机的铁律是绝不在手机系统“设置”最顶部的 iCloud 账户中登录他人或网络共享的 Apple ID。正确做法是自备外区（如美区、港区、台区）Apple ID，仅打开 App Store 应用内部点击右上角头像退出并切换账号下载，遇到双重认证绑定提示选择“其他选项 → 不升级”，下载完成后立即退回本人主用账号。

### Q4：iOS 端付费客户端 Shadowrocket、Stash、Quantumult X 和 Surge 5 的定位区别是什么？
Shadowrocket（约 2.99 美元一次性购买，以商店实价为准）兼容性最广、内存控制优秀，是绝大多数用户的首选；Stash 售价高于小火箭，核心优势是原生直接读取 Clash YAML，适合同步桌面端 Clash 配置；Quantumult X 擅长 HTTP 请求重写（Rewrite）与 MITM 抓包脚本，但配置不与 Clash 通用；Surge 5 面向开发者与网络工程师，授权价格极高且多周期升级收费，普通日常用户性价比过低。

### Q5：不想花钱买外区软件，iOS 有哪些免费且支持 VLESS / Hysteria 2 的客户端？
免费方案中可优先选择 Streisand、Hiddify、Karing、Clash Mi 或官方 sing-box for iOS（SFI），它们均支持现代协议且可通过外区 App Store 免费获取。但需特别避开老旧的 Potatso（仅支持 SS/SSR/SOCKS/HTTP）与功能精简的 OneClick（仅覆盖 VMess/SS/Trojan 基础订阅），这两款无法连接 VLESS 或 Hysteria 2 节点。

### Q6：OpenWrt 软路由安装 Nikki 为什么经常提示不兼容或无法运行？
Nikki（OpenWrt-nikki）对路由器固件版本有硬性限制，官方明确要求 OpenWrt 24.10 及以上版本，并围绕新版 `nftables (fw4)` 防火墙架构设计。运行 OpenWrt 21.02、22.03 或 23.05 等老版本固件的设备无法直接安装运行 Nikki，只能选择 OpenClash、PassWall2 或升级系统固件。

### Q7：部署 OpenClash、PassWall2 或 HomeProxy 前，路由器硬件与固件必须核实哪些参数？
部署前必须核查四项指标：第一是 CPU 指令集架构（如 `x86_64`、`aarch64_cortex-a53`、`mipsel`），装错架构会直接报 `Exec format error`；第二是防火墙后端（OpenWrt 22.03+ 使用 `nftables/fw4`，旧版使用 `iptables/fw3`）；第三是包管理器格式（传统 `opkg` 的 `.ipk` 包与 OpenWrt 24.10+ 新版 `apk` 包不能混用）；第四是闪存与内存余量，OpenClash 加内核及地理数据库通常需要数十 MB 空间，8MB/16MB 小闪存硬路由极易空间耗尽导致全屋断网。

### Q8：为什么飞猫云、隐形人或 SOGO云 的账号无法导入 Shadowrocket 或 OpenClash？
因为代理客户端本身只是空壳工具，必须配合开放第三方通用订阅的机场才能运行。根据本站兼容性数据库审计，飞猫云、隐形人、无忧链接（2026 年 10 月起）、Firefly、灵猫网络、SOGO云、闪跃、全球云共 8 家品牌不提供第三方订阅链接，仅限使用官方专属客户端，无法导入 Shadowrocket、FlClash 或标准 OpenClash 插件。

---

## 7. 延伸专题与客户端对比工具

- <strong>客户端总库与桌面对照</strong>：[六大平台客户端总数据库（24 款）](/clients/) · [桌面端客户端对比（Win / macOS / Linux）](/clients/desktop/)
- <strong>交互筛选与横向对比</strong>：[客户端兼容性查询工具](/tools/compatibility/) · [客户端横向比较器](/tools/client-compare/) · [Shadowrocket vs Stash](/compare/clients/shadowrocket-vs-stash/) · [OpenClash vs PassWall2](/compare/clients/openclash-vs-passwall2/) · [Mihomo vs sing-box](/compare/clients/mihomo-vs-sing-box/)
- <strong>实操与排错手册</strong>：[手机端配置教程](/guides/mobile-setup/) · [分流规则、TUN 与 DNS 设置](/guides/rules-tun-dns/) · [订阅失败排查](/troubleshooting/subscription-errors/) · [连接超时排查](/troubleshooting/connection-timeout/)
