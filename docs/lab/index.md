---
title: 网络观测实验室：原始测速证据与测试局限
description: 集中归档 2026-08-11 16 家机场原始测速截图、2026-08-19 光速云 MiaoKo 三网测速与解锁截图，以及测试口径与不可比限制说明。
schemaType: CollectionPage
pubDate: 2026-11-27
updatedDate: 2026-11-27
---

# 网络观测实验室（Observatory Lab）

本栏目汇总本站保留的全部 **原始测速图片证据（`measured`）** 与 **历史文本测速记录（`historical` / `conflict`）**，坚持“原图只读留存、暴露异常节点、分离商业顺位”的评测准则。

<SourceNote
  status="measured"
  verifiedAt="2026-11-27"
  :sources="['2026-08-11 16家机场原始测速包 V2', '2026-08-19 光速云 MiaoKo 5张实测图']"
  :limitations="[
    '2026-08-11 批次覆盖凌晨至晚间不同时段，非同一时刻受控对照实验，禁止直接据此排定全局性能名次',
    '原始截图中包含 0B 速度、KB 级异常及高延迟节点，均按原样留存不删减',
    '11 家传统 VPN 中国内地跨境性能目前为 not_tested，不在实验室排行中虚构数值'
  ]"
/>

## 跨品牌历史文本数据概览（2026-10-19 非晚高峰）

<ObservatoryReport mode="cross-brand" title="热门品牌 2026-10-19 历史文本记录横向参考" />

## 2026-08-11 原始测速截图目录（16 家）

所有图片均为原始 `1122 × 1402 px` PNG 留存，其中前 14 家使用 `MAI-TEST-BOT 2.0.0-dev`（珠海联通 5Gbps / 32 线程，Shadowsocks），宇宙云使用 `主端 4.3.3 / 喵速 4.7.0`（珠海联通 9Gbps，VLESS）：

| 品牌 | 截图中测试时间 (CST) | 图中协议 | 工具环境 | 原始证据链接 |
|---|---|---|---|---|
| [光速云](/brands/guangsu/) | `2026-08-11 14:32:56` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/光速云-节点测速实测.png) |
| [飞猫云](/brands/feimao/) | `2026-08-11 08:52:30` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/飞猫云-节点测速实测.png) |
| [微风网络](/brands/weifeng/) | `2026-08-11 (包内原图)` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/微风-节点测速实测.png) |
| [星岛梦](/brands/xingdaomeng/) | `2026-08-11 01:48:13` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/星岛梦-节点测速实测.png) |
| [唯兔云](/brands/weitu/) | `2026-08-11 13:55:08` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/唯兔云-节点测速实测.png) |
| [二猫云](/brands/ermao/) | `2026-08-11 10:45:27` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/二猫云-节点测速实测.png) |
| [宇宙云](/brands/yuzhou/) | `2026-08-11 21:04:24` | VLESS | 主端 4.3.3 / 喵速 4.7.0 | [查看原图](/reports/speedtest-2026-08-11/宇宙云-节点测速实测.png) |
| [U1S1](/brands/u1s1/) | `2026-08-11 22:33:29` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/U1S1-节点测速实测.png) |
| [灵猫网络](/brands/lingmao/) | `2026-08-11 18:45:40` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/灵猫网络-节点测速实测.png) |
| [极连云](/brands/jilian/) | `2026-08-11 22:46:50` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/极连云-节点测速实测.png) |
| [光年梯](/brands/guangnian/) | `2026-08-11 14:38:04` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/光年梯-节点测速实测.png) |
| [一翻云](/brands/yifan/) | `2026-08-11 00:21:30` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/一翻云-节点测速实测.png) |
| [SOGO云](/brands/sogo/) | `2026-08-11 18:57:59` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/SOGO云-节点测速实测.png) |
| [可信云](/brands/kexin/) | `15:32:35 (日期由批次推算)` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/可信云-节点测速实测.png) |
| [速界](/brands/sujie/) | `2026-08-11 15:39:36` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/速界-节点测速实测.png) |
| [全球云](/brands/quanqiu/) | `2026-08-11 15:50:43` | Shadowsocks | MAI-TEST-BOT 2.0.0-dev | [查看原图](/reports/speedtest-2026-08-11/全球云-节点测速实测.png) |

> 另注：资料包内还包含 `快狸-节点测速实测.png`（未列入本期 32 品牌）及 `无忧链接.jpg` / `无忧链接2.jpg`，均保留于静态归档目录以备核验。
