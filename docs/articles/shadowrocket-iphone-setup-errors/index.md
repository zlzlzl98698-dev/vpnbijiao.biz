---
title: Shadowrocket（小火箭）添加订阅、规则设置与连不上排查全指南（2026）
description: 完整教学 iPhone/iPad 安全获取外区 Shadowrocket（绝不登录他人设置 iCloud 防锁机）、Base64/一键导入步骤、全局路由保持 Config 分流、按需连接防掉线，以及连不上/开关瞬间弹回修复与免费开源替代端推荐。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: client-tutorial
pillar: guides
parentTopic: /guides/mobile-setup/
primaryKeyword: Shadowrocket小火箭添加订阅与连不上解决
secondaryKeywords:
  - iPhone小火箭配置
  - 外区App Store防锁机
  - Shadowrocket开关弹回
  - 小火箭按需连接
searchIntent: how_to
relatedBrands:
  - guangsu
  - tiziyun
  - weitu
  - xingdaomeng
faq:
  - q: 我在网上找了个外区共享 Apple ID 准备下载 Shadowrocket，该怎么登录才不会被远程锁死手机？
    a: 务必死守一条苹果安全铁律：绝对不要打开灰色齿轮「系统设置」去退出自己或登录他人的共享 Apple ID（系统设置里管的是整机 iCloud 与查找锁权，恶意开启丢失模式会让手机直接变砖）！只能点击桌面的蓝色「App Store」图标退出登录，下完软件后马上切回自己国区账号。且为了长期能无缝更新软件不被密码验证卡住，强烈建议用自己邮箱注册一个独立美区账号并用正规礼品卡自己购买（约 $2.99）。
  - q: Shadowrocket 导入机场订阅后，首页的“全局路由（Global Routing）”应该选配置（Config）还是代理（Proxy）？
    a: 日常 95% 以上时间必须选择「配置（Config）」！Config 就等于桌面端的 Rule 规则分流，能让微信、支付宝、抖音与国内网银直接走本地手机卡流量，只让海外应用走节点；如果长期选成「代理（Proxy）」，所有国内 app 全都绕到海外绕大圈，既浪费机场流量又让国内扫码和银行卡验证变得极慢甚至报警。
  - q: 为什么在 iPhone 上刚买好小火箭，打开连接开关的一瞬间开关直接又自己弹回关闭了？
    a: 常见三个原因：① 系统同时保留着其他旧 VPN 或旧机场软件冲突残留描述文件（前往 iPhone「设置 → 通用 → VPN与设备管理 → VPN」清理删除其他多余 VPN 配置重开即可）；② 导入的是未经转换的错误格式导致规则解析失败；③ 手机自身网络（例如连着屏蔽 VPN 的校园 Wi-Fi）拦截或节点已过期。
  - q: 如果我手里没有外区银行卡充值买 Shadowrocket，iOS 上有没有正版免费还能导入订阅的平替客户端？
    a: 有的！在海外区（如美区/港区）App Store 里，Streisand、Hiddify、Karing 与 Clash Mi 均提供免费下载安装（需要确认您的机场本身开放支持通用第三方订阅链接导出，而不是像飞猫云/隐形人那种仅限专属登录客户端）。
---

# Shadowrocket（小火箭）添加订阅、规则设置与连不上排查全指南

<strong>核心结论（Answer-First）</strong>：在 iPhone / iPad 上把 <strong>Shadowrocket（俗称小火箭）</strong> 从下载到用稳，全部避坑关键就浓缩在这四步里：<strong>① 获取软件严禁登录系统设置 iCloud（只在蓝色 App Store 临时切换独立外区账号购买下载，下载完立刻切回自己国区）；② 先确认目标机场支持开放通用订阅（飞猫云、隐形人、SOGO云、Firefly/无忧/灵猫 2026-10起均不可导入）；③ 复制节点/Base64 订阅导入后，务必把首页「全局路由」设在 `配置（Config）` 而非全局代理，同时开启「按需连接」防止切 Wi-Fi/5G 频繁掉线；④ 遇到开关瞬间弹回或全红超时，按“删多余 VPN 描述文件 → 核对日期时间 → 关 Wi-Fi 测 5G 流量”三连迅速修复。</strong>

