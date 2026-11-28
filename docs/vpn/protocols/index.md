---
title: VPN 与代理协议全解：WireGuard、OpenVPN 与 VLESS 对比
description: 系统对比传统 VPN 协议（WireGuard、NordLynx、Lightway、OpenVPN、IKEv2、Stealth、WStunnel、AmneziaWG、GhostBear）与现代代理协议（VLESS-Reality、Trojan、Shadowsocks、Hysteria 2、TUIC）的传输层架构、握手延迟、UDP QoS 敏感度、DPI 抗性及 C18 实测协议差异。
author: VPN比较研究编辑部
schemaType: CollectionPage
primaryKeyword: VPN协议
secondaryKeywords:
  - WireGuard
  - VLESS Reality
  - Trojan
  - Shadowsocks
  - Hysteria 2
  - Lightway
  - NordLynx
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
faq:
  - q: 传统 VPN 协议和机场代理协议在底层设计上有什么根本区别？
    a: 传统 VPN 协议（如 WireGuard、OpenVPN、IKEv2/IPsec、Lightway）工作在网络层或数据链路层，主打系统级虚拟网卡全局加密、标准化密钥交换与多网络无缝切换，加密指纹规则明确但未以伪装绕过深度包检测为第一目标；机场代理协议（如 VLESS-Reality、Trojan、Shadowsocks、Hysteria 2、TUIC）工作在应用层或传输会话层，专注降低包头冗余、将流量模拟为标准 HTTPS/TLS 或 QUIC 会话，并与 Clash/sing-box 规则引擎配合实现国内外毫秒级分流。
  - q: WireGuard、NordLynx 和 Lightway 三者有什么关系，速度谁更快？
    a: WireGuard 是极简代码量的开源 UDP 内核态协议，采用 ChaCha20-Poly1305 与 Curve25519 实现高吞吐低功耗；NordLynx 是 NordVPN 在 WireGuard 基础上引入双 NAT 架构的隐私改良版，在不牺牲速度的前提下避免服务器长期存储用户固定内网 IP 映射；Lightway 是 ExpressVPN 基于 wolfSSL 密码库自研并经开源审计的轻量协议，同时支持 UDP 与 TCP，重连速度极快且对移动端省电友好。三者在海外常规网络下均属于高吞吐梯队，而本站对传统 VPN 的中国内地实测表现统一标注为 not_tested。
  - q: 为什么同样是 UDP 协议，Hysteria 2 在弱网下很快，却在部分地区晚高峰突然断流？
    a: Hysteria 2 基于 QUIC（UDP）并引入主动发包的 Brutal 拥塞控制策略，在跨境公网高丢包、高延迟环境下能够强行拉满可用带宽，但这种持续高速 UDP 流极易触发部分地区宽带运营商在晚高峰部署的 UDP QoS 限速或端口丢包策略。相比之下，基于 TCP 的 VLESS-Reality 或 Trojan 虽然极端弱网吞吐上限不如 Hysteria 2，但在受到 UDP 限制的网络中连接更稳定。
  - q: 既然 Shadowsocks 已经诞生多年，为什么 2026-08-11 多家机场测速截图中仍在使用？
    a: 协议是否容易被识别，高度依赖底层传输链路。在裸奔公网直连环境下，早期 Shadowsocks 容易遭遇特征识别或主动探测；但在采用 IEPL 或 IPLC 内网专线的机场架构下，跨境核心段不经过公网深度包检测边界，此时 Shadowsocks 极低的加解密 CPU 开销、极小的包头膨胀和近乎全客户端兼容优势反而能转化为更高的真实吞吐，这也是 2026-08-11 实测截图中多家 IEPL/IPLC 品牌节点仍跑在 Shadowsocks 上的技术原因。
  - q: 为什么部分机场页面宣传 VLESS 或 Trojan，但 2026-08-11 测速截图却显示 Shadowsocks（C18 冲突）？
    a: 根据本站数据冲突审计报告 C18 记录，光速云、飞猫云、微风网络、二猫云、光年梯、一翻云、SOGO云、可信云、速界、星岛梦、唯兔云等品牌在文字介绍中宣传 VLESS 或 Trojan（或未详标），而 2026-08-11 同批次测速截图的协议栏显示为 Shadowsocks。成因通常包括服务商后端同时支持多协议并按不同客户端模板下发不同协议节点、在不同阶段迁移传输协议，或专线场景默认以 Shadowsocks 保障全客户端兼容。测速截图反映的是当时该测试订阅实际拉取到的协议，不代表宣传协议一定不存在。
  - q: OpenVPN 的 UDP 模式和 TCP 模式应该怎么选？
    a: 日常网络通畅时应优先选择 OpenVPN UDP 模式，因为避免了两层 TCP 拥塞控制叠加导致的“TCP-over-TCP”队头阻塞与延迟雪崩；只有当您身处仅放行 80/443 端口且彻底封锁 UDP 的酒店、校园网或企业内网防火墙后，才将协议切换为 OpenVPN TCP 443 端口（或改用 Stealth、WStunnel 等 TLS 隧道混淆模式）作为穿透备选。
  - q: 传统 VPN 提供的 Stealth、WStunnel、AmneziaWG 和 GhostBear 混淆协议有什么作用？
    a: 这四类均属于传统 VPN 为对抗深度包检测（DPI）而加入的混淆封装层。Stealth（Proton VPN、Windscribe）与 GhostBear（TunnelBear）通过隐藏或伪装 TLS/OpenVPN 握手特征降低被识别概率；WStunnel（Windscribe）将 OpenVPN 流量封装进 WebSocket over TLS 隧道中；AmneziaWG（Windscribe）则在保留 WireGuard 性能的同时对固定包头字段和垃圾填充包做随机化改造。需要留意的是，这些混淆能力仍运行在传统 VPN 自有海外机房直连架构上，在本站中国内地表现均标为 not_tested。
---

