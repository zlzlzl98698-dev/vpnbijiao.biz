---
title: 2026 VPN 与代理客户端安装配置使用教程中心（全平台分步流程与排障）
description: 作为从新手到进阶的总控流程中心，系统拆解订阅形态核验、官方安全下载、Windows/Android/iOS/macOS 客户端配置、YAML/Base64/JSON 订阅匹配、Rule/Global 模式、TUN 虚拟网卡、Fake-IP 防泄漏与生效验收全流程。
schemaType: CollectionPage
primaryKeyword: VPN使用教程
secondaryKeywords:
  - Clash Verge Rev教程
  - Shadowrocket教程
  - TUN模式
  - 分流规则
  - Fake-IP与DNS配置
  - 机场订阅导入
pubDate: 2026-11-27
updatedDate: 2026-11-27
faq:
  - q: 新手购买机场或 VPN 服务后，完整的配置顺序应该是什么？
    a: 标准配置应严格按照“五步闭环”推进：第一步先核实服务商属于“仅限专属客户端”还是“支持第三方通用订阅”（及双支持）；第二步校准设备系统时间并确认官方下载环境；第三步从 GitHub Releases 或外区官方 App Store 获取对应平台正版客户端；第四步按格式导入订阅并保持 Rule 规则分流模式与系统代理（命令行或特殊应用按需加开 TUN）；第五步依次完成出口 IP 归属、国内外分流、DNS 防泄漏与速度基线四项验收，确认真正生效后再日常使用。
  - q: 为什么飞猫云、隐形人、SOGO云等服务无法导入 Clash Verge Rev 或 Shadowrocket？
    a: 因为不同服务商采用不同的客户端分发架构。根据本站兼容性数据库审计，飞猫云、隐形人、无忧链接（2026 年 10 月起）、Firefly、灵猫网络、SOGO云、闪跃、全球云共 8 家品牌采用“仅限专属客户端”模式，不向用户开放第三方通用订阅链接，因此只能使用其官方专用登录器；而光速云、梯子云、速界、大佬云、小明Cloud 等开放第三方订阅的品牌，才可导入 Clash Verge Rev、v2rayN 或 Shadowrocket。
  - q: 为什么首次安装客户端并导入订阅后，所有节点延迟测试全部显示 Timeout 或 -1？
    a: 节点全灭最常见的原因不是服务器集体宕机，而是设备本地系统时间与标准时间偏差超过 60 至 90 秒。现代主流的 VLESS、Trojan 与 VMess 协议高度依赖 TLS 握手和时间戳校验，时间不准会被远端服务器直接拒绝连接。此外，还需排查订阅是否已过期或流量耗尽，以及本地是否同时开启了网游加速器、杀毒软件网页防护或浏览器代理扩展造成端口抢占。
  - q: Windows、Android、iOS 和 macOS 四大常用终端分别应该首选哪款第三方客户端？
    a: 在服务商开放第三方订阅的前提下，Windows 与 macOS 桌面端常规首选 Clash Verge Rev（基于 Mihomo 内核，界面现代且 TUN 支持完善），自建节点与多协议混用可选 v2rayN，追求电脑与安卓统一界面可选 FlClash；Android 端 Clash YAML 生态首选 FlClash 或 Clash Meta for Android，Xray/Base64 生态首选 v2rayNG；iOS/iPadOS 通用兼容首选付费的 Shadowrocket（小火箭），希望直接复用桌面 Clash YAML 配置选 Stash，免费方案可选 Streisand、Hiddify 或 Karing。
  - q: 为什么网上提醒不要在 Google Play 下载 NekoBox，以及 iPhone 严禁在系统设置登录共享 Apple ID？
    a: 这是移动端最容易踩中的两类高危安全红线。第一，NekoBox for Android 原仓库维护者明确发出警告，Google Play 上同名 NekoBox 应用已被第三方控制，存在严重安全隐患，安卓用户应改用活跃维护的 FlClash、v2rayNG、Hiddify 或 Karing。第二，iPhone 下载外区软件时，如果在系统“设置”顶部的 iCloud 中登录他人共享的 Apple ID，账号原主可随时开启“查找我的 iPhone”将整机远程锁死勒索；正确做法是只打开 App Store 商店应用内部切换自备外区账号，下载完成后立刻切回本人账号。
  - q: macOS 下载客户端安装包时，为什么必须区分 arm64 与 x64？下错了会怎样？
    a: 苹果电脑存在两代完全不同的处理器架构：2020 年末以后推出的 M1、M2、M3、M4 系列 Apple Silicon 芯片属于 ARM 架构，必须下载文件名带 arm64 或 aarch64 的安装包；早期搭载 Intel 处理器的 Mac 必须下载 x64 或 x86_64 安装包。如果架构选错，轻则无法直接安装打开，重则在启用 Helper 服务与虚拟网卡驱动时出现权限异常或依赖 Rosetta 转译导致高耗电与断流。
  - q: 日常使用应该开 Rule（规则模式）还是 Global（全局模式）？开启 Global 有什么弊端？
    a: 日常使用必须长期保持在 Rule（规则分流模式），绝不应把 Global（全局模式）当作默认开关。Global 会把微信、支付宝、网银、淘宝、国内视频与局域网访问流量全部绕行海外代理节点，不仅白白消耗宝贵的套餐流量、大幅拖慢国内软件加载速度，还可能触发国内银行或支付 App 的异地风控拦截。只有在极少数怀疑内置分流规则遗漏某个冷门海外域名时，才可临时切换 Global 做对照测试，测完立即切回 Rule。
  - q: 已经打开了“系统代理”，为什么浏览器可以访问海外网站，但 Git、终端命令行或 Docker 却连不上？
    a: 因为“系统代理（System Proxy）”本质上只是在操作系统里写入一个本地 HTTP/SOCKS 代理端口地址（例如 127.0.0.1:7890），它属于应用层“自愿读取”的环境变量。现代浏览器会主动读取系统代理设置，但 Git、curl、npm、pip、Docker 以及部分桌面端 AI 应用、网络游戏和 UWP 应用默认直接发起底层 TCP/UDP 连接，完全无视系统代理。要让终端与全系统应用都走代理，需要进一步开启 TUN 虚拟网卡模式，或在终端里显式配置 HTTP_PROXY / ALL_PROXY 环境变量。
  - q: 什么是 TUN 虚拟网卡模式？开启它需要什么前置权限与注意事项？
    a: TUN（Network Tunnel）是在操作系统内核层创建一张虚拟网络适配器，从三层 IP 数据包层面直接接管整台设备的全部出入流量，从而无需各个软件单独配合读取代理端口，彻底解决命令行工具、桌面端客户端与游戏加速的代理盲区。在 Windows 上首次开启 Clash Verge Rev 的 TUN 模式时，通常需要以管理员权限安装服务模式或 Wintun 虚拟网卡驱动；在 macOS 上则需要通过授权安装特权 Helper 辅助工具；同时切记配合正确的国内直连 DNS 分流策略，避免国内流量在网卡层形成回环或解析异常。
  - q: 为什么退出客户端后电脑反而彻底断网，Ping 任何域名都返回 198.18.0.x？
    a: 这是 Fake-IP 机制残留缓存或客户端被强行终止后未还原系统代理的典型表现。198.18.0.0/16 是专为网络测试预留的虚拟网段，Fake-IP 通过向浏览器秒回虚拟 IP 来消除传统 DNS 查询延迟，但一旦客户端异常关闭而浏览器或系统仍缓存了该虚拟 IP，请求就会发往根本不存在的 198.18.x.x 地址导致断网。修复方法很简单：检查系统代理开关是否残留了 127.0.0.1 端口并手动关闭，随后在 Windows 管理员命令行执行 ipconfig /flushdns（macOS 执行 sudo dscacheutil -flushcache）并重启浏览器即可恢复。
  - q: 为什么更新机场订阅链接经常提示 Fetch failed 或超时，应该关掉代理更新还是开着代理更新？
    a: 这取决于订阅域名在您当前网络环境下的连通状态。首次安装或所有节点已失效时，必须先关闭系统代理与 TUN，在纯直连状态下尝试拉取订阅；但如果当地宽带运营商已经对机场的订阅下发域名实施了 DNS 污染或 SNI 阻断，直连更新就会直接超时或返回 SSL 错误。此时可以采取两种办法：第一，如果您手头至少还有一个可用节点，先连上该节点并在客户端勾选“使用代理更新订阅”；第二，如果全节点已不可用，临时将手机切换到蜂窝流量开热点给电脑更新一次订阅，通常即可绕开固网阻断。
