---
title: Clash Verge TUN模式详细配置与权限：Windows服务模式、macOS授权与虚拟网卡冲突修复
description: 系统讲解 Clash Verge Rev（Mihomo 内核）开启 TUN 模式所需的系统级权限机制、Windows clash-verge-service UAC 提权、macOS Network Extension/辅助服务授权、Linux setcap 能力赋予、Fake-IP 与 auto-route/strict-route 参数设置，以及 Hyper-V/Docker/WSL2/企业 VPN 冲突修复与彻底卸载步骤。
author: VPN比较研究编辑部
pubDate: 2026-11-28
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
category: client-tutorial
pillar: guides
parentTopic: /guides/rules-tun-dns/
primaryKeyword: Clash Verge TUN模式详细配置与权限
secondaryKeywords:
  - clash-verge-service 服务模式
  - Clash Verge TUN 打不开
  - macOS Clash Verge 权限授权
  - Linux setcap TUN
  - Wintun Docker WSL2 冲突
searchIntent: how_to
faq:
  - q: 为什么 Clash Verge Rev 开启系统代理能上外网，但终端 Git、Docker 或桌面 AI 应用依然超时，必须开 TUN 模式吗？
    a: 是的。系统代理只是向操作系统写入一个本地 HTTP/SOCKS 代理端口（常见为 7897），命令行工具、Docker、WSL2 以及许多原生桌面客户端默认不读取系统代理设置。开启 TUN 模式后，Mihomo 内核会在操作系统网络三层创建虚拟网卡并接管默认路由，从而统一转发全系统 TCP 与 UDP 流量。
  - q: Windows 下点击安装服务模式（Service Mode）失败或开启 TUN 后开关立刻自动弹回怎么办？
    a: 最常见的两个原因：一是使用了绿色便携 zip 解压包或放在受限目录中以普通权限运行，建议改用官方 GitHub Releases 提供的 x64-setup.exe 安装版，并在安装服务时点击 UAC 弹窗的“是”；二是安装目录内的 mihomo 核心（verge-mihomo.exe）、服务程序（clash-verge-service.exe）或 wintun.dll 被 Windows Defender 或第三方安全软件静默隔离，核实官方仓库来源后将安装目录加入安全中心排除项并重装服务即可。
  - q: 开启 Clash Verge Rev 的 TUN 模式后，为什么 WSL2、Docker Desktop 或公司 VPN 突然断网了？
    a: 因为 TUN 开启 auto-route 或 strict-route 后会写入更高优先级的路由规则（如 0.0.0.0/1 与 128.0.0.0/1）并接管 DNS 查询，如果同时运行企业 VPN（如 Cisco AnyConnect、Sangfor EasyConnect）、游戏加速器，就会发生虚拟网卡默认路由抢占；而 WSL2（NAT 模式）或 Docker 桥接网段若被误劫持或分配了 198.18.0.x Fake-IP，则会导致宿主机与容器内部通信中断。通过配置 route-exclude-address、fake-ip-filter 或在使用企业 VPN 时关闭 TUN 即可解决。
  - q: Linux 下不想每次用 root 权限启动图形界面，如何让 Clash Verge Rev 正常开启 TUN？
    a: 可以通过系统服务模式安装后台提权服务，或者使用 Linux Capabilities 机制，通过 sudo setcap 命令仅向 Mihomo 核心二进制文件授予 cap_net_admin、cap_net_raw 与 cap_net_bind_service 权限，无需把整个桌面 GUI 进程都跑在 root 用户下。注意每次升级客户端核心版本后需重新确认权限是否保留。
  - q: 卸载 Clash Verge Rev 前如果直接删除文件夹，为什么可能导致整个电脑断网？
    a: 如果在 TUN 模式和系统代理仍然开启的状态下直接强行结束进程或删除程序目录，Windows/macOS 中残留的 clash-verge-service 后台服务、系统代理地址或 Fake-IP 缓存（198.18.0.x）不会自动清理干净。正确顺序是先关闭 TUN 与系统代理开关，在设置中卸载服务模式，确认普通联网正常后再卸载主程序。
---

# Clash Verge TUN模式详细配置与权限：Windows服务模式、macOS授权与虚拟网卡冲突修复

