---
title: Windows、macOS 与 Linux 桌面代理客户端安装配置指南（2026）
description: 完整讲解电脑端代理客户端（Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、v2rayA）的官方源码获取、macOS 芯片架构区分、各系统权限放行、订阅导入与首次联网验收步骤。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: guides-desktop
primaryKeyword: 电脑代理客户端配置教程
secondaryKeywords:
  - Clash Verge Rev教程
  - v2rayN教程
  - Windows VPN配置
  - macOS VPN配置
  - Linux代理客户端
dataStatus: verified
faq:
  - q: 电脑安装 Clash Verge Rev 后一定要再买付费订阅吗？
    a: 是的。Clash Verge Rev、v2rayN、FlClash 等开源客户端本身只是“空壳代理工具”，不包含任何海外服务器节点，必须导入支持第三方订阅的机场订阅链接，或者填入自建服务器节点后才能连接海外网络。
  - q: 为什么有些机场后台找不到 Clash 订阅链接，只能下载官网软件？
    a: 因为不同机场采用了两种不同的客户端路线。飞猫云、隐形人、SOGO云、Firefly（2026-10起）、灵猫网络（2026-10起）、无忧链接（2026-10起）、闪跃、全球云目前只提供专属客户端登录即用；而光速云、梯子云、速界等则同时支持自研客户端和第三方通用订阅导入。
  - q: macOS 用户在 GitHub 下载客户端时为什么经常提示“已损坏”或无法运行？
    a: 常见原因有两个：第一是选错了 CPU 芯片架构（M1/M2/M3/M4 系列必须下载 arm64/aarch64 包，老款 Intel 芯片才用 x64/x86_64 包）；第二是苹果 Gatekeeper 对未通过 Mac App Store 分发的开源应用进行了隔离拦截，需核对 GitHub 官方来源后在系统“隐私与安全性”中手动允许打开。
  - q: 浏览器已经能打开海外网页，为什么电脑里的 Git、Docker、Python pip 或桌面端 AI 客户端还是连不上？
    a: 因为只开启了“系统代理（HTTP/SOCKS）”。很多命令行终端、开发工具和桌面客户端默认不读取系统 HTTP 代理，此时需要在 Clash Verge Rev 中开启“TUN 虚拟网卡模式”（Windows 需以管理员权限安装服务或虚拟网卡驱动），才能实现全系统层面的流量接管。
  - q: 可以把机场订阅链接复制到网上搜到的“在线订阅转换网站”转换成 Clash 格式吗？
    a: 强烈不建议随便使用来历不明的第三方公共在线订阅转换网址。订阅 URL 本身包含您的账号鉴权 Token，一旦泄露给恶意转换网站，对方可直接盗用您的账号流量甚至跟踪订阅节点变更；如果确实需要转换，应优先选择机场自家的官方转换接口，或使用客户端原生支持（如 Karing、Hiddify 兼容多种格式）。
  - q: Windows 下打开客户端后，怎么区分是配置没导入对，还是本地杀毒软件拦截了内核？
    a: 如果订阅导入成功且节点列表完整，但启动开关时右下角始终报错或内核进程直接消失，很大概率是 Windows Defender 或第三方安全软件将 Mihomo/Xray 核心文件误判隔离了。此时应核验文件来自官方 GitHub Releases 后，将客户端安装目录加入杀毒软件排除项。
---

# Windows、macOS 与 Linux 桌面代理客户端安装配置指南

<strong>核心结论（Answer-First）</strong>：在电脑端安全上线代理服务的核心流程是固定的五步：<strong>① 确认目标机场是否支持第三方通用订阅 → ② 仅从 GitHub 官方 Releases 获取对应系统与 CPU 架构的安装包 → ③ 导入订阅并保持 Rule（规则）模式 → ④ 开启系统代理（浏览器适用）或 TUN 模式（终端/全应用适用） → ⑤ 核验国内外分流与直连不绕路</strong>。如果您的服务商属于“仅限专属客户端”阵营（如飞猫云、隐形人、SOGO云等），则无需安装第三方软件，直接前往官网获取专用端登录即可。

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['data/clients.json', 'data/compatibility.json', '第三方代理客户端.txt', 'GitHub 官方仓库核查']"
  :limitations="[
    '第三方开源软件本身不含服务器节点，需配合支持通用订阅的服务使用',
    'Mihomo Party 在资料中被单独标注需核查当前维护状态，新手应优先使用 Clash Verge Rev、FlClash 或 v2rayN'
  ]"
