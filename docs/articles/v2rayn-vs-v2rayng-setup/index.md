---
title: v2rayN（电脑）与 v2rayNG（安卓）导入订阅、核心切换与保活教程（2026）
description: 全面教学经典 Xray/sing-box 多核客户端 v2rayN（Windows/macOS/Linux）与安卓端 v2rayNG 的 GitHub 正版获取、APK 架构选择、订阅更新（含通过代理更新技巧）、分应用代理绕过微信银行及国产 ROM 后台防杀设置。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: client-tutorial
pillar: clients
parentTopic: /clients/desktop/
primaryKeyword: v2rayN与v2rayNG订阅导入教程
secondaryKeywords:
  - v2rayN教程
  - v2rayNG教程
  - 安卓分应用代理
  - Xray与sing-box切换
searchIntent: how_to
relatedBrands:
  - guangsu
  - xiaoming
  - kexin
  - dalaoyun
faq:
  - q: v2rayN 和 v2rayNG 跟 Clash Verge Rev / FlClash 相比，适合什么人群用？
    a: v2rayN（桌面）与 v2rayNG（安卓）是经典开源仓库 2dust 系代表：强项在于“直接读取 Base64 纯节点与单节点分享链接、极简低资源占用、支持在 Xray-core / sing-box / Mihomo 多核心间自由切换”，非常适合习惯自己混用自建节点+机场节点、或者偏好极简清单模式的用户；如果不喜欢自己调路由设置、更看重机场自带可视化测速分组的则通常选 Clash Verge Rev 或 FlClash。
  - q: v2rayNG 下载页面好几个 .apk 后缀的文件，普通手机该下哪一个？
    a: 95% 以上的近六年主流安卓手机（骁龙、天玑、麒麟 64 位芯片）直接下载名字里带有 arm64-v8a 的 APK 安装即可（包体最轻效率高）；非常老旧的 32 位百元机才选 armeabi-v7a；实在不清楚自己手机型号直接下载标注 universal（全架构通用包）版本稳妥装上就行。务必认准 GitHub 2dust/v2rayNG 官方仓库！
  - q: 点击“更新全部订阅”总是失败或连接超时，怎么利用客户端自带的“通过代理更新”破局？
    a: 机场订阅域名偶尔会被本地宽带屏蔽，直连拉不下来新配置。如果在点击“不通过代理更新”失败时，您手里老配置里还有哪怕 1 个节点能连通海外：先连上那个可用节点并开启客户端代理，随后点击顶部菜单「更新全部订阅（通过代理）」就能借道正常更新！若一个可用节点都没有，用手机开流量热点直连更新一次最快。
  - q: 安卓手机使用 v2rayNG 时微信总是转圈、手机一锁屏就断网，怎么一劳永逸修复？
    a: 在 Android 端做好两项必配设置即可：① 进入 v2rayNG 设置打开「分应用代理」并勾选「绕过模式」，把微信、QQ、支付宝、淘宝、手机银行及国内音视频 app 勾选进绕过名单，让它们完全走手机直连网络；② 到手机系统设置 → 应用管理/电池中，将 v2rayNG 设为“无限制/允许后台自启动高耗电”，并在多任务下拉卡片点击小锁图标锁定防清理。
---

# v2rayN（电脑）与 v2rayNG（安卓）导入订阅、核心切换与保活教程

<strong>核心结论（Answer-First）</strong>：由开源作者 `2dust` 维护的桌面端 <strong>[v2rayN](/clients/v2rayn/)</strong> 与安卓端 <strong>[v2rayNG](/clients/v2rayng/)</strong> 是经过数年验证、资源占用极其轻量且免任何商业捆绑的常青主力工具。在现代机场环境下用好它们的五大关键动作是：<strong>① 仅从 GitHub `2dust` 官方仓库获取完整核心压缩包（桌面首选 `With-Core` 全含包）或 `arm64-v8a` 安卓 APK（远离第三方下载站与 Play 版 NekoBox 陷阱）；② 复制“通用/Base64/V2Ray”订阅链接而非错用其他专有格式；③ 路由选择「绕过大陆 (Bypass mainland)」防国内绕路；④ 电脑按需在底部栏切「系统代理 / 启用 Tun」，安卓务必设置「分应用绕过国内 App + 系统电池白名单锁后台」；⑤ 订阅被墙更新失败时善用「通过代理更新订阅」。</strong>

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['第三方代理客户端.txt', 'data/clients.json', 'GitHub 2dust 官方仓库公开架构', 'guides/mobile-setup']"
  :limitations="[
    'v2rayN 同时支持 Xray-core、sing-box 与 Mihomo 核心调度；如果直接导入纯 Clash YAML 配置文件会由对应内核处理，但经典流程主打 Base64 通用节点订阅组',
    '所有开源软件不含机场节点，不可用于仅限专属端品牌（如飞猫云、隐形人、无忧链接2026-10起）'
  ]"