<strong>核心结论（Answer-First）</strong>：在基于 `Tauri` 与 `Mihomo (Clash.Meta)` 内核的 <strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong> 中稳定运行 <strong>TUN 模式（三层虚拟网卡全接管）</strong>，本质上是解决<strong>“操作系统特权创建虚拟网卡与改写路由表”</strong>以及<strong>“避免与宿主已有虚拟网卡抢占路由/DNS”</strong>两个底层工程问题。正确做法是：<strong>① Windows 使用官方安装版并通过 UAC 授权安装 `clash-verge-service` 服务模式加载 Wintun；② macOS 移入应用程序目录后通过管理员密码授权后台服务拉起 `utun`；③ Linux 结合服务模式或 `setcap` 授予核心 `cap_net_admin` 等最小权限；④ 配合 `enhanced-mode: fake-ip` 与 `auto-route` / `strict-route` 参数及内网排除网段（`route-exclude-address`、`fake-ip-filter`）消除与 Hyper-V、Docker、WSL2 及企业 VPN 的冲突。</strong>

<SourceNote
  status="verified"
  verifiedAt="2026-11-28"
  updatedAt="2026-11-28"
  :sources="['data/clients.json (clash-verge-rev)', 'docs/clients/clash-verge-rev/index.md', 'docs/guides/rules-tun-dns/index.md', 'GitHub clash-verge-rev 官方仓库规范', 'Mihomo 内核 TUN 与 DNS 配置文档']"
  :limitations="[
    '本文严格保持工具中立，不提供任何商业服务推荐或返利链接；Clash Verge Rev 本身不含任何节点，需配合支持 Clash YAML 的合法自建或第三方配置使用',
    '菜单中服务模式按钮图标与文字会随 v1.7 / v2.x 版本微调，但底层服务进程授权逻辑、Wintun/utun/tun 机制与 Mihomo YAML 字段保持一致'
  ]"
/>

---

## 一、为什么“系统代理”不够用？TUN 模式的底层工作位置

根据本站 [客户端技术档案](/clients/clash-verge-rev/) 与 [分流规则与 TUN 深度指南](/guides/rules-tun-dns/) 的机制拆解，日常开启的「系统代理（System Proxy）」只是在系统设置里公布一个本地监听端口（如 `127.0.0.1:7897`），依赖 Chrome、Edge、Safari 等应用程序主动遵守这个配置。对于命令行终端（`git`、`curl`、`pip`、`npm`、`go`）、容器引擎（Docker）、WSL2 子系统、UWP 应用、游戏更新器以及许多不读取系统代理的桌面端原生工具，系统代理几乎完全无效。

开启 <strong>TUN 模式</strong> 后，Mihomo 内核会在操作系统网络第 3 层（IP 层）注册一块虚拟网卡（Windows 下调用 `Wintun` 驱动，macOS 下拉起系统内核 `utun` 接口，Linux 下使用 `/dev/net/tun` 设备），同时注入比传统默认网关 `0.0.0.0/0` 更精细的路由表条目（如 `0.0.0.0/1` 与 `128.0.0.0/1`）并接管 53 端口 DNS 查询。这样几乎所有出站 IP 数据包在到达物理网卡之前都会先经过虚拟网卡与 Mihomo 规则引擎裁决，再决定走 `DIRECT` 还是加密隧道。

正因为要<strong>创建虚拟网卡并修改操作系统路由表</strong>，普通桌面用户的默认权限在三大操作系统上都会被安全机制直接拦截——这也是所有 TUN 报错的共同根源。

---

## 二、三大桌面系统权限配置全解（Windows / macOS / Linux）

### 1. Windows：Service Mode（`clash-verge-service`）安装与 UAC 提权

在 Windows 10/11 下，普通用户权限无法加载 `Wintun` 虚拟网卡驱动，也不能向内核路由表写入全局路由。很多用户习惯每次右键“以管理员身份运行”，但这会带来两个隐患：一是拖拽文件、系统交互和开机自启容易受 UAC 拦截失效；二是不同权限级别下的数据目录或提权弹窗体验极差。

Clash Verge Rev 的标准解法是安装内置的<strong>服务模式（Service Mode）</strong>：

1. <strong>前提：使用标准安装版（`x64-setup.exe` 或 `arm64-setup.exe`）</strong>
   从官方 GitHub 仓库 `clash-verge-rev/clash-verge-rev` 的 Releases 页面下载对应架构的 `setup.exe` 安装包（高通骁龙 ARM 笔记本选 `arm64`，绝大多数 Intel/AMD 电脑选 `x64`）。若此前使用免安装便携压缩包且遇到权限失败，建议迁移至标准安装版。