/>

## 一、开始前先做“订阅模式分流判断”

在下载任何软件前，花 10 秒通过 [客户端兼容性查询工具](/tools/compatibility/) 确认您选的机场属于哪一类，可以省去 80% 的白忙活。不要听别人说“装个 Clash 就行”然后闭着眼睛往下装——如果机场根本不提供通用订阅，再高级的 Clash 也是一副空壳。

1. <strong>双支持 / 第三方订阅阵营（可自由使用本页桌面软件）</strong>：[光速云](/brands/guangsu/)、[梯子云](/brands/tiziyun/)、[速界](/brands/sujie/)、[小明Cloud](/brands/xiaoming/)、[可信云](/brands/kexin/)、[大佬云](/brands/dalaoyun/)、[闪电鼠](/brands/shandianshu/)、[云界线](/brands/yunjiexian/)、[榴莲云](/brands/liulianyun/)、[神行加速](/brands/shenxing/)、[环球梯](/brands/huanqiuti/)、[二猫云](/brands/ermao/)、[暮光加速](/brands/muguang/)、[星岛梦](/brands/xingdaomeng/) 等。后台提供标准 Clash YAML 或通用 Base64 节点链接，最适合配合 <strong>Clash Verge Rev</strong>、<strong>v2rayN</strong> 或 <strong>FlClash</strong> 使用。
2. <strong>仅专属客户端阵营（不可导入 Clash/v2rayN）</strong>：[飞猫云](/brands/feimao/)、[隐形人](/brands/yinxingren/)、[SOGO云](/brands/sogo/)、[Firefly](/brands/firefly/)（2026-10起）、[灵猫网络](/brands/lingmao/)（2026-10起）、[无忧链接](/brands/wuyou/)（2026-10起）、[闪跃](/brands/shanyue/)、[全球云](/brands/quanqiu/)。此类服务商在后台不提供订阅链接，直接安装官方专用客户端登录账号即可，无需折腾本教程后面的导入步骤。
3. <strong>传统国际商业 VPN 阵营（非机场订阅模式）</strong>：如果您使用的是 [NordVPN](/vpn/reviews/nordvpn/)、[ExpressVPN](/vpn/reviews/expressvpn/)、[Surfshark](/vpn/reviews/surfshark/)、[Proton VPN](/vpn/reviews/proton-vpn/) 或 [Mullvad VPN](/vpn/reviews/mullvad/)，它们自带独立账户体系与官方桌面端，同样不走机场订阅链接，但务必记住在客户端设置中按需开启 <strong>Kill Switch（断网锁）</strong> 防止掉线后 IP 暴露。

## 二、三大桌面系统主流开源客户端选型矩阵

桌面端的第三方开源工具百花齐放，选型不用盲目追新，按“内核匹配度 + 系统轻量性 + 自己看不看得懂界面”来挑选即可（详细能力横评参见 [桌面端客户端数据库](/clients/desktop/) 与 [桌面客户端对比工具](/tools/client-compare/)）：

