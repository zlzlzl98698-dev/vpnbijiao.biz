---
title: 网络连接故障排查总手册：连不上、节点超时、订阅失败与 TUN/DNS 冲突全流程诊断
description: 严格按“现象 → 可能原因 → 检查步骤 → 处理方法 → 验证结果 → 下一步”六步闭环，60 秒定位 VPN 连接不上、节点全红超时、订阅更新 403/502、Fake-IP 断网、端口抢占、AI/流媒体失效与晚高峰降速等全平台故障。
schemaType: CollectionPage
primaryKeyword: VPN连接不上
secondaryKeywords:
  - 节点全部超时
  - 订阅失败
  - TUN模式异常
  - DNS错误
  - Fake-IP断网
pubDate: 2026-11-27
updatedDate: 2026-11-27
faq:
  - q: 为什么昨天还好好的，今天所有节点突然全部显示 Timeout 或 -1？
    a: 全节点同时超时常见四大诱因：本地系统时间偏差超过 60–90 秒导致 TLS 握手被拒、套餐到期或当月流量耗尽、订阅未更新导致节点 IP/端口已变更、本地宽带或路由器触发拦截。请先同步系统时间，关闭系统代理直连更新一次订阅，再用手机 4G/5G 热点交叉验证。
  - q: 节点显示有绿色延迟数字且已连接，为什么浏览器依然打不开网页？
    a: 有延迟仅代表能连上节点，不代表浏览器流量走了代理。请核对三项：客户端模式是否误选为 Direct（直连）、系统代理或 TUN 开关是否真正开启、浏览器是否安装了 SwitchyOmega 等插件覆盖端口或系统残留了 127.0.0.1 死端口。
  - q: 退出 Clash Verge Rev 或其他代理客户端后，整个电脑彻底断网怎么恢复？
    a: 这是系统代理未还原或 Fake-IP 缓存残留所致。若 Ping 域名返回 198.18.0.x 保留段，先在系统代理设置取消勾选 127.0.0.1:7890（macOS 关闭网页与 SOCKS 代理），随后 Windows 管理员运行 ipconfig /flushdns（macOS 运行 sudo dscacheutil -flushcache）并重启浏览器即可恢复。
  - q: 导入订阅提示 Fetch failed、403、502 或节点列表为空怎么办？
    a: 先查客户端兼容性工具，确认服务商是否属于“仅限专属客户端”品牌（飞猫云、隐形人、SOGO云、Firefly 等不提供第三方订阅）。若支持第三方订阅，403/502 多为面板 UA 拦截、Token 重置或后端维护；Fetch failed 多为订阅域名被本地 DNS 污染，可切手机热点或勾选用代理更新订阅。
  - q: 为什么导入订阅时提示 Parse error 或 YAML/JSON 格式解析错误？
    a: 三大格式不能混用：Clash Verge Rev、FlClash、Stash、OpenClash 原生要求 Clash YAML；v2rayNG 原生读取节点链接或 Base64；官方 sing-box 原生要求 JSON。格式错配会直接报错，请回机场后台复制对应格式，切勿把订阅链接贴入陌生在线转换站以防令牌泄漏。
  - q: 开启 TUN 虚拟网卡模式后国外正常，但微信图片转圈、国内网页变慢甚至内网 OA 断联怎么办？
    a: 多为 DNS 分流错配或私有网段未绕过。请检查配置是否启用正确的 nameserver-policy 国内直连 DNS（如 223.5.5.5 或 119.29.29.29），防止国内域名解析出海外 CDN IP；内网与网游断联需在 TUN 路由排除私有网段，或日常改回“Rule + 系统代理”。
  - q: 使用 ChatGPT、Claude 或 Gemini 时一直提示所在地区不可用或报错被封禁怎么办？
    a: 绝大多数情况是分流组选中了香港节点。香港在 OpenAI、Claude、Gemini 上普遍属于受限区域。请在代理面板为 AI 规则组单独锁定新加坡、日本或美国节点，不要留在“自动选择（Auto）”，以免最低延迟测速自动切回香港。
  - q: 为什么测速直连跑满百兆，连上代理到了晚上延迟飙升且视频卡顿？
    a: 晚高峰（20:00–23:00）降速常由跨境公网出口拥塞、运营商对 UDP 协议（Hysteria 2 / TUIC / WireGuard）实施 QoS 限速以及单线程吞吐受限引起。建议用速度损耗计算器核对保留率，尝试切换至基于 TCP 的 VLESS-Reality 或 Trojan 节点，并避开拥挤热门编号节点。
  - q: Android 手机锁屏几分钟后代理就自动断开，或者图标还在但网页转圈怎么解决？
    a: 这是安卓系统后台省电策略杀掉了代理内核。长按客户端图标进入“应用信息 → 电池/省电策略”，设为“无限制 / 允许后台高耗电与自启动”，并在多任务卡片下拉锁定该应用，防止息屏后核心被系统回收。
  - q: 怎么科学判断是本地网络问题，还是机场服务商停服跑路或全线维护？
    a: 使用“手机 4G/5G 热点交叉验证法”。电脑连手机热点（关闭手机 Wi-Fi）测试两个不同地区节点。若热点下秒恢复，说明服务端正常、问题在本地宽带或路由器；若蜂窝网与宽带同时全红且官网长期失联，则需核对公告并及时启用备选方案。
  - q: 向机场客服提交工单时该附带什么信息？哪些内容绝对不能发？
    a: 高效工单需附五要素：设备系统与客户端版本、网络环境（如电信宽带与 5G 热点均复现）、具体故障节点与时间、日志里的真实英文报错（如 TLS handshake timeout 或 EOF）、脱敏后的账户邮箱。绝对不能泄露完整订阅 Token、登录密码或支付流水号。
---

# 网络连接故障排查总手册：60 秒定位与六步闭环修复

遇到代理突然无法上网、延迟全红或国内网站打不开时，<strong>盲目重装软件或挨个点击节点往往收效甚微</strong>。同一现象背后可能是系统时间偏差、端口被加速器抢占、Fake-IP 缓存残留，也可能是晚高峰运营商对 UDP 限速。

本手册严格遵循<strong>“现象 → 可能原因 → 检查步骤 → 处理方法 → 验证结果 → 下一步”</strong>六步闭环。请先通过首屏矩阵在 60 秒内锁定故障大类，再直接跳转至对应章节处置。

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  :sources="['docs/troubleshooting/ 专题子页', 'docs/guides/ 分平台与规则教程', 'docs/clients/ 客户端规范库']"
  :limitations="[
    '覆盖 Mihomo / sing-box / Xray 等通用第三方代理客户端；纯专属登录器内部崩溃需同步核对服务商公告',
    '路径与命令以 Windows 10/11、macOS 14+、iOS、Android 与 OpenWrt 24.10+ 常规版本为准'
  ]"
/>

---

## 1. 60 秒快速故障诊断总表与判断树（Answer-First）

改动任何配置前，先做 <strong>3 个快速试探动作</strong>：
1. <strong>看软件状态</strong>：系统代理或 TUN 开关是否点亮？模式是否误切为 `Direct`（直连）？
2. <strong>看测速与直连对照</strong>：点击“更新订阅”能否成功？单测香港与新加坡节点延迟，同时确认直连百度是否正常？
3. <strong>切手机热点验证</strong>：电脑连接手机 4G/5G 热点，观察故障是否立刻消失。

