---
title: 光速云深度评测与套餐价格全析（2026 档案｜优惠码 AMM｜实测证据）
description: 光速云（LightSpeed）全面档案：2020年运营、IEPL/IPLC专线资料、VLESS协议、自研+第三方双支持、7档套餐每GB成本、轻量版流量冲突及2026-08-11/08-19实测截图解析。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: airport-review
tags:
  - 光速云
  - IEPL机场
  - VLESS
  - 不限时套餐
  - 主推品牌
primaryKeyword: 光速云评测
secondaryKeywords:
  - 光速云怎么样
  - 光速云价格
  - 光速云优惠码AMM
  - 光速云测速
searchIntent: commercial_investigation
entityIds:
  - guangsu
dataStatus: vendor
faq:
  - q: 光速云 99 元一年的轻量版套餐究竟是每月 59GB 还是 69GB？
    a: 现有原始文档存在冲突：《主推光速云品牌信息.txt》第 8 行摘要写“59GB”，而第 26 行及《推广机场品牌清单.txt》套餐表写“69GB/月”。该字段已标记为 conflict，年付折算月价为 ¥8.25/月（¥99÷12），下单前请以光速云结账页实时显示为准。
  - q: 光速云支持 Clash Verge Rev 和 Shadowrocket 吗？
    a: 支持。根据品牌资料，光速云提供自研客户端的同时保留了第三方客户端订阅导入能力，兼容 Clash 与 Shadowrocket 等常见客户端，也适合配合软路由使用。
  - q: 光速云的所有节点都能解锁 ChatGPT 和 Gemini 吗？
    a: 不能保证全节点稳定解锁。品牌方原文与 2026-08-19 MiaoKo 70节点/62节点实测截图均显示：香港专线对 OpenAI 多标为“仅APP(HK)”且 Gemini 多数失败，而新加坡、日本与美国节点 AI 可用性明显更高，需通过分流规则或手动切点解决。
---

# 光速云（LightSpeed）深度评测、套餐价格与实测档案

**核心结论（Answer-First）**：**光速云**是本站商业展示第一顺位主推的综合型机场，资料标注自 **2020 年起运营**，核心优势在于**价格梯度覆盖极广**（从 ¥99/年轻量版、¥147 一次性 247GB 永久包、¥25/月极速版到 ¥680/月独享定制版）、**同时提供自研客户端与 Clash / Shadowrocket 第三方订阅导入**，且保留了本站目前最完整的两批次原始测速与流媒体解锁截图（`2026-08-11` 与 `2026-08-19`）。与此同时，本站审计也如实披露了三项待核实与冲突问题：**轻量版 59GB vs 69GB 冲突**、**IEPL/IPLC/隧道中转混述**，以及 **2026-10-19 文本测速数值与小明Cloud 完全重复（禁止用于独立性能排榜）**。另外，特殊套餐明确不支持退款，新手建议先选低月付试水。

> 如需阅读独立长文评估、三网分化逐项分析、AI 解锁真相与竞品优劣对比，请访问：[阅读光速云万字级独立深度评测 →](/reviews/guangsu/)

<AffiliateCTA brand-id="guangsu" />

<SourceNote
  status="vendor"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['主推光速云品牌信息.txt', '推广机场品牌清单.txt', '2026-08-11 原始测速PNG', '2026-08-19 光速云MiaoKo 5张实测图']"
  :limitations="[
    '品牌基础运营、IEPL/IPLC架构、2.5Gbps单节点带宽与不限设备均来自品牌方资料(vendor)',
    '轻量版流量(59GB vs 69GB)与2026-10-19文本测速(与小明Cloud数值完全重合)存在冲突，已在正文隔离提示',
    '特殊商品不支持退款，购买前需结合自身客户端与晚高峰网络实测确认'
  ]"
/>

## 一、Infrastructure Service Snapshot（品牌基础档案）

<ObservatoryReport mode="snapshot" brand-id="guangsu" />

| 档案字段 | 核实内容 | 数据状态 |
|---|---|---|
| 中文名 / 别名 | 光速云 / LightSpeed | `verified` |
| 开业时间 | 2020 年 | `vendor` |
| 优惠码 | `AMM`（注：147 永久版与 99 年付轻量版标注不打折；极速版及定制版支持半年9折/年付8折/两年75折/三年7折） | `vendor` |
| 支付方式 | 支付宝 / 微信 / USDT | `vendor` |
| 协议资料 | VLESS（品牌文档）；Shadowsocks / VLESS / AnyTLS（2026-08-11/19 实测图显示） | `vendor` + `measured` |
| 线路描述 | IEPL 专线、企业级内网专线；极速版/定制版又写全球 IPLC；介绍文提 IPLC+隧道中转 | `conflict` / `vendor` |
| 节点覆盖 | 香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2，及英/法/德/土/泰/巴西等 12+ 地区 | `vendor`（62节点图吻合） |
| 设备数量限制 | 不限设备 / 不限客户端同时在线 | `vendor` |
| 客户端支持 | 自研客户端 + 支持 Clash、Shadowrocket 等第三方订阅导入 | `vendor` |