---

# VPN 与代理客户端安装配置使用教程中心（总控流程指南）

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  :sources="['data/clients.json (24款客户端档案)', 'data/compatibility.json (32家品牌兼容性审计)', '第三方代理客户端安全规范', '实操排障手册库']"
  :limitations="[
    '本页为从新手到进阶的总控流程中心，负责串联选型判断、平台路线、模式原理与验收标准；各端逐屏点击细节请跳转到对应三级子页',
    '不同服务商存在“纯专属客户端”与“开放第三方通用订阅”的根本架构差异，动手安装软件前必须先行核对',
    '操作中涉及的 GitHub 仓库、App Store 商店链接与测试结果均以官方公开渠道及本站已归档证据为准，拒绝来源不明的第三方整合包'
  ]"
/>

本栏目不贩卖焦虑，也不夹带无意义的硬广推销，只解决一个核心工程问题：<strong>如何用最安全、最低试错成本的顺序，把您购买的网络服务在电脑、手机与路由器上真正稳定地跑起来。</strong>

很多新手之所以折腾两小时依然连不上网，往往不是软件太难，而是颠倒了操作顺序——还没确认自己的服务商支不支持 Clash 就急着去网上搜安装包，甚至随手下了搜索引擎广告位里的带毒“汉化整合版”；或者导入成功后直接把模式切到全局，结果微信转圈、银行 App 报错、终端命令行却依然走直连。

作为全站使用教程的<strong>总控流程中心</strong>，本页按<strong>“先定路线 → 再选安全渠道 → 按端执行导入 → 理解模式与虚拟网卡 → 分流与 DNS 校准 → 四维验收与排障”</strong>的任务主线设计。您不需要死记硬背晦涩术语，只需顺着编号步骤往下推进，遇到具体平台的界面细节时点击对应三级专题页面即可。

---

## 一、Answer-First 新手使用总览（三分钟看懂全链路五步法）

在任何一台新设备（Windows 电脑、Mac、iPhone、Android 手机或 OpenWrt 软路由）上完成可用配置，本质上都逃不开下面这五个标准阶段。只要每一步的输出结果核验通过，整个过程通常只需要 5 到 10 分钟：

```text
[1. 服务建档] 核实机场/VPN 属于“纯专属客户端”还是“开放第三方通用订阅”
       │
       ├──► 若为纯专属端（如飞猫云/隐形人/SOGO云）：直接去服务商官网下专用登录器（本流程结束）
       │
       ▼ 若支持第三方订阅（或双支持）：进入第三方开源/商店客户端主线
[2. 前置校准] 校准设备系统时间自动同步 + 准备 GitHub 访问或自备外区 Apple ID
       │
       ▼
[3. 安全获取] 核对官方 GitHub Releases / 外区 App Store，按芯片架构下载正版软件
       │
       ▼
[4. 导入分流] 匹配 YAML / Base64 / JSON 格式导入订阅 → 保持 Rule 模式 → 开启系统代理（按需加 TUN）
       │
       ▼
[5. 四维验收] 验证海外出口 IP 归属 + 国内直连分流 + 无 DNS 泄漏 + 速度保留率基线
```

为了帮助您按当前所处阶段直达对应操作手册，下方总控表汇总了各阶段的核心目标、常见阻断点以及站内三级教程入口：

| 流程阶段 | 核心任务与决策动作 | 这一步最容易踩的坑 | 对应实操与工具入口 |
|---|---|---|---|
| <strong>阶段 1：定形态</strong> | 确认服务商是否提供第三方通用订阅（Clash/Base64/sing-box） | 买了纯专属客户端服务却硬装 Clash，怎么导都报错 | [客户端兼容性查询](/tools/compatibility/) |
| <strong>阶段 2：选工具</strong> | 按操作系统、内核与协议选中对应客户端 | 下错老旧客户端（如 Potatso）导致不支持 VLESS/Hysteria2 | [24 款代理客户端库](/clients/) |
| <strong>阶段 3：安软件</strong> | 从官方 GitHub Releases 或外区 App Store 安全安装 | 下载百度网盘整合包、Google Play 假 NekoBox 或系统登录共享 iCloud | [桌面教程](/guides/desktop-setup/) · [手机教程](/guides/mobile-setup/) |
| <strong>阶段 4：调模式</strong> | 导入订阅、切换 `Rule` 分流、开启系统代理或 `TUN` + DNS 防护 | 长期开 `Global` 耗尽流量；不懂 `TUN` 导致 Git/终端走直连 | [规则、TUN 与 DNS 详解](/guides/rules-tun-dns/) |
| <strong>阶段 5：做验收</strong> | 检查 IP 地区（尤其 AI 节点）、国内直连、DNS 泄漏与损耗率 | 误留香港节点导致 ChatGPT/Claude 报错；退出客户端后 Fake-IP 断网 | [速度损耗工具](/tools/speed-loss/) · [故障排查手册](/troubleshooting/) |

> <strong>关键认知先确立</strong>：本页重点讲解的 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[Shadowrocket](/clients/shadowrocket/) 等第三方客户端都是<strong>不包含任何服务器节点的“空壳协议软件”</strong>。软件本身不提供网速和线路，您必须先持有有效服务（或自建服务器节点），客户端才能发挥作用。如果您尚未选定服务或担心遇上跑路商家，建议先参阅[风险预警与避坑指南](/risk/)，避免首次下单就盲目购买大额年付套餐。

---

## 二、使用前准备清单（动手安装前必查的四件事）

正式下载任何软件前，先花两分钟核对以下四项前置条件，可避免绝大部分安装与连网踩坑。

### 2.1 核查服务商客户端形态（双支持 vs 纯专属客户端）

先登录服务商后台确认其提供的是“专属一键客户端”还是“第三方订阅链接”。根据本站对 32 家品牌数据库（`data/compatibility.json`）的审计，目前存在三类边界：

1. <strong>仅限专属客户端模式（8 家品牌）</strong>：飞猫云、隐形人、无忧链接（资料标注 2026 年 10 月起改用专属端）、Firefly（2026 年 10 月起改用专属端）、灵猫网络（2026 年 10 月起采用专属端）、SOGO云、闪跃、全球云。此类品牌不提供 Clash 或 Shadowrocket 订阅链接，直接从官网下载专用登录器即可，无需安装第三方客户端。
2. <strong>双支持模式（11 家品牌）</strong>：[光速云](/brands/guangsu/)、梯子云、速界、大佬云、极连云、光年梯、闪电鼠、云界线、榴莲云、神行加速、环球梯，兼顾官方一键端与标准订阅导入。
3. <strong>标准第三方订阅模式（如小明Cloud、可信云等）</strong>：直接提供通用订阅，适配开源及商店客户端。