2. <strong>安装并启用 `clash-verge-service`</strong>
   - 打开 Clash Verge Rev，进入左侧 <strong>「设置（Settings）」</strong> 页面；
   - 找到 <strong>「服务模式（Service Mode）」</strong> 一栏，点击右侧管理/盾牌图标；
   - 在弹出的窗口中点击 <strong>「安装服务（Install）」</strong>；
   - Windows 会弹出 <strong>UAC（用户账户控制）管理员确认对话框</strong>，务必点击 <strong>「是」</strong> 允许系统注册后台服务（服务名通常为 `clash-verge-service` 或同系列系统服务）；
   - 安装完成后状态指示灯会转为绿色激活状态，随后回到设置页即可直接拨动开启 <strong>「TUN 模式」</strong>，此后无需每次右键管理员启动主程序，开机自启也能正常拉起 TUN。
3. <strong>Windows 常见权限与误杀排障</strong>
   - <strong>开关点完立刻弹回关闭 / 日志报核心启动失败</strong>：检查 Windows 安全中心或第三方安全软件是否把安装目录下的 `verge-mihomo.exe`、`clash-verge-service.exe` 或 `wintun.dll` 静默移入了隔离区。核对安装包来自官方 GitHub 后，将软件安装文件夹添加到安全中心排除项，再重新覆盖安装并重装服务。
   - <strong>命令行验证服务状态</strong>：按下 `Win + X` 打开终端，输入 `sc query clash-verge-service`（或在 `services.msc` 服务管理器中查找 Clash Verge 相关服务），确认 `STATE` 为 `RUNNING`；若显示异常或升级后版本错位，先在客户端内点击「卸载服务」再重新安装一次。

### 2. macOS：系统辅助服务授权与 Network Extension / `utun`

macOS 同样禁止普通用户态 App 擅自创建 `utun` 虚拟网络设备及接管系统默认路由，同时苹果还叠加上了严格的应用签名隔离（Gatekeeper）与后台登录项管控。

1. <strong>必须先拖入 `/Applications`（应用程序）目录并解除隔离</strong>
   - 严格区分芯片架构：Apple Silicon（M1/M2/M3/M4）下载 `aarch64.dmg` 或 `arm64.dmg`；Intel Mac 下载 `x64.dmg`。
   - 将应用拖进 `/Applications` 文件夹后再首次打开，切勿在挂载的 `.dmg` 镜像盘内直接运行，否则后台服务无法正确持久化注册。
   - 若被 Gatekeeper 拦截提示“无法验证开发者”或“已损坏”，先前往「系统设置 → 隐私与安全性」点击「仍要打开」，或在终端确认官方来源后执行 `sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"` 放行。
2. <strong>授权后台服务与管理员密码提权</strong>
   - 进入 Clash Verge Rev「设置」页面，在「服务模式（Service Mode）」处点击安装/启用，系统会弹出 macOS 授权窗口，输入当前 Mac 登录密码（或触控 ID）完成特权辅助进程（Privileged Helper / `clash-verge-service`）授权；
   - 在 macOS Ventura / Sonoma / Sequoia 及更新系统中，还需前往 <strong>「系统设置 → 通用 → 登录项与扩展（或登录项）」</strong>，确认允许 Clash Verge 相关后台项目运行；部分系统弹窗询问是否允许添加 VPN / 网络扩展配置时，点击允许并输入开机密码。
3. <strong>验证虚拟网卡拉起</strong>
   - 开启 TUN 后，在 macOS 终端运行 `ifconfig | grep -A 3 utun`，可以看到多出一个分配了 TUN 内网地址（如 `198.18.0.1` 或 Clash 配置指定网段）的 `utun` 接口，且路由表 `netstat -rn -f inet` 中出现指向该 `utun` 的明细路由，说明授权成功。

### 3. Linux：服务模式与 `setcap` 最小权限原则

在 Debian/Ubuntu（`.deb`）、Fedora（`.rpm`）或跨发行版（`.AppImage`）环境下，切忌直接用 `sudo clash-verge` 启动整个 Electron/Tauri 图形界面——在 Wayland/X11 下以 root 跑 GUI 不仅会导致环境变量、字体、托盘图标异常，还会造成安全风险和配置文件属主混乱。