/>

---

## 一、官方来源下载防坑与格式识别前提

1. <strong>电脑端 v2rayN（`github.com/2dust/v2rayN`）选包准则</strong>：
   - <strong>Windows 用户</strong>：进入 Releases 后千万别只下那个几兆的不含内核精简包（打开后会缺少 Xray/sing-box 跑不起来）！认准文件名里带 <strong>`v2rayN-windows-64-With-Core.zip`</strong>（或 `-SelfContained` 全依赖完整版，如果电脑未装 `.NET Desktop Runtime` 建议直接选带全依赖的版本），解压到<strong>不含中文与空格路径的文件夹</strong>（例如 `D:\Tools\v2rayN`）中。切忌直接在压缩包预览窗口里双击 `v2rayN.exe`，否则配置与核心文件全在临时目录里无法持久化；解压后记得将此目录加入 Windows Defender 排除列表防止核心被误删。
   - <strong>macOS / Linux 用户</strong>：新版 v2rayN 已全面支持跨平台（Avalonia UI），macOS 请同样遵循 M1–M4 选 `arm64`、Intel 选 `x64`。首次在 macOS 启动如遇到未签名拦截，同样通过「系统设置 → 隐私与安全性」点击仍要打开放行。
2. <strong>安卓端 v2rayNG（`github.com/2dust/v2rayNG`）选包准则</strong>：
   - 主流近六年安卓机直接挑 <strong>`arm64-v8a.apk`</strong>；不清楚自己处理器规格选通用大包 <strong>`universal.apk`</strong>。
   - 再次提醒：如果在商店搜到同名 <strong>NekoBox</strong> 切忌安装，原仓库作者已明文预警商店版本已被第三方接管！选 `2dust/v2rayNG` 或 [FlClash](/clients/flclash/) 安全系数高得多。
3. <strong>检查支持品牌名单</strong>：支持通用/Base64 订阅导入的代表品牌有 [光速云](/brands/guangsu/)、[梯子云](/brands/tiziyun/)、[小明Cloud](/brands/xiaoming/)、[一翻云](/brands/yifan/)、[可信云](/brands/kexin/)、[大佬云](/brands/dalaoyun/)、[极连云](/brands/jilian/) 等；如发现机场后台只给 Clash 一条路也可选 `Clash/FlClash` 或直接用 `v2rayN` 新版配置导入模式。

---

## 二、电脑端 v2rayN：导入订阅、多核心切换与双模式教程

### 1. 校准时间与拉取订阅
1. <strong>校准系统时间</strong>：在 Windows「调整日期和时间」点立即同步（时间误差绝对不能超 60 秒，否则现代 TLS / Reality 节点会大面积握手超时）。
2. <strong>添加并拉取订阅</strong>：
   - 打开 v2rayN → 点击顶部菜单栏 <strong>`订阅分组` → `订阅分组设置`</strong> → 点击「添加」；
   - 在 `备注` 填写该机场名称，在 `可选地址(Url)` 粘贴后台复制的 <strong>通用订阅 / V2Ray 订阅链接</strong> → 点击确定关闭设置窗；
   - 回到主界面点击顶部 <strong>`订阅分组` → `更新全部订阅（不通过代理）`</strong>；
   - <strong>更新破局技巧</strong>：如果本地宽带挡住了机场订阅域名报 `Fetch failed` 或返回空，而旧节点里还留着哪怕一条可用，先连接那条可用节点再点击 <strong>`更新全部订阅（通过代理）`</strong>，或者临时连手机 5G 热点更新一遍即好。

### 2. 配置路由预设、Geo 数据库与多核心调度
1. <strong>选定路由模式并理解三档差异</strong>：
   - 主界面底部状态栏找到 <strong>`路由`</strong> 下拉框，务必选为 <strong>`绕过大陆 (Bypass mainland)`</strong> 或 `黑名单` 预设。两者的思路互补：`绕过大陆` 让国内 IP 与常见国内域名直接连本地宽带，其余未知与海外请求走代理，适合日常绝大多数上网场景；`黑名单` 则默认全部直连，只让明确列入名单的海外站点走节点，适合极少访问海外、担心冷门国内小站绕路的办公电脑；切记绝不要长期选 `全局`，防止国内软件全部走节点烧流量。
   - 如果发现已经选了绕过大陆，百度、淘宝或公司 OA 却仍然走节点流量或打开极慢，点顶部菜单「检查更新 → 更新 GeoFiles」补齐最新的 `geosite.dat` 与 `geoip.dat` 分流规则库；如果有个别内网域名依然误走代理，可在「设置 → 路由设置」的自定义规则里将其显式加入 `direct` 分组并上移优先级。