<SourceNote
  status="verified"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['第三方代理客户端.txt', 'data/clients.json', 'data/compatibility.json', 'guides/mobile-setup']"
  :limitations="[
    'Shadowrocket 为闭源付费工具（参考外区价格约 $2.99），本身不含任何节点，需搭配支持第三方订阅的服务使用',
    '若老旧 iPhone 系统版本过低，可能无法支持最新版本 Shadowrocket 中包含的最新协议套件，请以商店兼容性提示为准'
  ]"
/>

---

## 一、下载前第一生命线：外区 Apple ID 防锁机安全规范

因为中国大陆区 App Store 未上架代理客户端，iOS 用户需要借助美区、港区、台区或日区等外区 Apple ID 获取软件。<strong>这一步每年都会导致大量新手手机被敲诈勒索或锁成砖头，请务必逐字核对操作区域：</strong>

1. <strong>绝对禁止操作</strong>：<strong>绝不打开灰色齿轮「设置」图标</strong>，更绝不能在设置顶部进入 Apple ID 页面退出您的私人账号然后登进淘宝/群里找来的陌生共享账号！系统设置里的 Apple ID 控制着 `iCloud 通讯录/相册同步` 与 `查找我的 iPhone 远程锁死` 权。坏人只要后台触发“丢失模式”或打开双重认证改掉密码，你的整台几千块手机当场彻底无法激活！
2. <strong>唯一安全下载路径</strong>：
   - 打开桌面的蓝色 <strong>`App Store`</strong> 图标 → 点击右上角个人头像 → 一口气拉到页面最底部点「退出登录」；
   - 滑到最上方输入您自己注册的独立美区账号登录（非常推荐用自己空闲邮箱申请一个纯属个人掌控的外区 ID，并通过正规电商/官方渠道买面额 `$5` 左右的美区礼品卡自行充值购买，花费不高但一劳永逸无后续密码验证烦扰）；
   - 搜索 <strong>`Shadowrocket`</strong>（核对开发商为 `Shadow Launch Technology Limited`，千万别错下几十块人民币的高仿同名垃圾广告软件！）下载安装；
   - <strong>下载完成后立刻回蓝色 App Store 底部退出外区，重新登回你自己的国区 Apple ID</strong>。

> <strong>无外区支付方式怎么办？</strong> 如果暂时无法充值美区礼品卡购买小火箭，用同一个自己注册的外区免费 ID 直接在 App Store 免费下载正版的 <strong>[Streisand](/clients/streisand/)</strong>、<strong>[Hiddify](/clients/hiddify/)</strong> 或 <strong>[Karing](/clients/karing/)</strong>（若习惯 Clash YAML 则可付费选 [Stash](/clients/stash/)），同样完美兼容主流通用订阅。

---

## 二、四步安全添加订阅与核心防坑设置

1. <strong>核对兼容列表并复制订阅</strong>：
   确认您的机场属于开放第三方通用订阅阵营（如 [光速云](/brands/guangsu/)、[梯子云](/brands/tiziyun/)、[一翻云](/brands/yifan/)、[唯兔云](/brands/weitu/)、[星岛梦](/brands/xingdaomeng/) 等）。用 iPhone 自带 Safari 浏览器登录机场用户后台：
   - 如果页面提供「一键导入 Shadowrocket」按钮且能直接唤起小火箭，允许跳转即自动添加完成；
   - 如果一键导入没反应（某些第三方浏览器如微信内置浏览器会拦截应用唤起），复制链接改用系统 Safari 打开，或直接点击「复制通用订阅地址 / Base64 订阅地址」。
2. <strong>手动粘贴订阅（Type 别选错）</strong>：
   打开 Shadowrocket → 点击右上角 <strong>`+`</strong> 号 → 第一行「类型」确认选择 <strong>`Subscribe`</strong>（不要选成 Shadowsocks/VLESS 等单节点类型）→ 在 `URL` 输入框长按粘贴刚刚复制的订阅链接，备注填入机场简称 → 点右上角「保存」。
   - 如果您同时使用两家机场作为主备线路，建议各自填入清晰备注并折叠节点组；旧机场停用后及时在主页左滑删除对应订阅，避免测速或自动重连时误选到已失效的过期节点。
3. <strong>立刻修改「全局路由」为 `配置（Config）`</strong>：
   回到 Shadowrocket 主页，找到中央的「全局路由」行，点进去确认打勾在 <strong>`配置（Config）`</strong> 上（如果选了“代理”，您的微信、淘宝、支付宝、打车与银行 App 都会绕出国变卡并狂烧付费流量；若选了“直连”，则所有海外请求都不经过节点）。