Linux 上开启 TUN 有两条推荐路径：
- <strong>路径 A：使用内置服务模式（systemd / service daemon）</strong>
  对于通过 `.deb` 或 `.rpm` 标准包安装的发行版，优先尝试在客户端「设置」中安装服务模式，由独立后台守护进程提权驱动 Mihomo 内核，前端 UI 保持普通桌面用户身份运行。
- <strong>路径 B：通过 `setcap` 为 Mihomo 核心二进制授予网络能力（Capabilities）</strong>
  如果你使用的是 `.AppImage`、绿色压缩包或希望极简运行，可以先确认系统已加载内核 `tun` 模块（检查 `/dev/net/tun` 是否存在，若无则执行 `sudo modprobe tun`），再定位 Clash Verge Rev 使用的核心二进制文件（常见路径如 `/usr/bin/verge-mihomo` 或核心所在目录，可在终端用 `which verge-mihomo` 或查看软件设置确认准确路径），执行：

```bash
sudo setcap 'cap_net_admin,cap_net_raw,cap_net_bind_service=+ep' /usr/bin/verge-mihomo
```

其中三个能力各有明确分工：`cap_net_admin` 允许创建和配置 `tun` 虚拟网卡及修改路由表，`cap_net_raw` 允许处理底层数据包与 ICMP，而 `cap_net_bind_service` 允许监听 53 等 1024 以下特权 DNS 端口。<strong>重要提醒</strong>：一旦更新 Clash Verge Rev 或升级 Mihomo 内核覆盖了二进制文件，原有文件的 `capabilities` 扩展属性会被清零，此时只需重新执行一次上述 `setcap` 命令即可恢复。

---

## 三、TUN 核心 YAML 参数精讲：Fake-IP、`auto-route` 与 `strict-route`

很多用户虽然授权了服务模式，但只要一开 TUN 就遇到“IPv6 不通”“局域网设备连不上”或“部分软件 DNS 失效”，问题往往出在 TUN 与 DNS 的联动参数配置上。

在 Clash Verge Rev 中，切忌直接右键订阅卡修改原文件（订阅更新会被冲掉），而应使用 <strong>「全局扩展配置（Global Extend Config / Merge）」</strong> 或针对单份订阅的 <strong>「扩展配置（Merge）」</strong> 覆盖 `dns` 与 `tun` 字段。下面拆解几个最关键的参数：

### 1. DNS 段与 `enhanced-mode: fake-ip` 联动

TUN 模式之所以离不开正确的 DNS 配置，是因为虚拟网卡抓到的是三层 IP 数据包。如果客户端采用 `enhanced-mode: fake-ip`，系统查询域名时会立即得到一个来自 `198.18.0.0/16` 保留网段的假 IP，内核靠内存映射表就能 100% 还原域名并准确分流；如果采用 `redir-host`，则必须依赖真实 DNS 返回与 `sniffer` 域名嗅探反推域名。

在 TUN 配置中，通常需要与以下关键 DNS 参数协同：
- <strong>`enable: true` 与 `listen: 0.0.0.0:1053`（或内置 DNS 端口）</strong>：确保内核内置 DNS 服务正常监听，再配合 TUN 段的 `dns-hijack: ['any:53']` 把所有经过虚拟网卡的 53 端口明文 DNS 查询劫持进内核解析，防止 Windows“智能多宿主名称解析”悄悄把域名请求从物理网卡漏出去。
- <strong>`enhanced-mode: fake-ip` 与 `fake-ip-range: 198.18.0.1/16`</strong>：推荐日常启用；但必须保留合理的 `fake-ip-filter` 列表（例如 `*.lan`、`*.local`、Windows 网络状态检测域名 `dns.msftncsi.com`、公司内网后缀、局域网设备及部分网游认证域名），防止它们拿到假 IP 导致离线提示或连接异常。
- <strong>`nameserver-policy`</strong>：把 `geosite:cn` 等国内域名精准指向国内可信 DNS（如 `223.5.5.5`、`https://dns.alidns.com/dns-query`），确保直连国内站点解析到就近省份 CDN，不被海外 DNS 解析绕路。

### 2. TUN 段关键开关拆解：`stack`、`auto-route` 与 `strict-route`