不确定支持范围时，先通过[客户端兼容性查询工具](/tools/compatibility/)核实再选软件。

### 2.2 核查设备系统时间自动同步

现代主流协议（VLESS / VMess / Trojan）均依赖严格的 TLS 握手与时间戳校验，设备本地时间与标准网络时间偏差超过 <strong>60 至 90 秒</strong>就会导致全部节点报 `Timeout`。

- <strong>Windows</strong>：右键任务栏时间 →「调整日期和时间」→ 打开自动设置时间并点击「立即同步」，核对 `(UTC+08:00)` 时区。
- <strong>macOS</strong>：打开「系统设置 → 通用 → 日期与时间」→ 启用自动设置日期、时间与时区。
- <strong>iPhone / Android</strong>：确认系统时间已开启「自动设置」（长期断电闲置的备用机务必开机校时）。

### 2.3 准备外区 Apple ID 或确认 GitHub 获取渠道

- <strong>iPhone / iPad</strong>：中国大陆区 App Store 已下架主流代理客户端，需提前准备自有的外区 Apple ID（如美区/港区/台区）及对应商店余额。
- <strong>Windows / macOS / Android</strong>：开源客户端托管于 GitHub Releases。直连网络若加载 GitHub 缓慢，可利用手机蜂窝热点或服务商官网指引获取，下载前务必核对官方仓库名称。

### 2.4 清理冲突软件与预留权限

安装前先退出旧版代理工具、网游加速器（会挂载虚拟网卡）、带网页防护的安全卫士以及浏览器代理扩展（如 SwitchyOmega），防止本地端口（如 `7890` / `10809`）被抢占。

---

## 三、如何选择适用客户端（全平台选型矩阵与内核路线）

如果您已经确认服务商支持第三方订阅，接下来就要在二十多款开源与商业软件中挑出最顺手的那一款。选客户端不必贪多，记住一条原则：<strong>同一生态优先，按内核和设备匹配</strong>。

目前第三方代理软件已经高度收敛到 <strong>Mihomo（原 Clash.Meta）</strong> 与 <strong>sing-box</strong> 两大核心生态（辅以经典的 <strong>Xray-core</strong> 路线）。下表汇总了八款最核心的主力客户端定位、内核、支持系统及适用人群，完整 24 款软件参数可查阅[代理客户端全量数据库](/clients/)：

| 客户端名称 | 覆盖平台 | 底层内核 | 原生配置格式 | 获取渠道与授权 | 核心定位与选型建议 |
|---|---|---|---|---|---|
| <strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong> | Windows / macOS / Linux | Mihomo (Clash.Meta) | Clash YAML | GitHub 开源免费 | <strong>桌面端常规首选</strong>：界面现代、内存占用低，完整支持 TUN 虚拟网卡、规则覆写与延迟测速 |
| <strong>[v2rayN](/clients/v2rayn/)</strong> | Windows / macOS / Linux | Xray / sing-box / Mihomo | 节点链接 / Base64 / JSON / YAML | GitHub 开源免费 | <strong>多核心全能管理</strong>：新协议跟进极快，适合自建节点与多机场订阅混用的技术向用户 |
| <strong>[FlClash](/clients/flclash/)</strong> | Windows / Android / macOS / Linux | Mihomo | Clash YAML | GitHub 开源免费 | <strong>桌面与安卓统一首选</strong>：基于 Flutter 构建，电脑和安卓手机界面交互完全一致，上手轻快 |
| <strong>[Shadowrocket](/clients/shadowrocket/)</strong> | iOS / iPadOS | 自研规则引擎 | 节点链接 / Base64 / 通用订阅 | 外区 App Store 付费 | <strong>苹果移动端普及王</strong>：俗称“小火箭”，协议兼容极广，几乎所有第三方机场均优先适配 |
| <strong>[Stash](/clients/stash/)</strong> | iOS / iPadOS / macOS | Clash 兼容引擎 | Clash YAML | 外区 App Store 付费 | <strong>Clash 生态苹果直通车</strong>：可直接复用桌面 Clash Verge Rev 配置文件与规则覆写，价格高于小火箭 |
| <strong>[Hiddify](/clients/hiddify/)</strong> | Win / Mac / Linux / Android / iOS | sing-box | sing-box JSON / YAML / Base64 | GitHub / App Store 免费 | <strong>全平台跨端极简工具</strong>：自动协议解析友好，覆盖 iOS 免费商店入口，新手无脑导入很快 |
| <strong>[Karing](/clients/karing/)</strong> | Win / Mac / Linux / Android / iOS | sing-box | Clash YAML / sing-box / Base64 | GitHub / App Store 开源 | <strong>多订阅整合利器</strong>：支持同时导入多个机场订阅并统一路由策略，同样支持苹果外区免费下载 |
| <strong>[OpenClash](/clients/openclash/)</strong> | OpenWrt 软路由 | Mihomo / Clash | Clash YAML | GitHub 开源插件 | <strong>全屋透明代理主力</strong>：直接跑在软路由上，全家手机电脑免装客户端即可按规则科学上网 |

### 3.1 快速决策分支：10 秒锁定您的组合

- <strong>电脑 + 安卓手机，只买了一个标准机场</strong>：电脑装 [Clash Verge Rev](/clients/clash-verge-rev/)，安卓装 [FlClash](/clients/flclash/)（或电脑安卓统一都装 FlClash），全部直接导 Clash 订阅。
- <strong>电脑 + iPhone，习惯用 Clash 规则</strong>：电脑装 [Clash Verge Rev](/clients/clash-verge-rev/)，iPhone 购买 [Shadowrocket](/clients/shadowrocket/)（省钱且兼容最广）或 [Stash](/clients/stash/)（与电脑 YAML 完全互通）；若暂时不想花钱买外区付费 App，iPhone 可先用免费的 [Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/)（以及纯节点场景下的 Streisand）。
- <strong>自己买了海外 VPS 自建 VLESS-Reality 节点，同时混用机场</strong>：桌面端首选 [v2rayN](/clients/v2rayn/)，安卓首选 [v2rayNG](/clients/v2rayng/)，iOS 首选 [Shadowrocket](/clients/shadowrocket/) 或官方 [sing-box](/clients/sing-box/) 客户端。
- <strong>避坑特别提醒</strong>：桌面端曾经热门的 Mihomo Party 需先单独核实其当前仓库维护动态，不建议新手未经确认直接作为首选；Android 端切勿从 Google Play 下载同名 NekoBox。

---

## 四、Windows 配置核心路线（安装、Rule 模式、系统代理与防火墙）

完整图文与安装参数见[Windows 与 macOS 客户端安装配置教程](/guides/desktop-setup/)。总控流程需盯紧以下四道关口：

1. <strong>核验官方包与位数</strong>：前往 [Clash Verge Rev](/clients/clash-verge-rev/)（`clash-verge-rev/clash-verge-rev`）或 [v2rayN](/clients/v2rayn/)（`2dust/v2rayN`）官方 GitHub Releases，常规 64 位电脑选择 `x64-setup.exe`。严禁使用搜索引擎广告或网盘提供的“中文整合版”，防止剪贴板与订阅令牌被窃取。
2. <strong>导入订阅并锁定 Rule 模式</strong>：在「配置（Profiles）」导入机场链接并启用后，切至「代理（Proxies）」确认运行模式为 <strong>Rule（规则模式）</strong>。先做一次延迟测速确认有正常毫秒返回，再选定合适地区节点。
3. <strong>打开系统代理开关</strong>：进入「设置（Settings）」打开 <strong>System Proxy（系统代理）</strong> 即可让浏览器联网；若需终端、Git 或 Docker 走代理，再按需配合开启 <strong>TUN 模式</strong>。
4. <strong>防火墙与杀软放行</strong>：首次启动核心进程时，在 Windows 防火墙弹窗勾选“专用网络与公用网络”并点击<strong>允许访问</strong>；若第三方安全软件误删内核二进制文件，在确认官方来源后将其目录加入信任区并还原核心。

