---
title: Firefly（萤火虫）深度评测：2018历史背景、双条目合并审计与专属端切换（2026）
description: Firefly（萤火虫）独立评测：追踪2018年运营渊源及与同系品牌背景关联、审计并归并#8主条目与末尾补充条目（双推广码合并处理）、解析2026-10专属端限制与6档价格。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: airport-review
primaryKeyword: Firefly深度评测
secondaryKeywords:
  - Firefly机场怎么样
  - Firefly优惠码firefly
  - 萤火虫机场评测
  - Firefly能用Clash吗
searchIntent: commercial_investigation
entityIds:
  - firefly
dataStatus: vendor
faq:
  - q: 为什么不同文章或材料里会出现两个不同的 Firefly 入口或邀请码（2n7VURre 与 jTp9wSgZ）？
    a: 本站数据审计发现《推广机场品牌清单.txt》在 #8 主条目和文档末尾“Firefly 萤火虫补充”里分别留下了两条关联同一品牌的记录及两个推广参数（code=2n7VURre 与 code=jTp9wSgZ），且均指向 Firefly（均含 2018 年 8 年运营团队、微风同系及一致的价格表）。为避免在站内制造两份重复品牌造成排名混淆，本站将其严谨合并为同一实体档案并如实披露这一冲突。
  - q: Firefly 还能用 Clash Verge Rev 或 Shadowrocket 订阅吗？
    a: 根据最新材料说明，Firefly 自 2026 年 10 月起已改用官网专属客户端下载登录即用，不提供第三方通用订阅链接（与飞猫云、隐形人、无忧链接策略一致）。如果您依赖 OpenWrt 软路由或第三方开源工具，请避开选购。
  - q: Firefly 优惠码 firefly 支持年付或 100 元不限时包吗？
    a: 根据品牌资料限制，“firefly 新用户 8 折”明确标注“年付版不适用”，主要针对常规月付（Lite/Plus/Blaze/Nova）新购生效；此外历史补充资料中还出现过“季9折/半85折/年8折”另一种折扣体系，下单前务必在官网结账页确认实际可享折扣。
  - q: Firefly 到底有没有 2026-08-11 原始测速图，AI 和流媒体支持情况如何？
    a: 2026-08-11 原始测速 PNG 资料包中未收录 Firefly 截图（标注 not_tested）；目前仅存 2026-10-19 非晚高峰历史文本记录（香港 27ms / 新加坡 42ms / 美国 143ms）。因缺乏分平台截图实测，购买时请以 Lite ¥25 单月先验自家网络实际表现。
---

# Firefly（萤火虫）深度评测：2018 历史背景、重复条目去重审计与专属端策略

<strong>核心评测结论（Answer-First）</strong>：<strong>Firefly（萤火虫）</strong>是档案库中运营标注时间最早的品牌之一（资料标注始于 <strong>2018 年</strong>，自述拥有 8 年团队运维经历）。它的真实特点表现为四点：第一，套餐定价结构简洁明了（年付 ¥96、Lite 月付 ¥25 起至 Nova ¥150 + ¥100 永久不限时包）；第二，<strong>2026 年 10 月起全面转入官网专属客户端下载登录即用（不开放 Clash/Shadowrocket 第三方订阅）</strong>；第三，原始材料存在<strong>#8 主条目与末尾补充条目重复记录及双推广参数冲突</strong>，本站已完成实体去重归并；第四，缺少 `2026-08-11` 原始实测图。总体定位偏向“老团队背景、仅限自有客户端操作”的中端 IPLC 声明机场。

> 核对优惠码 `firefly` 实时扣减规则与官方入口，请访问 [Firefly 商业详情页](/brands/firefly/)。

<SourceNote
  status="conflict"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['推广机场品牌清单.txt (#8主条目及末尾补充)', 'data/brands.json', 'data/pricing.json', 'reports/affiliate-audit.md']"
  :limitations="[
    '存在 #8 主条目与末尾补充记录的重复条目与双推广码冲突（已按统一品牌实体归并，严禁重复建页）',
    '缺少 2026-08-11 原始测速 PNG 与 08-19 式逐节点 AI/流媒体扫描截图，且自 2026-10 起关闭了第三方通用订阅兼容'
  ]"
/>

---

## 一、实证审计亮点：为什么站内只有一个 Firefly 档案（冲突透明披露）

在本站严格执行“防重复建站”原则的审计过程中，Firefly 是一个典型案例：

<ObservatoryReport mode="snapshot" brand-id="firefly" />