| 客户端 | 核心内核 | 覆盖系统 | 适用人群与特点 | 官方 GitHub 仓库与安全提示 |
| :--- | :--- | :--- | :--- | :--- |
| [Clash Verge Rev](/clients/clash-verge-rev/) | Mihomo | Win / macOS / Linux | <strong>桌面综合首选</strong>：Tauri 架构极轻、规则覆写与 TUN 服务模式最完善 | `clash-verge-rev/clash-verge-rev`（仅认官方 Releases） |
| [v2rayN](/clients/v2rayn/) | Xray / sing-box / Mihomo | Win / macOS / Linux | <strong>多核心与自建混用首选</strong>：同时支持单节点链接、Base64 订阅与最新协议 | `2dust/v2rayN`（严禁从第三方下载站下捆绑包） |
| [FlClash](/clients/flclash/) | Mihomo | Win / macOS / Linux / Android | 界面清爽统一，对从手机端过渡到电脑端的新手极其友好 | `chen08209/FlClash` |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | 多内核 | Win / macOS / Linux | 面向极客和进阶用户，支持多核心切换与复杂合并脚本 | `libnyanpasu/clash-nyanpasu` |
| [Hiddify](/clients/hiddify/) | sing-box | Win / macOS / Linux / 移动 | 全平台界面一致，原生通吃 YAML、Base64 与 sing-box JSON | `hiddify/hiddify-app` |
| [Karing](/clients/karing/) | sing-box | Win / macOS / Linux / 移动 | 支持同时聚合多个机场订阅与现成国内外规则集，免手动折腾转换 | `KaringX/karing` |
| [v2rayA](/clients/v2raya/) | Xray / v2ray | Linux / OpenWrt | 浏览器 Web 控制台形式运行，特别适合无桌面环境的 Linux 服务器或工控机 | `v2rayA/v2rayA` |
| [Mihomo Party](/clients/mihomo-party/) | Mihomo | Win / macOS / Linux | <strong>维护警示</strong>：资料提醒需单独核实活跃度，新手暂不建议作为第一首选 | 仅作历史迁移参考 |

## 三、第一步：精准匹配安装包架构（避开安装即报错与假冒木马）

很多新手下载完点击运行，直接弹出“此应用无法在你的电脑上运行”或“软件已损坏”，95% 以上既不是电脑中毒也不是软件坏了，而是下载错了芯片指令集架构、或者被系统安全隔离机制挡在了门外。

### 1. Windows 电脑安装包选择与防御杀毒误杀

- <strong>指令集辨别</strong>：目前 98% 以上的 Windows 台式机和笔记本（Intel 酷睿 / AMD 锐龙处理器）都属于 64 位 x86 架构，在 GitHub Releases 文件列表中下载文件名包含 <strong>`x64`</strong> 或 <strong>`amd64`</strong> 的文件（例如 `Clash.Verge_x.x.x_x64-setup.exe`）。只有在少数搭载高通骁龙芯片的 Windows on ARM 笔记本上才选择 <strong>`arm64`</strong>。
- <strong>安装版（`setup.exe`）vs 便携压缩包（`.zip` / Portable）</strong>：对新手来说，<strong>优先下载标准 `setup.exe` 安装版</strong>！便携绿色版虽然不用安装，但因为没有在系统目录建立标准环境，很多用户经常把绿色版直接解压在桌面带中文的路径下，或者解压到需要提权的 `C:\Program Files` 导致无法写入配置、安装 Clash 服务模式失败报错。
- <strong>安全红线</strong>：绝对不要在搜索引擎里搜“Clash 中文网”“Clash 官网下载”然后去点击前排推广位站点或某些网盘压缩包！过去几年里爆发的大量“Clash 假官网盗窃浏览器密码与虚拟币钱包木马事件”，全部都是从仿冒中文下载站流出的。唯一可信渠道是核对上表中的 GitHub 官方作者账户与官方 Releases 发布页（若本地直连 GitHub 较慢，可让手机端临时开热点或找可信开源镜像校验 SHA256 哈希值）。
- <strong>解决 Windows Defender 误报隔离</strong>：开源代理内核（如 `mihomo.exe`、`xray.exe`、`sing-box.exe`）因为工作方式涉及修改系统代理或创建虚拟网卡，经常被 Windows Defender、360、火绒等工具误判为风险程序而悄悄删掉核心文件。表现就是“软件界面能打开，但一点开关或者测速立刻弹出内核不存在/报错”。在确认安装包源自官方 GitHub 后，进入「Windows 安全中心 → 病毒和威胁防护 → 管理设置 → 添加或删除排除项」，把客户端整个安装文件夹加入排除列表，再重新解压或覆盖安装一次即可根治。

### 2. macOS 苹果电脑架构区分（高频踩坑点）与 Gatekeeper 放行