4. <strong>打开自动更新订阅与「按需连接」防止切换网络掉线</strong>：
   - 点击底部菜单「设置 → 订阅」，开启「打开时更新」与「自动后台更新」，保证节点后台换端口时随时同步；
   - 点击底部「设置 → 按需连接（On Demand）」，把自动保持规则打开：这样每次您从家里的 Wi-Fi 跨出大门自动转成手机 5G 时，系统 VPN 通道会自动无缝续上而不必手动切回 App 点重连；
   - <strong>测速方式与首次授权提醒</strong>：初次在首页点击顶部连接开关时，iOS 系统会弹窗提示“Shadowrocket 想添加 VPN 配置”，必须点击「允许」并验证面容/密码；此外在首页点击「连通性测试」时，建议优先看基于真实代理握手返回的延迟数字（而非仅看单纯的 TCP 端口连通），遇到返回 `Timeout` 的节点直接跳过不要硬选。
   - <strong>AI 用户别忘了分节点</strong>：如果用 iPhone 刷官方 ChatGPT / Claude / Gemini App，别连在香港节点上（实测多败），点选节点列表里的新加坡或美国节点使用（详查 [ChatGPT 与 Claude 故障排查](/articles/chatgpt-region-not-supported-fix/)）。

---

## 三、进阶设置：锁屏保活、DNS 缓存清理与本地规则避坑

很多用户在刚导入时能正常上网，但用了一两天后会碰到“息屏后断网”“Wi-Fi 切 5G 卡住”或“明明换了美国节点地区还是报错”，这通常与下面三处细节有关：

1. <strong>防止 iOS 后台冻结与锁屏断流</strong>：
   - 确认顶部「设置 → 按需连接」已启用且包含 Wi-Fi 与蜂窝网络触发条件；
   - 尽量不要长期开着 iPhone 系统的「低电量模式」，低电量模式会激进压缩后台 Network Extension（网络扩展进程）的活动配额，导致锁屏十几分钟后虽然顶部还挂着 `VPN` 标志，实际隧道心跳已经休眠；
   - 在机场节点很多时，避免频繁在后台触发全量并发测速，挑选 1 至 2 个日常主用节点固定使用更稳。
2. <strong>警惕 iCloud 专用代理与本地 DNS 缓存污染</strong>：
   - 如果您订阅了 iCloud+ 并开启了系统自带的「专用代理（Private Relay）」，在部分网络环境下它会与 Shadowrocket 的本地 DNS 接管互相干扰；排查网页异常时，建议先到 iOS「设置 → Apple ID → iCloud → 专用代理」将其暂时关闭再测；
   - 当你在小火箭里刚刚从香港节点切去美国节点、或者更新了新规则配置，如果某几个海外网站或 App 依然显示之前的错误地区或打不开，往往是系统层面还保留着旧的 DNS 解析缓存。此时先关掉小火箭主开关，下拉控制中心打开手机「飞行模式」等待 5 秒再关闭，重新打开小火箭连接即可刷新底层网络栈与 DNS 缓存。
3. <strong>本地分流与 HTTPS 解密（MITM）安全提醒</strong>：
   - 新手切勿随意从陌生网盘、群聊导入来历不明的“一键去广告/万能解锁”远程 `.conf` 配置文件，更不要轻易在「配置 → 编辑配置 → HTTPS 解密（MITM）」中导入或信任陌生第三方提供的根证书（这相当于允许配置文件规则审视解密后的流量，不仅存在隐私隐患，还容易引起网银/支付类 App 的证书校验报错直接闪退）；
   - 如果平时只是发现某个国内办公网站被错分流走了代理、或者某个小众海外工具站没进规则，推荐点开底部「配置」页当前使用的配置右侧叹号/详情，进入「规则」里手动添加单条 `DOMAIN-SUFFIX` 规则指向 `DIRECT` 或 `PROXY`，比整套替换陌生配置安全得多。

---

## 四、Shadowrocket 连不上、全部超时与开关瞬间弹回排查

遇到连上没反应或小开关点完自己往回弹，不要瞎删软件，按下面四步定位：

