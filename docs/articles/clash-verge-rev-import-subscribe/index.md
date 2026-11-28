---
title: Clash Verge Rev 安装、导入订阅与开启 TUN 服务模式完整教程（2026）
description: 详细图文步骤讲解 Clash Verge Rev（基于 Mihomo 内核）在 Windows、macOS（M 系列芯片 vs Intel）与 Linux 的官方 GitHub 获取、防隔离报错放行、订阅导入、服务模式（Service Mode）安装及 TUN 全接管验收。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: client-tutorial
pillar: clients
parentTopic: /guides/desktop-setup/
primaryKeyword: Clash Verge Rev安装与导入订阅教程
secondaryKeywords:
  - Clash Verge无法启动
  - Clash Verge TUN设置
  - Mac苹果芯片M系列Clash
  - Clash端口冲突
searchIntent: how_to
relatedBrands:
  - guangsu
  - tiziyun
  - sujie
  - xiaoming
faq:
  - q: Clash Verge Rev 必须去哪里下载才不会被骗装木马，安装包后缀怎么区分？
    a: 唯一安全官方源是 GitHub 仓库 clash-verge-rev/clash-verge-rev 的 Releases 页面（切勿点击百度或搜狗推广位里的任何“Clash 中文下载站”）。Windows 普通电脑选择 x64-setup.exe 安装版；苹果 M1/M2/M3/M4 芯片 MacBook 必须下载 aarch64 或 arm64 的 .dmg 包，老款 Intel 芯片才下 x64；Linux 可按发行版选 .deb、.rpm 或 .AppImage。
  - q: 为什么在 macOS 打开刚装好的 Clash Verge 提示“已损坏，无法打开”或“无法验证开发者”？
    a: 这是苹果 Gatekeeper 安全隔离机制拦截了未在 Mac App Store 签名的开源程序。只要确认来自官方 GitHub，点击弹窗取消后进「系统设置 → 隐私与安全性」点击“仍要打开”；若仍报“已损坏”，先将应用拖入应用程序文件夹，再在终端执行 sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app" 即可放行（并核对没下错 M/Intel 架构）。
  - q: 已经导入订阅、节点测速也是绿的，为什么电脑终端 Git、Docker 或 Cursor 桌面应用还是连不上？
    a: 因为默认开启的只是「系统代理（HTTP/SOCKS 端口 7897/7890）」，命令行终端与许多桌面开发/AI 应用根本不读取系统代理。您必须在 Clash Verge Rev 左侧「设置」里先点击安装「服务模式（Service Mode）」，随后再打开「TUN 模式（虚拟网卡）」开关，才能接管三层全系统流量。
  - q: Windows 点击开启 TUN 开关直接报错或开关又自动弹回关闭怎么办？
    a: 90% 是因为您没有安装系统服务或使用了普通权限打开便携压缩包，导致无权加载 Wintun 驱动；另一个常见原因是安装目录里的 mihomo 核心或 wintun.dll 被 Windows Defender/安全卫士误杀隔离。核验来源后将软件安装文件夹加入安全中心排除项，使用 setup.exe 标准安装并按提示完成服务授权即可解决。
---

# Clash Verge Rev 安装、导入订阅与开启 TUN 服务模式完整教程

<strong>核心结论（Answer-First）</strong>：安全上手 <strong>Clash Verge Rev</strong>（当前桌面端基于现代 `Mihomo` 内核的主力开源客户端）只需严守五步工程流：<strong>① 仅从 GitHub `clash-verge-rev/clash-verge-rev` Releases 下载匹配 CPU 架构的安装包（避开一切中文下载广告站）；② 先核实所用机场支持第三方 Clash YAML 订阅（注意飞猫云、隐形人、无忧链接2026-10起等仅限专属端）；③ 导入前先校准电脑系统时间防 TLS 超时；④ 导入后默认使用 `Rule（规则分流）` + `系统代理`，需要接管终端/Docker/桌面 AI 时安装服务模式并开启 `TUN 模式`；⑤ 做完国内外分流验收并确保不使用来历不明第三方订阅转换网。</strong>

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['data/clients.json', 'data/compatibility.json', 'GitHub clash-verge-rev 官方发布规范', 'guides/desktop-setup']"
  :limitations="[
    '客户端菜单按钮文字随 v1.7 / v2.x 迭代会有微调，但左侧核心区域结构（代理 / 配置 / 连接 / 规则 / 设置）保持一致',
    '软件本身不含任何机场节点，必须导入支持 Clash YAML 的通用订阅链接或自建配置后方可使用'
  ]"