# VPN 协议与代理协议技术全解：传统隧道协议与现代抗检测代理协议对比

在评估网络隐私工具或跨境连接服务时，“选哪家品牌”往往只是表层决策，真正决定<strong>握手延迟、晚高峰抗丢包能力、移动设备电池续航、DPI 深度包检测抵抗力以及客户端兼容性</strong>的，是底层运行的数据传输协议。许多用户购买服务后发现连接频繁断流、命令行无法走代理或换了运营商网络瞬间卡顿，根源都在于协议特性与所处网络链路不匹配。

本专题依据本站已核查的 <strong>11 款主流传统商业 VPN 技术档案</strong>（`data/vpn-products.json`）、<strong>32 家机场品牌协议与冲突记录</strong>（`data/brands.json` 与 `reports/data-conflicts.md`）以及 <strong>24 款代理客户端协议支持矩阵</strong>（`data/clients.json`），系统拆解传统 VPN 隧道协议与现代机场代理协议的技术边界、物理链路前提及实证审计差异。

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['data/vpn-products.json (11款传统VPN)', 'data/brands.json (32家机场)', 'data/clients.json (24款客户端)', 'reports/data-conflicts.md (C06/C15/C18)']"
  :limitations="[
    '11款传统VPN在中国内地网络下的实际连通性与速率统一标为 not_tested，本页仅从协议原理与官方披露文档展开对比，不虚构任何实测毫秒数',
    '依据 C18 冲突审计：2026-08-11 测速截图显示多家品牌实际测试节点协议为 Shadowsocks，与部分品牌文案宣传的 VLESS 或 Trojan 口径存在差异，本文已逐一并列说明',
    '协议抗检测效果同时取决于后端传输链路（公网直连 vs BGP 中转 vs IEPL/IPLC 专线），不能脱离线路架构孤立排榜'
  ]"
/>

---

## 一、Answer-First 核心结论：两类协议生态的本质分工

先给出最直接的技术判断：<strong>传统 VPN 协议与机场代理协议解决的是两套完全不同的工程问题，不能用单一指标简单排序。</strong>

1. <strong>传统 VPN 协议生态（WireGuard、NordLynx、Lightway、OpenVPN、IKEv2/IPsec 及混淆扩展）</strong>：生于标准互联网虚拟专用网络架构，核心目标是<strong>建立操作系统第 3 层（IP 层）全局加密隧道</strong>，确保在不信任的公共 Wi-Fi、咖啡厅或跨境办公环境中实现端到端机密性、完整性校验、前向保密以及 4G/5G 与 Wi-Fi 切换时的会话保持。它们的优势在于密码学原语经过广泛学术与第三方机构审计（如 PwC、Cure53、Deloitte、KPMG），但标准协议包头和握手交互高度规范，容易被国家级深度包检测（DPI）设备识别。即便部分品牌加入了 <strong>Stealth</strong>、<strong>WStunnel</strong>、<strong>AmneziaWG</strong> 或 <strong>GhostBear</strong> 等混淆扩展，其后端仍主要依赖海外常规机房直连（中国内地表现均标注 `not_tested`）。
2. <strong>现代代理协议生态（VLESS / VLESS-Reality、Trojan、Shadowsocks、Hysteria 2、TUIC）</strong>：生于高审查跨境网络与精细化分流场景，核心目标是<strong>在应用层或会话层降低加密冗余开销、消除协议特征指纹，并把跨境连接伪装成普通网页 HTTPS（TLS）或 HTTP/3（QUIC）流量</strong>。配合 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/) 或 [sing-box](/clients/sing-box/) 等客户端规则引擎，可实现国内流量直连、AI 工具与流媒体分区域的低延迟调度。
3. <strong>链路决定协议上限（公网 vs 专线）</strong>：如果后端走的是普通公网直连或常规中转，协议本身的抗探测与抗丢包能力（如 <strong>VLESS-Reality</strong>、<strong>Trojan</strong> 或弱网下的 <strong>Hysteria 2</strong>）直接决定存活率；但如果后端采用的是 <strong>IEPL / IPLC 跨境内网专线</strong>，跨境关键段不暴露于公网 DPI 边界，此时轻量低开销的 <strong>Shadowsocks</strong> 依然能够跑出极高吞吐与极低延迟。

