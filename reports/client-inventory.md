# 代理客户端软件清单审计（Client Inventory）

审计时间：2026-11-27  
资料来源：`第三方代理客户端.txt` + 2026-11-27 GitHub 官方仓库核查

## 一、软件实体总表（去重后主实体）

`第三方代理客户端.txt` 按 6 大系统列出，跨平台重复软件应各自建立**唯一主实体页面**，再按操作系统提供安装教程：

| clientId | 软件名称 | 核心/内核 | 覆盖平台 | 官方获取渠道 | 维护/付费风险提示 |
|---|---|---|---|---|---|
| `clash-verge-rev` | Clash Verge Rev | Mihomo | Windows / macOS / Linux | GitHub (`clash-verge-rev/clash-verge-rev`) | 开源免费，需区分 macOS Intel/Apple Silicon |
| `v2rayn` | v2rayN | Xray / sing-box 等 | Windows / macOS / Linux | GitHub (`2dust/v2rayN`) | 开源免费，支持多核心切换 |
| `flclash` | FlClash | Mihomo | Windows / Android / macOS / Linux | GitHub (`chen08209/FlClash`) | 开源免费，跨平台界面一致 |
| `clash-nyanpasu` | Clash Nyanpasu | Mihomo / Clash 等多内核 | Windows / macOS / Linux | GitHub | 开源免费，侧重配置增强 |
| `hiddify` | Hiddify | sing-box | Windows / Android / iOS / macOS / Linux | GitHub (`hiddify/hiddify-app`) | 多协议自动选择，新手友好 |
| `karing` | Karing | sing-box | Windows / Android / iOS / macOS / Linux | GitHub (`KaringX/karing`) / App Store | 兼容 Clash 与 sing-box 规则 |
| `clash-mi` | Clash Mi | Mihomo | Windows / Android / iOS / macOS / Linux | GitHub / App Store | 跨平台 Clash YAML 配置 |
| `mihomo-party` | Mihomo Party | Mihomo | Windows / macOS / Linux | GitHub | **附件特别提示**：需单独核实维护状态，不宜未经核实列为首选 |
| `v2rayng` | v2rayNG | Xray | Android | GitHub | 安卓最常见 Xray 客户端 |
| `clash-meta-for-android` | Clash Meta for Android | Mihomo | Android | GitHub | 安卓 Clash 配置主力 |
| `nekobox` | NekoBox for Android | sing-box | Android | GitHub | **高危安全警告**：官方提示维护资源有限，且警告勿使用被第三方控制的 Google Play 版本 |
| `sing-box` | sing-box 官方客户端 (SFA/SFI/SFM/Desktop) | sing-box | Android / iOS / macOS / Linux | 官方文档 | 适合原生 sing-box JSON 配置 |
| `shadowrocket` | Shadowrocket（小火箭） | 独立规则引擎 | iOS / iPadOS | 美区等外区 App Store | **付费应用**，需外区 Apple ID，国区通常不可用 |
| `stash` | Stash | Clash 风格 | iOS / iPadOS | 外区 App Store | **付费应用**，支持策略组与覆写 |
| `quantumult-x` | Quantumult X（圈 X） | 独立规则引擎 | iOS / iPadOS | 外区 App Store | **付费应用**，支持请求重写与脚本 |
| `surge` | Surge 5 / Surge Mac | Surge 自研 | iOS / iPadOS / macOS | App Store / 官网 | **高价付费 / 应用内购买**，偏专业调试 |
| `streisand` | Streisand | 多协议 | iOS / iPadOS | App Store | 支持 VLESS/VMess/Trojan/Hysteria |
| `potatso` | Potatso | SS/SSR/SOCKS/HTTP | iOS / iPadOS | App Store | 协议支持相对基础，不原生主打 VLESS |
| `oneclick` | OneClick | VMess/SS/Trojan | iOS / iPadOS | App Store | 基础订阅导入 |
| `v2raya` | v2rayA | Xray / v2ray | Linux / OpenWrt | GitHub | Web 界面透明代理，适合无桌面环境 |
| `openclash` | OpenClash | Mihomo / Clash | OpenWrt | GitHub (`vernesong/OpenClash`) | 需确认 OpenWrt 架构与防火墙依赖 |
| `passwall2` | PassWall2 | Xray / sing-box | OpenWrt | GitHub (`Openwrt-Passwall/openwrt-passwall2`) | 支持多核心透明代理 |
| `nikki` | Nikki | Mihomo | OpenWrt (≥24.10) | GitHub (`nikkinikki-org/OpenWrt-nikki`) | **附件特别提示**：明确要求 OpenWrt 24.10 及以上版本 |
| `homeproxy` | HomeProxy | sing-box | OpenWrt / ImmortalWrt | GitHub (`immortalwrt/homeproxy`) | 原生 sing-box 路由管理 |

## 二、重点核实备注

- **专属客户端限制**：`飞猫云`、`隐形人`、`Firefly`、`灵猫网络`、`SOGO云`、`闪跃`、`全球云`、`无忧链接（2026-10 起）` 在资料中标注仅使用专属客户端（不提供第三方订阅链接），不能导入 Clash Verge Rev / Shadowrocket。
- **双支持模式**：`光速云`、`梯子云`、`速界`、`大佬云`、`闪电鼠`、`云界线`、`榴莲云`、`神行加速`、`环球梯` 等资料标注同时提供自研客户端与第三方订阅导入。