苹果电脑在 2020 年以后发生了彻底的芯片指令集切换，下错安装包必然打不开：
1. 点击屏幕左上角苹果图标 ` → 关于本机`，看清“芯片 / 处理器”那一栏：
   - 如果写着 <strong>Apple M1 / M2 / M3 / M4（含 Pro / Max / Ultra）</strong>，您必须下载文件名末尾带有 <strong>`aarch64`</strong> 或 <strong>`arm64`</strong> 的 `.dmg` 安装包（千万别选 x64）。
   - 如果写着 <strong>Intel Core i5 / i7 / i9</strong>，您必须下载文件名末尾带有 <strong>`x64`</strong> 或 <strong>`x86_64`</strong> 的 `.dmg` 安装包。
2. <strong>处理“无法打开，因为无法验证开发者”或“已损坏，无法打开”提示</strong>：苹果系统自带的 Gatekeeper 安全机制，会对所有未缴纳开发者年费签名且未上架 Mac App Store 的 GitHub 开源应用进行拦截。处理路径分为两级：
   - <strong>普通拦截（无法验证开发者）</strong>：先在提醒弹窗点「取消」（不要点“移到废纸篓”！），接着打开 macOS「系统设置 → 隐私与安全性」，往下滚动看到“已阻止使用 Clash Verge...”字样，点击旁边的「仍要打开」并输入开机密码确认即可；
   - <strong>强隔离报错（“已损坏，无法打开”）</strong>：只要您 100% 确认自己确实是从官方 GitHub Releases 下载的原包且选对了芯片架构，这通常是因为苹果浏览器给下载的文件附带了 `com.apple.quarantine` 隔离属性。在完成软件拖入「应用程序（Applications）」文件夹后，打开 macOS「终端（Terminal）」，输入 `sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"`（注意软件名换成您实际安装的包名），回车输入密码后即可消除假“已损坏”提示正常打开。

### 3. Linux 桌面版与无图形服务器部署规范

Linux 生态分支众多，安装方式比 Windows/macOS 更强调包管理器规范：
- <strong>Ubuntu / Debian / Linux Mint 系</strong>：从 GitHub Releases 下载 `.deb` 包，在终端运行 `sudo apt install ./文件名.deb`（用 `apt` 安装本地文件可以自动解决缺失的 WebKit2GTK 等桌面图形库依赖，比旧式 `dpkg -i` 更省心）。
- <strong>Fedora / RHEL / openSUSE 系</strong>：选择 `.rpm` 包，通过 `sudo dnf install ./文件名.rpm` 安装。
- <strong>通用桌面发行版（Arch / Manjaro 等）</strong>：可使用 `.AppImage` 便携包（右键属性勾选“允许作为程序执行”或终端执行 `chmod +x`），或者通过社区维护的 AUR 仓库核对 PKGBUILD 来源后编译安装。
- <strong>无显示器/无图形界面 Linux 服务器、工控机或树莓派</strong>：桌面 Tauri 客户端需要图形环境才能运行。如果是给没有界面的纯命令行主机或 NAS 配置代理，直接部署 <strong>[v2rayA](/clients/v2raya/)</strong> 是最标准高效的方案——它作为系统后台服务运行，安装启动后您只需在同局域网的任意一台电脑或手机浏览器里输入 `http://设备局域网IP:2017` 即可用图形界面导入订阅、测速与切换透明代理。

## 四、第二步：订阅导入、核心模式设置与分流验收（六步闭环）

以下操作流程以目前最稳妥的桌面主力 <strong>Clash Verge Rev</strong> 为基准（FlClash 与 Clash Nyanpasu 逻辑完全一致；若使用 [v2rayN](/clients/v2rayn/)，则在顶部「订阅分组 → 订阅分组设置」中添加订阅 URL 后，点击主界面「订阅分组 → 更新全部订阅（不通过代理）」；若使用多协议合集的 [Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/)，直接点主页 `+` 号粘贴链接即可自动识别）。