| 协议名称 | 所属生态 | 传输层协议 | 核心设计目标 | 速度效率 | DPI 抗特征能力 | 典型代表品牌 / 场景 |
|---|---|---|---|---|---|---|
| <strong>WireGuard</strong> | 传统 VPN | UDP | 极简代码量内核态高速隧道 | 极高 | 弱（固定包头易被识别） | [Mullvad](/vpn/reviews/mullvad/)、[Proton VPN](/vpn/reviews/proton-vpn/)、[Surfshark](/vpn/reviews/surfshark/) |
| <strong>NordLynx</strong> | 传统 VPN 改良 | UDP | WireGuard 速度 + 双 NAT 无IP留存 | 极高 | 弱至中（保留 WG 传输特征） | [NordVPN](/vpn/reviews/nordvpn/) 专属协议 |
| <strong>Lightway</strong> | 传统 VPN 自研 | UDP / TCP | wolfSSL 轻量极速重连与省电 | 极高 | 中（支持 TCP 降级穿透） | [ExpressVPN](/vpn/reviews/expressvpn/) 开源审计协议 |
| <strong>OpenVPN (UDP/TCP)</strong> | 传统 VPN | UDP 或 TCP | 成熟 TLS 跨平台通用兼容性 | 中等 | 弱（需配合混淆或 TCP 443） | 11 款主流传统 VPN 全系标配 |
| <strong>IKEv2/IPsec</strong> | 传统 VPN | UDP (500/4500) | 移动网络切换无缝漫游（MOBIKE） | 较高 | 弱（标准端口特征明显） | [NordVPN](/vpn/reviews/nordvpn/)、[CyberGhost](/vpn/reviews/cyberghost/)、[IPVanish](/vpn/reviews/ipvanish/) |
| <strong>Stealth / WStunnel / AmneziaWG / GhostBear</strong> | 传统 VPN 混淆 | TCP/TLS 或改造 UDP | 隐藏标准 VPN 握手对抗防火墙 | 中等偏高 | 中至较高（依混淆模式而定） | [Proton VPN](/vpn/reviews/proton-vpn/)、[Windscribe](/vpn/reviews/windscribe/)、[TunnelBear](/vpn/reviews/tunnelbear/) |
| <strong>VLESS / VLESS-Reality</strong> | 现代代理 | TCP (或 XTLS/gRPC) | 去冗余加密 + 借用真实站点 TLS 指纹 | 高 | 极强（无自签证书与服务端指纹） | [光速云](/brands/guangsu/)、[一翻云](/brands/yifan/)、[梯子云](/brands/tiziyun/)、[宇宙云](/brands/yuzhou/) |
| <strong>Trojan</strong> | 现代代理 | TCP + TLS | 完全模拟标准 HTTPS 并支持失败回落 | 较高 | 强（主动探测回落正常网站） | [星岛梦](/brands/xingdaomeng/)、[唯兔云](/brands/weitu/)、[全球云](/brands/quanqiu/) |
| <strong>Shadowsocks</strong> | 代理生态 | TCP / UDP | 轻量 AEAD 流加密与极致硬件兼容 | 高 | 依赖链路（公网弱 / IEPL 专线极佳） | 多家机场兼容与 2026-08-11 截图节点 |
| <strong>Hysteria 2</strong> | 新一代代理 | QUIC (UDP) | 强力拥塞控制拯救高丢包跨境弱网 | 极高（弱网） | 较强（伪装 HTTP/3，但易触发 UDP QoS） | [一翻云](/brands/yifan/) 等多协议机场 |
| <strong>TUIC</strong> | 新一代代理 | QUIC (UDP) | 0-RTT 多路复用降低高并发握手延迟 | 高 | 较强（伪装 QUIC，同样受 UDP QoS 影响） | Mihomo / sing-box 生态客户端支持 |

---

## 二、传统 VPN 核心协议与抗混淆扩展深度拆解

根据 `data/vpn-products.json` 对 11 款主流商业 VPN 的核查，传统 VPN 的协议演进经历了从早期高开销、多兼容性协议向现代极简内核态与自研轻量协议的全面迁移。了解这些协议的工程取舍，有助于海外使用或隐私优先用户在客户端设置中做出正确切换。

### 1. WireGuard 与双 NAT 隐私改良（NordLynx）

<strong>WireGuard</strong> 彻底抛弃了 OpenVPN 和 IPsec 动辄数十万行代码的历史包袱，将核心密码学套件精简至仅数千行代码级别，采用固定且现代的密码原语组合（ChaCha20 对称加密、Poly1305 消息认证、Curve25519 密钥交换与 BLAKE2s 哈希）。由于它可以直接运行在 Linux 内核空间并支持多核并行加解密，在海外高带宽千兆光纤环境下，WireGuard 的吞吐效率与 CPU 占用表现大幅领先传统 OpenVPN，同时建立连接通常只需一次往返（约百毫秒级），大幅缩短了电脑唤醒或手机切网时的等待。目前 [Proton VPN](/vpn/reviews/proton-vpn/)、[Surfshark](/vpn/reviews/surfshark/)、[Mullvad](/vpn/reviews/mullvad/)、[Windscribe](/vpn/reviews/windscribe/)、[PureVPN](/vpn/reviews/purevpn/)、[CyberGhost](/vpn/reviews/cyberghost/)、[IPVanish](/vpn/reviews/ipvanish/)、[PIA](/vpn/reviews/private-internet-access/) 与 [TunnelBear](/vpn/reviews/tunnelbear/) 均已将 WireGuard 列为主力协议。

不过原生 WireGuard 在商业多租户服务器上存在一个架构隐患：标准实现需要为客户端预分配静态虚拟内网 IP 并维持公钥与该内网 IP 的映射关系，如果直接部署而不改造，服务端内存中会长期留存“账号公钥—内部地址—公网入口 IP”的对应记录。为此，[NordVPN](/vpn/reviews/nordvpn/) 开发了基于 WireGuard 的 <strong>NordLynx</strong>，通过在连接节点引入<strong>双 NAT（双重网络地址转换）</strong>系统，先建立加密通道再动态分配临时局部会话地址，并在会话断开后立即销毁映射表，从而在保留 WireGuard 极速传输的同时满足第三方无日志审计要求。类似地，[Mullvad](/vpn/reviews/mullvad/) 与 [PIA](/vpn/reviews/private-internet-access/) 则结合 RAM-Only 无盘服务器与定时清理会话状态来对冲静态地址风险。

### 2. Lightway：基于 wolfSSL 的轻量级自研路线

不同于直接沿用 WireGuard 的厂商，[ExpressVPN](/vpn/reviews/expressvpn/) 选择基于经过 FIPS 140-2 验证的轻量级密码库 <strong>wolfSSL</strong> 自研 <strong>Lightway</strong> 协议，并将其核心代码开源交由 Cure53 与 PwC 进行安全审计。Lightway 的核心工程优势有两点：第一，代码体积小、内存足迹低，极其适合部署在低算力家庭路由器固件和移动设备上，重连几乎在瞬间完成；第二，与 WireGuard 原生仅支持 UDP 不同，Lightway 原生提供 <strong>UDP 与 TCP 双传输模式</strong>——在正常网络下走 UDP 获取最高速率，在严格拦截 UDP 的企业或公共防火墙下可以一键切回 TCP，兼具了类似 WireGuard 的轻快与 OpenVPN 的网络穿透适应力。

### 3. OpenVPN（UDP / TCP）与 IKEv2/IPsec 的存续价值

在现代协议普及的今天，11 款主流传统 VPN 依然全系保留 <strong>OpenVPN</strong>，9 款以上保留 <strong>IKEv2/IPsec</strong>，原因在于特定边界场景仍不可替代：