| 参数字段 | 常见取值 | 底层作用说明 | 选型与避坑建议 |
| :--- | :--- | :--- | :--- |
| <strong>`stack`</strong> | `system` / `gvisor` / `mixed` | 决定内核处理虚拟网卡 TCP/UDP 数据包的协议栈实现 | 日常桌面端推荐 <strong>`mixed`</strong>（TCP 走 `system` 追求低开销高吞吐，UDP 走 `gvisor` 提升兼容性与稳定性）；若在特殊网络下遇到蓝屏或驱动异常，可切换 `gvisor` 排查 |
| <strong>`auto-route`</strong> | `true` / `false` | 自动向操作系统添加默认路由规则以将系统流量引导进 TUN 网卡 | 普通用户开启 TUN 时几乎<strong>必须设为 `true`</strong>；仅当你自己手写系统策略路由（高级网关部署）时才设 `false` |
| <strong>`strict-route`</strong> | `true` / `false` | 遵循更严格的路由隔离规则，防止本地应用绕过 TUN 直连物理网卡（防泄漏与防回环） | 隐私防泄漏与防分流绕过时可开启；但在<strong>同时使用 WSL2、Docker、局域网投屏或企业内网</strong>时，开启 `strict-route` 常引发局部不通，排障时可先尝试关闭对比 |
| <strong>`auto-detect-interface`</strong> | `true` / `false` | 自动识别当前上网的物理出站网卡，防止代理流量回环进 TUN 自身 | 桌面端强烈建议保持 <strong>`true`</strong>，这样电脑从有线切换为 Wi-Fi 或手机热点时无需手动改出站网卡名 |
| <strong>`dns-hijack`</strong> | `['any:53', 'tcp://any:53']` | 劫持经过 TUN 网卡发往任意外部 IP 53 端口的 UDP/TCP DNS 请求 | 建议保留，能拦截无视系统 DNS 设置、硬编码请求 `8.8.8.8:53` 的顽固软件 |