2. <strong>真连接测速与核心选择</strong>：
   - 按快捷键 `Ctrl + A` 全选节点后按 `Ctrl + R` 执行 <strong>「测试服务器真连接延迟」</strong>（通过节点真实发起一次轻量 HTTP 握手测试，比只测服务器主机通断的 ICMP Ping 准确得多），挑选出返回正常绿色毫秒数的地区节点（如新加坡、美国、香港），按回车设其为活动服务器（选中框变蓝）。若整批全呈超时状态，先排查系统时间与本地端口冲突。
   - <strong>多核心切换逻辑</strong>：在「设置 → 参数设置 → Core 类型设置」里，可以看到 `v2rayN` 支持把不同协议交由 `Xray` 或 `sing-box` 内核分别处理。日常绝大多数 VLESS/VMess/Trojan 节点使用默认内核调度即可；若某些 Hysteria2 / Tuic / WireGuard 新节点无法启动，核对您下载的包体 `bin` 目录下是否包含对应的 `sing-box` 核心文件，或者在节点编辑界面将该条配置的 `Core 类型` 显式切换为 `sing-box` 再试。如果导入的是 `Clash YAML` 文件，也可在导入配置后确认由对应兼容内核接管运行。

### 3. 启动上网（系统代理 vs 启用 Tun）与异常恢复
- <strong>仅电脑浏览器访问海外（系统代理）</strong>：在最底部状态栏找到 `系统代理` 下拉切换为 <strong>`自动配置系统代理`</strong>（底部右下角任务栏图标变红即为开启）。v2rayN 默认本地 SOCKS 监听端口通常为 `10808`（HTTP 端口 `10809`），如电脑同时开了其他占用该端口的工具，可在「设置 → 参数设置 → 基础设置」更换本地监听端口。
- <strong>需要用终端 Git、Docker、Python 或桌面 AI 客户端（启用 Tun）</strong>：在底部状态栏开启 <strong>`启用 Tun`</strong> 开关。注意：v2rayN 的 Tun 模式底层依赖 `sing-box` 内核接管虚拟网卡流量，因此首次开启会触发 Windows 管理员权限弹窗请求（或需以管理员身份启动 `v2rayN`）；开 Tun 前务必关闭系统里其他网游加速器或公司 VPN，以防抢网卡全断网。
- <strong>强退后电脑断网应急恢复</strong>：如果在开着「自动配置系统代理」时直接用任务管理器强杀了 `v2rayN.exe` 或电脑异常关机，Windows 注册表里的 `127.0.0.1:10809` 代理地址不会自动清空，会导致重启后打不开任何网页。重新打开 v2rayN 并在底部切换一次「清除系统代理」，或去 Windows「设置 → 网络和 Internet → 代理」把“使用代理服务器”关闭即可秒恢复。

---

## 三、安卓端 v2rayNG：导入、必做的分应用绕过与防杀后台保活

### 1. 导入订阅与选节点连网
- 点开 v2rayNG 左上角三横杠菜单 →「订阅分组设置」→ 右上角 <strong>`+`</strong> 输入备注并粘贴通用订阅链接保存；
- 返回主页点击右上角三点菜单 → 点击 <strong>`更新订阅`</strong>（如直连拉不下来，在有可用节点时同样可利用「通过代理更新」或开关飞行模式换移动基站重试）；
- 点击右上角三点 → <strong>`测试全部配置真连接`</strong> → 避开超时与香港 AI 限制，点选一条低延迟可用节点，点击底栏圆形图标允许创建系统 VPN 隧道即可连通。

### 2. 必改 1：开启分应用代理（解决微信转圈与银行 App 报错）
- 点开左上角菜单 → <strong>`设置`</strong> → 找到 <strong>`分应用代理`</strong> 开关打开，同时勾选上方的 <strong>`绕过模式`</strong>；
- 在下方加载出的全机 App 列表里，把 <strong>微信、企业微信、QQ、支付宝、淘宝、抖音、B站、高德地图以及所有手机银行和国内办公 App</strong> 全部打勾！打勾后代表这些国内软件彻底不经过 v2rayNG，微信图片秒发、手机银行永不报警。
- <strong>注意系统 VPN 互斥</strong>：Android 系统同一时刻只允许一个应用持有 `VpnService` 隧道。如果您在使用 v2rayNG 期间又打开了某款手机清理加速 VPN、广告拦截 VPN 或企业办公 VPN，系统会立刻顶掉 v2rayNG 的连接导致海外网页中断，排查时先确认状态栏里没有其他带钥匙图标的应用在抢占通道。