- <strong>OpenVPN UDP</strong>：依赖成熟的 OpenSSL 密码库与 AES-256-GCM 或 ChaCha20 加密，工作在用户态与虚拟网卡交互，虽然跨态上下文切换导致高带宽下 CPU 占用显著高于 WireGuard，但经过二十余年实战检验，在几乎所有操作系统和老旧路由器硬件上都有完善驱动。
- <strong>OpenVPN TCP（常跑在 443 端口）</strong>：专门用来应对只开放网页 80/443 端口的酒店、校园或公司防火墙。但切忌在正常网络下长期默认使用 TCP 模式，因为当外部隧道运行 TCP、内部承载的网页或视频也运行 TCP 时，一旦跨境链路出现轻微丢包，内外两层 TCP 重传与拥塞退避会互相叠加放大，诱发严重的<strong>队头阻塞（Head-of-Line Blocking）与连接假死</strong>。
- <strong>IKEv2/IPsec</strong>：最大亮点是内置 <strong>MOBIKE（移动性与多宿主）协议扩展</strong>。当手机用户从室内 Wi-Fi 走到室外切换为 5G 蜂窝网络时，IP 地址发生变化，IKEv2 能够在不重新完整协商密钥的前提下平滑迁移安全联盟，因此在 iOS 等移动系统中掉线率极低且硬件 AES 加速省电明显。缺点是依赖固定的 UDP 500 与 4500 端口，极易被严格防火墙一刀切封锁。

### 4. 传统 VPN 的四大抗 DPI 混淆方案：Stealth、WStunnel、AmneziaWG 与 GhostBear

为了应对校园网、企业内网及高审查区域的协议识别，部分传统 VPN 在标准协议外层增加了混淆技术（详情可核对 [11 款传统 VPN 隐私与协议档案](/vpn/)）：

- <strong>Stealth（[Proton VPN](/vpn/reviews/proton-vpn/)、[Windscribe](/vpn/reviews/windscribe/)）</strong>：将代理或 VPN 隧道包裹在标准 TLS 1.3 加密流之中，抹除典型 OpenVPN/WireGuard 握手字节序列，在外观上接近普通 HTTPS 通信。
- <strong>WStunnel（[Windscribe](/vpn/reviews/windscribe/)）</strong>：全称 WebSocket Tunnel，把 OpenVPN 数据流封装进基于 TLS 的 WebSocket 会话中，使检测设备仅能看到常规网页长连接交互，专门突破严格限制非 HTTP 流量的代理防火墙。
- <strong>AmneziaWG（[Windscribe](/vpn/reviews/windscribe/)）</strong>：针对 WireGuard 固定消息类型标识与静态长度包头容易被 DPI 精确匹配的问题，AmneziaWG 在协议握手前插入随机长度垃圾数据包并对包头魔数进行动态混淆，使其保留 WireGuard 高速特性同时避免特征命中。
- <strong>GhostBear（[TunnelBear](/vpn/reviews/tunnelbear/)）</strong> & <strong>Camouflage/NoBorders（[Surfshark](/vpn/reviews/surfshark/)）</strong> & <strong>内置 Shadowsocks 辅助（[PIA](/vpn/reviews/private-internet-access/)）</strong>：均属于在 OpenVPN 外层增加流量随机化或中转跳板混淆的机制。需要再次强调，上述混淆模式全部隶属于传统商业 VPN 架构，其中国内地真实连通性在本站均标为 `not_tested`，不建议直接将其等同于拥有国内 BGP/IEPL 中转的专线代理。

| 品牌 | 主力高速协议 | 传统兼容协议 | 抗 DPI 混淆协议 | 开源客户端 | 国内实测状态 |
|---|---|---|---|---|---|
| [NordVPN](/vpn/reviews/nordvpn/) | NordLynx | OpenVPN (UDP/TCP)、IKEv2 | 专属混淆服务器（OpenVPN 变体） | 否 | `not_tested` |
| [ExpressVPN](/vpn/reviews/expressvpn/) | Lightway (UDP/TCP) | OpenVPN、IKEv2 | Lightway 自适应与混淆 | 否（Lightway 开源） | `not_tested` |
| [Surfshark](/vpn/reviews/surfshark/) | WireGuard | OpenVPN、IKEv2 | Camouflage / NoBorders | 否 | `not_tested` |
| [Proton VPN](/vpn/reviews/proton-vpn/) | WireGuard | OpenVPN、IKEv2 | Stealth（TLS 混淆） | <strong>是</strong> | `not_tested` |
| [Mullvad](/vpn/reviews/mullvad/) | WireGuard | OpenVPN | 端口/桥接中继辅助 | <strong>是</strong> | `not_tested` |
| [Windscribe](/vpn/reviews/windscribe/) | WireGuard | OpenVPN、IKEv2 | Stealth、WStunnel、AmneziaWG | <strong>是</strong> | `not_tested` |
| [PIA](/vpn/reviews/private-internet-access/) | WireGuard | OpenVPN | 内置 Shadowsocks 辅助混淆 | <strong>是</strong> | `not_tested` |
| [TunnelBear](/vpn/reviews/tunnelbear/) | WireGuard | OpenVPN、IKEv2 | GhostBear 混淆 | 否 | `not_tested` |
| [CyberGhost](/vpn/reviews/cyberghost/) / [PureVPN](/vpn/reviews/purevpn/) / [IPVanish](/vpn/reviews/ipvanish/) | WireGuard | OpenVPN、IKEv2/IPsec | 无独立主打自研混淆名录 | 否 | `not_tested` |

---

## 三、现代机场代理协议深度剖析：VLESS、Trojan、Shadowsocks、Hysteria 2 与 TUIC