## 二、7 档完整套餐价格、折算月价与每 GB 成本

下表完整收录光速云全系 7 档套餐，严格区分**实付总额**、**年付折算月价**与**一次性永久包**：

<ObservatoryReport mode="pricing-value" brand-id="guangsu" title="光速云全系 7 档套餐价格与名义每 GB 成本" />

### 套餐选择关键解析

1. **轻量版（¥99/年 ≈ ¥8.25/月）不是普通月付**：必须一次性支付 ¥99，且不适用多周期额外折扣。另请特别留意原始资料中同时存在 `59GB/月`（摘要行）与 `69GB/月`（套餐表行）两套说法（分别对应名义单价 `¥0.140/GB` 与 `¥0.120/GB`），下单前请在官网结账页核对当期额度。
2. **致敬斯诺克 147 永久套餐（¥147 / 247GB 一次性不过期）**：折合 `¥0.595/GB`，虽然名义单价高于月付大流量档，但因为**永久不过期**且不限设备，非常适合作为偶尔应急的备用节点，或低频查资料用户长期持有。
3. **极速版（¥25/月 / 168GB）与流光版（¥34/月 / 268GB）**：极速版全节点 `×1` 倍率、名义每 GB `¥0.149`，流光版降至 `¥0.127/GB`，量子版（¥68 / 568GB）为常规周期里单 GB 最低的 `¥0.120/GB`。极速版与定制版资料标明支持半年 9 折、年付 8 折、两年 75 折、三年 7 折；但初次使用仍**建议先单月付测试**。
4. **定制版（¥680/月 / 500GB）**：面向跨境电商直播、海外社媒投放与内网办公，提供独享原生 IP 与独立带宽部署（需一对一确认覆盖地区）。

## 三、线路架构、协议与冲突说明

- **多文档线路口径差异（`conflict`）**：《主推光速云品牌信息.txt》开头强调「IEPL 专线 + 企业级内网专线」，极速版/定制版表内写「全球 IPLC」，而清单介绍文字又写「IPLC 专线和隧道中转结合着用」。在缺少底层 ASN 路由审计前，本站如实保留全部描述，不武断归并成单一架构。
- **协议表现一致性高**：文字资料标明 `VLESS`；2026-08-19 归档的 MiaoKo 70 节点测试图也明确出现了 `Vless` 与 `AnyTLS`，而 62 节点三网普通测速图及 2026-08-11 截图显示 `Shadowsocks`，说明光速云后端或不同订阅分组同时承载了 SS 与 VLESS/AnyTLS 协议。

<ObservatoryReport mode="topology" brand-id="guangsu" />

## 四、网络性能实测证据审计（含冲突警告）

### 1. 重大冲突提示：2026-10-19 文本测速表

在《推广机场品牌清单.txt》中，光速云（第 33–37 行）与小明Cloud（第 245–249 行）标注了**完全逐字相同的 2026-10-19 非晚高峰 5 地区数字**（香港 22ms/529Mbps、台湾 41ms/114Mbps、新加坡 46ms/387Mbps、日本 57ms/135Mbps、美国 143ms/18Mbps）。**本站已将此组文本记录标记为 `conflict`（疑似来源复制串行），严禁作为独立测速参与任何横向速度排名。**

### 2. 真实保留的截图证据 A：2026-08-11 MAI-TEST-BOT 原始测速

- **测试时间**：`2026-08-11 14:32:56 CST`（下午非晚高峰）
- **测试环境**：`MAI-TEST-BOT 2.0.0-dev`｜珠海联通 5Gbps｜32 线程｜协议显示 Shadowsocks

<figure class="vb-evidence-fig">
  <img src="/reports/speedtest-2026-08-11/光速云-节点测速实测.png" alt="光速云 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。" width="1122" height="1402" loading="lazy" style="max-width:520px;width:100%;height:auto;border-radius:10px;border:1px solid #e4e7ec;" />
  <figcaption>测试时间：2026-08-11 14:32:56（CST）。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。</figcaption>
</figure>

### 3. 真实保留的截图证据 B：2026-08-19 光速云 MiaoKo 5 组实测图

这 5 张归档截图提供了极具决策价值的细节（包含三网单节点、ASN 属性与逐节点解锁详情）：

1. **三网 62 节点普通测速（Shadowsocks，线程=6，2Gbps 节点）**：
   - 长沙电信 [查看截图](/reports/guangsu-2026-08-19/photo_2026-08-19_12-13-01.jpg)：香港专线/日本/新加坡多数处于 `35–49 MB/s` 区间，香港专线 `TLS RTT 20–31ms`，美国 `205–219ms / 29–35 MB/s`，德国节点仅 `4.32 MB/s`。
   - 广西移动 [查看截图](/reports/guangsu-2026-08-19/photo_2026-08-19_12-13-50.jpg)：新加坡/日本/香港节点多在 `37–53 MB/s`，但**德国01 异常跌至 `43.08 KB/s`**（异常结果如实保留）。
   - 河北联通 [查看截图](/reports/guangsu-2026-08-19/photo_2026-08-19_12-13-58.jpg)：整体延迟与波动较电信/移动偏高（如多条香港专线 HTTPS 延迟升至 `1200ms+`，平均速度 `25–37 MB/s`），直观体现出**不同地区运营商体验差异巨大**。