### 第 1 步：校准本机系统时间（避开 90% 的无声超时）
在导入配置前，打开 Windows「设置 → 时间和语言 → 立即同步」或 macOS「自动设置日期与时间」。确保设备时钟与标准北京时间误差在几秒以内。因为 VLESS、Trojan、VMess 等强加密协议普遍强制核验握手时间戳，本地时间哪怕慢或快了 90 秒以上，全网节点都会全部显示 Timeout！

### 第 2 步：安全复制并导入机场订阅链接
登录支持第三方订阅的机场用户中心后台：
- 若提供支持拉起的「一键导入 Clash」按钮，点击后浏览器会提示是否允许打开 Clash Verge，同意即可自动下载配置；
- 若一键导入没反应，直接点击「复制 Clash 订阅地址」，切换到 Clash Verge Rev 左侧的「配置（Profiles）」栏目，把 URL 粘贴到顶部输入框并点击右侧「导入（Import）」。
- <strong>千万记住</strong>：如果某机场给出的是 Base64 纯节点链接而您导入的是 Clash Verge Rev，会报 YAML 格式错误，详见 [订阅导入失败与格式匹配排查](/troubleshooting/subscription-errors/)。并且<strong>严禁随手把包含账号 Token 的付费订阅粘贴到陌生第三方免费在线订阅转换网页</strong>！

### 第 3 步：核对代理模式保持在 `Rule（规则分流）`
导入成功后双击选中刚导入的配置卡片（看到绿色勾选或边框高亮），切换至左侧「代理（Proxies）」页面，确认顶部模式选项卡处于 <strong>`规则（Rule）`</strong>：
- <strong>为什么坚决不长开 `Global（全局）`？</strong> 因为全局模式会把微信、淘宝、百度、网易云音乐和国内网上银行的全部流量也送去海外节点绕一大圈，既白白烧掉大量订阅流量，又会让国内软件变得极慢甚至被银行异地风控拦截。

### 第 4 步：分场景挑选节点（避开香港节点跑 AI 的坑）
在策略组展开后点击右侧的测速图标（闪电图标）检测当前可用延迟。切记：
- 测速数字只是本地到节点往返一次的参考指标，不能代表全部用途解锁状态；
- <strong>日常网页/看流媒体（PROXY 主分组）</strong>：优先选延迟最低的香港、台湾或新加坡节点；
- <strong>使用 ChatGPT / Claude / Gemini（AI 独立分组）</strong>：千万别让它自动跳去香港（实测中香港节点对 Gemini 极易失败、对 OpenAI 常仅支持特定 App），务必将 AI 相关策略组手动锁定在 <strong>新加坡</strong> 或 <strong>美国</strong>（非 Gemini 也可参考日本），详情核对 [各地区节点用途分工指南](/network/regions/)。

### 第 5 步：按应用需求决定开“系统代理”还是开“TUN 虚拟网卡”
切换至左侧「设置（Settings）」页面，按照电脑实际用途开启其中一项（或配合规则使用）：
- <strong>仅用 Chrome / Edge / Safari 看网页和流媒体</strong>：只需要打开 <strong>「系统代理（System Proxy）」</strong> 开关即可。它资源开销最低，不会与公司软件或网游加速器抢网卡，关闭软件即刻恢复原状。
- <strong>需要终端（PowerShell / Git / curl / npm / pip / Docker）以及桌面端独立 AI 软件</strong>：命令行工具和容器默认根本不看系统代理设置！此时必须先在同一设置页安装并启用 <strong>「服务模式（Service Mode）」</strong>，再打开 <strong>「TUN 模式（虚拟网卡）」</strong> 接管全系统三层流量（同时建议关闭之前浏览器里单独安装过的 SwitchyOmega 等旧代理插件避免冲突）。详细原理见 [规则、TUN 模式与 DNS 安全设置](/guides/rules-tun-dns/)。