面向中国内地跨境访问场景的代理服务与 [开源代理客户端](/clients/) 生态，围绕“低包头损耗、抗主动探测、适配复杂分流规则”演化出五类核心协议。它们均可由 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/) 或 [sing-box](/clients/sing-box/) 等现代双核/多核客户端统一调度。

### 1. VLESS 与 VLESS-Reality：当前抗识别与效率的主力路线

<strong>VLESS</strong>（源自 Xray-core 生态）是针对早期 VMess 协议反思后的轻量化重构。VMess 自身包含复杂的对称加密与时间戳校验头，如果外层再套用 TLS，就会出现“加密套加密”的冗余 CPU 消耗。VLESS 彻底移除了协议内建的载荷加密，将安全保密职责完全交给外层传输协议（如标准 TLS 或 <strong>XTLS-Reality</strong>），仅保留极简的 UUID 身份标识头。

而在没有自购域名与 SSL 证书、或需要规避自签证书与 TLS 指纹特征的场景下，<strong>VLESS-Reality</strong> 成为近年最重要的技术突破：客户端在发起连接时伪装自己正在访问某个海外高信誉真实网站（例如大型科技企业或 CDN 域名），利用标准 TLS 1.3 握手中的特征字段承载密钥验证信息。中间防火墙或主动探测设备看到的是一次向真实合法网站发起的标准 TLS 握手，服务端若验证失败也会把流量原封不动转交给目标真实网站（Steal Oneself），从而<strong>在没有服务端专属 TLS 证书和域名的前提下，几乎完全消除了 TLS-in-TLS 指纹与主动探测破绽</strong>。本站收录的 [光速云](/brands/guangsu/)、[一翻云](/brands/yifan/)、[微风网络](/brands/weifeng/)、[大佬云](/brands/dalaoyun/)、[小明Cloud](/brands/xiaoming/)、[二猫云](/brands/ermao/)、[Firefly](/brands/firefly/)、[光年梯](/brands/guangnian/)、[可信云](/brands/kexin/)、[速界](/brands/sujie/)、[梯子云](/brands/tiziyun/)、[宇宙云](/brands/yuzhou/)、[灵动云](/brands/lingdong/) 等均在资料中标注支持 VLESS 或 VLESS-Reality。

### 2. Trojan：标准 HTTPS 伪装与防主动探测回落机制

<strong>Trojan</strong> 的设计哲学极其纯粹：与其发明一套复杂晦涩的自定义加密流量去试图欺骗防火墙，不如直接让代理流量在外观和行为上<strong>百分之百等同于标准 HTTPS（TLS over TCP 443）</strong>。服务端部署在标准的 443 端口并拥有合法域名证书，客户端在 TLS 加密隧道建立后发送一行带有认证密码哈希的请求头；如果是合法代理客户端，服务端便为其转发目标流量；如果是探测爬虫或普通浏览器误入（未携带正确密码），服务端会立刻将该 TCP 连接无缝移交给后台真正的 Nginx/Web 站点返回正常网页内容（Fallback 回落机制）。本站收录的 [星岛梦](/brands/xingdaomeng/)、[唯兔云](/brands/weitu/)、[全球云](/brands/quanqiu/) 等老牌及综合服务均在资料中标明使用 Trojan 协议。其局限在于，每条代理连接都会消耗一次完整 TLS 握手 RTT，且强依赖域名证书维护与 TCP 链路质量。

### 3. Shadowsocks：专线环境下经久不衰的轻量 AEAD 协议

<strong>Shadowsocks（SS）</strong> 是诞生最早的轻量级 SOCKS5 衍生加密代理协议，早期主要采用流加密，现代版本已全面切换为 AEAD 认证加密套件（如 `aes-256-gcm`、`aes-128-gcm`、`chacha20-ietf-poly1305` 及 2022 系列规范）。在裸露公网环境下，单纯的 Shadowsocks 数据流呈现全随机高熵特征且缺少真实 TLS 握手外衣，容易遭遇长连接阻断或主动探测；然而，<strong>Shadowsocks 在算力消耗、包头膨胀率与全生态兼容性上至今仍无对手</strong>——即使是 2016 年以前的轻量客户端（如 iOS 端的 [Potatso](/clients/potatso/)）或百元级低功耗路由器都能极低负载跑满带宽。

更重要的是，当机场运营商在国内入口与海外出口之间部署了 <strong>IEPL 或 IPLC 内网点对点专线</strong> 时，流量核心段不再直接暴露于公网边界审查设备，协议伪装压力大幅下降，此时 Shadowsocks 的极低开销优势被彻底放大。这也是为什么在本站实测档案中，[光速云](/brands/guangsu/)、[飞猫云](/brands/feimao/)、[U1S1](/brands/u1s1/)、[灵猫网络](/brands/lingmao/)、[极连云](/brands/jilian/) 等众多品牌节点均直接运行 Shadowsocks 协议。

### 4. Hysteria 2 与 TUIC：基于 QUIC/UDP 的弱网加速与 0-RTT 新路线

<strong>Hysteria 2</strong> 与 <strong>TUIC</strong> 代表了代理协议从 TCP 向 <strong>QUIC（基于 UDP 的 HTTP/3 底层传输协议）</strong> 迁移的新方向：

- <strong>Hysteria 2</strong>：把代理流伪装为常规 HTTP/3 流量，并允许客户端与服务端协商明确的期望带宽上限，采用激进的 <strong>Brutal 拥塞控制算法</strong>（不再像传统 TCP CUBIC/BBR 那样一遇丢包就将发送窗口减半，而是按固定速率持续补包与重传）。在跨境公网丢包率高达 5%–15% 的极端弱网或远距离美欧线路上，Hysteria 2 往往能跑出数倍于 TCP 协议的下载吞吐。例如 [一翻云](/brands/yifan/) 便将其作为核心可选协议之一，与 VLESS-Reality、Shadowsocks 并列提供。
- <strong>TUIC</strong>：同样构筑在 QUIC 之上，主打 <strong>0-RTT 快速握手、单连接多路复用与独立 UDP 转发模式</strong>，极大缓解了网页加载时几十个并发资源依次建连导致的卡顿与队头阻塞问题，已被 Mihomo（Clash.Meta）与 sing-box 原生支持。