2. **70 节点流媒体与 AI 解锁实测（VLESS + AnyTLS，珠海联通 9Gbps 单线程）**：
   - 解锁总览 [查看截图](/reports/guangsu-2026-08-19/photo_2026-08-19_12-18-40.jpg)：覆盖 JP×10、SG×10、US×10、TW×10、HK×20 及电信专线分组，显示：
     - **YouTube**：香港/日本/美国多为本地解锁，部分新加坡与台湾节点在测试中显示 `送中(CN)`。
     - **OpenAI / ChatGPT**：日本、新加坡、美国节点普遍绿色解锁；**香港节点多数标注为 `解锁(US)/(JP)` 或在 62 节点图中标为 `仅APP(HK)`**。
     - **Gemini**：62 节点图中显示日本、美国、香港多数节点失败，新加坡节点多数解锁成功。
   - 单线程速度测试 [查看截图](/reports/guangsu-2026-08-19/photo_2026-08-19_12-20-10.jpg)：9Gbps 单线程下香港多节点平均达 `375–424 MB/s`，美/新在 `220–358 MB/s`，但**美国02 仅 `1.60 KB/s`**（单点故障同样保留）。

## 五、AI 工具与流媒体可用性矩阵

<ObservatoryReport mode="availability" brand-id="guangsu" />

## 六、客户端支持与操作系统兼容性

<ObservatoryReport mode="compatibility" brand-id="guangsu" />

- **双模式兼顾**：对于 Windows / macOS / iOS / Android 新手，可直接登录官方自研客户端；对于需要精细分流、使用 `OpenAI`/`Gemini` 独立策略组或挂在 OpenWrt 软路由的进阶用户，可导入 **Clash Verge Rev**、**FlClash**、**Shadowrocket** 或 **OpenClash**。

## 七、优势、局限与适用人群

- **主要优势**：2020 年起运营记录较长；套餐从 ¥99/年、¥147 永久包到 ¥680/月全覆盖；自研+第三方双客户端兼容；不限设备；保留多张透明的 62/70 节点原始实测图。
- **客观局限**：轻量版流量（59GB vs 69GB）文档口径冲突；线路架构描述不够统一；特殊套餐明确**不支持退款**；部分香港/台湾节点在特定测试中出现 Gemini 失败或 YouTube 送中，需要手动选区或写好分流规则。
- **适合用户**：希望兼顾老牌稳定记录、自研/Clash 双支持、不限设备且能接受按节点手动分流 AI/流媒体的用户。
- **不适合用户**：期待零配置自动选节点就能全节点解锁 Gemini，或要求买后无条件退款的用户。

## 八、同价位与同类型品牌横向对比

- [光速云 vs 飞猫云（双支持 vs 纯专属客户端）](/compare/airports/guangsu-vs-feimao/)
- [光速云 vs 暮光加速（25元 vs 20元及多周期对比）](/compare/airports/guangsu-vs-muguang/)
- [光速云 vs 星岛梦（同为 2020 年运营与不限时包对比）](/compare/airports/guangsu-vs-xingdaomeng/)
- [光速云 vs 小明Cloud（包含重复测速冲突核查）](/compare/airports/guangsu-vs-xiaoming/)
- [光速云 vs 唯兔云](/compare/airports/guangsu-vs-weitu/) · [光速云 vs Firefly](/compare/airports/guangsu-vs-firefly/) · [光速云 vs 二猫云](/compare/airports/guangsu-vs-ermao/)

## 九、购买前核实事项与常见 FAQ

1. 购买前先在官网确认轻量版当期准确流量（59GB 还是 69GB）与 `AMM` 优惠码适用范围；
2. 初次尝试建议选月付极速版（¥25）验证本地运营商晚高峰表现，确认满意后再评估年付或长周期折扣；
3. 切勿向陌生在线订阅转换网站泄露您的光速云订阅地址。

### 常见问题（FAQ）

**Q：光速云 99 元一年的轻量版套餐究竟是每月 59GB 还是 69GB？**  
A：原始资料存在冲突（摘要写 59GB，套餐表写 69GB），本站标记为 `conflict`，按 ¥99/年折算为 ¥8.25/月，建议购买时以光速云官方下单页实时显示为准。

**Q：光速云支持 Clash Verge Rev 和 Shadowrocket 吗？**  
A：支持。光速云同时提供自研客户端与第三方订阅导入能力，可正常导入 Clash Verge Rev、FlClash、Shadowrocket 等工具。

**Q：光速云的所有节点都能解锁 ChatGPT 和 Gemini 吗？**  
A：不能。实测与官方资料均表明 AI 解锁“视节点而定”，香港节点通常对 Gemini 受限且 OpenAI 仅 APP 可用，建议在分流规则中把 AI 服务指定到新加坡、日本或美国节点。

## 十、品牌注册入口

<AffiliateCTA brand-id="guangsu" />