/>

---

## 一、适用系统与准备工作（安装前必看两件事）

1. <strong>确认服务商支持通用第三方订阅</strong>：
   如果您的服务商属于<strong>支持第三方订阅</strong>阵营（如 [光速云](/brands/guangsu/)、[梯子云](/brands/tiziyun/)、[速界](/brands/sujie/)、[一翻云](/brands/yifan/)、[小明Cloud](/brands/xiaoming/)、[可信云](/brands/kexin/) 等），可完全正常使用 Clash Verge Rev；若您购买的是明确限死专属端登录的机场（如飞猫云、隐形人、SOGO云、Firefly/灵猫/无忧链接 2026-10 起版本），则无法在本文软件中使用，需回官网安装专属端（可用 [兼容性工具](/tools/compatibility/) 一秒查询）。
2. <strong>精确对应电脑架构挑对安装包</strong>：
   打开 GitHub 官方项目 Releases 页查找带资产（Assets）的文件：
   - <strong>Windows 电脑</strong>：绝大部分台式机与笔记本选 <strong>`x64-setup.exe`</strong>（标准安装版！新手别选绿色便携 zip 包，以免无服务安装权限）；高通骁龙 ARM 笔记本才选 `arm64-setup.exe`。
   - <strong>macOS 苹果电脑</strong>：先点桌面左上角 ` → 关于本机`——M1/M2/M3/M4 系列芯片必须下载 <strong>`aarch64.dmg`</strong> 或 <strong>`arm64.dmg`</strong>；老款 Intel Core 处理器才下载 <strong>`x64.dmg`</strong>。如果把 `x64` 装在 Apple Silicon 芯片上或反之，即使绕过隔离也会频繁闪退或无法拉起核心。
   - <strong>Linux 桌面</strong>：Debian/Ubuntu 选 `.deb`（建议用 `sudo apt install ./包名.deb` 装，自动补依赖），Fedora 选 `.rpm`，其他可选 `.AppImage`。

---

## 二、安装与初次系统安全放行

### 1. Windows 防杀毒软件误杀内核与权限准备
开源核心文件（`verge-mihomo.exe` 及 `wintun.dll`）因为需要调起系统代理和虚拟网卡驱动，偶会被 Windows Defender、火绒或第三方安全卫士当作疑似风险文件静默隔离。表现是界面虽然打开了，但一点代理开关内核就直接报错退出，或者日志里提示核心二进制文件丢失。
- <strong>提前/事后处理方法</strong>：在确认软件确实来自 GitHub 官方原库后，打开「Windows 安全中心 → 病毒和威胁防护 → 管理设置 → 添加或删除排除项」，把 Clash Verge Rev 的安装目录整夹加入排除项，若此前文件已被吞掉，重新覆盖安装一遍 `setup.exe` 即可恢复。
- <strong>旧软件彻底清理</strong>：如果这台电脑以前装过停更的 Clash for Windows 或其他代理客户端，请先在旧软件里取消勾选 System Proxy 与 Service Mode 并完整卸载，避免旧服务残留占死本地端口或劫持代理开关。