但两者共有同一个现实制约：<strong>对国内运营商 UDP QoS 策略极其敏感</strong>。部分地区家庭宽带或移动基站在晚高峰会对大流量 UDP 会话施加严格限速甚至直接丢包阻断，一旦遭遇 UDP QoS，Hysteria 2 的速度优势会瞬间清零甚至完全断流，此时必须切回基于 TCP 的 VLESS-Reality 或 Trojan。

---

## 四、五大技术维度权衡：传输层、握手延迟、UDP QoS、DPI 与续航吞吐

为了避免在“协议名词”上产生误判，下面从五个底层的工程维度对比不同协议的真实取舍：

### 1. 传输层机制与队头阻塞（TCP vs UDP/QUIC）

传统 TCP 协议严格保证字节流按序到达，这导致如果一个承载多条子请求的隧道丢了一个数据包，后续所有已经到达的页面数据都必须卡在缓冲区等待重传（即隧道级队头阻塞）。<strong>WireGuard、Lightway(UDP)、Hysteria 2、TUIC</strong> 通过将承载层移至 UDP 或利用 QUIC 多流独立确认机制，使单条网页资源丢包不会卡住其他标签页加载；而 <strong>VLESS-Reality 与 Trojan</strong> 虽然运行在 TCP 上，但客户端每次为目标网站单独建立代理连接（或搭配 Vision 流控避免 TLS-in-TLS 二次拥塞），配合国内 IEPL/IPLC 极低丢包率的专线链路，依然能保持极快的首字节响应。

### 2. 握手延迟（0-RTT / 1-RTT vs 多轮协商）

首次打开网页或触发 AI 接口对话时的“卡一下”，往往不是带宽不够，而是握手 RTT 过多。<strong>Shadowsocks</strong> 几乎无额外握手轮次，首包即可携带目标地址与加密载荷（0-RTT）；<strong>WireGuard</strong> 为 1-RTT 静态密钥协商；<strong>TUIC</strong> 借助 QUIC 会话票据可实现 0-RTT 复用；<strong>VLESS-Reality</strong> 与 <strong>Trojan</strong> 需完成 TCP 三次握手加 TLS 1.3 的 1-RTT 协商（共约 2 个 RTT，若开启 TCP Fast Open 或连接复用可进一步压缩）；而传统 <strong>OpenVPN TCP</strong> 则需要经历 TCP 握手、TLS 多轮认证与控制通道协商，高延迟跨境链路上建立一条新连接的耗时明显最长。

### 3. 运营商 UDP QoS 敏感度对照

在中国内地三大运营商的骨干网及省网边界，针对异常大流量 UDP 的限速（QoS）并非新鲜事。<strong>Hysteria 2、TUIC 与 WireGuard</strong> 的全部载体流量均为 UDP，如果部署在普通公网跨境节点上，晚高峰极易受到运营商侧优先级降级或间歇性丢包影响（表现为测速开头冲很高、几秒后骤降或视频缓冲断断续续）。因此，多协议机场（如支持 Hysteria 2 与 VLESS-Reality 的 [一翻云](/brands/yifan/)）通常建议用户日常保持 VLESS-Reality 或专线 SS，仅在确认当前宽带未限 UDP 且面对高丢包公网节点时再启用 Hysteria 2。

### 4. DPI 深度包检测与主动探测对抗等级

在面临主动探测和特征匹配时，协议抗性由高到低呈现清晰梯度：<strong>VLESS-Reality（无自签证书破绽 + 借用真实合法站点握手） ≈ Trojan（真实证书 + 失败回落正常 Web 页面） ＞ Hysteria 2 / TUIC（伪装 HTTP/3，需配置合法伪装站点与参数） ＞ 传统 VPN 混淆扩展（Stealth / WStunnel / AmneziaWG） ＞ 公网裸奔 Shadowsocks ＞ 标准 WireGuard / OpenVPN / IKEv2</strong>。需要再次提示：上述排序适用于<strong>公网穿越审查边界</strong>的场景；一旦进入封闭的 <strong>IEPL/IPLC 内网专线</strong>，传输层不直接触碰公网 DPI，各协议抗封锁差距会显著缩小，稳定性更多取决于专线入口冗余与落地 IP 质量。

### 5. 移动设备电池续航与 CPU 吞吐权衡

在手机与笔记本离电使用时，协议栈的唤醒频率和加解密指令效率直接影响续航：
- <strong>省电高吞吐组</strong>：<strong>WireGuard / NordLynx / Lightway / Shadowsocks（AES-GCM 硬件指令）</strong>。现代手机 ARM64 处理器（含苹果 M 系列/A 系列芯片与高通骁龙）普遍内置 ARMv8 AES 硬件加密指令或 NEON ChaCha20 优化，加解密几乎不拖累 CPU，且静态连接保活开销极低。
- <strong>高功耗风险组</strong>：<strong>OpenVPN（用户态频繁内存拷贝）与高并发重度发包的 Hysteria 2</strong>。OpenVPN 在移动端需要大量内核态与用户态切换；而 Hysteria 2 在弱网下为了对抗丢包会以高于实际有效载荷的速率主动发送冗余包，导致手机基带射频模块长时间处于高功率激活状态，持续看 4K 视频时耗电与发热均高于常规 TCP/Shadowsocks 协议。

---

## 五、实证审计与避坑指南：C18 截图差异（2026-08-11 SS 截图 vs 品牌宣传协议）

很多用户查阅评测时常会遇到一个疑惑：<strong>“为什么某家机场介绍里明确写着使用 VLESS 或 Trojan，但测速截图顶部却显示 Shadowsocks？”</strong> 面对这类信息冲突，本站严格遵循 `reports/data-conflicts.md` 的零隐瞒原则，将编号 <strong>C18</strong>（及关联条目 C06、C15）的真实核查结果完整披露如下：