一段干净且适合桌面开发者的局部/全局 Merge 覆写结构示例（核心只保留关键字段思路，避免冗余覆盖已有订阅规则）：

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: false
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
```

（注：是否排除 `10.0.0.0/8` 或 `172.16.0.0/12` 取决于你的代理策略是否需要访问该网段的远程服务器或仅用于本地 Docker/公司内网，请根据实际拓扑取舍。）

---

## 四、虚拟网卡冲突重灾区修复：Hyper-V、Docker、WSL2 与企业 VPN

在开发机与办公笔记本上，开启 TUN 最常见的惨案不是“外网上不去”，而是<strong>“外网通了，但本地 Docker 容器拉不起网络、WSL2 彻底失联、或者公司内网 VPN 直接报错掉线”</strong>。以下按四类典型冲突给出精准修法：

### 1. Docker Desktop 与 Hyper-V 虚拟交换机冲突
Windows 开启 Hyper-V 或安装 Docker Desktop 后，系统会生成多块虚拟以太网适配器（如 `vEthernet (Default Switch)`、`vEthernet (DockerNAT)`），且 Docker 容器默认使用 `172.17.0.0/16` 等私有网段。
- <strong>典型症状</strong>：开启 Clash Verge Rev TUN 后，容器内部无法访问宿主机服务、容器间通信异常，或宿主机访问本地映射端口变慢。
- <strong>解决思路</strong>：
  1. 在 `tun.route-exclude-address` 中明确排除 Docker 占用的私有网段及局域网段，防止宿主机发往容器的流量被错误拽进代理虚拟网卡；
  2. 将 `strict-route` 保持为 `false`，避免严格路由策略阻断 Hyper-V 内部交换机转发；
  3. 确保 `dns.fake-ip-filter` 中包含 `*.local`、`*.internal`、`host.docker.internal` 等内部主机名。

### 2. WSL2（NAT 模式 vs Mirrored 镜像网络）冲突
在 Windows 11/10 的 WSL2 中，传统 NAT 模式下子系统通过 `vEthernet (WSL)` 虚拟网卡访问宿主机代理，宿主机开启 TUN 后经常出现“WSL2 里能 Ping 通 IP 但域名全部解析超时”。
- <strong>典型症状</strong>：`apt update`、`git clone` 或 `curl` 在 WSL2 中卡住 DNS 解析，或提示网络不可达。
- <strong>解决思路</strong>：
  1. <strong>Windows 11 用户优先启用 WSL2 镜像网络模式（Mirrored Mode）</strong>：在用户目录 `%UserProfile%\.wslconfig` 的 `[wsl2]` 下配置 `networkingMode=mirrored` 并重启 WSL（`wsl --shutdown`），镜像模式下 WSL2 与宿主机共享网络栈，配合宿主机 TUN 模式及 `dnsTunneling=true` 兼容性远高于传统 NAT 模式；
  2. <strong>仍使用传统 NAT 模式时</strong>：不要在 `tun` 中打开过于激进的 `strict-route`，同时在 Windows 防火墙确认放行 `vEthernet (WSL)` 到宿主机本地端口与虚拟网卡的通信，并检查 `/etc/resolv.conf` 是否指向了失效地址。

### 3. 企业 VPN（AnyConnect / EasyConnect / WireGuard / Tailscale）冲突
无论是公司内网 SSL VPN（如 Cisco AnyConnect、Sangfor EasyConnect）、还是异地组网工具（Tailscale、ZeroTier、WireGuard），它们与 Clash Verge Rev 的 TUN 模式一样，都要向系统注入虚拟网卡并修改路由表与 DNS。
- <strong>绝对铁律</strong>：<strong>不要让两个三层 TUN 工具同时争夺默认网关 `0.0.0.0/0`（或 `0.0.0.0/1`）</strong>！同时开启轻则出现路由黑洞集体断网，重则触发企业客户端的安全自检直接踢掉线。
- <strong>共存方案</strong>：
  - <strong>方案 A（最稳妥：按需切换）</strong>：连入公司内网或游戏加速器期间，先在 Clash Verge Rev 中彻底关闭 `TUN 模式` 开关；如果只需同时用浏览器查外网资料，改开轻量的 `系统代理（System Proxy）` 配合分流规则即可（前提是公司 VPN 未强制接管浏览器代理策略）；
  - <strong>方案 B（内网网段明确隔离）</strong>：仅当你非常清楚公司内网全部资源所在的精确 IP 段和域名后缀，且公司 VPN 采用分隧道（Split Tunnel）不接管默认网关时，才可将公司网段写入 `route-exclude-address`，并将公司内网域名加入 `fake-ip-filter` 与 `DIRECT` 规则中，同时关闭 `strict-route`。

### 4. Wintun 驱动残留或与旧版代理软件冲突
如果电脑以前装过停更的 Clash for Windows、其他 Clash 分支或第三方加速器的虚拟网卡驱动，即使删了旧主程序，残留的后台服务或旧版 `wintun` 注册表项仍可能与 Clash Verge Rev 抢占网卡名称或端口。排查时打开 Windows「设备管理器 → 网络适配器」（查看隐藏设备），检查是否有多个残留虚拟适配器，并在旧软件（如仍在）或服务列表 `services.msc` 中清理旧服务。

---

## 五、干净卸载 Clash Verge Rev 与彻底恢复系统网络步骤

许多“卸载 Clash 后电脑完全上不了网”的求助帖，根本原因都是<strong>在 TUN 模式与系统代理仍处于开启状态时，直接调用了卸载程序或手动删除文件夹</strong>。正确的无后遗症卸载与重置流程如下：

1. <strong>第一步：先在客户端内部逐一关闭接管开关</strong>
   - 打开 Clash Verge Rev 主界面 → 进入「设置」；
   - 关闭 <strong>「TUN 模式」</strong> 开关，等待 2–3 秒让虚拟网卡与临时路由自然注销；
   - 关闭 <strong>「系统代理（System Proxy）」</strong> 开关；
   - 取消勾选「开机自启」。
2. <strong>第二步：在软件内卸载服务模式（关键一步）</strong>
   - 点击「服务模式（Service Mode）」右侧的管理图标，选择 <strong>「卸载服务（Uninstall）」</strong> 并通过弹窗授权；
   - 确认服务状态恢复为未安装/灰显状态后，再从系统托盘完全退出 Clash Verge Rev。
3. <strong>第三步：常规卸载主程序并清理 DNS 假 IP 缓存</strong>
   - Windows 通过「设置 → 应用 → 已安装的应用」卸载主程序；macOS 将 `Clash Verge.app` 移入废纸篓并检查 `/Library/LaunchDaemons` 中是否还有对应残余辅助 plist（如有可通过官方卸载指引或确认后移除）。
   - 如果之前开启过 Fake-IP 且发现卸载后 `ping` 常用域名仍返回 `198.18.0.x` 假地址导致无法上网（详见 [TUN 与 Fake-IP 冲突修复指南](/troubleshooting/tun-dns-conflicts/)）：
     - Windows 在「系统设置 → 网络和 Internet → 代理」核对已关闭“使用代理服务器”，并在终端运行 `ipconfig /flushdns`；
     - macOS 在「系统设置 → 网络 → 代理」确认取消勾选网页代理，并在终端执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`；
     - 重启浏览器清理浏览器自带的内置 DNS 缓存即可彻底恢复原生直连。