| 具体故障现象 | 90% 最常见根本原因 | 立刻执行的精准修复办法 |
| :--- | :--- | :--- |
| <strong>现象 1：一点顶部连接开关，瞬间自己弹回关闭</strong> | 1. 手机以前装过另一款 VPN/加速软件留着冲突描述文件；2. 配置文件内含有不兼容语法规则 | 打开 iOS「设置 → 通用 → VPN 与设备管理 → VPN」，把里面多余没用的旧 VPN 配置条目点开删除，只保留正在用的 Shadowrocket 再点开启；若仍弹回，切回默认 `default.conf` 测试是否外部配置损坏 |
| <strong>现象 2：节点连通开关蓝了，全部网站依然打不开或延迟全红超时</strong> | 1. 手机系统时间未设为自动且偏慢；2. 订阅太久没点更新、套餐流量用完；3. 家里路由器/校园网拦截 | 确认 iOS「设置 → 通用 → 日期与时间」开启“自动设置”；先切到手机 4G/5G 移动数据关掉 Wi-Fi 左滑订阅点一下更新订阅并测延迟；若 5G 秒通而家里 Wi-Fi 不行，见 [Wi-Fi 连不上流量正常排查](/articles/wifi-ok-or-blocked-vs-cellular/) |
| <strong>现象 3：添加订阅 URL 后保存，列表里一个节点都没有（空白）</strong> | 1. 把 Clash YAML 专用链接或首页登录网址贴进了 Subscribe；2. 订阅域被本地运营商 DNS 污染导致拉取失败 | 回到后台核实复制的是“通用/Shadowrocket 订阅”，或关 Wi-Fi 用 5G 流量重新左滑「更新」一次，详查 [订阅返回 200 为空排查](/articles/subscription-200-empty-fix/) |
| <strong>现象 4：点开软件系统总是弹窗要求“再次验证外区 Apple ID 密码”</strong> | 当年用他人的“淘宝/网上公用共享号”下载，对方改密触发验证锁 | 立即彻底卸载这个共享号下载的包，改用自己注册的美区账号正版购买或换装免费的 Streisand / Hiddify |

---

## 五、常见问题（FAQ）

### 1. 我在网上找了个外区共享 Apple ID 准备下载 Shadowrocket，该怎么登录才不会被远程锁死手机？
严禁在系统灰色齿轮「设置」里登录他人的 iCloud！只能打开桌面蓝色「App Store」临时退出并登录外区账号下载，完成后第一时间切换回自己日常的国区账号。

### 2. Shadowrocket 导入机场订阅后，首页的“全局路由（Global Routing）”应该选配置（Config）还是代理（Proxy）？
日常务必选「配置（Config）」，让系统按照预设分流规则自动区分国内直连与海外代理，绝不长期开代理（全局）浪费流量与拖垮国内 App。

### 3. 为什么在 iPhone 上刚买好小火箭，打开连接开关的一瞬间开关直接又自己弹回关闭了？
多因手机内冲突滞留了旧款其他 VPN 软件描述文件，或配置解析出错。去 iPhone「设置 → 通用 → VPN 与设备管理」清空多余配置重新导入一般即好。

### 4. 如果我手里没有外区银行卡充值买 Shadowrocket，iOS 上有没有正版免费还能导入订阅的平替客户端？
有。在美区等外区商店免费下载安装 `Streisand`、`Hiddify`、`Karing` 或 `Clash Mi` 均可稳定支持通用订阅导入。

<RelatedArticles
  title="移动端安全配置与工具对比"
  :items="[
    { title: 'iPhone 与 Android 手机端总指南（二级专题）', href: '/guides/mobile-setup/', tag: '二级枢纽', desc: '覆盖双端商店安全策略与多端共享规范' },
    { title: 'Shadowrocket vs Stash 深度对比', href: '/compare/clients/shadowrocket-vs-stash/', tag: 'iOS 对比', desc: '买小火箭还是买支持 Clash YAML 的 Stash？' },
    { title: 'v2rayN 与 v2rayNG 导入更新教程', href: '/articles/v2rayn-vs-v2rayng-setup/', tag: '安卓对照', desc: 'Windows 与 Android 端开源免付费方案' },
    { title: 'Shadowrocket 档案与参数页', href: '/clients/shadowrocket/', tag: '软件档案', desc: '查看完整协议支持列表与核心特性' }
  ]"
/>