### 2. macOS 消除“无法验证开发者”或“文件已损坏”
1. 双击 `.dmg` 并将图标拖进 `Applications（应用程序）` 文件夹（不要直接在挂载镜像盘里双击运行，否则无法正常注册后台服务）；
2. 初次双击如果提示“无法验证开发者”，点击「取消」后打开苹果「系统设置 → 隐私与安全性」，滑到下方点击「仍要打开」；
3. 如果系统直接弹窗提示“已损坏，无法打开，你应该将它移到废纸篓”（千万别点移到废纸篓！），打开「终端（Terminal）」输入清理隔离标签指令：
   `sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"`（按回车输入开机密码确认，输入密码时屏幕上不会显示星号，输完直接回车即可）即可秒正常启动。

---

## 三、四步导入机场订阅并成功连网

### 第 1 步：校准电脑系统时间（防全节点握手超时）
现代加密协议（如 TLS、VLESS Reality、Hysteria2）对客户端与服务器的时间差非常敏感。导入前请确保电脑时间偏差不超 60 秒：Windows 在「设置 → 时间和语言 → 立即同步」点一下同步；macOS 在「系统设置 → 通用 → 日期与时间」保持自动设置时间与时区（参考 [节点全部超时排查](/articles/all-nodes-timeout-checklist/)）。

### 第 2 步：安全复制并导入 Clash 订阅 URL
1. 登录您的机场网页后台，找到一键导入菜单里的 <strong>「复制 Clash 订阅地址」</strong>（不要直接复制浏览器首页 URL，也不要错复制 Base64 纯节点给 Clash）；
2. 打开 Clash Verge Rev，在左侧边栏点击 <strong>「配置（Profiles）」</strong>；
3. 把链接粘贴到顶部白色输入框中，点击右侧的 <strong>「导入（Import）」</strong> 按钮；
4. 看到下方生成一张配置卡片并提示下载成功，<strong>点击激活这张配置卡片</strong>（卡片边框高亮或显示选中状态）。
   - 若提示 `Fetch failed`、超时或返回空白/解析报错，先检查电脑是否还连着旧代理或浏览器扩展冲突，或用手机热点临时拉取，详细排查见 [订阅返回 200 为空与更新失败排查](/articles/subscription-200-empty-fix/)。

### 第 3 步：核对代理模式保持为 `Rule`，正确拆分 AI 节点
切换到左侧边栏 <strong>「代理（Proxies）」</strong> 页：
1. 确认顶部的模式选框停留在 <strong>`规则（Rule）`</strong>（千万不要误点到 `全局 Global`，否则微信、淘宝、网银也会绕出国浪费流量又极卡；也不要选成 `直连 Direct`，否则所有流量都不走节点）；
2. 点击各分组右侧的小闪电图标测速，挑选真实延迟较低的节点（如香港/新加坡/日本）；
3. <strong>重要分流提醒</strong>：不要无脑选香港来开 ChatGPT 或 Gemini！在 AI 策略组里务必手动选中<strong>新加坡</strong>或<strong>美国</strong>节点并固定（避免自动测速切去香港引发报错，详见 [港日新节点选用原则](/articles/hong-kong-vs-japan-vs-singapore-nodes/)）。

### 第 4 步：按需求开启「系统代理」或「TUN 虚拟网卡模式」
切换到左侧边栏 <strong>「设置（Settings）」</strong> 页，按电脑使用场景决定接管方式，两者的工作层级与排查重点完全不同：

- <strong>情景 A：系统代理（System Proxy）——轻量级浏览器上网</strong>
  适合仅使用 Chrome / Edge / Safari 看网页、刷视频、查资料的用户。打开 <strong>`系统代理`</strong> 开关即可生效。它的原理是在操作系统网络设置里写入本地监听端口（Clash Verge Rev 默认混合端口通常为 `7897`），让遵循系统代理的应用把请求转发给客户端。
  - <strong>常见陷阱</strong>：如果浏览器里装过 `SwitchyOmega`、`ZeroOmega` 或其他代理扩展插件并设为固定端口/直连，它会直接覆盖系统代理设置导致打不开海外网页；排查时请先把浏览器代理扩展切回「系统代理」或禁用。
  - <strong>局域网共享注意</strong>：如果勾选了「允许局域网连接（Allow LAN）」让同一 Wi-Fi 下的平板/游戏机走电脑代理，记得在 Windows 防火墙放行对应端口，否则局域网设备会被宿主防火墙拦在外面。