1. <strong>双条目归并审计记录</strong>：原始文本清单在靠前位置（#8）完整记录过一次 Firefly，在文档尾部又出现了一条名为“Firefly 萤火虫”的补充录入。核对两份材料发现：两者共享完全一致的 6 档价格体系（`¥96/60GB` 年付至 `¥100/100GB` 不限时）、2018 年起运营描述、IPLC 专线与 `VLESS` 协议定位，差异主要集中在两段推广追踪参数（`code=2n7VURre` 与 `code=jTp9wSgZ`）以及补充段提到的“与微风网络/飞鸟/一云梯存在同系关联”背景。
2. <strong>优惠政策的双口径核对</strong>：正文中明确写了“优惠码 `firefly` 新用户 8 折（年付版不适用）”；尾部补充文字却另外列了“季付 9 折、半年 85 折、年付 8 折”。两者到底是目前仅限新月付 8 折还是按长周期梯度自动减免，需以官方结算面板实测结果为准。

---

## 二、客户端策略转向（`2026-10` 起仅专属客户端）与设备弹性

<ObservatoryReport mode="compatibility" brand-id="firefly" />

- <strong>不限设备数，但仅限官方自有软件</strong>：Firefly 支持“不限客户端及设备数量”（多设备家庭友好），但与无忧链接、灵猫网络一样在 `2026 年 10 月` 转向<strong>仅限官方专属端登录</strong>，官方不再分配通用订阅 URL。
- <strong>对比选型意义</strong>：如果您本来就懒得在 Mac 上手动下 GitHub 安装 Clash Verge Rev 或在 iPhone 折腾外区买小火箭，专属登录反而顺畅；但如果您要给家里路由器挂载透明代理，必须转向双支持品牌如 [光速云评测](/reviews/guangsu/)。

---

## 三、6 档套餐价格梯队与 Lite 月付性价比剖析

<ObservatoryReport mode="pricing-value" brand-id="firefly" title="Firefly 6 档已入库套餐与名义每 GB 单价" />

- <strong>核心主力对比（Lite ¥25 / 150GB → `¥0.167/GB`）</strong>：套餐名与价格段位和 [飞猫云](/reviews/feimao/)（¥25 / 150GB）完全正面对撞（甚至 `¥45/300GB`、`¥85/600GB`、`¥150/1000GB` 四档数字几乎一模一样）。
- <strong>两者的关键性价比分化点</strong>：
  - <strong>百元不限时包门槛差距巨大</strong>：Firefly 提供了 `¥100 / 100GB` 不限时套餐（`¥1.00/GB`），门槛比飞猫云那款 `¥680 / 1000GB` 灵活便宜了近七倍，非常适合充当轻度备用包；
  - <strong>学生/年付入门档差价</strong>：飞猫学生版年付 ¥84（50GB/月），Firefly 年付版 ¥96（60GB/月，`¥0.133/GB`），折合仅差每月 ¥1 元而多了 10GB 月额度。

---

## 四、线路（IPLC / VLESS）与测速实证不足

<ObservatoryReport mode="performance" brand-id="firefly" />

- <strong>未收录 08-11 测速图（证据短板）</strong>：相比飞猫云留存了 `2026-08-11` Shadowsocks 测速原图，Firefly 虽然宣称了技术含量更高的 `IPLC 专线 + VLESS 协议` 且有 `2026-10-19` 历史文本记录（香港 27ms、台湾 39ms、新加坡 42ms、日本 57ms、美国 143ms），却缺少原始截图文件与流媒体/AI 分平台实测数据。购前不适合凭“2018 老字号”光环直接冲长期年付，从 `¥25` Lite 月付起步检验最为妥当。

---

## 五、直接对比与最终结论

- <strong>对比专题直达</strong>：[飞猫云 vs Firefly 深度对比](/compare/airports/feimao-vs-firefly/) · [光速云 vs Firefly 深度对比](/compare/airports/guangsu-vs-firefly/)
- <strong>适用人群</strong>：看重多年老运营团队背景、日常不折腾第三方软件、或仅需花 ¥100 备个不过期小包的纯小白/多设备轻中度用户。

## 六、常见问题（FAQ）

### 1. 为什么不同文章或材料里会出现两个不同的 Firefly 入口或邀请码（2n7VURre 与 jTp9wSgZ）？
源于原始清单里存在两条关联同一产品的重复条目与补充记录；本站已将其统一去重归并为一个官方实体验证档案，不制造重复混淆页面。

### 2. Firefly 还能用 Clash Verge Rev 或 Shadowrocket 订阅吗？
自 2026 年 10 月起资料已标明采用专属客户端登录即用，不提供第三方通用订阅地址。

### 3. Firefly 优惠码 firefly 支持年付或 100 元不限时包吗？
主体说明写明“年付版不适用”，主要作用于常规月付档（另有补充信息提到周期阶梯折扣），结账时以官网实时价格为准。

### 4. Firefly 到底有没有 2026-08-11 原始测速图，AI 和流媒体支持情况如何？
2026-08-11 原始图片库未纳入 Firefly，目前仅存 2026-10-19 非晚高峰文本延迟参考，无分平台解锁实测截图。

- 核对优惠详情与官网直达：[Firefly 商业详情页 →](/brands/firefly/)

<AffiliateCTA brand-id="firefly" label="核实 Firefly 套餐与官网入口 ↗" />