```text
[故障发生：无法上网 / 客户端报错]
   ├─► 1. 软件打不开 / 闪退 / 内核退出 ─────────────────► [第6节：启动闪退与内核异常]
   ├─► 2. 订阅导入或更新失败
   │      ├─► 报 Fetch failed / 403 / 502 ─────────────► [第4节：订阅拉取与状态码报错]
   │      └─► 报 Parse error / 空列表 ─────────────────► [第5节：格式错配与专属端限制]
   ├─► 3. 节点全部显示 Timeout / -1 / 全红
   │      ├─► 时间偏差 / 到期 / 流量耗尽 ──────────────► [第2节 & 第3节：超时与全红流程]
   │      └─► 手机热点可连、家里宽带全红 ──────────────► [第14节：本地 vs 服务端区分]
   ├─► 4. 节点绿色有延迟但网页打不开 / 退出后断网
   │      ├─► Direct 模式 / 插件覆盖端口 ──────────────► [第7节：已连接打不开网页]
   │      ├─► 退出断网 / Ping 返回 198.18.0.x ─────────► [第8节：DNS 与 Fake-IP 冲突]
   │      ├─► 多客户端 / 游戏加速器抢端口 ─────────────► [第9节：端口占用与代理冲突]
   │      └─► 开 TUN 后微信转圈 / 内网断联 ────────────► [第10节：TUN 虚拟网卡异常]
   └─► 5. 能联网但特定站点失效或明显降速
          ├─► ChatGPT / Claude / Gemini / Netflix 报错 ► [第11节：AI 与流媒体区域封锁]
          └─► 白天正常、晚高峰延迟飙升与卡顿 ──────────► [第12节：降速与晚高峰拥塞诊断]
```

### 首屏快速诊断分类跳转矩阵