- <strong>情景 B：服务模式 + TUN 模式（虚拟网卡）——全系统三层流量接管</strong>
  当你需要使用终端 `Git`、`curl`、`Docker`、`Python/Node` 包管理器、WSL2、游戏客户端或 ChatGPT / Claude / Cursor 等桌面原生应用时，仅开系统代理往往完全不生效，必须开启 `TUN 模式`：
  1. 在「设置」中找到 <strong>`服务模式（Service Mode）`</strong> 右侧的管理按钮，点击安装并启用系统后台服务（Windows 会弹出 UAC 管理员确认框，需点击「是」；macOS 需输入开机密码授权安装 `clash-verge-service`）；
  2. 确认服务状态变为绿色活跃图标后，再拨动打开 <strong>`TUN 模式（虚拟网卡）`</strong> 开关；
  3. <strong>虚拟网卡互斥铁律</strong>：一旦开启 TUN，客户端会在系统里创建虚拟网卡接管几乎所有流量与 DNS 查询，此时务必同时彻底关闭电脑上的游戏加速器、企业内网 VPN（如 Cisco AnyConnect、Sangfor EasyConnect 等）以及第二款代理工具，防止多张虚拟网卡争抢默认路由导致集体断网！
  4. <strong>开机自启建议</strong>：若勾选了「开机自启」，请先确保「服务模式」已处于绿色安装状态，否则重启电脑后普通用户权限可能无法自动拉起 TUN 网卡。

---

## 四、持久化个人规则（YAML 覆写与 Merge/Script 正确用法）

很多用户刚学会导入订阅，就会直接在「配置（Profiles）」卡片上右键选「编辑配置（Edit File）」往里面硬塞公司内网直连规则或自定义 DNS。这样做的后果是：<strong>只要机场配置自动更新或你手动点了一次刷新订阅，远程下载的新 YAML 会把你手改的内容全部覆盖清空</strong>。

Clash Verge Rev 正确的做法是使用原生覆写（Override）机制：
1. <strong>局部配置覆写</strong>：在「配置」页面找到你正在使用的订阅卡片，右键选择 <strong>「扩展配置（Merge）」</strong> 或 <strong>「扩展脚本（Script）」</strong>（想对所有机场订阅统一生效，则点击页面顶部的「全局扩展配置 / 全局扩展脚本」）。
2. <strong>适用场景区分</strong>：
   - 如果只是追加几条公司内网域名直连（例如 `DOMAIN-SUFFIX,corp.example.com,DIRECT`）或微调 `dns` / `tun` 参数，使用 YAML 格式的「扩展配置（Merge）」最简单稳妥；
   - 如果需要批量改写策略组名称、过滤掉高倍率节点或按正则自动归类地区节点，再使用 JavaScript 格式的「扩展脚本（Script）」。
3. <strong>覆写报错排查</strong>：一旦配置写错缩进（YAML 对空格缩进极其严格，绝对不能用 Tab 键）或脚本函数抛出异常，切换或更新配置时会报错并回退或断网。排查时只需先取消勾选对应的扩展脚本/扩展配置，看原始订阅能否正常连通，就能立刻判断是不是自己写的覆写规则出问题。

---

## 五、30 秒成功验收与常见错误修复（端口冲突与 DNS 缓存）