### 第 6 步：上线后 30 秒双边验收测试
配置打开后，必须做完下面两步测试才算配置彻底收工：
1. 打开一个国内高流量页面（如百度、B站或淘宝），确认打开秒出且客户端「连接（Connections）」监控列表中该请求显示命中 `DIRECT`（绿/灰直连标签），不消耗机场套餐流量。
2. 打开一个海外常见页面（如 Google、GitHub）或您的目标 AI 工具，确认可正常渲染交互；同时建议打开客户端日志或「设置 → 开机自启（Auto Launch）」按个人需要决定是否开机后台驻留（注意若电脑同时装有传统 VPN 或工作专网工具，保持手动按需打开客户端比开机全自动拉起更不易在启动初期发生端口抢占或网卡竞争）。如果后续经常出现强制退软件断网或打不开国内站点，对照下表排查。

## 五、常见桌面端配置错误与排障跳转

| 报错或异常现象 | 最可能原因 | 快速处理与深度排查链接 |
| :--- | :--- | :--- |
| 导入订阅时弹出 `Fetch failed` / `Parse error` | 机场订阅域名被本地 DNS 污染，或错把 Base64 当成 Clash YAML 导入，或原本就是仅专属端机场 | 核对品牌兼容性及格式匹配；尝试用手机热点或代理辅助拉取，详见 [订阅更新异常排查](/troubleshooting/subscription-errors/) |
| 节点测速全红 `Timeout` / `-1` | 本地系统时间偏差超 60 秒、套餐已过期耗尽、或杀毒软件/网游加速器占用了路由端口 | 同步时间、直连刷新订阅、退出其他加速器与浏览器扩展，详见 [节点超时排查](/troubleshooting/connection-timeout/) |
| 退出客户端后整个电脑断网（Ping 返回 `198.18.0.x`） | 异常强退导致系统 `127.0.0.1:7890` 代理未还原，或 Fake-IP 缓存残留在系统与浏览器内 | 手动关闭系统设置中的残留代理开关并执行 `ipconfig /flushdns`，详见 [DNS 与 TUN 冲突修复](/troubleshooting/tun-dns-conflicts/) |
| 刚装完启动报错、内核无响应或 TUN 开关弹回 | Windows Defender 隔离了 `mihomo.exe` 核心，或 Windows 未安装「服务模式」无权挂载 Wintun 驱动 | 核验官方 GitHub 来源后添加杀软排除目录，并在设置中安装服务模式 |
| 开了 TUN 后国内淘宝极慢或微信图片转圈 | 配置里把国内域名也交给了海外 DNS 解析，或者不小心一直停留在 `Global` 全局模式 | 切回 `Rule` 模式并确认 DNS 配置包含 `geosite:cn` 国内直连解析规则 |

## 六、进阶桌面管理：多订阅备份切换、自定义覆写与商业 VPN 安装注意点

当您已经顺畅跑通主机场订阅后，以下三项日常维护习惯能让桌面环境常年稳如泰山：