### 1. 2026-08-11 测速截图 vs 文案宣传口径对照表

在 2026 年 8 月 11 日（及光速云 8 月 19 日）归档的原始测速截图中，多家品牌测试节点实际呈现的协议为 `Shadowsocks`，与其品牌文案宣传或未明示状态形成以下对照：

| 品牌 | 品牌资料 / 介绍文案口径 | 2026-08-11 原始测速截图显示协议 | 冲突编号 / 备注 |
|---|---|---|---|
| [光速云](/brands/guangsu/) | 标注 VLESS | <strong>Shadowsocks</strong>（8 月 11 日及 8 月 19 日截图） | <strong>C18</strong>：同时支持多协议与自研/第三方订阅 |
| [飞猫云](/brands/feimao/) | 官网未详列协议细节（仅专属客户端） | <strong>Shadowsocks</strong> | <strong>C18</strong>：封闭端底层封包实测显现为 SS |
| [微风网络](/brands/weifeng/) | 资料标注 IEPL + VLESS | <strong>Shadowsocks</strong> | <strong>C18</strong>：文字 VLESS 与截图 SS 并存 |
| [星岛梦](/brands/xingdaomeng/) | 介绍原文明确标注 Trojan | <strong>Shadowsocks</strong> | <strong>C06 / C18</strong>：Trojan 文案 vs SS 截图 |
| [唯兔云](/brands/weitu/) | 介绍原文标注 Trojan | <strong>Shadowsocks</strong> | <strong>C18</strong>：Trojan 文案 vs SS 截图 |
| [二猫云](/brands/ermao/) | 正文标注 VLESS | <strong>Shadowsocks</strong> | <strong>C18</strong>：另含新加坡节点覆盖冲突（C07） |
| [光年梯](/brands/guangnian/) | 文字资料标 IEPL + VLESS | <strong>Shadowsocks</strong> | <strong>C18</strong>：VLESS 宣传 vs SS 截图 |
| [一翻云](/brands/yifan/) | 宣传 Hysteria 2 / VLESS-Reality / SS 三协议 | <strong>Shadowsocks</strong>（该次测试拉取节点） | <strong>C18</strong>：本身即声明包含 SS 在内的三协议 |
| [SOGO云](/brands/sogo/) | 资料标注 VLESS（仅专属客户端） | <strong>Shadowsocks</strong> | <strong>C18</strong>：封闭客户端节点实测显示 SS |
| [可信云](/brands/kexin/) | 资料标注 IEPL + VLESS | <strong>Shadowsocks</strong>（日期由同批包推算 C17） | <strong>C17 / C18</strong>：日期推算与协议差异并存 |
| [速界](/brands/sujie/) | 资料标注 IEPL + VLESS | <strong>Shadowsocks</strong> | <strong>C18</strong>：VLESS 宣传 vs SS 截图 |
| [灵猫网络](/brands/lingmao/) / [U1S1](/brands/u1s1/) / [极连云](/brands/jilian/) | 文案未明确标注具体底层协议 | <strong>Shadowsocks</strong> | 同批次截图补充核实底层使用 SS |
| [宇宙云](/brands/yuzhou/)（对照样本） | 历史资料标注 VLESS | <strong>VLESS</strong>（2026-08-11 喵速截图实为 VLESS） | 实测截图与宣传一致的对照案例 |
| [灵动云](/brands/lingdong/)（对照样本） | 页面文案混提 VLESS / Trojan | <strong>VLESS</strong>（2026-07-20/21 测试记录） | <strong>C15</strong>：实测 VLESS，文案混提 Trojan |

### 2. 理性解读 C18 协议差异的三个工程原因

出现“宣传 VLESS/Trojan，截图跑在 Shadowsocks”并不自动等同于虚假宣传，通常源于三种工程实践：
1. <strong>多协议并存与订阅下发模板差异</strong>：许多机场面板（如 Xboard / V2board 等架构）同时在节点上监听 Shadowsocks 与 VLESS/Trojan 端口，当测速软件或用户端以默认 Clash UA 拉取订阅时，后端可能下发兼容性最高、对所有 Clash 内核（含旧版本）通用的 Shadowsocks 专线节点，而针对特定客户端 UA（如 sing-box 或 Xray）才下发 VLESS-Reality 或 Hysteria 2。
2. <strong>IEPL/IPLC 专线对协议开销的取舍</strong>：如前所述，在物理专线或内网穿透入口后段，Shadowsocks 的加密开销最小、吞吐最容易拉满，因此不少宣传“支持 VLESS”的商家在主力专线集群上仍保留 Shadowsocks 作为默认主力节点，将 VLESS-Reality 用作公网备用或中转节点。
3. <strong>不同运营阶段的技术栈调整</strong>：部分服务商在不同月份会切换后端节点协议，2026 年 8 月的测速快照反映的是测试当天的订阅配置状态。

<strong>用户实操建议</strong>：如果您明确需要 <strong>VLESS-Reality</strong> 或 <strong>Hysteria 2</strong>，请务必先确认服务商允许导入第三方通用订阅（避开仅限封闭专属端的 8 家品牌），并在 [桌面端代理客户端对比](/clients/desktop/) 中选用活跃支持 Mihomo 或 sing-box 内核的客户端（如 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/) 或 [Hiddify](/clients/hiddify/)），通过 [客户端兼容性查询工具](/tools/compatibility/) 核查后再做短周期月付试水。

---

## 六、常见问题 FAQ

### 1. 传统 VPN 协议和机场代理协议在底层设计上有什么根本区别？

传统 VPN 协议（如 WireGuard、OpenVPN、IKEv2/IPsec、Lightway）工作在网络层或数据链路层，主打系统级虚拟网卡全局加密、标准化密钥交换与多网络无缝切换，加密指纹规则明确但未以伪装绕过深度包检测为第一目标；机场代理协议（如 VLESS-Reality、Trojan、Shadowsocks、Hysteria 2、TUIC）工作在应用层或传输会话层，专注降低包头冗余、将流量模拟为标准 HTTPS/TLS 或 QUIC 会话，并与 Clash/sing-box 规则引擎配合实现国内外毫秒级分流。