| 高频故障现象 | 首要排查方向（60 秒定性） | 高概率触发场景 | 直接跳转处置 |
|---|---|---|---|
| <strong>所有节点显示 `Timeout` / `-1`</strong> | 系统时间偏差 > 60 秒、流量耗尽、订阅过期 | 换电池/双系统时钟漂移、月底流量归零 | [→ 节点超时诊断](#m2-timeout) · [→ 全红流程](#m3-all-red) |
| <strong>订阅报 `Fetch failed` / `403` / `502`</strong> | 订阅域名 DNS 污染、Token 重置、UA 拦截 | 直连更新失败、后端更换域名或短暂维护 | [→ 订阅更新失败](#m4-sub-fetch) |
| <strong>订阅返回空列表或 `Parse error`</strong> | YAML / Base64 / JSON 混用、纯专属端机场 | 把 v2rayNG 订阅导入 Clash、飞猫云等封闭端 | [→ 格式错配排查](#m5-sub-format) |
| <strong>软件打不开、闪退或内核异常</strong> | 杀毒软件误杀核心、Mac 芯片错配、旧固件强装 | Defender 隔离内核、M 芯片下 `x64` 包 | [→ 启动与内核异常](#m6-crash-core) |
| <strong>节点绿灯有延迟但打不开网页</strong> | 模式误设为 `Direct`、SwitchyOmega 抢占 | 未开系统代理、浏览器扩展写死旧端口 | [→ 已连接打不开网页](#m7-connected-no-web) |
| <strong>国内变慢或退出客户端后断网</strong> | 残留 `127.0.0.1` 代理、Fake-IP `198.18.0.x` 未清 | 强杀进程或直接关机、DNS 分流策略失效 | [→ DNS 与 Fake-IP 修复](#m8-dns-fakeip) |
| <strong>提示端口被占用或代理反复关闭</strong> | 多客户端并行、游戏加速器、杀软抢占端口 | 同时开 Clash + v2rayN + 网游加速器 | [→ 端口占用冲突](#m9-port-conflict) |
| <strong>开 TUN 后微信转圈、内网/网游断联</strong> | 驱动/权限不足、私有网段未绕过、DNS 错配 | 没装服务模式、未绕过 `192.168.x.x` | [→ TUN 模式异常处理](#m10-tun-error) |
| <strong>ChatGPT / Claude / Netflix 报错</strong> | 误用香港节点、自动选择跳香港、机房 IP 风控 | OpenAI 地区不支持、Netflix 仅自制剧 | [→ AI 与流媒体排查](#m11-ai-streaming) |
| <strong>速度变慢、晚高峰延迟飙升</strong> | 国际出口拥塞、UDP 被 QoS、单线程窗口瓶颈 | 20:00–23:00 降速、Hysteria 2 晚间断流 | [→ 降速与晚高峰排查](#m12-slow-peak) |
| <strong>电脑与手机同账号表现不一致</strong> | 桌面端端口/插件 vs 移动端后台保活与 VPN 冲突 | 安卓锁屏断网、iOS 多 VPN 描述文件冲突 | [→ 跨平台故障差异](#m13-platform-diff) |
| <strong>分不清本地故障还是机场停服/跑路</strong> | 4G/5G 热点交叉验证、官网连通性与预警核查 | 家宽全红但不知该重装软件还是迁移品牌 | [→ 本地 vs 服务端区分](#m14-local-vs-server) |
| <strong>日志满屏英文报错看不懂</strong> | 拆解 `TLS handshake timeout`、`EOF`、`connection refused` | 定位卡在本地监听、DNS 还是远端握手 | [→ 日志报错对照表](#m15-log-decoder) |
| <strong>确定服务端问题准备提工单或迁移</strong> | 脱敏打包 5 项证据、严禁发密码与完整 Token | 提交客服工单或切往 [品牌替代矩阵](/risk/alternatives/) | [→ 高效工单与备选入口](#m16-ticket-escape) |

---

## 2. 节点连接超时（`Timeout` / `-1`）诊断模块 {#m2-timeout}

单页速查入口：[VPN 连接不上与节点全部超时排查手册](/troubleshooting/connection-timeout/)。

### 现象
在 Clash Verge Rev、v2rayN、Shadowrocket 或 FlClash 中执行延迟测试，大量或全部节点返回 `Timeout`、`0ms` 或 `-1`；浏览器访问网页持续转圈后报 `ERR_CONNECTION_TIMED_OUT`。

### 可能原因
1. <strong>系统时间偏差超过 60–90 秒</strong>：VLESS、VMess、Trojan 及其 TLS 握手校验时间戳，双系统切换或主板时钟漂移会导致服务器直接拒收握手包。
2. <strong>订阅数据陈旧</strong>：后端中转入口 IP 或端口已变更，本地仍缓存旧节点。
3. <strong>测速 URL 被干扰</strong>：部分环境拦截默认 204 探测地址，导致测速误报超时。
4. <strong>本地安全软件拦截</strong>：杀毒软件“HTTPS/SSL 扫描”或防火墙阻断非常规端口加密握手。

### 检查步骤
1. 比对设备右下角时间与标准北京时间，确认日期、年份、时区（`UTC+8`）及误差是否在 30 秒内。
2. 在客户端「配置/订阅」栏核对最后一次成功更新的时间。
3. 跨地区单点测速香港、日本、新加坡、美国各 1 个节点，观察是否跨协议全灭。

### 处理方法
1. <strong>同步系统时间</strong>：
   - <strong>Windows</strong>：「设置 → 时间和语言 → 日期和时间」，开启自动设置并点击「立即同步」（失败可临时改服务器为 `ntp.aliyun.com`）。
   - <strong>macOS</strong>：「系统设置 → 通用 → 日期与时间」，勾选自动设置日期与时间。
   - <strong>Android / iOS</strong>：确认“自动设置日期与时间”已开启。
2. <strong>关闭系统代理后刷新订阅</strong>：先关闭系统代理与 TUN 回到直连，点击更新订阅拉取最新节点 IP 与端口后再重开开关。
3. <strong>加白名单并校准测速地址</strong>：将 `mihomo.exe`、`xray.exe`、`sing-box.exe` 加入杀毒软件排除项并关闭“网页/SSL 扫描”；测速 URL 确认为 `https://www.gstatic.com/generate_204` 或 `http://cp.cloudflare.com/generate_204`。

### 验证结果
对两个以上不同地区节点（如香港与新加坡）测速均返回正常绿色毫秒数值，且浏览器可顺畅加载海外页面。

### 下一步
- 若同步时间并刷新订阅后仍 100% 全红，转入 [第 3 节：所有节点全红处理流程](#m3-all-red)。
- 若订阅刷新步骤本身报错，前往 [第 4 节：订阅链接更新失败](#m4-sub-fetch)。

---

## 3. 所有节点全部不可用 / 全红处理流程 {#m3-all-red}

### 现象
所有地区、协议与分组的节点测速全部呈红色超时，切换全局或规则模式均无法联网，但本机直连国内站点正常。

### 可能原因
1. <strong>套餐到期或流量耗尽</strong>：月度流量归零（注意部分专线含 2x/3x 倍率）后后端直接拒绝鉴权。
2. <strong>设备并发超限或订阅被重置</strong>：共享账号或同时挂多端触发风控，旧订阅 Token 失效。
3. <strong>本地宽带或路由器出口阻断</strong>：光猫、主路由规则或当地运营商临时屏蔽了常见中转入口 IP/端口。
4. <strong>底层核心进程僵死</strong>：前端界面仍在，但底层 `mihomo` / `xray` 进程已卡死。

### 检查步骤
1. 登录服务商官网用户中心，核实“剩余天数”与“已用/总流量”是否正常。
2. 比对官网当前显示的订阅 URL 末尾 Token 与客户端内保存的是否一致。
3. 关闭手机 Wi-Fi，用手机 4G/5G 个人热点共享给电脑测速，验证是否纯本地宽带拦截。
4. 打开任务管理器或活动监视器检查内核进程是否卡死或重复驻留。

### 处理方法
1. <strong>续费或重导入订阅</strong>：充值或重置流量后等待 1–3 分钟同步，随后在客户端<strong>重新更新一次订阅</strong>；若后台重置过 Token，删除旧配置后重新导入新链接。
2. <strong>彻底重启客户端与核心</strong>：右键托盘彻底「退出（Quit）」（不要只点窗口 `×`），清理任务管理器残留内核进程后重开；Clash Verge Rev 可在「设置 → Clash 内核」点击“重启内核”。
3. <strong>热点验证后更换出口环境</strong>：若热点可用而家宽全红，重启光猫与路由器刷新拨号 IP，或优先测试机场提供的专线/不同入口分组节点。

### 验证结果
不同地区节点恢复绿色延迟数值，实时日志不再持续刷出报错，浏览器可连续加载两个以上海外测试页。

### 下一步
- 热点下秒好而家宽全红，前往 [第 14 节：本地网络与服务端故障区分](#m14-local-vs-server)；多网络全挂则前往 [第 16 节：工单与备选切换](#m16-ticket-escape)。

---

## 4. 订阅链接更新失败（`Fetch failed` / 403 / 502） {#m4-sub-fetch}

专项子页参考：[机场订阅导入失败与订阅更新异常排查](/troubleshooting/subscription-errors/)。

### 现象
粘贴订阅导入或点击更新时提示 `Fetch failed`、`403 Forbidden`、`502 Bad Gateway`、`SSL error` 或请求超时，无法获取最新节点。

### 可能原因
1. <strong>订阅域名遭本地 DNS 污染或劫持</strong>：未备案订阅域名在直连环境下无法解析真实 IP 或连接被重置。
2. <strong>`403 Forbidden`</strong>：机场防火墙拦截非标准 `User-Agent`、订阅链接被重置失效、或短时间高频点击更新触发限流。
3. <strong>`502 / 503 / 504`</strong>：请求已到达网关，但后端面板程序重启、维护或数据库过载。
4. <strong>开启了“代理更新”但当前节点已全挂</strong>：死节点套死循环导致更新失败。

### 检查步骤
1. 记下具体报错是网络层失败（`Fetch failed` / `SSL error`）还是 HTTP 状态码（`403` / `502`）。
2. 关闭系统代理，用浏览器无痕窗口直接访问订阅链接，观察能否下载文本或弹出拦截/错误提示。
3. 检查客户端设置中是否勾选了“通过代理更新订阅”及当前 `User-Agent` 伪装设置。

### 处理方法
1. <strong>破解 `Fetch failed` / DNS 污染</strong>：
   - <strong>切手机热点直连更新</strong>：关闭桌面端系统代理，电脑连手机 4G/5G 热点点一次更新。
   - <strong>利用幸存节点更新</strong>：若列表里还有至少 1 个节点可用，先选中它再勾选“通过代理更新订阅”。
   - <strong>离线导入配置文件</strong>：在手机能打开官网时下载 `.yaml` 配置文件传回电脑，直接拖入 Clash Verge Rev 配置列表。
2. <strong>处理 `403` 与 `UA` 拦截</strong>：恢复客户端默认 UA（Clash 类面板通常识别 `clash-verge`、`Mihomo` 等 UA 下发 YAML）；回后台核对最新订阅 URL（确认带对应客户端参数），避免 1 分钟内连点多次。
3. <strong>处理 `502 / 503`</strong>：此为服务端面板异常，切勿频繁重装软件；查看官网公告后等待 15–30 分钟再试。

### 验证结果
订阅卡片右侧刷新后弹出绿色成功提示，节点列表与“已用流量 / 到期时间”进度条同步更新。

### 下一步
- 若拉取成功却显示空列表或格式错乱，进入 [第 5 节：订阅返回空内容或格式解析报错](#m5-sub-format)。<strong>切记勿将个人订阅链接粘入来源不明的在线订阅转换站，以防 Token 被盗刷。</strong>

---

## 5. 订阅返回空内容或格式解析报错 {#m5-sub-format}

### 现象
拉取动作看似成功但节点数量为 `0`，或客户端弹出 `Parse error`、`YAML syntax error`、`invalid json`、`Unsupported scheme` 错误。

### 可能原因
1. <strong>机场属于“仅限专属客户端”品牌，根本不提供通用订阅</strong>：根据 [客户端兼容性查询工具](/tools/compatibility/) 对 32 家品牌的核查，<strong>飞猫云、隐形人、无忧链接（2026 年 10 月起）、Firefly、灵猫网络、SOGO云、闪跃、全球云</strong> 共 8 家不开放第三方通用订阅，仅支持官方自研登录器。把官网地址贴进 Clash 只会抓回 HTML 网页导致解析报错。
2. <strong>三大配置格式错配</strong>：
   - <strong>Clash YAML</strong>（含 `proxies:`、`rules:`）：适配 Clash Verge Rev、FlClash、Stash、OpenClash、Nikki。
   - <strong>节点 URI / Base64</strong>：适配 v2rayNG、v2rayN（传统模式）、Shadowrocket、Streisand。
   - <strong>sing-box JSON</strong>：原生适配官方 sing-box 与 HomeProxy（Hiddify、Karing 外壳可兼容多格式）。
3. <strong>老旧客户端不兼容新协议</strong>：服务商下发 `VLESS-Reality`、`Hysteria 2` 或 `TUIC` 节点，而用户仍用停更的旧版 Clash 或 iOS 上不支持新协议的 Potatso / OneClick，导致节点被静默过滤为空。

### 检查步骤
1. 在 [客户端兼容性工具](/tools/compatibility/) 中核对服务商是否支持导入第三方客户端。
2. 浏览器打开订阅文本查看前 10 行：含 `<html>` 为贴错官网或验证页；含 `proxies:` 为 Clash YAML；纯字母数字串为 Base64；大括号 `outbounds` 为 sing-box JSON。
3. 核查所用客户端是否为活跃维护的最新版内核。

### 处理方法
1. <strong>专属客户端品牌处置</strong>：飞猫云、隐形人、SOGO云等用户请直接卸载第三方壳，前往官网下载专属登录器；若必须使用 Clash 或 OpenWrt 软路由，通过 [品牌替代方案中心](/risk/alternatives/) 选用支持通用订阅的服务。
2. <strong>按内核对号入座</strong>：Clash Verge Rev / FlClash / OpenClash 回后台复制 <strong>Clash YAML 专用订阅</strong>；v2rayNG 复制 <strong>Base64 订阅</strong>；官方 sing-box 复制 <strong>JSON 订阅</strong>（新手亦可选用内置多格式转换的 Hiddify 或 Karing）。
3. <strong>升级客户端版本</strong>：淘汰停更老工具，从 [客户端选型指南](/clients/) 核验官方 GitHub Releases 重新安装新版。

### 验证结果
导入后客户端准确解析出地区分组、规则集与完整节点列表，不再报 `0 nodes` 或语法解析错误。

### 下一步
- 导入正常但客户端无法启动或内核直接退出，前往 [第 6 节：客户端无法启动、闪退或内核异常](#m6-crash-core)。

---

## 6. 客户端无法启动、闪退或内核异常 {#m6-crash-core}

### 现象
双击软件无响应或闪退；macOS 提示“文件已损坏，无法打开”或架构不兼容；客户端内持续提示 `core start failed`、`Mihomo core exited`；OpenWrt 安装 Nikki 失败或无法运行。

### 可能原因
1. <strong>Windows 杀毒软件误杀内核</strong>：Windows Defender、360、火绒等将 `mihomo.exe`、`xray.exe`、`sing-box.exe` 误报隔离，导致外壳丢失引擎。
2. <strong>macOS 芯片架构错配或未公证拦截</strong>：Apple Silicon（M1–M4）错下 `x64` 包（或 Intel Mac 错下 `arm64/aarch64`），以及系统 Gatekeeper 拦截未公证开源软件。
3. <strong>缺少 WebView2 或服务权限</strong>：精简版 Windows 缺少 Edge WebView2 运行时，或未安装服务模式。
4. <strong>OpenWrt 版本/架构硬性不匹配</strong>：<strong>[Nikki](/clients/nikki/) 硬性要求 OpenWrt 24.10 及以上版本</strong>与 `nftables/fw4` 防火墙，在 21.02/23.05 等旧固件强装必报错或无法启动。
5. <strong>非官方篡改版残缺包</strong>：网盘或搜索广告下载的整合包损坏或夹带恶意模块。

### 检查步骤
1. <strong>Windows</strong> 打开「安全中心 → 保护历史记录」，排查是否拦截了内核文件，核对安装目录是否存在核心 `.exe`。
2. <strong>macOS</strong> 点击左上角「关于本机」确认芯片是 Apple Silicon 还是 Intel，对照 `.dmg` 文件名后缀。
3. <strong>OpenWrt</strong> 运行 `cat /etc/openwrt_release` 与 `df -h`，检查版本号（是否 `≥ 24.10`）、剩余空间及包管理器（`opkg` / `apk`）。

### 处理方法
1. <strong>Windows 恢复隔离并加白</strong>：在杀软隔离区还原内核，将安装目录与数据目录加入排除项；界面白屏需安装微软官方 Edge WebView2 Runtime；下载地址务必核对官方 GitHub（见 [桌面端安装教程](/guides/desktop-setup/)）。
2. <strong>macOS 纠正架构与移除隔离属性</strong>：M 系列芯片下载 `aarch64/arm64` 包，Intel 芯片下载 `x64` 包；确认来自官方 GitHub 后在终端运行 `sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"`，或在系统“隐私与安全性”点击仍要打开。
3. <strong>OpenWrt 按固件版本选型</strong>：低于 OpenWrt 24.10 的固件请改用 OpenClash 或 PassWall2，勿强装 Nikki；升级至 24.10+ 后再按匹配架构安装 Nikki。
4. <strong>Android 避开高危仿冒商店版</strong>：[NekoBox for Android](/clients/nekobox/) 官方明确警告 Google Play 同名应用已被第三方控制，如遇闪退或异常广告请立即卸载，仅从 GitHub 原仓库核验或改用 FlClash、v2rayNG、Hiddify、Karing。

### 验证结果
软件正常冷启动且 UI 渲染完整，后台内核状态显示绿灯运行，切换节点不再报 `core exited`。

### 下一步
- 核心运行正常且测速有延迟，但浏览器打不开网页，进入 [第 7 节：节点显示连接成功但浏览器无法打开网页](#m7-connected-no-web)。

---

## 7. 节点显示连接成功但浏览器无法打开网页 {#m7-connected-no-web}

### 现象
节点测速有绿色延迟数字、订阅与开关似乎正常，但浏览器打开 Google、YouTube 或 GitHub 时直接报错 `ERR_PROXY_CONNECTION_FAILED`、`ERR_CONNECTION_RESET` 或一直超时。

### 可能原因
1. <strong>出站模式误切为 `Direct`（直连）</strong>：开启了系统代理，但代理模式留在 `Direct`，流量全走本地宽带直连。
2. <strong>只选了节点却未打开“系统代理”或“TUN”总开关</strong>：客户端尚未接管系统流量。
3. <strong>浏览器代理扩展（如 SwitchyOmega）覆盖</strong>：插件强行把浏览器流量导向了旧客户端端口号（如 `10808` vs `7890`）。
4. <strong>系统网络设置残留 `127.0.0.1` 错误端口或无效 PAC 脚本</strong>：曾安装的软件写死了旧端口配置。
5. <strong>策略组指向 `DIRECT`</strong>：如 `Proxy` 主分组内选中了直连选项而非海外节点。

### 检查步骤
1. 查看客户端确认当前模式为 <strong>Rule（规则）</strong>、主力策略组选中真实节点（非 `DIRECT`）、且「系统代理」开关为开启状态，记下当前混合端口（如 `7890` / `7897` / `10808`）。
2. 打开浏览器<strong>无痕/隐私窗口</strong>（禁用扩展）访问海外网站，若无痕窗口能打开则 100% 是扩展冲突。
3. 打开 Windows「设置 → 网络和 Internet → 代理」核对端口号是否与客户端完全一致。

### 处理方法
1. <strong>还原模式与节点指向</strong>：切回 `Rule` 模式（详见 [规则、TUN 与 DNS 教程](/guides/rules-tun-dns/)），在主力策略组点选刚才测速正常的海外节点。
2. <strong>清理冲突浏览器扩展</strong>：打开 `chrome://extensions/` 或 `edge://extensions/`，停用或卸载 SwitchyOmega、ZeroOmega 及各类第三方免费网页代理插件，让浏览器恢复跟随系统代理。
3. <strong>重置系统代理绑定</strong>：先在客户端关闭“系统代理”，去 Windows「Internet 选项 → 连接 → 局域网设置」取消全部代理与 PAC 勾选并保存，再回客户端重新打开“系统代理”写入干净的 `127.0.0.1:<当前端口>`。
4. <strong>终端与桌面 AI 应用不生效</strong>：若浏览器正常但 `git`、`curl` 或桌面 App 仍无法连接，因其不读系统 HTTP 代理，请按需开启 <strong>TUN 模式</strong>。

### 验证结果
常规浏览器窗口 1–3 秒内打开海外测试页，客户端「连接（Connections）」面板能实时看到对应域名的代理转发日志。

### 下一步
- 若海外网页正常，但国内网站突然变慢或退出客户端后全机断网，立即跳转 [第 8 节：DNS 异常、国内网站变慢或退出客户端后断网](#m8-dns-fakeip)。

---

## 8. DNS 异常、国内网站变慢或退出客户端后断网 {#m8-dns-fakeip}

详细配置与修复示例参考：[DNS 错误、TUN 模式异常与 Fake-IP 冲突修复](/troubleshooting/tun-dns-conflicts/)。

### 现象
1. <strong>退出客户端后全机断网</strong>：关闭软件后 Wi-Fi 显示已连接、QQ 在线，但所有网页打不开；终端 `ping baidu.com` 返回 `198.18.0.x` 虚拟 IP。
2. <strong>开启代理（尤其 TUN 模式）后国内网站极慢、微信图片转圈</strong>。
3. <strong>浏览器提示 `DNS_PROBE_FINISHED_NXDOMAIN` 或 `ERR_NAME_NOT_RESOLVED`</strong>。

### 可能原因
1. <strong>Fake-IP（`198.18.0.0/16`）缓存残留</strong>：软件强杀或异常退出后，浏览器与系统仍缓存着 `198.18.0.x` 虚拟映射 IP，无内核接管时无法通网。
2. <strong>异常退出未还原系统代理</strong>：系统仍向已经关闭的 `127.0.0.1:7890` 端口发包。
3. <strong>DNS 分流策略缺失（`nameserver-policy` 错误）</strong>：开启 TUN 后国内域名被发往海外 DNS 解析，返回海外节点 CDN IP，导致国内流量绕道出国再回国。
4. <strong>浏览器内置“安全 DNS（DoH）”冲突</strong>：浏览器自带加密 DNS 绕过或打架干扰了内核解析。

### 检查步骤
1. 在终端运行 `ping www.baidu.com`：返回 `198.18.x.x` 即为 <strong>Fake-IP 缓存未清</strong>；提示找不到主机或代理无响应多为 <strong>系统代理或网卡 DNS 残留</strong>。
2. 核对系统代理开关是否仍残留 `127.0.0.1`，以及网卡 IPv4 DNS 是否被锁在 `127.0.0.1` 未自动复原。
3. 检查 Chrome/Edge 设置中的“使用安全 DNS”是否开启。

### 处理方法
1. <strong>一键修复退出后断网</strong>：
   - <strong>清系统代理</strong>：Windows 打开「Internet 选项 → 连接 → 局域网设置」取消勾选 `127.0.0.1:7890`；macOS 在「系统设置 → 网络 → 代理」关闭全部网页与 SOCKS 代理。
   - <strong>清 DNS 缓存</strong>：Windows 管理员运行 `ipconfig /flushdns` 并彻底重启浏览器进程；macOS 终端运行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`。
   - <strong>还原网卡 DNS</strong>：网卡属性中将 DNS 恢复为“自动获得 DNS 服务器地址”。
2. <strong>修复开启后国内网站变慢</strong>：
   - 检查 Clash/Mihomo 配置文件，确保配置了正确的 `nameserver-policy` 国内直连 DNS（如 `223.5.5.5`、`119.29.29.29`），将海外 DNS 仅用于境外域名解析；同时关闭浏览器自带“使用安全 DNS”。
   - 若频繁遭遇 Fake-IP 兼容性问题，可在配置中尝试切换为 `redir-host` 模式，或确认未误开 `Global` 全局模式。
3. <strong>规范退出操作</strong>：关机或停用前右键托盘图标选「退出（Quit）」，避免直接结束进程。

### 验证结果
退出客户端后 `ping www.baidu.com` 解析出正常公网 IP（非 `198.18.x.x`），国内网页直连秒开；开启 `Rule` 代理后国内外网站各行其道无卡顿。

### 下一步
- 若开启时即报端口冲突或系统代理反复自动关闭，请看 [第 9 节：系统代理设置冲突与端口占用](#m9-port-conflict)。

---

## 9. 系统代理设置冲突与端口占用 {#m9-port-conflict}

### 现象
启动客户端报错 `bind: address already in use` 或 `access forbidden`；或者开启“系统代理”几秒后开关自动弹回关闭，网页连接反复闪烁断开。

### 可能原因
1. <strong>多客户端并行抢占端口</strong>：同时打开 Clash Verge Rev、v2rayN 或专属客户端，双方争抢 `7890` / `10808` 默认端口。
2. <strong>网游加速器或企业远程 VPN 冲突</strong>：UU/雷神加速器、EasyConnect 等驱动持续改写系统代理与路由表。
3. <strong>Windows Hyper-V / WSL2 动态保留端口占用</strong>：系统把 `7890` 或 `10808` 划入了 `ExcludedPortRange`，导致普通进程无权绑定。
4. <strong>旧版僵尸进程驻留</strong>：上一次软件未完全退出，旧 `mihomo.exe` 仍在后台占着端口。

### 检查步骤
1. <strong>定位占用进程</strong>：
   - Windows CMD：`netstat -ano | findstr :7890` 记下 `PID`，再用 `tasklist | findstr <PID>` 查出程序名。
   - macOS/Linux：`lsof -i :7890`。
2. <strong>查 Windows 保留端口</strong>：若无进程占用仍报权限拒绝，执行 `netsh interface ipv4 show excludedportrange protocol=tcp` 看 `7890` 是否在排除区间内。

### 处理方法
1. <strong>单一代理原则</strong>：退出其他闲置代理软件、浏览器 VPN 扩展及网游加速器；企业办公 VPN 勿与通用代理同时开启。
2. <strong>清理僵尸进程</strong>：在任务管理器结束查到的残留 `mihomo.exe` / `xray.exe` 后重新启动。
3. <strong>更换冷门高位监听端口（最快捷）</strong>：进入客户端设置将混合端口从 `7890`（或 `10808`）改为 `17890` 或 `27890`，保存后重开一次“系统代理”即可绕开软件争抢与 Windows 动态保留端口。

### 验证结果
日志无端口绑定报错，系统代理保持稳固开启不自动跳关，`netstat` / `lsof` 显示当前内核成功监听新端口。

### 下一步
- 需要接管命令行、Docker 或游戏流量而开启 TUN 模式报错时，转入 [第 10 节：TUN 虚拟网卡模式异常](#m10-tun-error)。

---

## 10. TUN 虚拟网卡模式异常 {#m10-tun-error}

### 现象
开启 TUN 模式失败并报错（权限不足、`failed to start TUN`）；或者 TUN 开启后外网正常，但<strong>微信发图转圈、公司内网 OA / NAS 打不开、联机游戏掉线</strong>。

### 可能原因
1. <strong>未安装服务模式（Service Mode）或缺乏管理员权限</strong>：创建虚拟网卡与修改系统路由表需要提权，普通用户运行会直接失败。
2. <strong>虚拟网卡驱动冲突</strong>：Wintun 驱动被杀软拦截，或与 OpenVPN、WireGuard、加速器虚拟网卡冲突。
3. <strong>私有内网段未被路由排除</strong>：TUN 把 `192.168.x.x`、`10.x.x.x` 局域网流量吞入代理隧道，导致无法访问网关或公司内网。
4. <strong>微信等桌面应用被误代理或 DNS 错配</strong>：不读系统代理的国内软件被 TUN 强制接管后规则漏判。

### 检查步骤
1. 查看 Clash Verge Rev「设置 → 服务模式」是否已显示“已安装并运行”。
2. Windows 打开「控制面板 → 网络连接」，开启 TUN 后检查是否成功出现 `Meta` / `Mihomo` / `sing-box` 虚拟网卡。
3. 开启 TUN 下执行 `ping 192.168.1.1`（或内网网关），验证内网是否被隧道劫持。

### 处理方法
1. <strong>修复无法开启 TUN</strong>：
   - <strong>Windows</strong>：安装并启用客户端 <strong>Service Mode（服务模式）</strong>，或以管理员身份启动；驱动异常时彻底退出软件并卸载多余第三方虚拟网卡后重装服务。
   - <strong>macOS</strong>：重开 TUN 时按弹窗完整输入管理员密码授予 Helper 权限。
2. <strong>修复内网断联与微信转圈</strong>：
   - 确保模式保持 <strong>Rule（规则）</strong>，检查 [第 8 节](#m8-dns-fakeip) 中的 `nameserver-policy` 国内直连 DNS 生效，将微信（`WeChat.exe`）与国内常用进程保留在直连规则中。
   - 在 TUN 配置中启用局域网排除网段（`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`）及 `auto-route` / `auto-detect-interface`。
   - <strong>日常最佳实践</strong>：仅用浏览器上网时请关闭 TUN，维持「<strong>Rule + 系统代理</strong>」即可，零干扰网游、网银与公司 OA（参见 [规则、TUN 与 DNS 指南](/guides/rules-tun-dns/)）。

### 验证结果
服务模式正常启动、虚拟网卡就绪，终端可执行 `curl -I https://www.google.com` 返回 `200`，同时微信图片秒发、局域网 `192.168.x.x` 可直连访问。

### 下一步
- 全链路打通后唯独 AI 工具或流媒体报错，转入 [第 11 节：部分特定网站或 AI/流媒体无法访问](#m11-ai-streaming)。

---

## 11. 部分特定网站或 AI / 流媒体无法访问 {#m11-ai-streaming}

### 现象
Google、GitHub 访问正常，唯独特定服务失败：ChatGPT 报 `Unsupported country` 或 `1020`；Claude/Gemini 提示地区不可用；Netflix 仅显示自制剧；TikTok 无网络或风控。

### 可能原因
1. <strong>AI 策略组误留香港节点</strong>：据本站 [ChatGPT / Claude / Gemini 网络环境指南](/services/ai-tools/) 核实，香港在 OpenAI、Claude 与 Gemini 上普遍属受限区域。因香港延迟最低，若策略组设为“自动选择（Auto）”，客户端几乎必选香港，从而触发地区封锁。
2. <strong>机房 IP 被多人高频共用拉黑</strong>：低质量或高共享机房 IP 被流媒体库识别为代理，导致 Netflix 隐藏第三方版权剧集。
3. <strong>分流规则漏域或节点频繁漂移</strong>：鉴权域名与主域名走了不同国家节点（如开了负载均衡 Load-Balance），一分钟内 IP 跨国跳变直接触发风控。
4. <strong>浏览器 Cookie 或手机端 SIM 卡/定位残留</strong>。

### 检查步骤
1. 打开客户端「连接（Connections）」监控，刷新报错页面，核实 `openai.com`、`claude.ai`、`gemini.google.com` 或 `netflix.com` 实际命中的出口节点国家。
2. 用<strong>浏览器无痕窗口</strong>搭配<strong>手动锁定的新加坡/日本/美国节点</strong>交叉测试一次。

### 处理方法
1. <strong>为 AI 规则组单独锁定美/日/新节点</strong>：在「代理」页将 `OpenAI`、`AI` 或 `国外媒体` 分组手动指向 <strong>新加坡、日本或美国</strong> 节点，<strong>切勿使用“自动最低延迟”或“负载均衡”</strong>。
2. <strong>切换原生或标注解锁节点应对流媒体</strong>：在同地区内顺次切换标注支持流媒体的其他编号节点（详见 [线路架构与节点中心](/network/)），每次切换后清理目标站 Cookie 或用无痕窗口重试。
3. <strong>补充完整规则集</strong>：若发现鉴权域名走了 `DIRECT`，更新客户端远程规则集（Rule-Provider）或在规则前把相关域名指派给指定 AI 分组。

### 验证结果
连接日志显示 AI 与流媒体全部域名稳定命中选定的非香港节点，ChatGPT/Gemini 对话正常、Netflix 完整加载版权剧集。

### 下一步
- 地区正常但打开极慢、晚间视频卡成幻灯片，进入 [第 12 节：速度明显变慢与晚高峰延迟飙升](#m12-slow-peak)。

---

## 12. 速度明显变慢与晚高峰延迟飙升 {#m12-slow-peak}

### 现象
白天测速流畅，一到 <strong>20:00–23:00 晚高峰</strong> 延迟暴涨、YouTube 从 4K 跌回 480p，或高带宽光纤下代理下载始终卡在几 Mbps。

### 可能原因
1. <strong>普通公网出口晚高峰拥塞</strong>：缺乏 IEPL/IPLC 专线或优质 BGP 优化的线路在晚间国际出口严重丢包。
2. <strong>运营商对 UDP 协议晚高峰 QoS 限速</strong>：部分地区宽带晚间会对基于 UDP 的 <strong>Hysteria 2、TUIC、WireGuard</strong> 限速或丢包，表现为白天极快、晚上假死。
3. <strong>单线程与多线程测速落差</strong>：测速软件多线程容易虚高，视频加载与单文件下载更受制于节点入口单线程吞吐。
4. <strong>本地弱 Wi-Fi、路由器瓶颈或高频后台测速</strong>：老旧路由跑代理 CPU 满载，或客户端每 60 秒自动全量测速干扰正常连接。

### 检查步骤
1. 用本站 [VPN 速度损耗率计算器](/tools/speed-loss/) 分别录入“断代理直连速度”与“连节点后速度”，量化真实保留率。
2. 对比上午与晚上 21:00 同节点表现，区分全天候硬件瓶颈还是晚高峰拥塞。
3. 在晚高峰分别测试 <strong>TCP 类节点（VLESS-Reality / Trojan / SS）</strong> 与 <strong>UDP 类节点（Hysteria 2 / TUIC）</strong>。

### 处理方法
1. <strong>晚高峰切换 TCP 协议规避 UDP 限速</strong>：若 Hysteria 2 晚间骤降，切往 VLESS-Reality 或 Trojan 节点通常能立竿见影。
2. <strong>避开热门 01 号节点与拥堵地区</strong>：晚间切至冷门编号节点或套餐内标注的 <strong>IEPL / IPLC 专线</strong> 节点（参考 [线路与节点中心](/network/)）。
3. <strong>恢复 `Rule` 并优化本地环境</strong>：取消 `Global` 防止国内下载挤占通道，优先 5G Wi-Fi 或有线网，将客户端自动测速间隔调大至 `600` 秒以上或改为手动。

### 验证结果
使用 [速度损耗计算器](/tools/speed-loss/) 复测保留率明显回升，晚高峰视频稳定维持 `1080p/4K` 码率且无持续缓冲。

### 下一步
- 同个订阅电脑与手机表现截然不同时，查看 [第 13 节：电脑端与手机端常见故障差异](#m13-platform-diff)。

---

## 13. 电脑端（Win/Mac）与手机端（Android/iOS）常见故障差异 {#m13-platform-diff}

桌面端与移动端在<strong>流量接管接口、内存回收与渠道安全</strong>上差异很大，不能用同一套经验硬套：

| 排查维度 | 电脑端（Windows / macOS）典型故障 | 手机端（Android / iOS）典型故障 | 核心处理入口 |
|---|---|---|---|
| <strong>接管机制</strong> | 系统代理端口或 TUN 网卡，易被浏览器插件、杀软、加速器抢端口 | 系统级 VPN API，<strong>同一时刻只能生效一个 VPN 开关</strong> | 电脑查端口/插件；手机删多余 VPN 配置或去广告 VPN |
| <strong>后台保活</strong> | 只要不关闭基本常驻稳定，怕杀软误杀内核 | <strong>Android 极易被国产系统杀后台</strong>；iOS 复杂规则易致扩展进程 OOM 崩溃 | 安卓设电池无限制并锁定后台；iOS 精简超大规则集 |
| <strong>渠道安全</strong> | 搜索引擎广告钓鱼站、Mac 芯片 `x64`/`arm64` 装反 | iOS <strong>严禁系统 iCloud 登录他人共享 ID</strong>；Android 严禁装 Play 商店仿冒 NekoBox | 严格核对 [桌面端教程](/guides/desktop-setup/) 与 [移动端教程](/guides/mobile-setup/) |
| <strong>退网残留</strong> | 强退未还原 `127.0.0.1` 或 Fake-IP 缓存致全机断网 | 关掉 VPN 开关即撤销隧道，极少永久断网 | 电脑清代理并 `flushdns`；手机开关一次飞行模式 |

### 移动端高频故障速修
- <strong>Android 锁屏几分钟断网（现象 → 原因 → 处理 → 验证）</strong>：
  - <strong>现象与原因</strong>：刚连接时一切正常，锁屏放口袋 3–5 分钟后再打开就断网转圈，或者状态栏钥匙图标消失。这是因为国产安卓系统（MIUI/HyperOS、ColorOS、OriginOS、HarmonyOS 等）在息屏后会启用深度省电策略与内存清理机制，强行冻结或杀掉 `v2rayNG` / `FlClash` 的后台代理核心进程。
  - <strong>处理与验证</strong>：长按客户端图标进入「应用信息 → 耗电管理 / 省电策略」，设为“无限制 / 允许后台高耗电”，同时开启“允许自启动”与“关联启动”；接着打开手机多任务切换界面，将代理软件卡片向下拉动或点击右上角“锁定”；最后进入「WLAN 高级设置」确认未勾选“休眠时断开 WLAN”。锁屏静置 15 分钟后解锁，无需重开软件即可直接刷开海外网页，即代表保活生效。
- <strong>iOS Shadowrocket / Stash 自动断开或无法开启</strong>：
  - <strong>现象与原因</strong>：点击顶部开关滑块立刻弹回关闭，或者用着用着自己断开。常见三大原因：第一，系统「设置 → 通用 → VPN 与设备管理」里存在另一个 VPN 工具（公司办公 VPN、学校内网 VPN 或 AdGuard 本地去广告滤网）抢占系统唯一的 `NEPacketTunnelProvider` 通道；第二，开启了“按需连接（On Demand）”却配置了互相矛盾的 Wi-Fi/蜂窝触发规则；第三，导入了包含数万条复杂正则表达式的庞大远程规则集，触发了 iOS 对 Network Extension 扩展进程极严格的内存上限限制（OOM 崩溃重启）。
  - <strong>处理与验证</strong>：删除或停用其他闲置的 VPN 描述文件，暂时关闭“按需连接”开关测试基础连通性；若打开即崩溃，将配置切换回机场默认提供的精简规则集（关闭冗长广告拦截脚本），并在系统弹出提示时重新授权允许添加 VPN 配置。手机右上角或控制中心持续稳定亮起 `VPN` 标识，且在 Wi-Fi 与 5G 切换后能自动恢复重连，即排查完成（分平台完整配置细节见 [安装配置教程中心](/guides/)）。

---

## 14. 本地网络故障与服务端停服 / 维护的科学区分方法 {#m14-local-vs-server}

不要在“宽带出毛病”时去删软件，也不要在“机场停服”时折腾电脑路由。花 2 分钟做完<strong>控制变量交叉验证</strong>即可精准定性：

### 14.1 手机 4G/5G 热点交叉验证法（4 步金标准）
1. <strong>切断干扰</strong>：首先关闭手机自己的 Wi-Fi 开关（切记不要连着同一个家庭 Wi-Fi 开热点，否则热点走的还是家里宽带出口），确保手机右上角显示为纯 4G/5G 移动蜂窝数据网络，再开启个人热点给电脑连上。
2. <strong>同配置对照</strong>：不修改电脑客户端里的任何订阅、端口、规则或节点配置，直接在手机热点的网络环境下点击一次“更新订阅”与“节点延迟测速”。
3. <strong>结论 A（热点正常，家宽全挂）</strong>：说明服务端完全健康、您的电脑客户端配置也完全正确！故障 100% 出在您本地的宽带链路：例如光猫长时间未重启导致的路由缓存老化、家庭路由器开启了“安全防护 / 家长控制 / 广告拦截插件”、公司或校园网防火墙阻断了代理常用高位端口、或者本地宽带运营商临时对特定中转 IP 进行了阻断。此时重启光猫与路由器更换拨号 IP，或改用标准 443 端口节点即可解决。
4. <strong>结论 B（热点与家宽同时全挂）</strong>：这一步已经成功排除了家庭宽带与路由器干扰，故障彻底收敛为<strong>单机本地环境异常（如系统时间差、杀软误杀、格式错配）</strong>或<strong>服务商服务端全线异常</strong>。

### 14.2 跨设备对照与跑路 / 停服预警边界
如果您手里有另一台设备（如手机或平板），可以在纯 5G 蜂窝网络下导入同一份机场订阅进行平行测试：
- <strong>手机端可正常连接，仅电脑端全红</strong>：服务端绝对完好，问题 100% 落在电脑本地环境，请立即回查 [第 2 节时钟同步](#m2-timeout)、[第 6 节杀软隔离](#m6-crash-core)、[第 8 节 DNS 修复](#m8-dns-fakeip) 与 [第 9 节端口占用](#m9-port-conflict)。
- <strong>两台不同系统的设备（且处于不同运营商网络下）全部显示节点不可用</strong>：此时基本可以锁定故障发生在<strong>服务商服务端</strong>（套餐到期或流量耗尽、订阅链接被重置、机场后端机房割接维护、遭受大规模流量攻击、或最坏情况下的停服跑路）。
- <strong>核查停服与跑路信号</strong>：访问您注册时保存的服务商官方发布页、备份域名或公告频道（警惕搜索引擎搜出来的仿冒钓鱼页面）。如果官网与面板连续多日无法访问（长期报 `522` 或域名解析失效）、工单系统无人受理且官方社交群组突然全员禁言或解散，则需高度警惕跑路风险，切勿继续等待或补费，请立即参阅 [风险预警与避坑中心](/risk/) 与 [品牌替代方案矩阵](/risk/alternatives/) 平稳止损迁移。

---

## 15. 如何读懂客户端日志与报错代码 {#m15-log-decoder}

打开客户端「日志（Logs）」面板（级别设为 `info` 或 `warning`），盯住报错行末尾的关键词即可秒懂卡点：

| 日志报错关键词 | 真实含义 | 常见诱因 | 快速处置与跳转 |
|---|---|---|---|
| <strong>`TLS handshake timeout`</strong> | TLS 安全握手超时 | 系统时间偏差 > 60–90 秒；入口 IP 丢包或被防火墙干扰 | 同步系统时间 → 热点测试（[第 2 节](#m2-timeout)） |
| <strong>`EOF` / `unexpected EOF`</strong> | 连接被对方中途掐断 | 流量耗尽/到期；节点过载重启；触发深度包检测阻断 | 查余额更新订阅 → 换其他地区节点（[第 3 节](#m3-all-red)） |
| <strong>`i/o timeout` / `dial tcp ... timeout`</strong> | 底层 TCP 连接超时 | 节点 IP 已变但订阅未更新；宽带/防火墙直接丢包 | 刷新订阅 → 热点隔离排查（[第 2 节](#m2-timeout) & [第 14 节](#m14-local-vs-server)） |
| <strong>`connection refused`（对 `127.0.0.1`）</strong> | 本地连接被拒绝 | 内核被杀软隔离未启动；插件连错了本地端口 | 查杀软隔离区、重启内核、校准端口（[第 6 节](#m6-crash-core) & [第 9 节](#m9-port-conflict)） |
| <strong>`connection refused`（对远端 IP）</strong> | 远端节点端口未监听 | 目标服务器代理后端挂了 | 属单节点宕机，切其他编号节点并报修 |
| <strong>`DNS resolve failed` / `no such host`</strong> | 域名解析失败 | 本地断网；DNS 配置与 `nameserver-policy` 失效 | 核查本机直连与 DNS 设置（[第 8 节](#m8-dns-fakeip)） |
| <strong>`bind: address already in use`</strong> | 本地端口已被占用 | 多代理/加速器并行、僵尸进程或保留端口冲突 | 关冲突软件或改高位端口（[第 9 节](#m9-port-conflict)） |
| <strong>`x509: certificate signed by unknown authority`</strong> | SSL 证书不受信任 | 校园网/酒店未认证劫持、企业监控或杀软 SSL 扫描 | 先过网页认证、关闭杀软 HTTPS 扫描 |
| <strong>`context deadline exceeded`</strong> | 操作在超时前未完成 | 订阅拉取超时或链路半路卡死 | 切热点重拉订阅或换顺畅节点 |

> <strong>规则匹配读法</strong>：日志出现大量 `[DIRECT]` 指向 `openai.com` 说明漏配或切错直连；出现 `[Proxy]` 指向国内网银则说明误开了全局模式。

---

## 16. 何时及如何高效联系服务商工单 / 客服与备选切换入口 {#m16-ticket-escape}

完成自查并确认“时钟正确、本地直连正常、热点与宽带交叉测试均失败”后，请直接提交高质量工单或启用备选服务。

### 16.1 高效工单必附的 5 项证据
1. <strong>账户与套餐状态</strong>：脱敏后的注册邮箱及当前套餐名，注明“已确认未过期且流量充足”。
2. <strong>系统与客户端版本</strong>：如 `Windows 11 + Clash Verge Rev v2.x` 或 `iOS 18 + Shadowrocket`。
3. <strong>交叉网络结论</strong>：写明“在家庭宽带与手机 5G 热点下均复现”。
4. <strong>具体节点与时间点</strong>：列出失败节点全称（如 `新加坡 02`）与故障开始时间。
5. <strong>关键报错日志</strong>：截取含 `TLS handshake timeout`、`EOF`、`403/502` 的 3–5 行日志或脱敏截图。

### 16.2 绝对不可泄露的 4 类高危信息
- <strong>严禁发送完整订阅链接</strong>：末尾 Token 等同流量密码，必须发时请打码至少 8 位或事后立刻去后台“重置订阅”。
- <strong>严禁发送账号登录密码</strong>或支付完整实名流水号。
- <strong>严禁在公开群组暴露个人公网 IP 与路由器后台密码</strong>。
- <strong>警惕私聊主动搭讪的“假客服”</strong>：任何索要订阅 URL 或远程控制电脑的私聊账号均按诈骗处理。

### 16.3 备选切换与止损入口
若服务商持续失联、节点连续数日大面积瘫痪，或纯专属端无法适配您的路由与设备：
- 先查支持范围：[客户端兼容性查询工具](/tools/compatibility/)
- 对比同档位备选：[品牌替代方案矩阵](/risk/alternatives/)（坚持新服务先月付试水，避免首单盲目年付）
- 核对正版下载源：[六大平台客户端选型指南](/clients/)

---

## 17. 故障排查常见问题 FAQ {#m17-faq}

### Q1：为什么昨天还好好的，今天所有节点突然全部显示 `Timeout` 或 `-1`？
全节点同时超时常见四大诱因：本地系统时间偏差超过 60–90 秒导致 TLS 握手被拒、套餐到期或当月流量耗尽、订阅未更新导致节点 IP/端口已变更、本地宽带或路由器触发拦截。请先同步系统时间，关闭系统代理直连更新一次订阅，再用手机 4G/5G 热点交叉验证。

### Q2：节点显示有绿色延迟数字且已连接，为什么浏览器依然打不开网页？
有延迟仅代表能连上节点，不代表浏览器流量走了代理。请核对三项：客户端模式是否误选为 `Direct`（直连）、系统代理或 TUN 开关是否真正开启、浏览器是否安装了 SwitchyOmega 等插件覆盖端口或系统残留了 `127.0.0.1` 死端口。

### Q3：退出 Clash Verge Rev 或其他代理客户端后，整个电脑彻底断网怎么恢复？
这是系统代理未还原或 Fake-IP 缓存残留所致。若 Ping 域名返回 `198.18.0.x` 保留段，先在系统代理设置取消勾选 `127.0.0.1:7890`（macOS 关闭网页与 SOCKS 代理），随后 Windows 管理员运行 `ipconfig /flushdns`（macOS 运行 `sudo dscacheutil -flushcache`）并重启浏览器即可恢复。

### Q4：导入订阅提示 `Fetch failed`、`403`、`502` 或节点列表为空怎么办？
先查 [客户端兼容性工具](/tools/compatibility/)，确认服务商是否属于“仅限专属客户端”品牌（飞猫云、隐形人、SOGO云、Firefly 等不提供第三方订阅）。若支持第三方订阅，403/502 多为面板 UA 拦截、Token 重置或后端维护；`Fetch failed` 多为订阅域名被本地 DNS 污染，可切手机热点或勾选用代理更新订阅。

### Q5：为什么导入订阅时提示 `Parse error` 或 YAML/JSON 格式解析错误？
三大格式不能混用：Clash Verge Rev、FlClash、Stash、OpenClash 原生要求 Clash YAML；v2rayNG 原生读取节点链接或 Base64；官方 sing-box 原生要求 JSON。格式错配会直接报错，请回机场后台复制对应格式，切勿把订阅链接贴入陌生在线转换站以防令牌泄漏。

### Q6：开启 TUN 虚拟网卡模式后国外正常，但微信图片转圈、国内网页变慢甚至内网 OA 断联怎么办？
多为 DNS 分流错配或私有网段未绕过。请检查配置是否启用正确的 `nameserver-policy` 国内直连 DNS（如 `223.5.5.5` 或 `119.29.29.29`），防止国内域名解析出海外 CDN IP；内网与网游断联需在 TUN 路由排除私有网段，或日常改回“Rule + 系统代理”。

### Q7：使用 ChatGPT、Claude 或 Gemini 时一直提示所在地区不可用或报错被封禁怎么办？
绝大多数情况是分流组选中了香港节点。香港在 OpenAI、Claude、Gemini 上普遍属于受限区域。请在代理面板为 AI 规则组单独锁定新加坡、日本或美国节点，不要留在“自动选择（Auto）”，以免最低延迟测速自动切回香港。

### Q8：为什么测速直连跑满百兆，连上代理到了晚上延迟飙升且视频卡顿？
晚高峰（20:00–23:00）降速常由跨境公网出口拥塞、运营商对 UDP 协议（Hysteria 2 / TUIC / WireGuard）实施 QoS 限速以及单线程吞吐受限引起。建议用 [速度损耗计算器](/tools/speed-loss/) 核对保留率，尝试切换至基于 TCP 的 VLESS-Reality 或 Trojan 节点，并避开拥挤热门编号节点。

### Q9：Android 手机锁屏几分钟后代理就自动断开，或者图标还在但网页转圈怎么解决？
这是安卓系统后台省电策略杀掉了代理内核。长按客户端图标进入“应用信息 → 电池/省电策略”，设为“无限制 / 允许后台高耗电与自启动”，并在多任务卡片下拉锁定该应用，防止息屏后核心被系统回收。

### Q10：怎么科学判断是本地网络问题，还是机场服务商停服跑路或全线维护？
使用“手机 4G/5G 热点交叉验证法”。电脑连手机热点（关闭手机 Wi-Fi）测试两个不同地区节点。若热点下秒恢复，说明服务端正常、问题在本地宽带或路由器；若蜂窝网与宽带同时全红且官网长期失联，则需核对公告并及时启用备选方案。

### Q11：向机场客服提交工单时该附带什么信息？哪些内容绝对不能发？
高效工单需附五要素：设备系统与客户端版本、网络环境（如电信宽带与 5G 热点均复现）、具体故障节点与时间、日志里的真实英文报错（如 `TLS handshake timeout` 或 `EOF`）、脱敏后的账户邮箱。绝对不能泄露完整订阅 Token、登录密码或支付流水号。

---

<RelatedArticles
  title="专项故障子页与配套排障工具"
  :items="[
    { title: '节点超时与连接不上专项排查', href: '/troubleshooting/connection-timeout/', desc: '聚焦时钟偏差、套餐到期与端口拦截' },
    { title: '订阅拉取失败与格式异常排查', href: '/troubleshooting/subscription-errors/', desc: '解决 403/502、DNS 污染与格式不匹配' },
    { title: 'TUN、Fake-IP 与 DNS 冲突修复', href: '/troubleshooting/tun-dns-conflicts/', desc: '解决退出断网 198.18.0.x 与国内卡顿' },
    { title: '安装配置教程中心', href: '/guides/', desc: '桌面端、移动端与规则分流标准设置' },
    { title: '客户端兼容性查询工具', href: '/tools/compatibility/', desc: '核查 32 家品牌是否开放第三方通用订阅' },
    { title: 'VPN 速度损耗率计算器', href: '/tools/speed-loss/', desc: '量化对比连接前后的真实速度保留率' }
  ]"
/>