1. <strong>双边分流验收</strong>：打开国内百度或 B 站确认秒开，随后点开左侧 <strong>「连接（Connections）」</strong>，在列表里搜索访问记录，确认国内网站的规则标签显示为 <strong>`DIRECT`</strong>（说明没有绕路偷跑机场流量）；再新开标签页访问 Google 或 GitHub，确认节点通道显示正常代理且迅速加载。
2. <strong>常见错误收口速查</strong>：
   - <strong>打开代理后内核报错退出 / 提示端口被占用</strong>：多因电脑同时运行着 v2rayN、旧版 Clash 或本地开发服务占用了 `7897`（或 `7890`）端口。打开 Clash Verge Rev「设置 → 端口设置」更换一个空闲端口号（如 `17897`），或在 Windows 命令行执行 `netstat -ano | findstr 7897` 查出占用进程并关闭即可。
   - <strong>强退软件后整个电脑再也上不了网（Ping 域名返回 `198.18.0.x`）</strong>：这是残余系统代理端口未取消，或开启 TUN 期间产生的 Fake-IP 假 IP 缓存还滞留在系统本地缓存中。关闭软件前应先关掉 TUN 和系统代理开关；若已断网，Windows 下前往「系统设置 → 网络和 Internet → 代理」关闭手动代理服务器，并在终端运行 `ipconfig /flushdns` 清空 DNS 缓存；macOS 下则核对「系统设置 → 网络 → 详细信息 → 代理」取消勾选网页代理，并在终端执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` 后重开浏览器即可（完整修复手册见 [DNS/TUN 与 Fake-IP 修复](/troubleshooting/tun-dns-conflicts/)）。
   - <strong>开了 TUN 但国内游戏联机失败或学校/公司内网打不开</strong>：多数情况是系统开启了未放行的 Fake-IP 解析或软件冲突，可在扩展配置里把对应内网网段或域名加入 `fake-ip-filter` 与 `DIRECT` 规则，或在使用公司内网 VPN 时临时关闭 Clash 的 TUN 开关。

## 六、常见问题（FAQ）

### 1. Clash Verge Rev 必须去哪里下载才不会被骗装木马，安装包后缀怎么区分？
仅从 GitHub `clash-verge-rev/clash-verge-rev` Releases 官方页面下载，严禁搜索百度推广中文包。Windows 下标准用 `x64-setup.exe`；Mac M1–M4 下 `aarch64/arm64` 的 `.dmg`，老 Intel 下 `x64`。

### 2. 为什么在 macOS 打开刚装好的 Clash Verge 提示“已损坏，无法打开”或“无法验证开发者”？
是苹果系统未签名隔离保护（Gatekeeper）。核对官方来源并移入应用程序目录后，前往「隐私与安全性」点仍要打开，或通过终端删除 `com.apple.quarantine` 扩展属性即可。

### 3. 已经导入订阅、节点测速也是绿的，为什么电脑终端 Git、Docker 或 Cursor 桌面应用还是连不上？
因“系统代理”只服务浏览器与少量支持 HTTP 环境变量的应用，终端与桌面底层工具必须在安装服务模式后开启 <strong>TUN 虚拟网卡</strong> 进行全系统三层接管。

### 4. Windows 点击开启 TUN 开关直接报错或开关又自动弹回关闭怎么办？
通常是未用标准安装包安装成功「服务模式」（缺乏管理员权限挂载 Wintun），或者安装文件夹内 `mihomo` / `wintun.dll` 被安全软件隔离删失。

<RelatedArticles
  title="客户端延伸教程与排障通道"
  :items="[
    { title: 'Windows/macOS/Linux 客户端配置中心（二级专题）', href: '/guides/desktop-setup/', tag: '二级枢纽', desc: '全部主流桌面客户端对比与排坑汇总' },
    { title: '分流规则、TUN 与 DNS 防泄漏深度指南', href: '/guides/rules-tun-dns/', tag: '原理必读', desc: '彻底弄懂 Fake-IP、Redir-Host 与防绕路 DNS' },
    { title: 'Clash Verge Rev vs FlClash 对比', href: '/compare/clients/clash-verge-rev-vs-flclash/', tag: '软件对照', desc: '两款同基于 Mihomo 核心的桌面神器差异' },
    { title: '订阅返回 200 为空与报错排查', href: '/articles/subscription-200-empty-fix/', tag: '导入排障', desc: '解决 YAML 格式错误与拉取超时' }
  ]"
/>
