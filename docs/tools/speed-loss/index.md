---
title: VPN 速度保留率与损耗率计算器
description: 根据相同网络条件下的直连基准下载速度与连接后实测下载速度，精确计算速度保留率与速度损耗率。
pubDate: 2026-11-27
updatedDate: 2026-11-27
---

# VPN 速度损耗计算器

<strong>核心结论（Answer-First）</strong>：判断一条代理或 VPN 线路是否“严重限速”，不能只看连接后的单次绝对速度，而必须在相同测试时间段、相同运营商网络及同一测试目的地条件下，对照“直连宽带基准速度”计算<strong>速度保留率</strong>与<strong>带宽损耗率</strong>。

<ToolWorkbench tool-id="speed-loss" />

## 一、速度保留率与损耗率计算公式与判断参考

| 计算指标 | 计算公式 | 典型参考区间说明（影响因素见下文） |
| :--- | :--- | :--- |
| <strong>速度保留率 (%)</strong> | `(连接后下载速度 ÷ 直连基准速度) × 100%` | 与协议开销、往返延迟 (RTT) 导致的带宽延迟积（BDP）上限、路由器 CPU 算力及晚高峰队列拥堵直接相关 |
| <strong>速度损耗率 (%)</strong> | `100% − 速度保留率` | 跨境线路与纯本地加密不同，物理距离增加的传输延迟往往比纯粹加解密 CPU 消耗对单线程拉流的影响更大 |

## 二、测试前后必须核实的四项对比校准规则

1. <strong>同线程与同测速口径对齐</strong>：不要拿浏览器本地多线程（如 8–32 线程）直连满速结果，去直接除以代理软件里的单线程测试速度（例如 2026-08-19 实测文档中明确区分了 6 线程与 9Gbps 单线程两类口径）。
2. <strong>避开不同时段混淆</strong>：白天非晚高峰（如 14:00）测出的保留率不代表晚高峰（20:00–23:30）表现，同一组测试应在 10 分钟内先后测直连与代理。
3. <strong>排查设备本地加密瓶颈</strong>：在老旧无 AES-NI 指令集的百元级软路由上开启 OpenVPN（用户态上下文切换），损耗往往来自 CPU 单核吃满而非外部带宽不足；桌面现代 CPU 使用 WireGuard / Shadowsocks / VLESS 时，加密本身通常并非首要瓶颈。
4. <strong>区分协议损耗与运营商绕路</strong>：如果中国联通或电信跨省出口在晚高峰发生丢包，TCP 重传会导致单线程吞吐呈现断崖下降，此时可结合 [MTR 与 TCPing 节点丢包率实操](/articles/node-packet-loss-testing/) 及 [VPN 加密后网速下降多少正常](/articles/vpn-speed-drop-benchmark/) 定位瓶颈位置。

<RelatedArticles
  :items="[
    { title: 'VPN 加密后网速下降多少正常', href: '/articles/vpn-speed-drop-benchmark/', desc: '理解 BDP、MTU 1420 分片与单/多线程口径差异' },
    { title: '如何判断机场晚高峰是否稳定', href: '/articles/how-to-judge-airport-evening-peak/', desc: '20:00–23:30 真实体验检验指标与误区' },
    { title: '节点丢包率 MTR/TCPing 实操', href: '/articles/node-packet-loss-testing/', desc: '区分本地出口故障与跨境段拥堵' }
  ]"
/>