### 3. 必改 2：检查路由预设与本地 DNS（避开解析阻塞）
- 在 v2rayNG「设置 → 路由模式」中确认处于 <strong>`绕过局域网及大陆地址`</strong>，确保国内 IP 与常用域名直接走移动基站或家用路由器；
- 尽量保持客户端「设置」中的默认 DNS 配置，避免在手机系统「设置 → 更多连接 → 私人 DNS（Private DNS）」里填入无法直连或被干扰的境外 DoT 域名，否则会导致连接 VPN 前后或切换网络瞬间域名解析卡死。切换机场节点后若海外页面短暂打不开，可点击底部连接按钮先断开再重连一次刷新路由和 DNS 缓存。

### 4. 必改 3：国产安卓 ROM 防止锁屏 3 分钟就掉线杀后台
- <strong>保留前台常驻通知</strong>：在 Android 13 及以上系统中，首次打开 v2rayNG 请允许发送通知，不要在系统通知管理里把它的通知彻底静音隐藏；保持 VPN 前台服务通知栏常驻能显著降低系统在 Doze 省电机制下回收后台隧道的概率。
- <strong>小米 / Redmi (HyperOS / MIUI)</strong>：长按桌面上 v2rayNG 图标 → 应用信息 → 省电策略选 <strong>「无限制」</strong> → 允许「自启动」；再进多任务界面长按卡片点小锁锁住。
- <strong>华为 / 荣耀 (HarmonyOS / MagicOS)</strong>：系统「设置 → 应用和服务 → 应用启动管理」→ 找到 v2rayNG 关掉「自动管理」→ 手动全开「允许自启动、关联启动、后台活动」。
- <strong>OPPO / 一加 / vivo</strong>：应用耗电管理中设为「允许完全后台行为 / 允许高耗电」并在近期任务卡片上锁；若开启了系统级“睡眠待机优化”或“夜间极致省电”，也需将其移出休眠名单。

---

## 四、常见问题（FAQ）

### 1. v2rayN 和 v2rayNG 跟 Clash Verge Rev / FlClash 相比，适合什么人群用？
`v2rayN/v2rayNG` 主打多核心兼容与经典节点清单式管理，极轻且适合自建 VPS 与机场订阅混用；若更偏爱开箱即用的精细分组可视化图标、多规则自动覆盖，可选 `Clash Verge Rev` 或 `FlClash`。

### 2. v2rayNG 下载页面好几个 .apk 后缀的文件，普通手机该下哪一个？
目前主流 64 位安卓手机全选 `arm64-v8a.apk`；仅极古老机器用 `armeabi-v7a`；懒得分辨直接安装通用的 `universal.apk`（需认准 `2dust/v2rayNG` 正版仓库）。

### 3. 点击“更新全部订阅”总是失败或连接超时，怎么利用客户端自带的“通过代理更新”破局？
如果旧列表尚存可用节点，先连上那条节点，再去点击「更新全部订阅（通过代理）」即可绕开本地 DNS 污染；若所有节点全挂，用手机移动流量热点直连更新一次最稳。

### 4. 安卓手机使用 v2rayNG 时微信总是转圈、手机一锁屏就断网，怎么一劳永逸修复？
在软件内开启「分应用代理 + 绕过模式」把微信与国内应用设为完全直连；同时在系统电池/应用管理把软件设为允许完全后台行为与无限制省电并多任务锁定。

<RelatedArticles
  title="多客户端生态对比与排障扩展"
  :items="[
    { title: 'Clash Verge Rev vs v2rayN 对比', href: '/compare/clients/clash-verge-rev-vs-v2rayn/', tag: '选型比对', desc: '看清 Mihomo GUI 与多核客户端各适合谁' },
    { title: 'v2rayN 详细参数档案', href: '/clients/v2rayn/', tag: '桌面档案', desc: '仓库源、支持协议与平台特征完整库' },
    { title: 'v2rayNG 详细参数档案', href: '/clients/v2rayng/', tag: '移动档案', desc: '安卓 Xray 客户端权威规格与风险提示' },
    { title: '所有机场节点突然全部超时怎么办', href: '/articles/all-nodes-timeout-checklist/', tag: '故障急救', desc: '时间校准与端口抢占三分钟排错流' }
  ]"
/>