---

## 六、常见问题（FAQ）

### 1. 为什么 Clash Verge Rev 开启系统代理能上外网，但终端 Git、Docker 或桌面 AI 应用依然超时，必须开 TUN 模式吗？
是的。系统代理只是向操作系统写入一个本地 HTTP/SOCKS 代理端口（常见为 `7897`），命令行工具、Docker、WSL2 以及许多原生桌面客户端默认不读取系统代理设置。开启 TUN 模式后，Mihomo 内核会在操作系统网络三层创建虚拟网卡并接管默认路由，从而统一转发全系统 TCP 与 UDP 流量。

### 2. Windows 下点击安装服务模式（Service Mode）失败或开启 TUN 后开关立刻自动弹回怎么办？
最常见的两个原因：一是使用了绿色便携压缩包或放在受限目录中以普通权限运行，建议改用官方 GitHub Releases 提供的 `x64-setup.exe` 安装版，并在安装服务时点击 UAC 弹窗的“是”；二是安装目录内的 `verge-mihomo.exe`、`clash-verge-service.exe` 或 `wintun.dll` 被 Windows Defender 或第三方安全软件静默隔离，核实官方仓库来源后将安装目录加入安全中心排除项并重装服务即可。

### 3. 开启 Clash Verge Rev 的 TUN 模式后，为什么 WSL2、Docker Desktop 或公司 VPN 突然断网了？
因为 TUN 开启 `auto-route` 或 `strict-route` 后会写入更高优先级的路由规则（如 `0.0.0.0/1` 与 `128.0.0.0/1`）并接管 DNS 查询，如果同时运行企业 VPN（如 Cisco AnyConnect、Sangfor EasyConnect）、游戏加速器，就会发生虚拟网卡默认路由抢占；而 WSL2（NAT 模式）或 Docker 桥接网段若被误劫持或分配了 `198.18.0.x` Fake-IP，则会导致宿主机与容器内部通信中断。通过配置 `route-exclude-address`、`fake-ip-filter` 或在使用企业 VPN 时关闭 TUN 即可解决。

### 4. Linux 下不想每次用 root 权限启动图形界面，如何让 Clash Verge Rev 正常开启 TUN？
可以通过系统服务模式安装后台提权服务，或者使用 Linux Capabilities 机制，通过 `sudo setcap` 命令仅向 Mihomo 核心二进制文件授予 `cap_net_admin`、`cap_net_raw` 与 `cap_net_bind_service` 权限，无需把整个桌面 GUI 进程都跑在 root 用户下。注意每次升级客户端核心版本后需重新确认权限是否保留。

### 5. 卸载 Clash Verge Rev 前如果直接删除文件夹，为什么可能导致整个电脑断网？
如果在 TUN 模式和系统代理仍然开启的状态下直接强行结束进程或删除程序目录，系统里残留的 `clash-verge-service` 后台服务、手动代理端口设置或 Fake-IP 缓存（`198.18.0.x`）不会自动清理干净。正确顺序是先关闭 TUN 与系统代理开关，在设置中卸载服务模式，确认普通联网正常后再卸载主程序。

<RelatedArticles
  title="Clash Verge Rev 与 TUN 深入指南"
  :items="[
    { title: 'Clash Verge Rev 客户端全解档案', href: '/clients/clash-verge-rev/', tag: '软件档案', desc: '核对支持平台、核心协议、官方 GitHub 地址与安全提醒' },
    { title: '分流规则、TUN 与 Fake-IP 深度指南', href: '/guides/rules-tun-dns/', tag: '二级专题', desc: '系统理解 Rule/Global、Fake-IP 与防 DNS 泄漏配置' },
    { title: 'DNS 错误、TUN 异常与 Fake-IP 冲突修复', href: '/troubleshooting/tun-dns-conflicts/', tag: '故障排障', desc: '强退断网、198.18.0.x 残留与内网失效完整急救手册' },
    { title: 'Clash Verge Rev 安装与导入订阅完整教程', href: '/articles/clash-verge-rev-import-subscribe/', tag: '新手上手', desc: '从官方下载、导入订阅到四步联网验收' }
  ]"
/>