1. <strong>主备双订阅隔离切换（避免单一服务突发中断耽误工作）</strong>：在 Clash Verge Rev 的「配置（Profiles）」面板或 v2rayN 的「订阅分组」中，完全可以同时保留两家以上不同服务商的订阅档案（例如“主力月付专线”和“备用不限时流量包”）。平时只激活主力配置卡片；一旦某晚主力出现区域波动，只需点一下另一张备用配置卡片即可 3 秒切走，两份节点与规则互不污染。如果希望在一套视图里直接把两家的节点同时选入一个策略组，则可改用原生主打多订阅融合的 [Karing](/clients/karing/)。
2. <strong>利用「扩展配置 / 覆写（Merge / Script）」持久化个人分流规则</strong>：永远不要直接用文本编辑器去改动机场自动同步下来的主 `.yaml` 文件——因为每次点击「更新订阅」或者软件定时自动更新后，里面的内容都会被机场远端配置完整覆盖掉。正确做法是在 Clash Verge Rev 选中配置右键启用「扩展脚本 / 扩展配置」，专门把您经常访问的<strong>公司内网后缀、`localhost` 补充或特定科研/AI 新域名</strong>写进扩展规则的 `prepend-rules`（前置规则）里。这样机场更新一百次，您的私人规则依然牢牢生效。
3. <strong>传统商业 VPN 桌面端安装差异（以 Mullvad / Proton / NordVPN 为例）</strong>：如果您使用的是上述传统国际 VPN 官方客户端，它们不涉及任何 GitHub Releases 下载与 YAML 订阅导入，只需前往对应官网下载桌面端登录账号即可。但需要格外留意两点：第一是在系统更新与网络不稳定时，建议仅在明确要求完全不漏 IP 时开启 <strong>Kill Switch（断网锁）</strong>，否则本地断开后如果忘记关闭 Kill Switch，电脑会以为断网而彻底阻断所有国内网页；第二是在使用传统 VPN 客户端之前，必须确保电脑里没有同时打开任何机场开源客户端的 TUN 模式或网游加速器，防止底层虚拟网卡直接抢路由报错。
4. <strong>局域网共享与主机游戏代理（Allow LAN 开关规范）</strong>：如果您需要让同一屋檐下的任天堂 Switch、PS5 或另一台不方便装软件的电视盒子借用电脑客户端的网络出口，可以在 Clash Verge Rev 或 v2rayN 设置里开启「允许来自局域网的连接（Allow LAN）」，然后在电视或游戏机 Wi-Fi 高级设置里把 HTTP 代理服务器填成“电脑局域网内网 IP”加代理端口（如 `7890`）。不过出于安全考量，当您带着笔记本离开家连上咖啡馆、酒店或机场公共 Wi-Fi 时，务必记得把「允许局域网连接」关掉，防止陌生同一局域网设备扫描并使用您的本地代理端口消耗您的机场流量配额。

## 七、延伸教程与工具入口

- 教程总览与下一步：[使用教程中心](/guides/) · [分流规则、TUN 模式与 DNS 进阶教程](/guides/rules-tun-dns/)
- 手机端对应教程：[iPhone / iPad 与 Android 配置指南](/guides/mobile-setup/)
- 客户端与兼容性选型：[桌面端客户端库](/clients/desktop/) · [客户端比较器](/tools/client-compare/) · [机场兼容性查询](/tools/compatibility/)

## 八、常见问题（FAQ）

### 1. 电脑安装 Clash Verge Rev 后一定要再买付费订阅吗？
是的。Clash Verge Rev、v2rayN、FlClash 等开源客户端本身只是“空壳代理工具”，不包含任何海外服务器节点，必须导入支持第三方订阅的机场订阅链接，或填入自建节点后才能连接海外网络。

### 2. 为什么有些机场后台找不到 Clash 订阅链接，只能下载官网软件？
飞猫云、隐形人、SOGO云、Firefly（2026-10起）、灵猫网络（2026-10起）、无忧链接（2026-10起）、闪跃、全球云目前仅提供专属客户端登录即用，不开放通用订阅；光速云、梯子云、速界等则同时支持自研客户端和第三方导入。

### 3. macOS 用户在 GitHub 下载客户端时为什么经常提示“已损坏”或无法运行？
通常是因为选错了芯片架构（Apple Silicon M 系列需下 `arm64/aarch64`，Intel 芯片才用 `x64`），或是受到 macOS Gatekeeper 隔离机制拦截，确认来源为官方 GitHub 后可在系统“隐私与安全性”中手动放行或清除隔离属性。

### 4. 浏览器已经能打开海外网页，为什么 Git、Docker 或桌面 AI App 还是连不上？
因为仅开启了系统 HTTP 代理，命令行与部分原生应用不读取系统代理。您需要在客户端中开启 <strong>TUN 虚拟网卡模式</strong> 以在网络层接管全部流量。

### 5. 可以把机场订阅链接复制到网上搜到的“在线订阅转换网站”转换格式吗？
极不建议向陌生在线转换站点提交订阅地址，因为订阅链接内含鉴权 Token，泄露后可能导致流量被盗用；建议优先使用机场官方提供的格式链接，或直接采用支持多格式的客户端（如 Hiddify、Karing）。

### 6. Windows 下启动客户端时内核进程闪退怎么办？
常见原因是安全软件误将开源的 Mihomo 或 Xray 内核文件隔离删除。核对安装包来自官方 GitHub Releases 后，将客户端安装目录加入杀毒软件白名单即可。
