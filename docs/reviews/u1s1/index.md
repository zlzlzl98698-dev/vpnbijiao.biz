---
title: U1S1深度评测：¥20起步、08-11 Shadowsocks实测图与1000GB不限时缺价核查（2026）
description: U1S1独立评测：拆解“就是好用包/普通人真够了包”5档幽默命名套餐单价、IPLC专线声明与不限设备优势、2026-08-11原始测速PNG验证，及正文提及“1000GB一次性包却缺报价”核查。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: airport-review
primaryKeyword: U1S1深度评测
secondaryKeywords:
  - U1S1机场怎么样
  - U1S1优惠码akaka
  - U1S1有不限时包吗
  - 20元IPLC机场
searchIntent: commercial_investigation
entityIds:
  - u1s1
dataStatus: vendor
faq:
  - q: U1S1 宣传正文中提到的“1000GB 一次性大流量包”为什么在价格表里找不到价格？
    a: 这是本站审计发现的数据冲突：U1S1 介绍文字中提及另有“1000GB 的一次性大流量包”，但入库的正式 5 档套餐价目表只列出了 ¥96 年付小包及 ¥20–¥180 四档常规月付（完全缺失 1000GB 不限时标价）。是否仍在售与真实售价需以官网商城页为准。
  - q: U1S1 支持 Clash 或 Shadowrocket 第三方客户端吗？
    a: U1S1 明确支持“不限设备同时连接”，不过关于客户端具体形态（仅自研端还是支持开放第三方 Clash/小火箭通用订阅），文本材料未作明文说明（tp=null），购前建议核查后台或先选 ¥20 月付“普通人真够了包”实测。
  - q: U1S1 到底用的是什么协议？测速证据完整吗？
    a: 资料正文宣传 IPLC 专线并涵盖港/台/新/日/美五区，但文案未写具体加密协议名称；通过本站收录的 2026-08-11 原始测速 PNG 图可见测速时底层协议为 Shadowsocks，另有 2026-10-19 历史文本延迟参考（香港 24ms / 新加坡 46ms / 美国 134ms）。
---

# U1S1 深度评测：¥20 起步 5 档阶梯、08-11 原始测速与“缺失 1000GB 报价”审计

<strong>核心评测结论（Answer-First）</strong>：<strong>U1S1</strong>（资料标注始于 <strong>2025 年</strong>）是一家定价节奏干脆、直击 20 元与 40 元主流腰部市场的新锐品牌。它的突出看点在于<strong>不限设备同时在线</strong>、<strong>¥40/300GB 档单位单价降至 `¥0.133/GB`（与 ¥180/1.5TB `¥0.120/GB` 共同撑起中高流量性价比）</strong>，且有 <strong>`2026-08-11` 原始 Shadowsocks 测速 PNG 截图作证</strong>。与此同时，评测也指明两点硬伤：一是正文号称有“1000GB 一次性大流量包”但实际套餐表里缺价格且优惠码 <code>akaka</code> 说明有限；二是<strong>客户端是否支持第三方 Clash/Shadowrocket 订阅未写明</strong>，软路由及第三方端用户下单前务必验证。

> 核对 5 档价格明细与 `akaka` 优惠码通道，请前往 [U1S1 商业详情页](/brands/u1s1/)。

<SourceNote
  status="measured"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['推广机场品牌清单.txt', '2026-08-11 原始测速资料包 V2', 'data/pricing.json', 'data/brands.json']"
  :limitations="[
    '正文提及 1000GB 一次性包但正式价目表未列出该档价格（conflict）',
    '客户端形态（是否支持 Clash/小火箭通用订阅）及退款条款待核实；缺少 AI/流媒体逐平台解锁截图'
  ]"
/>

---

## 一、5 档套餐分析与“¥40 / 300GB”腰部甜点

<ObservatoryReport mode="pricing-value" brand-id="u1s1" title="U1S1 已入库 5 档套餐及每 GB 单价明细" />