---

## 五、Android 配置核心路线（APK 核验、NekoBox 警告、VPN 权限与保活）

完整手机操作步骤见[iPhone / Android 配置指南](/guides/mobile-setup/)，安卓端须守住四条规范：

1. <strong>GitHub 架构匹配</strong>：Clash YAML 路线选 [FlClash](/clients/flclash/) 或 Clash Meta for Android，Base64/自建路线选 [v2rayNG](/clients/v2rayng/)，跨端多协议选 [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 或 [sing-box](/clients/sing-box/)（SFA）。下载 `.apk` 优先选 `arm64-v8a`（不确定架构选 `universal`），避开流氓下载站二次打包 APK。
2. <strong>高危警报——严禁使用 Google Play 仿冒 NekoBox</strong>：NekoBox for Android（`MatsuriDayo/NekoBoxForAndroid`）官方项目明确提醒维护资源有限，且 <strong>Google Play 上同名 NekoBox 应用已被第三方控制</strong>。切勿从商店下载该应用，建议直接改用 FlClash、v2rayNG、Hiddify 或 Karing。
3. <strong>系统 VPN 授权与绕过分应用</strong>：安卓通过原生 `VpnService` 建立隧道，首次连接必须点击「允许建立 VPN 连接」（同一时刻仅能运行一个 VPN 通道）。建议在分应用代理中将国内银行、微信、支付软件设为<strong>绕过直连</strong>。
4. <strong>国产系统后台保活</strong>：在系统设置中将客户端电池策略改为<strong>“无限制 / 允许后台高耗电与自启动”</strong>，并在最近任务栏锁定卡片、保留常驻通知，防止锁屏数分钟后被杀进程断网。

---

## 六、iPhone / iPad 配置核心路线（商店号隔离防锁机与付费/免费矩阵）

苹果端分步导入教程见[iPhone / iPad 配置指南](/guides/mobile-setup/)。操作前请死守账号安全边界与选型区分：

### 6.1 铁律：只切 App Store 商店号，严禁系统设置登录共享 iCloud

<strong>绝不要在系统“设置”顶部的 iCloud 中登录任何他人提供或网上购买的共享 Apple ID</strong>，否则原号主可远程开启丢失模式将手机变砖锁死。正确做法是：系统设置保持国区主号不动，<strong>仅打开蓝色 App Store 应用</strong> → 点击右上角头像滑到底部退出 → 登录您自备的外区 Apple ID 下载软件 → 下载完成立刻切回原号。

### 6.2 Shadowrocket vs Stash vs 免费方案矩阵

| 客户端 | 授权与获取 | 协议与配置特点 | 适用人群 |
|---|---|---|---|
| <strong>[Shadowrocket](/clients/shadowrocket/)</strong> | 外区付费（约 \$2.99 买断，以商店实价为准） | 协议最全，兼容节点 URI、Base64 与通用订阅 | <strong>绝大多数 iOS 用户首选</strong>，机场覆盖率最高 |
| <strong>[Stash](/clients/stash/)</strong> | 外区付费（售价高于小火箭） | 原生完整兼容 <strong>Clash YAML</strong> 与策略组、覆写 | 桌面用 Clash、希望苹果直接同步同份 YAML 的用户 |
| <strong>Streisand</strong> | 外区免费 | 支持 VLESS-Reality 等新协议，节点订阅友好 | 暂不愿购买付费 App 的常规节点订阅用户 |
| <strong>[Hiddify](/clients/hiddify/) / [Karing](/clients/karing/)</strong> | 外区免费 | 基于 sing-box，兼容 YAML 与多订阅整合 | 偏好免费全平台同款体验或多机场聚合用户 |

> 注意防范商店中冒充“小火箭”的山寨高仿软件；Potatso Lite、OneClick 等不支持 VLESS/Hysteria2 的老旧客户端不建议作为主力。

---

## 七、macOS 配置核心路线（芯片架构识别、系统代理与 Helper 授权）

macOS 完整步骤参阅[Windows 与 macOS 客户端安装配置教程](/guides/desktop-setup/)，关键注意点有三项：

1. <strong>严格区分 `arm64` 与 `x64`</strong>：点击左上角苹果图标 `` →「关于本机」确认处理器。<strong>M1/M2/M3/M4（Apple Silicon）必须下载 `arm64` 或 `aarch64` 安装包；Intel 芯片必须下载 `x64` 或 `x86_64` 包</strong>。下错架构不仅引发转译耗电，还会导致守护进程权限失败。
2. <strong>Gatekeeper 未知开发者放行</strong>：确认安装包来自官方 GitHub Releases 后拖入「应用程序」；若提示无法验证开发者，进入「系统设置 → 隐私与安全性」点击「仍要打开」，或经核验后在终端执行 `xattr -cr /Applications/应用名.app` 移除隔离标记。
3. <strong>系统代理与 Helper 权限</strong>：开启常规「系统代理」仅需确认修改网络设置；若需开启 TUN 虚拟网卡模式接管终端或 Docker，需输入 Mac 管理员密码安装 <strong>Service Mode / Helper 辅助工具</strong>，以获得创建 `utun` 虚拟接口的底层权限。

---

## 八、订阅链接导入与格式匹配（YAML / Base64 / JSON 及隐私红线）

拿到服务商后台的“订阅链接（Subscription URL）”后，为什么有时贴进去就秒出几十个节点，有时却直接弹出 `Parse error` 或 `YAML format error`？根源在于<strong>订阅下发的数据格式与客户端内核期望的格式不匹配</strong>。

### 8.1 三大主流配置格式核心边界

| 订阅格式 | 内部数据结构特征 | 原生适配客户端阵容 | 优缺点与常见报错 |
|---|---|---|---|
| <strong>Clash YAML</strong> | 文本型配置文件，内置 `proxies` 节点列表、`proxy-groups` 策略组（如自动选点/流媒体分组）与数千条 `rules` 分流规则 | [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Stash](/clients/stash/)、[OpenClash](/clients/openclash/)、CMFA、Clash Mi、Nikki | <strong>机场适配率最高</strong>：自带机场维护好的地区策略组与分流表，开箱即用；若误把 Base64 贴给它就会报 YAML 解析失败 |
| <strong>节点分享链接 / Base64</strong> | 将多行 `vless://`、`vmess://`、`trojan://`、`ss://` 节点 URI 打包做 Base64 编码的纯节点列表 | [v2rayNG](/clients/v2rayng/)、[v2rayN](/clients/v2rayn/)、[Shadowrocket](/clients/shadowrocket/)、Streisand | <strong>轻量通用</strong>：几乎不带复杂规则，客户端依靠自带的内置路由规则表完成国内外分流 |
| <strong>原生 sing-box JSON</strong> | 结构严谨的 JSON 对象，包含 `inbounds`、`outbounds`、`route` 与 `dns` 字段 | [sing-box 官方端 (SFA/SFI/SFM)](/clients/sing-box/)、HomeProxy | <strong>性能极佳但门槛高</strong>：原生 JSON 对字段语法要求极其严格；不过 <strong>[Hiddify](/clients/hiddify/) 与 [Karing](/clients/karing/) 虽用 sing-box 内核，却在外壳兼容解析 Clash YAML 与 Base64</strong>，大幅降低了迁移难度 |

### 8.2 导入时的常见匹配技巧

1. <strong>优先看清机场后台按钮名称</strong>：绝大多数支持第三方订阅的品牌（如[光速云](/brands/guangsu/)、梯子云等），在后台都会分列“一键导入 Clash”、“复制 Clash 订阅”、“复制通用/Shadowrocket 订阅”等不同按钮。用 Clash Verge Rev / FlClash / Stash 就点<strong>复制 Clash 订阅</strong>；用 v2rayNG / Streisand 就选<strong>通用 Base64 订阅</strong>。
2. <strong>注意 User-Agent 识别机制</strong>：很多现代机场只提供一条“万能订阅链接”，服务端会根据请求这条链接的客户端 `User-Agent` 头部自动返回 YAML、Base64 或 JSON。因此<strong>尽量直接在目标客户端里粘贴链接拉取</strong>，不要先用电脑浏览器打开链接下载成文件再瞎改后缀，否则服务器把您识别成 Chrome 浏览器，下发的可能只是 Base64 文本甚至直接返回错误页。

### 8.3 安全红线：严禁把订阅链接粘贴到不明在线转换站

当某些小众机场不直接提供特定格式（例如只给了 Base64 但您想在 Stash 上用，或者只给了 Clash YAML 但您想转成 sing-box JSON）时，新手常常直接在搜索引擎随便找一个“免费在线订阅转换网站”把链接贴进去。

<strong>这是一个极度危险的操作</strong>：您的订阅链接里直接包含着账户鉴权令牌（Token / UUID / 密码）。陌生第三方在线转换后端不仅能把您的节点密码明文记录下来、把您的流量额度偷偷卖给他人或分发给爬虫脚本盗刷，甚至还能在生成的配置文件里偷偷插入恶意 DNS 服务器或劫持路由规则。<strong>如需格式转换，务必优先使用客户端自身内置的多格式解析能力（如 v2rayN、Shadowrocket、Hiddify、Karing），或只使用服务商官方后台自带的格式切换开关，或者在完全离线/本地自建的开源后端工具上转换。</strong>

---

## 九、三种核心代理模式区别（Rule vs Global vs Direct）

在所有主流客户端（Clash Verge Rev、FlClash、Shadowrocket、OpenClash 等）的主界面最显眼处，都会有三个核心出站模式选项：<strong>Rule（规则模式）</strong>、<strong>Global（全局模式）</strong> 与 <strong>Direct（直连模式）</strong>。新手最常犯的错误就是觉得“既然翻墙了干脆开全局省事”。理解这三者的分流决策逻辑，是保护套餐流量与本地网速的关键，更深层技术原理可参阅[分流规则、TUN 模式与 DNS 核心设置](/guides/rules-tun-dns/)。

| 代理模式 | 流量路由逻辑 | 国内网站（百度/微信/淘宝/网银） | 海外网站（Google/YouTube/GitHub） | 适用场景与建议 |
|---|---|---|---|---|
| <strong>Rule（规则模式）</strong> | 逐一比对本地规则表（GeoIP、GeoSite、域名后缀）按需分配出口 | <strong>直接连接（DIRECT）</strong>，不消耗机场流量，保持毫秒级原始本地网速 | <strong>走代理节点（PROXY）</strong>，按策略组自动匹配对应国家/地区线路 | <strong>日常 99% 时间的唯一默认首选</strong> |
| <strong>Global（全局模式）</strong> | 忽略所有规则表，所有非局域网请求无条件强制走选定的单一代理节点 | <strong>绕道海外代理再回国</strong>，不仅速度暴跌、延迟飙升，还白白扣除机场套餐流量 | <strong>全部强制走该节点</strong>，即使规则库没收录的小众海外域名也能强行代理 | <strong>仅用于临时排障对照</strong>（比如验证某冷门海外站点是否因为没进规则表而连不上），用完立刻切回 Rule |
| <strong>Direct（直连模式）</strong> | 忽略所有代理节点，所有国内外流量全部直接由本地宽带发出 | 直接连接 | 直接连接（会被防火墙阻断） | <strong>临时彻底暂停代理而无需退出软件</strong>（如排障对比本地裸网速度、打国服竞技游戏测试零代理延迟） |

> <strong>Shadowrocket 小火箭对应提示</strong>：Shadowrocket 主界面的「全局路由（Global Routing）」提供四个选项——<strong>配置（Config）</strong>等同于 Rule 规则模式，<strong>代理（Proxy）</strong>等同于 Global 全局模式，<strong>直连（Direct）</strong>等同于 Direct 模式，外加一个「场景（Scene）」用于按 Wi-Fi / 蜂窝网络自动切换配置。日常使用务必让小火箭停留在 <strong>配置（Config）</strong> 上！

---

## 十、系统代理（System Proxy）工作原理与局限

开启「System Proxy（系统代理）」时，客户端并未拦截设备网卡，只是做了两件事：在本机监听本地端口（如 Clash 默认 `127.0.0.1:7890` / `7897`，v2rayN 默认 `127.0.0.1:10808` / `10809`），并将该地址及局域网绕过名单写入操作系统的代理设置中。

正因如此，<strong>系统代理本质上是应用层“自愿读取”的约定</strong>：
- <strong>主动读取者</strong>：Chrome、Edge、Safari 等浏览器和常见 Electron 桌面应用会读取系统代理并走隧道联网。
- <strong>彻底无视者</strong>：`git`、`curl`、`npm`、`pip`、Docker/WSL2 以及多数 UDP 联机游戏和 Windows UWP 应用默认直接发起底层 Socket 连接，完全无视系统代理，因而依然直连超时。

若需终端走代理，要么在终端会话中临时配置 `HTTP_PROXY` / `ALL_PROXY` 环境变量与 `git config --global http.proxy`，要么直接开启下文所述的 <strong>TUN 虚拟网卡模式</strong>一劳永逸接管。

---

## 十一、TUN 虚拟网卡模式详解（三层接管、权限与协同配合）

关于虚拟网卡参数与规则排除细节，参阅三级专题：[分流规则、TUN 模式与 DNS 安全设置](/guides/rules-tun-dns/)。

### 11.1 三层接管原理与系统权限前提

开启 TUN 模式后，Mihomo 或 sing-box 内核会在系统内核层创建一张名为 `Meta` / `Mihomo` / `sing-tun` 的虚拟网络适配器，并改写系统路由表把非局域网的 TCP、UDP 与 ICMP 数据包全部引流至该网卡，经域名嗅探或 Fake-IP 还原域名后按 `Rule` 规则分流。因此命令行、容器与桌面应用均无需单独配置代理。

由于涉及底层网卡与路由表修改，权限必不可少：
- <strong>Windows</strong>：Clash Verge Rev 需先在「设置 → 服务模式」安装 <strong>Service Mode</strong>（UAC 管理员授权），v2rayN 通常需以管理员身份运行。
- <strong>macOS</strong>：需输入开机密码授权安装特权 <strong>Helper 辅助工具</strong>，方能挂载 `utun` 虚拟接口。

### 11.2 TUN 模式与系统代理的配合原则

<strong>常规情况下无需同时开启</strong>：如果只用浏览器看网页，建议仅开「系统代理」并关闭 TUN，对网银控件与企业内网干扰最小；如果工作流依赖命令行、WSL2 或桌面 AI 客户端，则开启 <strong>TUN 模式</strong>并<strong>关闭系统代理开关</strong>，防止部分软件双重转发或异常退出后浏览器端口残留。

---

## 十二、DNS 安全配置与防泄漏（Fake-IP vs Redir-Host 与双栈分离）

连接海外节点却卡顿或触发流媒体地区误判，根源常在于 DNS 污染（运营商返回错误 IP）或国内域名被送往海外 DNS 解析导致绕路。

### 12.1 Fake-IP (`198.18.0.0/16`) vs Redir-Host 机制对照

| 机制维度 | Fake-IP 模式（`198.18.0.0/16`） | Redir-Host 模式 |
|---|---|---|
| <strong>核心原理</strong> | 不等待真实 DNS 查询结果，毫秒级返回一个 `198.18.0.0/16` 保留网段虚拟 IP，流经内核后再由远端做真实解析 | 先向对应 DNS 查询出真实 IP 返回给系统，再按规则判断直连或代理转发 |
| <strong>速度与延迟</strong> | <strong>极快（零 DNS 等待阻塞）</strong>，彻底消除本地 DNS 污染影响 | 略慢一轮 DNS 握手，但返回永远是真实服务器 IP |
| <strong>副作用与适用</strong> | 异常退出客户端后若浏览器缓存 `198.18.x.x` 会暂时断网，需清缓存；多数机场 TUN 预设默认 | 对网银控件、局域网探测及部分联机软件兼容性更好，退出后无假 IP 残留断网隐患 |

### 12.2 防泄漏铁律：国内直连 DNS 与海外加密 DNS 分离

健康的配置必须确保<strong>国内域名直连解析、海外域名远程或加密解析</strong>：国内规则域名通过 `nameserver-policy` 交由阿里 `223.5.5.5` 或腾讯 `119.29.29.29` 就近解析拿到本地 CDN；所有命中代理的海外域名经由 DoH 加密 DNS 或直接由远端节点代为解析（`remote`），彻底避免本地运营商窥探或返回污染结果。

---

## 十三、规则分流逻辑（让 AI 工具精准出海，国内网站与银行 App 稳稳直连）

选对客户端、开好 Rule 模式之后，决定日常使用是否“无感丝滑”的最后一环，就是<strong>策略组与分流规则的精细指向</strong>。

### 13.1 致命误区：别把 ChatGPT / Claude / Gemini 留在“自动选点”或香港节点

根据本站[AI 工具网络环境与节点比较](/services/ai-tools/)及 `2026-08-19` 实测归档证据：<strong>香港节点在多数主流 AI 平台（如 OpenAI ChatGPT、Anthropic Claude、Google Gemini）上普遍处于不支持区域或极易触发地区封锁</strong>（例如实测显示香港专线对 OpenAI 往往标注为“仅 APP(HK)”且 Gemini 失败率极高）。如果您把所有代理流量都交给一个默认的“自动选择（URL-Test）”策略组，由于香港节点物理距离最近、延迟最低，客户端会每次都自动选中香港，结果就是刚打开 Claude 或 Gemini 网页版就遭遇风控拒绝。

<strong>正确分流做法</strong>：
1. 打开客户端的「代理（Proxies）」页面，检查机场订阅是否已经自带名为 `AI`、`OpenAI`、`ChatGPT`、`流媒体` 或 `国外媒体` 的独立策略分组；
2. 将日常通用组（如 `Proxy / 节点选择`）留在低延迟的香港或台湾/新加坡节点，保证 Google 搜索、GitHub 与海外常规网页秒开；
3. <strong>单独把 `AI / OpenAI / Claude / Gemini` 策略组手动指向美国、日本或新加坡节点</strong>（切忌选择香港）；如果使用支持细粒度规则的客户端且机场未拆分组，可通过自定义规则把 `openai.com`、`chatgpt.com`、`anthropic.com`、`claude.ai`、`gemini.google.com` 单独路由至美/日/新策略组。

### 13.2 保护国内应用、网银与局域网设备

好的分流规则不仅要把海外流量送出去，更要守住“不误伤国内流量”的底线：
- <strong>局域网与私有 IP 段直连</strong>：`127.0.0.0/8`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16` 必须处于规则最顶端（Bypass / DIRECT），否则您在家里连 NAS、访问路由器后台 `192.168.1.1` 或使用局域网打印机都会直接失灵。
- <strong>银行 App 与政务/国内音视频直连</strong>：中国内地各大银行 App、云闪付、支付宝、税务及医保应用高度依赖本地真实电信 IP 校验，一旦经过海外中转就会触发异地异常锁定。Rule 模式下请确认配置文件包含了完整的 `GEOIP,CN,DIRECT` 以及主流国内域名规则集（如 `geosite:cn`）。
- <strong>手机端额外双保险</strong>：在 Android 端建议直接在客户端的分应用代理中勾选“绕过国内常用金融与社交 App”；在 iOS 端如发现特定冷门国内 App 走代理变慢，可在 Shadowrocket 日志中抓取其域名，添加一条 `DOMAIN-SUFFIX,xxx.com,DIRECT` 规则。

---

## 十四、订阅更新策略与自动更新注意事项

机场节点不是一成不变的静态资产。为了应对晚高峰链路调度、上游落地 IP 更换或域名防封调整，服务商每隔几天或几周就可能微调后端节点列表。订阅长期不更新，最直接的后果就是<strong>突然某天一大半节点显示超时，或者新增的专线节点列表里根本没有</strong>。

### 14.1 合理设置自动更新频率

- <strong>桌面端（Clash Verge Rev / v2rayN）与移动端（Shadowrocket / FlClash）</strong>：推荐开启「自动更新订阅」，并将更新间隔设置在 <strong>12 小时或 24 小时</strong>，同时勾选“打开软件时自动更新”或根据习惯每周手动点一次更新即可。切忌把更新间隔设成几分钟一次，频繁轮询订阅接口不仅可能触发机场防火墙的防 CC 限流返回 `429 Too Many Requests` 或 `403`，还会打断当前正在进行的连接。
- <strong>注意覆写（Override / Mixin）保留机制</strong>：如果您在 Clash Verge Rev 里自己写过自定义规则脚本或修改过本地 YAML 里的 DNS 参数，<strong>绝对不要直接手动去改订阅拉下来的原始配置文件</strong>——因为下次订阅一更新，您手改的内容就会被覆盖清空！正确做法是使用客户端内置的<strong>「全局扩展配置 / 扩展脚本（Merge / Script）」</strong>或 Shadowrocket 的外部模块机制，让自定义修改独立于原始订阅文件之外自动合并生效。

### 14.2 关键抉择：关掉代理拉取 vs 开启代理拉取

很多用户一遇到“更新订阅失败（`Fetch failed`）”，就不知道到底该开着代理更新还是关掉代理更新，其实判断逻辑非常清晰：
1. <strong>默认常规状态（关闭系统代理直连拉取）</strong>：大多数正规服务商都会为国内用户准备无需翻墙即可直连拉取的订阅分发域名（或备用 CDN 域名）。新安装软件或所有节点都失效时，先关闭系统代理与 TUN，点击更新订阅。
2. <strong>订阅域名遭运营商污染或阻断时（开启代理拉取）</strong>：如果您发现直连更新始终报超时、SSL 握手错误或 `Connection reset`，而您的客户端里恰好<strong>还有一个或几个老节点依然可用</strong>，此时可以先连上那个可用节点，并在订阅配置属性里勾选 <strong>「使用代理更新订阅（Use Proxy / 通过代理更新）」</strong>，让拉取请求走加密隧道去拿最新配置。
3. <strong>全军覆没且直连也被阻断时的应急救场</strong>：当所有旧节点已彻底失效、本地宽带又打不开订阅地址时，<strong>用手机开启 4G/5G 蜂窝数据热点共享给电脑</strong>更新一次订阅（移动蜂窝网与家庭固网运营商的解析拦截策略经常不同步），拉取成功后再切回本地 Wi-Fi 使用。

---

## 十五、多设备与软路由协同配置（电脑 + 手机 + OpenWrt 共存规范）

随着家庭网络设备增多，很多人会在客厅部署 OpenWrt 软路由实现全屋设备（电视盒子、Switch、Apple TV、平板）免装客户端科学上网，同时自己的电脑和手机里依然装着 Clash Verge Rev 和 Shadowrocket。多端协同如果规划不好，极易发生“双层套娃代理”和“账号超设备数被封控”两个问题。

### 15.1 绝对避免“软路由 + 手机/电脑同时开代理”的双重套娃

如果您的家里已经由 [OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/) 或 Nikki 在 OpenWrt 软路由上接管了全屋流量：
- <strong>在家连同一 Wi-Fi 时</strong>：请<strong>关闭</strong>手机上的 Shadowrocket / FlClash 以及电脑上的 Clash Verge Rev！否则您的请求会先在电脑里加密一次发给软路由，软路由再解包或二次转发给机场节点，不仅造成极高的延时和吞吐暴跌，而且 Fake-IP 网段在终端与路由器之间嵌套还容易引起彻底断网。
- <strong>带电脑/手机出门时</strong>：离开家里 Wi-Fi 切换到公司网络或手机 5G 流量后，再打开本地手机/电脑客户端即可。如希望体验更自动化，Shadowrocket 的「场景（Scene）」功能支持设置“连入自家 Wi-Fi 时自动切换为直连或关闭规则，切回蜂窝数据时自动恢复代理”。

### 15.2 软路由固件与架构硬性约束

如果您计划在家庭路由端部署透明代理，务必对照 [OpenWrt 与移动端指南](/clients/mobile-router/) 与[OpenClash vs PassWall2 比较](/compare/clients/openclash-vs-passwall2/)提前核查硬件与系统版本：
- <strong>OpenClash</strong>：通用性最强、支持 Clash YAML 无缝对接，但内存与闪存占用偏高，不建议塞进百元级小闪存硬路由。
- <strong>PassWall2</strong>：对 Base64、sing-box 与自建多协议混用极度友好，负载均衡能力强。
- <strong>Nikki</strong>：架构精简现代，但<strong>硬性要求 OpenWrt 24.10 及以上版本</strong>（依赖新版 `nftables/fw4` 防火墙架构），老版本固件无法直接安装启动，部署前务必先查 `/etc/openwrt_release` 确认系统版本号与包管理器类型。

### 15.3 严格核查套餐的“同时在线设备数 / IP 限制”

多设备协同前，一定要回到您购买的服务商套餐详情页核实设备数限制政策：
- <strong>不限设备/宽松派（如部分明确标注不限设备数或限 5–10 台的套餐）</strong>：通常允许全家电脑、手机和软路由同时在线，只需注意别把订阅直接分享给陌生人导致高频异地多 IP 并发触发风控审计。
- <strong>严格限制设备数（例如仅限 1–3 台设备同时在线）</strong>：在公司电脑、家里台式机和两部手机上同时挂着同一个订阅账号极易超限，轻则后台踢下线、节点全部临时断流，重则被系统判定为合租共享账号而临时封禁订阅。软路由本身在机场服务端统计里通常只算“1 个出口 IP（部分按客户端连接数统计除外）”，但在外用手机流量的同时家里软路由也在跑下载，就等于 2 个不同地域 IP 同时在线。多设备用户购前应明确核实该条款。

---

## 十六、如何检查配置是否真正生效（四维实操验收标准）

客户端开关变绿并不代表分流安全生效。正式使用前，请依次完成以下四项核验：

1. <strong>出口 IP 归属与 AI 地区核对</strong>：浏览器无痕模式访问 `ip.sb` 或 `ipleak.net`，确认公网 IP 与所选节点地区一致；使用 ChatGPT、Claude 或 Gemini 时，确认显示地区为美/日/新而非香港或中国内地。
2. <strong>国内外分流双侧验证</strong>：同时打开 Google/GitHub 与国内站点（如百度/淘宝），在客户端「连接（Connections）」监控面板核对前者走代理策略组，后者清一色显示为 `DIRECT（直连）`。
3. <strong>DNS 泄漏自检</strong>：运行 `dnsleaktest.com` 标准或扩展检测，确认结果列表中仅显示代理节点所在国或海外公共安全 DNS（如 Cloudflare/Google），未出现本地省份的国内电信/联通/移动 DNS。
4. <strong>速度保留率基线核对</strong>：先在直连状态测出宽带基础下行速率，再于同一时段（优先晚间 20:00–23:00 高峰）连接主力节点测速，将两组数值填入[VPN 速度损耗计算器](/tools/speed-loss/)核算真实保留率。若白天极快而晚高峰骤降，多属线路拥堵而非本地配置问题。

---

## 十七、常见配置错误与快速跳转排障入口

配置完成后若在日常使用中突然遭遇故障，切忌“连不上就卸载重装”或“胡乱改 YAML 语法把配置改坏”。本站所有排障均按<strong>“问题表现 → 原因分类 → 检查顺序 → 解决方法 → 验证结果”</strong>的标准化流程编写，您可以根据当前遭遇的具体报错症状，点击下方直达链接精确修复：

| 您遇到的具体异常表现 | 最可能的底层原因定位 | 一步直达对应排障手册 |
|---|---|---|
| 所有节点测速全部显示 `Timeout`、`0ms` 或 `-1`，网页打不开 | 本地系统时间偏差超 60–90 秒导致 TLS 握手被拒；订阅到期或流量归零；其他代理软件/网游加速器抢占端口 | [VPN 连接不上与节点全部超时排查](/troubleshooting/connection-timeout/) |
| 导入订阅报 `Fetch failed`、`Parse error`、`403`、`502` 或节点列表为空 | 机场属“纯专属端”不支持导入；YAML/Base64/JSON 格式选错；当地运营商污染了订阅域名 | [机场订阅拉取失败与更新异常排查](/troubleshooting/subscription-errors/) |
| 退出客户端后整个电脑断网，Ping 域名返回 `198.18.0.x`；或开 TUN 后微信图片转圈、国内网打不开 | Fake-IP 缓存残留且系统代理 `127.0.0.1` 未自动还原；缺少国内直连 DNS 分流策略导致国内域名解析至海外 | [DNS 错误、TUN 模式异常与 Fake-IP 冲突修复](/troubleshooting/tun-dns-conflicts/) |
| 不确定故障属于哪一类，需要从头按序排查网络链路 | 复合型问题（路由器、本地端口、系统代理与规则冲突交织） | [连接故障排查总手册](/troubleshooting/) |

---

## 十八、使用教程常见问题 FAQ

### Q1：新手购买机场或 VPN 服务后，完整的配置顺序应该是什么？
标准配置应严格按照“五步闭环”推进：第一步先核实服务商属于“仅限专属客户端”还是“支持第三方通用订阅”（及双支持）；第二步校准设备系统时间并确认官方下载环境；第三步从 GitHub Releases 或外区官方 App Store 获取对应平台正版客户端；第四步按格式导入订阅并保持 Rule 规则分流模式与系统代理（命令行或特殊应用按需加开 TUN）；第五步依次完成出口 IP 归属、国内外分流、DNS 防泄漏与速度基线四项验收，确认真正生效后再日常使用。

### Q2：为什么飞猫云、隐形人、SOGO云等服务无法导入 Clash Verge Rev 或 Shadowrocket？
因为不同服务商采用不同的客户端分发架构。根据本站兼容性数据库审计，飞猫云、隐形人、无忧链接（2026 年 10 月起）、Firefly、灵猫网络、SOGO云、闪跃、全球云共 8 家品牌采用“仅限专属客户端”模式，不向用户开放第三方通用订阅链接，因此只能使用其官方专用登录器；而[光速云](/brands/guangsu/)、梯子云、速界、大佬云、小明Cloud 等开放第三方订阅的品牌，才可导入 Clash Verge Rev、v2rayN 或 Shadowrocket。

### Q3：为什么首次安装客户端并导入订阅后，所有节点延迟测试全部显示 Timeout 或 -1？
节点全灭最常见的原因不是服务器集体宕机，而是设备本地系统时间与标准时间偏差超过 60 至 90 秒。现代主流的 VLESS、Trojan 与 VMess 协议高度依赖 TLS 握手和时间戳校验，时间不准会被远端服务器直接拒绝连接。此外，还需排查订阅是否已过期或流量耗尽，以及本地是否同时开启了网游加速器、杀毒软件网页防护或浏览器代理扩展造成端口抢占。

### Q4：Windows、Android、iOS 和 macOS 四大常用终端分别应该首选哪款第三方客户端？
在服务商开放第三方订阅的前提下，Windows 与 macOS 桌面端常规首选 [Clash Verge Rev](/clients/clash-verge-rev/)（基于 Mihomo 内核，界面现代且 TUN 支持完善），自建节点与多协议混用可选 [v2rayN](/clients/v2rayn/)，追求电脑与安卓统一界面可选 [FlClash](/clients/flclash/)；Android 端 Clash YAML 生态首选 FlClash 或 Clash Meta for Android，Xray/Base64 生态首选 [v2rayNG](/clients/v2rayng/)；iOS/iPadOS 通用兼容首选付费的 [Shadowrocket](/clients/shadowrocket/)（小火箭），希望直接复用桌面 Clash YAML 配置选 [Stash](/clients/stash/)，免费方案可选 Streisand、[Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/)。

### Q5：为什么网上提醒不要在 Google Play 下载 NekoBox，以及 iPhone 严禁在系统设置登录共享 Apple ID？
这是移动端最容易踩中的两类高危安全红线。第一，NekoBox for Android 原仓库维护者明确发出警告，Google Play 上同名 NekoBox 应用已被第三方控制，存在严重安全隐患，安卓用户应改用活跃维护的 FlClash、v2rayNG、Hiddify 或 Karing。第二，iPhone 下载外区软件时，如果在系统“设置”顶部的 iCloud 中登录他人共享的 Apple ID，账号原主可随时开启“查找我的 iPhone”将整机远程锁死勒索；正确做法是只打开 App Store 商店应用内部切换自备外区账号，下载完成后立刻切回本人账号。

### Q6：macOS 下载客户端安装包时，为什么必须区分 arm64 与 x64？下错了会怎样？
苹果电脑存在两代完全不同的处理器架构：2020 年末以后推出的 M1、M2、M3、M4 系列 Apple Silicon 芯片属于 ARM 架构，必须下载文件名带 `arm64` 或 `aarch64` 的安装包；早期搭载 Intel 处理器的 Mac 必须下载 `x64` 或 `x86_64` 安装包。如果架构选错，轻则无法直接安装打开，重则在启用 Helper 服务与虚拟网卡驱动时出现权限异常或依赖 Rosetta 转译导致高耗电与断流。

### Q7：日常使用应该开 Rule（规则模式）还是 Global（全局模式）？开启 Global 有什么弊端？
日常使用必须长期保持在 Rule（规则分流模式），绝不应把 Global（全局模式）当作默认开关。Global 会把微信、支付宝、网银、淘宝、国内视频与局域网访问流量全部绕行海外代理节点，不仅白白消耗宝贵的套餐流量、大幅拖慢国内软件加载速度，还可能触发国内银行或支付 App 的异地风控拦截。只有在极少数怀疑内置分流规则遗漏某个冷门海外域名时，才可临时切换 Global 做对照测试，测完立即切回 Rule。

### Q8：已经打开了“系统代理”，为什么浏览器可以访问海外网站，但 Git、终端命令行或 Docker 却连不上？
因为“系统代理（System Proxy）”本质上只是在操作系统里写入一个本地 HTTP/SOCKS 代理端口地址（例如 `127.0.0.1:7890`），它属于应用层“自愿读取”的环境变量。现代浏览器会主动读取系统代理设置，但 Git、curl、npm、pip、Docker 以及部分桌面端 AI 应用、网络游戏和 UWP 应用默认直接发起底层 TCP/UDP 连接，完全无视系统代理。要让终端与全系统应用都走代理，需要进一步开启 TUN 虚拟网卡模式，或在终端里显式配置 `HTTP_PROXY` / `ALL_PROXY` 环境变量。

### Q9：什么是 TUN 虚拟网卡模式？开启它需要什么前置权限与注意事项？
TUN（Network Tunnel）是在操作系统内核层创建一张虚拟网络适配器，从三层 IP 数据包层面直接接管整台设备的全部出入流量，从而无需各个软件单独配合读取代理端口，彻底解决命令行工具、桌面端客户端与游戏加速的代理盲区。在 Windows 上首次开启 Clash Verge Rev 的 TUN 模式时，通常需要以管理员权限安装服务模式或 Wintun 虚拟网卡驱动；在 macOS 上则需要通过授权安装特权 Helper 辅助工具；同时切记配合正确的国内直连 DNS 分流策略，避免国内流量在网卡层形成回环或解析异常。

### Q10：为什么退出客户端后电脑反而彻底断网，Ping 任何域名都返回 198.18.0.x？
这是 Fake-IP 机制残留缓存或客户端被强行终止后未还原系统代理的典型表现。`198.18.0.0/16` 是专为网络测试预留的虚拟网段，Fake-IP 通过向浏览器秒回虚拟 IP 来消除传统 DNS 查询延迟，但一旦客户端异常关闭而浏览器或系统仍缓存了该虚拟 IP，请求就会发往根本不存在的 `198.18.x.x` 地址导致断网。修复方法很简单：检查系统代理开关是否残留了 `127.0.0.1` 端口并手动关闭，随后在 Windows 管理员命令行执行 `ipconfig /flushdns`（macOS 执行 `sudo dscacheutil -flushcache`）并重启浏览器即可恢复。

### Q11：为什么更新机场订阅链接经常提示 Fetch failed 或超时，应该关掉代理更新还是开着代理更新？
这取决于订阅域名在您当前网络环境下的连通状态。首次安装或所有节点已失效时，必须先关闭系统代理与 TUN，在纯直连状态下尝试拉取订阅；但如果当地宽带运营商已经对机场的订阅下发域名实施了 DNS 污染或 SNI 阻断，直连更新就会直接超时或返回 SSL 错误。此时可以采取两种办法：第一，如果您手头至少还有一个可用节点，先连上该节点并在客户端勾选“使用代理更新订阅”；第二，如果全节点已不可用，临时将手机切换到蜂窝流量开热点给电脑更新一次订阅，通常即可绕开固网阻断。