### 2. WireGuard、NordLynx 和 Lightway 三者有什么关系，速度谁更快？

WireGuard 是极简代码量的开源 UDP 内核态协议，采用 ChaCha20-Poly1305 与 Curve25519 实现高吞吐低功耗；NordLynx 是 NordVPN 在 WireGuard 基础上引入双 NAT 架构的隐私改良版，在不牺牲速度的前提下避免服务器长期存储用户固定内网 IP 映射；Lightway 是 ExpressVPN 基于 wolfSSL 密码库自研并经开源审计的轻量协议，同时支持 UDP 与 TCP，重连速度极快且对移动端省电友好。三者在海外常规网络下均属于高吞吐梯队，而本站对传统 VPN 的中国内地实测表现统一标注为 `not_tested`。

### 3. 为什么同样是 UDP 协议，Hysteria 2 在弱网下很快，却在部分地区晚高峰突然断流？

Hysteria 2 基于 QUIC（UDP）并引入主动发包的 Brutal 拥塞控制策略，在跨境公网高丢包、高延迟环境下能够强行拉满可用带宽，但这种持续高速 UDP 流极易触发部分地区宽带运营商在晚高峰部署的 UDP QoS 限速或端口丢包策略。相比之下，基于 TCP 的 VLESS-Reality 或 Trojan 虽然极端弱网吞吐上限不如 Hysteria 2，但在受到 UDP 限制的网络中连接更稳定。

### 4. 既然 Shadowsocks 已经诞生多年，为什么 2026-08-11 多家机场测速截图中仍在使用？

协议是否容易被识别，高度依赖底层传输链路。在裸奔公网直连环境下，早期 Shadowsocks 容易遭遇特征识别或主动探测；但在采用 IEPL 或 IPLC 内网专线的机场架构下，跨境核心段不经过公网深度包检测边界，此时 Shadowsocks 极低的加解密 CPU 开销、极小的包头膨胀和近乎全客户端兼容优势反而能转化为更高的真实吞吐，这也是 2026-08-11 实测截图中多家 IEPL/IPLC 品牌节点仍跑在 Shadowsocks 上的技术原因。

### 5. 为什么部分机场页面宣传 VLESS 或 Trojan，但 2026-08-11 测速截图却显示 Shadowsocks（C18 冲突）？

根据本站数据冲突审计报告 C18 记录，光速云、飞猫云、微风网络、二猫云、光年梯、一翻云、SOGO云、可信云、速界、星岛梦、唯兔云等品牌在文字介绍中宣传 VLESS 或 Trojan（或未详标），而 2026-08-11 同批次测速截图的协议栏显示为 Shadowsocks。成因通常包括服务商后端同时支持多协议并按不同客户端模板下发不同协议节点、在不同阶段迁移传输协议，或专线场景默认以 Shadowsocks 保障全客户端兼容。测速截图反映的是当时该测试订阅实际拉取到的协议，不代表宣传协议一定不存在。

### 6. OpenVPN 的 UDP 模式和 TCP 模式应该怎么选？

日常网络通畅时应优先选择 OpenVPN UDP 模式，因为避免了两层 TCP 拥塞控制叠加导致的“TCP-over-TCP”队头阻塞与延迟雪崩；只有当您身处仅放行 80/443 端口且彻底封锁 UDP 的酒店、校园网或企业内网防火墙后，才将协议切换为 OpenVPN TCP 443 端口（或改用 Stealth、WStunnel 等 TLS 隧道混淆模式）作为穿透备选。

### 7. 传统 VPN 提供的 Stealth、WStunnel、AmneziaWG 和 GhostBear 混淆协议有什么作用？

这四类均属于传统 VPN 为对抗深度包检测（DPI）而加入的混淆封装层。Stealth（Proton VPN、Windscribe）与 GhostBear（TunnelBear）通过隐藏或伪装 TLS/OpenVPN 握手特征降低被识别概率；WStunnel（Windscribe）将 OpenVPN 流量封装进 WebSocket over TLS 隧道中；AmneziaWG（Windscribe）则在保留 WireGuard 性能的同时对固定包头字段和垃圾填充包做随机化改造。需要留意的是，这些混淆能力仍运行在传统 VPN 自有海外机房直连架构上，在本站中国内地表现均标为 `not_tested`。

---

## 七、相关阅读与核查工具

- <strong>传统 VPN 与隐私审计中心</strong>：[传统 VPN 推荐与 11 款品牌对比](/vpn/) · [免费 VPN 与付费 VPN 边界](/vpn/free-vs-paid/) · [VPN 隐私审计与管辖区核查](/risk/privacy-audits/)
- <strong>传统 VPN 单品协议核对</strong>：[NordVPN 评测](/vpn/reviews/nordvpn/) · [ExpressVPN 评测](/vpn/reviews/expressvpn/) · [Proton VPN 评测](/vpn/reviews/proton-vpn/) · [Mullvad 评测](/vpn/reviews/mullvad/) · [Windscribe 评测](/vpn/reviews/windscribe/)
- <strong>客户端与内核生态</strong>：[代理客户端全量数据库](/clients/) · [桌面端客户端对比（Win/macOS/Linux）](/clients/desktop/) · [移动端与软路由客户端](/clients/mobile-router/) · [Mihomo vs sing-box 内核区别](/compare/clients/mihomo-vs-sing-box/)
- <strong>线路与工具入口</strong>：[IEPL / IPLC 专线推荐解析](/recommend/iepl-iplc/) · [客户端兼容性查询](/tools/compatibility/) · [客户端横评对比器](/tools/client-compare/) · [桌面端安装与 TUN 配置](/guides/desktop-setup/)