1. <strong>入门档「普通人真够了包」（¥20/月 / 120GB → `¥0.167/GB`）</strong>：与暮光基础版同价同容量，不限设备在线，作为首单 30 天晚高峰测试门槛最合宜。
2. <strong>最亮眼腰部档「你以为用不到包」（¥40/月 / 300GB → `¥0.133/GB`）</strong>：对比 20 元档价格翻倍但流量直接给到 <strong>2.5 倍（300GB）</strong>，每 GB 成本骤降约 20%，性价比表现优于部分同行 40 元给 230–240GB 的档位（如二猫云橘猫、暮光标准版）。
3. <strong>「就是好用包」（¥96/年 / 60GB/月 → `¥8/月`）与「1000GB 缺价冲突」</strong>：因成立较晚（2025）且客户端兼容未明确写清，新手仍不建议绕过月付直接锁定年付；至于正文提及的 1000GB 一次性包因无定价记录，本站不按猜想补全价格。

---

## 二、客户端边界与 `2026-08-11` 测速图像解读

<ObservatoryReport mode="snapshot" brand-id="u1s1" />

<ObservatoryReport mode="performance" brand-id="u1s1" />

<figure class="vb-evidence-fig">
  <img src="/reports/speedtest-2026-08-11/U1S1-节点测速实测.png" alt="U1S1 2026-08-11 原始测速实测截图" width="1122" height="1402" loading="lazy" style="max-width:500px;width:100%;height:auto;border-radius:10px;border:1px solid #e4e7ec;" />
  <figcaption>测试时间：2026-08-11 CST（珠海联通 5Gbps / 32 线程）。协议栏显示 Shadowsocks。</figcaption>
</figure>

- <strong>测速与协议补充</strong>：通过该原始截图确认测速节点采用 `Shadowsocks`；另有 `2026-10-19` 历史非晚高峰记录列出香港 24ms、台湾 39ms、新加坡 46ms、日本 57ms、美国 134ms，覆盖港台日美新五主力区。
- <strong>最大待查盲点</strong>：虽然标注支持“不限设备同时连接”，但究竟是通过自家多端专属客户端登录，还是可复制通用订阅进 Clash/Shadowrocket，文档未写清（`tp=null`），必须下单前向官网核查。

---

## 三、对比参考与购买总结

- <strong>推荐对比入口</strong>：[在对比中心比较 U1S1、暮光加速与一翻云](/compare/?type=airport&ids=u1s1,muguang,yifan)
- <strong>买前重点校验三件事</strong>：第一，由于现有文本缺失客户端形态说明，下单前先登录后台检查是采用官方自研软件还是开放 Clash/Shadowrocket 通用订阅导入；第二，如果您本身正是冲着正文中提到的 `1000GB 一次性大流量包` 来的，鉴于价格表未列明该档报价，先到官网商城核清具体售价与不限时限制后再决断，也可同步对照有明确 ¥147 永久包的 [光速云评测](/reviews/guangsu/) 或 ¥100 永久包的 [一翻云评测](/reviews/yifan/)；第三，2025 年设立的品牌仍处于积累验证阶段，始终坚持先买 ¥20 `普通人真够了包` 单月实测，确认自家晚高峰与常用 AI 工具表现后再决定次月续费或升档至 ¥40 `300GB` 主力包。
- <strong>适合考虑人群</strong>：每月真实用量在 `120GB–300GB` 左右（特别是 ¥40/300GB 腰部用户）、需要多设备在线，且已到官网确认软件适配自身设备与系统环境的群体。

## 四、常见问题（FAQ）

### 1. U1S1 宣传正文中提到的“1000GB 一次性大流量包”为什么在价格表里找不到价格？
正文文字描述与入库套餐清单不一致（清单仅存 5 档月付/年付记录，缺失 1000GB 报价），需以 U1S1 官网商店实时上架商品为准。

### 2. U1S1 支持 Clash 或 Shadowrocket 第三方客户端吗？
文档未明确区分自研客户端或开放第三方订阅导出，建议注册官网后查看控制面板后再选择下单。

### 3. U1S1 到底用的是什么协议？测速证据完整吗？
正文未标协议，2026-08-11 原始测速图显示为 Shadowsocks；具备 08-11 PNG 与 10-19 非晚高峰历史延迟参考，缺乏逐节点 AI 解锁图。

- 核对优惠码 `akaka` 与官网注册直达：[U1S1 商业详情页 →](/brands/u1s1/)

<AffiliateCTA brand-id="u1s1" label="查看 U1S1 套餐详情与官网 ↗" />
