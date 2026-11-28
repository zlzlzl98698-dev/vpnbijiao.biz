---
title: Shadowrocket（小火箭） 客户端介绍、支持系统、官方下载来源与使用风险
description: Shadowrocket（小火箭）（自研规则引擎 内核）完整档案：支持 iOS/iPadOS，配置格式 节点链接 / Base64 / 通用订阅 / 专属模块，官方来源、部署要点及安全注意事项。
schemaType: SoftwareApplication
platforms:
  - iOS
  - iPadOS
pubDate: 2026-11-27
updatedDate: 2026-11-28
---

# Shadowrocket（小火箭） 客户端软件全解（2026 架构与配置档案）

<strong>核心结论（Answer-First）</strong>：<strong>Shadowrocket（小火箭）</strong> 是基于 <strong>自研规则引擎</strong> 内核的第三方代理客户端，主打“iOS / iPadOS 生态普及率最高的轻量规则代理客户端”。支持 <strong>iOS、iPadOS</strong>，主要读取 <strong>节点链接 / Base64 / 通用订阅 / 专属模块</strong> 格式配置文件，当前维护状态标注为 <strong>活跃维护</strong>。请注意所有第三方开源或买断空壳客户端本身<strong>不包含任何节点流量</strong>，使用前须核实机场是否开放第三方通用订阅导入。

<SourceNote
  status="verified"
  verifiedAt="2026-11-28"
  updatedAt="2026-11-28"
  :sources="['第三方代理客户端.txt', 'data/clients.json', 'GitHub / 官方商店公开信息']"
  :limitations="[
    '客户端软件版本更新迅速，实际菜单文案或图标路径随最新 Release 版本微调',
    '本文为纯粹工程选型与安全规范档案，不绑定任何机场返佣或推广跳转链接'
  ]"
/>

## 一、核心技术参数与官方渠道

| 属性维度 | 核实规格详情 |
| :--- | :--- |
| 软件名称 | Shadowrocket（小火箭）（别名：小火箭） |
| 代理内核 | 自研规则引擎 |
| 支持操作系统 | iOS、iPadOS |
| 支持协议 | Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard |
| 配置文件格式 | 节点链接 / Base64 / 通用订阅 / 专属模块 |
| 获取与下载渠道 | 外区 App Store（付费应用）（[官方项目/商店地址 ↗](https://apps.apple.com/us/app/shadowrocket/id932747118)） |
| 授权模式 | 商业闭源付费（约 $2.99 一次性购买，以商店实价为准） |
| 维护状态 | 活跃维护 |

## 二、苹果沙盒机制与外区规范

Shadowrocket（小火箭） 为苹果生态专用代理工具，受制于大陆区 App Store 政策下架隔离，必须使用海外区（如美区/港区/日区）Apple ID 登录 App Store 下载或兑换。严禁在 iPhone 系统“设置”顶部的 iCloud 栏登录他人共享账号，防止被远程开启查找功能锁定设备。

- <strong>主要优势</strong>：兼容性极强，几乎所有支持第三方订阅的机场均优先适配；内存控制优秀、支持流量与请求查看
- <strong>现实限制</strong>：中国区 App Store 未上架，需使用外区 Apple ID 购买；策略组交互与桌面 Clash 习惯略有不同
- <strong>适用人群</strong>：绝大多数 iPhone / iPad 机场用户

## 三、三步安全获取与基础部署清单

1. <strong>仅在 App Store 切换外区账号</strong>：点击 App Store 右上角头像拉到底部退出国区账号，登录个人或合规外区账号安装后立即切回主账号。
2. <strong>导入通用格式并区分规则</strong>：点击首页加号或粘贴机场通用订阅链接，确认全局模式选“配置 / Rule”而非始终全局，否则国内微信支付与本地带宽将被拉偏。
3. <strong>开启 On Demand 按需连防断流</strong>：在设置中开启“按需连接”并排查 iCloud 专用代理冲突，若遇特定 Wi-Fi 断联可先关闭 IPv6 或尝试切换本地 DNS。

## 四、下载安全与高危仿冒预警

- <strong>安全提醒</strong>：切勿在不明渠道使用共享账号并在手机系统设置登录 iCloud，避免锁机风险；仅在 App Store 本身切换登录下载。


## 五、机场订阅兼容边界（勿盲目安装空壳软件）

并非所有机场服务商都允许将节点导出到 <strong>Shadowrocket（小火箭）</strong> 中。根据本站整理的品牌档案，包括飞猫云、隐形人、SOGO云、Firefly（2026-10起）、灵猫网络（2026-10起）、无忧链接（2026-10起）、闪跃、全球云在内的品牌当前资料显示仅限自家专属客户端登录，不提供通用 Clash/Base64/sing-box 订阅。建议购买任何套餐前先打开 [客户端兼容性查询工具](/tools/compatibility/?client=shadowrocket) 一键过滤可用品牌。

## 六、同定位软件对比入口

- [Shadowrocket 与 Stash 比较](/compare/clients/shadowrocket-vs-stash/)

## 七、常见问题（FAQ）

<details>
<summary><strong>1. 安装完 Shadowrocket（小火箭） 之后就能直接连接外网吗？</strong></summary>
<p>不能。Shadowrocket（小火箭） 仅是本地代理协议与规则调度器（俗称空壳客户端），不含任何免费或付费境外服务器节点。您必须自行部署节点或从支持第三方订阅导入的机场获取 <code>节点链接 / Base64 / 通用订阅 / 专属模块</code> 配置链路后方可使用。</p>
</details>

<details>
<summary><strong>2. 如果某款机场只给了官网客户端、不支持导入 Shadowrocket（小火箭） 怎么办？</strong></summary>
<p>纯专属客户端服务商通常在服务器端禁用通用订阅格式拉取，强行转化无法绕过鉴权机制。若您的设备必须依赖 Shadowrocket（小火箭），在选型阶段请优先筛掉仅限专属端品牌，选择如 <a href="/reviews/guangsu/">光速云</a> 或其他开放通用订阅的服务商。</p>
</details>

<details>
<summary><strong>3. 在哪里可以对比 Shadowrocket（小火箭） 与其他同类客户端的功能差异？</strong></summary>
<p>您可以使用本站的 <a href="/tools/client-compare/?clientA=shadowrocket">交互式客户端比较器</a> 自选另一款工具同台核对内核、协议及平台授权差异。</p>
</details>

<RelatedArticles
  :items="[
    { title: '客户端横向比较器', href: '/tools/client-compare/', desc: '自选两款客户端比对内核与平台' },
    { title: '桌面端安装配置教程', href: '/guides/desktop-setup/', desc: 'Win/macOS/Linux 安装与架构区分' },
    { title: '移动端配置安全指南', href: '/guides/mobile-setup/', desc: 'iOS 外区安全下载与安卓防仿冒' }
  ]"
/>
