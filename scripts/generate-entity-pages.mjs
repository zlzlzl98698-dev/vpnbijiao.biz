import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');

const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf8')).items;
const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'pricing.json'), 'utf8')).items;
const tests = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'test-records.json'), 'utf8')).items;
const availList = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'availability-records.json'), 'utf8')).items;
const vpns = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'vpn-products.json'), 'utf8')).items;
const clients = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'clients.json'), 'utf8')).items;
const pairs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'comparison-pairs.json'), 'utf8')).items;
const security = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'security-evidence.json'), 'utf8')).traditionalVpnSecurity;

function ensureWrite(relPath, content, overwrite = true) {
  const full = path.join(DOCS, relPath);
  if (!overwrite && fs.existsSync(full)) return false;
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  return true;
}

// 1. Generate remaining 31 airport brand pages (never overwrite guangsu/index.md!)
let brandCount = 0;
for (const b of brands) {
  if (b.brandId === 'guangsu') continue;
  const bPlans = plans.filter(p => p.brandId === b.brandId);
  const bPng = tests.find(t => t.brandId === b.brandId && t.batch.includes('2026-08-11'));
  const bText = tests.find(t => t.brandId === b.brandId && t.batch.includes('2026-10-19'));
  const bAvail = availList.find(a => a.brandId === b.brandId);
  const peerLinks = pairs.filter(p => p.productType === 'airport' && (p.productA === b.brandId || p.productB === b.brandId));
  const isExclusive = b.thirdPartySubscription === false;
  const isHistorical = b.commercialOrder >= 30 || b.conflicts.some(c => /历史|不保证/.test(c));

  const peerPriceBrands = brands
    .filter(x => x.brandId !== b.brandId && Math.abs((x.minMonthlyEquivalent ?? 99) - (b.minMonthlyEquivalent ?? 99)) <= 3)
    .slice(0, 4);

  const conflictBlock = b.conflicts.length
    ? `## 资料冲突与下单前待核实项\n\n${b.conflicts.map(c => `- <strong>冲突/提示</strong>：${c}`).join('\n')}\n`
    : '';

  const pngBlock = bPng
    ? `### 2026-08-11 原始测速截图实证核查\n\n- <strong>测试时间</strong>：\`${bPng.testedAt}\`（${bPng.timezone}）\n- <strong>测试环境</strong>：${bPng.backend} · 图中协议：\`${bPng.protocolDisplayed}\`\n- <strong>局限说明</strong>：${bPng.notes}\n\n<figure>\n  <img src="${bPng.evidenceImage}" alt="${b.brandName} 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。" width="1122" height="1402" loading="lazy" style="max-width:500px;width:100%;height:auto;border-radius:10px;border:1px solid #e4e7ec;" />\n  <figcaption>测试时间：${bPng.testedAt}。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现或所有用户体验。</figcaption>\n</figure>\n`
    : `### 原始测速截图缺测提示\n\n本期 2026-08-11 实测资料包中<strong>未包含 ${b.brandName} 的原始测速 PNG</strong>（状态：\`not_tested\`），严禁以其他品牌测速图冒充；如有晚高峰稳定要求建议先参考具备 08-11 实证图的候选品牌。\n`;

  const h2ArchTitle = isHistorical
    ? `一、${b.brandName} 历史归档背景与存续核查边界`
    : isExclusive
      ? `一、${b.brandName} 专属客户端闭环定位与适用人群`
      : `一、${b.brandName} 品牌档案与多端订阅模式`;
  const h2ClientTitle = isExclusive
    ? `五、专属客户端体验边界与软路由兼容说明`
    : `五、Clash / Shadowrocket 第三方兼容矩阵`;
  const archGuidance = isHistorical
    ? `由于 ${b.brandName} 在原始整理材料中存在入口链接“不保证当前有效”或截图截断/历史价格缺省记录，本页仅作为历史与对比数据参考保存；如果您计划实际购入作为主力，请务必核查当期官网存续与单月可用性，勿盲目支付长期周期。`
    : isExclusive
      ? `${b.brandName} 采取封闭官方客户端登录路线（\`${b.clientNotes}\`）。此类方案免去了下载外区商店软件或手动修改 YAML 规则的门槛，但同时完全不支持 OpenWrt 软路由 OpenClash、iOS 小火箭及桌面 Clash Verge Rev 精细分流。`
      : `${b.brandName} 保留了标准订阅或双端支持弹性（\`${b.clientNotes}\`）。如果您拥有手机、桌面与家用软路由等多类设备，可通过 [客户端兼容性查询工具](/tools/compatibility/) 核查具体格式要求。`;

  const md = `---
title: ${b.brandName}深度评测与套餐价格档案（2026｜${b.networkTypes[0] || '专线/中转'}）
description: ${b.brandName}独立档案：${b.positioning}。包含套餐价格折算、线路协议、客户端兼容性、实测证据状态、数据冲突与同价位替代对比。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
category: airport-review
primaryKeyword: ${b.brandName}评测
secondaryKeywords:
  - ${b.brandName}怎么样
  - ${b.brandName}价格
  - ${b.brandName}优惠码
entityIds:
  - ${b.brandId}
dataStatus: ${b.commercialOrder >= 30 ? 'historical' : 'vendor'}
---

# ${b.brandName} 套餐价格、优惠码与官方注册入口（2026 商业详情）

<strong>商业档案摘要（Answer-First）</strong>：<strong>${b.brandName}</strong>在本站的商业定位为：<strong>${b.positioning}</strong>。${b.foundedYear ? `资料标注自 ${b.foundedYear} 年起运营，` : '运营起始年份待核实，'}线路资料主要描述为 <strong>${b.networkTypes.join(' / ') || '待核实'}</strong>，协议为 <strong>${b.protocols.join(' / ') || '待核实'}</strong>。${b.thirdPartySubscription === false ? '<strong>需特别注意：该品牌当前资料明确仅限专属客户端登录使用，不提供 Clash/Shadowrocket 等通用订阅链接。</strong>' : b.thirdPartySubscription === true ? '兼容第三方订阅导入与客户端灵活分流。' : '客户端通用订阅支持情况尚待官网复核。'}

> 如需阅读包含实测证据评估、同价位横比、优缺点分析与冲突核查的独立长文，请访问：[阅读 ${b.brandName} 独立深度评测 →](/reviews/${b.slug}/)

<AffiliateCTA brand-id="${b.brandId}" />

<SourceNote
  status="${b.conflicts.length ? 'conflict' : b.hasMeasuredScreenshot ? 'measured' : 'vendor'}"
  verifiedAt="2026-11-28"
  updatedAt="2026-11-28"
  :sources="['推广机场品牌清单.txt'${bPng ? ", '2026-08-11 实测资料包 V2'" : ''}]"
  :limitations="[
    '品牌运营年份、线路架构与不限速声明均来源于品牌资料或历史批次(vendor/historical)',
    '未见公开第三方无日志安全审计报告，隐私审计字段标记为 unverified'
  ]"
/>

## ${h2ArchTitle}

<ObservatoryReport mode="snapshot" brand-id="${b.brandId}" />

- <strong>商业展示顺位</strong>：第 ${b.commercialOrder} 位（商业展示顺位不代表客观性能高低）
- <strong>节点与地区覆盖</strong>：${b.nodeCount}；涉及地区：${b.regions.join('、') || '待核实'}
- <strong>设备同时在线限制</strong>：${b.deviceLimit}
- <strong>模式解析</strong>：${archGuidance}
- <strong>退款与试用条件</strong>：${b.refundPolicy}
- <strong>品牌方核心声明</strong>：${b.vendorClaims.join('；') || '待补充'}

## 二、${b.brandName} 套餐梯度与每 GB 单价折算

<ObservatoryReport mode="pricing-value" brand-id="${b.brandId}" title="${b.brandName} · 已入库套餐与折算单价" />

> 计费口径提示：年付折算月价为年付总额 ÷ 12，需一次性支付全年款项；若为一年共享总流量包（如部分 365 天总量包），不可误当成每月自动重置。当前资料若仅包含单一入口价格（如共 ${b.planCount} 档），其余档位统一标注待核实。配合 [套餐长期成本计算器](/tools/plan-calculator/?brand=${b.brandId}) 可直算多年支出。

## 三、测速图证、延迟口径与实测局限

<ObservatoryReport mode="performance" brand-id="${b.brandId}" />

${pngBlock}

## 四、AI 大模型与流媒体解锁核实状态

<ObservatoryReport mode="availability" brand-id="${b.brandId}" />

## ${h2ClientTitle}

<ObservatoryReport mode="compatibility" brand-id="${b.brandId}" />

## 六、优势、风控边界与适合人群

- <strong>参考亮点</strong>：${b.vendorClaims.join('；') || b.positioning}
- <strong>限制与缺口</strong>：${b.conflicts.length ? b.conflicts.join('；') : '缺乏长期连续晚高峰监控与公开退款细则'}
- <strong>适合人群</strong>：${b.suitableUsers.join('；')}
- <strong>不适合人群</strong>：${b.unsuitableUsers.join('；')}

${conflictBlock}

## 七、独立评测、同价位横向对比与延伸入口

- <strong>完整独立评测</strong>：[阅读 ${b.brandName} 深度评测（优缺点、冲突与实测边界分析）→](/reviews/${b.slug}/)
${peerLinks.length ? peerLinks.map(l => `- [${l.targetKeyword}](${l.targetUrl})`).join('\n') : `- [在交互比较中心将 ${b.brandName} 与光速云等品牌并排对比](/compare/?type=airport&ids=guangsu,${b.brandId})`}
- 同价位参考品牌：${peerPriceBrands.map(x => `[${x.brandName}](/brands/${x.slug}/)`).join(' · ') || '请在比较中心自由筛选'}
- 对比传统加密 VPN 区别：[VPN 与机场有什么区别](/compare/vpn-vs-airport/)

## 八、常见问题（FAQ）

<details>
<summary><strong>1. ${b.brandName}支持 Clash 或 Shadowrocket 第三方客户端吗？</strong></summary>
<p>${b.clientNotes}。如明确要求兼容 OpenWrt 软路由或第三方开源客户端分流，请先用兼容性查询工具确认支持状态。</p>
</details>

<details>
<summary><strong>2. ${b.brandName}目前的最低入门价格是多少？</strong></summary>
<p>${b.minMonthlyPrice !== null ? `月付档最低 ¥${b.minMonthlyPrice}/月；` : '暂无公开独立月付档；'}${b.minMonthlyEquivalent !== null ? `按年付等长周期折算最低约 ¥${b.minMonthlyEquivalent}/月，实际支付总额与周期请以官网结账页为准。` : '具体高阶档位价格有待进一步核实。'}</p>
</details>

<details>
<summary><strong>3. 购买 ${b.brandName} 前需要优先排查哪些已登记冲突或局限？</strong></summary>
<p>${b.conflicts.length ? b.conflicts.join('；') + '。' : '当前无显著多文档矛盾，但仍建议遵循先月付、后在本地宽带晚高峰时段（20:00–23:30）验证的原则。'}</p>
</details>

## 九、品牌官方入口（商业披露）

<AffiliateCTA brand-id="${b.brandId}" />
`;
  ensureWrite(`brands/${b.slug}/index.md`, md, true);
  brandCount++;
}

// 2. Generate 11 Traditional VPN review pages (differentiated by privacy/commercial/free archetype + visible <details> FAQ)
let vpnCount = 0;
for (const v of vpns) {
  const sec = security.find(s => s.brandId === v.brandId);
  const vPairs = pairs.filter(p => p.productType === 'vpn' && (p.productA === v.brandId || p.productB === v.brandId));
  const isPrivacyOpen = v.openSourceClients && (v.brandId === 'mullvad' || v.brandId === 'proton-vpn' || v.brandId === 'windscribe' || v.brandId === 'private-internet-access');
  const h2SecurityTitle = isPrivacyOpen ? '一、开源透明度、无日志审计与加密基建' : '一、品牌定位、安全审计与核心连接参数';
  const h2PricingTitle = v.freeTier ? '二、免费层边界、付费订阅阶梯与长期续费成本' : '二、首购折扣价 vs 标准续费价格与退款期限';
  const md = `---
title: ${v.brandName} 深度档案：隐私管辖、协议审计与长期续费成本（2026）
description: ${v.brandName} 官方资料核实档案：管辖区 ${v.jurisdiction}、支持协议、${v.deviceLimit === -1 ? '不限' : v.deviceLimit}台设备上限、独立审计与首次/续费价格分析。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
category: vpn-review
primaryKeyword: ${v.brandName}评测
secondaryKeywords:
  - ${v.brandName}价格
  - ${v.brandName}安全性
  - ${v.brandName}怎么样
entityIds:
  - ${v.brandId}
dataStatus: verified
---

# ${v.brandName} 产品档案与选购分析

<strong>核心结论（Answer-First）</strong>：<strong>${v.brandName}</strong> 成立于 <strong>${v.foundedYear} 年</strong>，注册与管辖地为 <strong>${v.jurisdiction}</strong>。${v.noLogsAudit}；支持同时连接 <strong>${v.deviceLimit === -1 ? '不限数量' : `${v.deviceLimit} 台`}</strong> 设备，提供 <strong>${v.refundDays > 0 ? `${v.refundDays} 天退款保障` : '无固定天数的无条件退款条款'}</strong>。需注意：<strong>本站尚未在中国内地运营商网络下对 ${v.brandName} 进行连续跨境实测（\`not_tested\`）</strong>，且本站与 ${v.brandName} 当前<strong>无商业联盟合作</strong>（直达官网，不提供虚构优惠链接）。

<AffiliateCTA brand-id="${v.brandId}" />

<SourceNote
  status="verified"
  verifiedAt="2026-11-28"
  :sources="['官方公开文档与独立安全审计记录', 'data/vpn-products.json', 'data/security-evidence.json']"
  :limitations="[
    '中国内地跨境连接速度与晚高峰稳定性为 not_tested，不虚构延迟或带宽数据',
    '美元/欧元定价为公开官网标准参考价，实际折合人民币随汇率和当地税费波动'
  ]"
/>

## ${h2SecurityTitle}

| 参数项 | 核实结果 | 安全与工程解读 |
| :--- | :--- | :--- |
| 产品定位 | 传统商业加密 VPN | 专注端到端隧道隐私与公共 Wi-Fi 防监听，而非针对内地跨境专线调度 |
| 司法管辖区 | ${v.jurisdiction} | 直接决定政府强制协查令、数据强制留存法及跨国司法管辖约束 |
| 核心协议 | ${v.protocols.join(' / ')} | 其中 WireGuard 及自研衍生分支（如 NordLynx / Lightway）具备低代码量与快速漫游切网优势 |
| RAM-Only 无盘服务器 | ${v.ramOnlyServers ? '是' : '否（全盘加密或混合存储）'} | 无硬盘内存运行可在服务器物理断电或被查封后自动销毁易失性会话状态 |
| 客户端开源情况 | ${v.openSourceClients ? '全部客户端开源' : '闭源或部分组件开源'} | ${v.openSourceClients ? '社区与安全研究者可直接审计桌面/移动客户端源码是否存在遥测或后门' : '客户端二进制黑盒程度较高，信任基础更依赖第三方定期安全审计报告'} |
| 无日志审计依据 | ${v.noLogsAudit} | 需关注审计覆盖范围（仅基础设施配置还是包含客户端及密钥管理流水线） |
| Kill Switch / DNS 防泄漏 | ${v.killSwitch ? '支持' : '不支持'} / ${v.dnsLeakProtection ? '支持' : '不支持'} | 防止网络重连瞬间系统走默认公网网卡暴露真实 IP 与 DNS 请求 |
| IPv6 支持与处置 | ${v.ipv6Support} | 避免双栈宽带环境下 IPv6 流量跳过 IPv4 VPN 隧道直连泄漏 |
| 同时在线设备限制 | ${v.deviceLimitNote} | 多设备家庭共享或手机/笔记本/平板并行场景下的硬性并发门限 |

## ${h2PricingTitle}

| 计费方案 | 官方参考单价 | 周期实付口径与续费提醒 |
| :--- | :--- | :--- |
| 单月月付 | ${v.pricing.currency} ${v.pricing.monthlyPrice}/月 | 适合短期 1 个月出差或验证海外兼容，月均单价通常偏高 |
| 1 年期折算 | ${v.pricing.currency} ${v.pricing.annualMonthlyEquivalent}/月 | 一次性按年结清，适合明确有一年海外使用规划的个人用户 |
| 2 年/长周期折算 | ${v.pricing.twoYearMonthlyEquivalent ? `${v.pricing.currency} ${v.pricing.twoYearMonthlyEquivalent}/月` : '无更长周期额外折算'} | ${v.pricing.renewalNote} |
| 免费版 | ${v.freeTier ? v.freeTierNote : '无永久免费层级'} | ${v.freeTier ? '需严格确认免费层节点数量、速度限制或月度配额天花板' : '仅可通过短期退款保证进行售后风险隔离'} |

> 长期持有提醒：如非 Mullvad 固定费率模式，购买多年度促销后建议立即核查账户自动续费开关，并用 [VPN 续费成本计算器](/tools/renewal-cost/) 对比 3–5 年累计实际账单。

## 三、中国内地连通性、AI 工具与流媒体边界说明

- <strong>中国内地跨境表现</strong>：\`${v.chinaPerformance.status}\` — ${v.chinaPerformance.note}。由于传统商业 VPN 普遍不采购国内三网入口与 IEPL/IPLC 跨境内网专线，如果在国内电脑手机上以稳定连接 ChatGPT、Claude 和晚高峰 4K 流媒体为第一优先级，应先对照 [VPN 与机场有什么区别](/compare/vpn-vs-airport/) 与 [WireGuard vs OpenVPN 协议对比](/articles/wireguard-vs-openvpn-speed/) 再决定是否适用。
- <strong>海外流媒体与 AI 支持</strong>：${v.aiStreaming.netflix}；${v.aiStreaming.chatgpt}。需要记住：在海外使用商业 VPN 时，大型共享出口 IP 段同样可能遇到 Cloudflare 人机验证，部分产品提供静态/独享附加选项需额外付费。
${sec ? `- <strong>专项隐私安全备忘</strong>：${sec.notes || sec.auditFirm || '已纳入本站 11 款隐私安全审计矩阵对比。'}` : ''}

## 四、优势、局限与场景匹配决策

- <strong>核心优势</strong>：${v.advantages.join('；')}
- <strong>明显局限</strong>：${v.limitations.join('；')}
- <strong>最适合选购人群</strong>：${v.suitableUsers.join('；')}
- <strong>应避开或改选替代的人群</strong>：${v.unsuitableUsers.join('；')}

## 五、相关对比与隐私矩阵入口

${vPairs.length ? vPairs.map(p => `- [${p.targetKeyword}](${p.targetUrl})`).join('\n') : `- [将 ${v.brandName} 加入 VPN 交互比较器](/compare/?type=vpn&ids=${v.brandId},nordvpn)`}
- [全部 11 款传统 VPN 隐私安全审计矩阵](/risk/privacy-audits/)
- [免费 VPN 与付费 VPN 深度对比](/vpn/free-vs-paid/)
- [使用 VPN 选择助手按设备数与预算筛选](/tools/vpn-selector/)

## 六、常见问题（FAQ）

<details>
<summary><strong>1. ${v.brandName} 是否经过独立第三方无日志审计？</strong></summary>
<p>${v.noLogsAudit}。此外其客户端开源程度为“${v.openSourceClients ? '全部开源' : '闭源或部分组件开源'}”，服务器运行策略为“${v.ramOnlyServers ? 'RAM-Only 无盘模式' : '非纯无盘或混合全盘加密'}”。</p>
</details>

<details>
<summary><strong>2. ${v.brandName} 支持多少台设备同时连接？能否装在家用路由器上？</strong></summary>
<p>${v.deviceLimitNote}。若需要覆盖超过设备上限的家用设备，通常可将支持 WireGuard 或 OpenVPN 配置文件的版本部署在兼容路由器上（仅占用 1 个设备位），具体须核对官方手动配置文档。</p>
</details>

<details>
<summary><strong>3. ${v.brandName} 适合在中国内地作为日常主力工具使用吗？</strong></summary>
<p>本站尚未在中国内地运营商网络下对其进行实测，当前状态标注为 <code>not_tested</code>。鉴于传统 VPN 缺少国内中转优化且容易受到特定时段 UDP/TLS 阻断影响，内地长期日常刚需建议先阅读 <a href="/compare/vpn-vs-airport/">VPN 与机场区别分析</a> 再做决定。</p>
</details>
`;
  ensureWrite(`vpn/reviews/${v.slug}/index.md`, md, true);
  vpnCount++;
}

// 3. Generate 24 Client software entity pages (archetype-differentiated & enriched > 1,200 Hanzi)
let clientCount = 0;
for (const c of clients) {
  const cPairs = pairs.filter(p => p.productType === 'client' && (p.productA === c.clientId || p.productB === c.clientId));
  const platStr = c.platforms.join(' ');
  const isRouter = /OpenWrt|Router|ImmortalWrt/i.test(platStr);
  const isIosOnly = c.platforms.length <= 2 && /iOS|iPadOS/i.test(platStr) && !/Windows|Android/i.test(platStr);
  const isAndroidFocus = /Android/i.test(platStr) && !/Windows/i.test(platStr);
  const isLimited = c.maintenanceStatus !== 'active';

  const archetypeNote = isRouter
    ? `${c.name} 属于路由器/网关级系统代理界面，部署在 OpenWrt / ImmortalWrt 环境后可接管局域网内电视盒子（Apple TV）、游戏主机与不支持本地客户端的智能家居设备。部署前务必核对设备剩余 Flash 闪存、内存余量以及固件防火墙架构（firewall3 \`iptables\` vs firewall4 \`nftables\`），切勿直接在低配置 8MB/16MB 闪存老路由器强行刷入大体积规则集。`
    : isIosOnly
      ? `${c.name} 为苹果生态专用代理工具，受制于大陆区 App Store 政策下架隔离，必须使用海外区（如美区/港区/日区）Apple ID 登录 App Store 下载或兑换。严禁在 iPhone 系统“设置”顶部的 iCloud 栏登录他人共享账号，防止被远程开启查找功能锁定设备。`
      : isAndroidFocus
        ? `${c.name} 运行在 Android 系统 \`VpnService\` 虚拟网卡接口之上。使用国产定制 ROM（澎湃 OS、ColorOS、OriginOS、HarmonyOS）时，必须手动关闭智能省电/睡眠限制并在多任务后台锁卡，避免熄屏几分钟后进程被系统查杀断网。`
        : `${c.name} 定位为桌面或跨端多核客户端（基于 \`${c.kernel}\` 内核）。在个人电脑环境下使用时，不仅支持浏览器读取的 HTTP/SOCKS 系统代理端口，还需关注开发终端（Git、Docker、Node、Cursor/Copilot）是否需要开启 TUN 虚拟网卡模式才能接管全系统出站流量。`;

  const deploymentGuide = isRouter
    ? [
        `<strong>确认固件与架构包匹配</strong>：确认路由器架构（x86_64、aarch64 / arm64 等）及包管理器格式（旧版 <code>opkg</code> vs 24.10+ <code>apk</code>），严禁混装版本不匹配的第三方编译包。`,
        `<strong>选择合理代理模式</strong>：在 <code>fw4 (nftables)</code> 环境下优先评估原生兼容方案，尽量开启 Fake-IP 模式加速域名首次响应并减少国内站点 DNS 解析延迟。`,
        `<strong>做好配置备份与直连回滚逃生通道</strong>：在修改主路由器转发规则前导出完整备份，并在局域网保留 192.168 管理口直通规则防止路由锁死。`
      ]
    : isIosOnly
      ? [
          `<strong>仅在 App Store 切换外区账号</strong>：点击 App Store 右上角头像拉到底部退出国区账号，登录个人或合规外区账号安装后立即切回主账号。`,
          `<strong>导入通用格式并区分规则</strong>：点击首页加号或粘贴机场通用订阅链接，确认全局模式选“配置 / Rule”而非始终全局，否则国内微信支付与本地带宽将被拉偏。`,
          `<strong>开启 On Demand 按需连防断流</strong>：在设置中开启“按需连接”并排查 iCloud 专用代理冲突，若遇特定 Wi-Fi 断联可先关闭 IPv6 或尝试切换本地 DNS。`
        ]
      : [
          `<strong>核验唯一官方下载源</strong>：仅从 <code>${c.downloadSource}</code> 官方仓库 Releases 或商店页面获取安装包，核对 CPU 架构（ARM64 vs x64），绝对避开网盘整合同名包与百度竞价钓鱼站。`,
          `<strong>导入标准格式配置并严守分流</strong>：依据 <code>${c.configFormat}</code> 格式导入订阅，确认开启“Rule（规则）”分流；若需要接管命令行工具或桌面对话 IDE，则激活“TUN / 服务模式”。`,
          `<strong>不要把私有订阅发给陌生转换站</strong>：机场订阅地址含账号唯一 Token，需格式切换优先选用服务商自带转换接口或原生兼容该格式的客户端，避免订阅泄露被盗刷。`
        ];

  const md = `---
title: ${c.name} 客户端介绍、支持系统、官方下载来源与使用风险
description: ${c.name}（${c.kernel} 内核）完整档案：支持 ${c.platforms.join('/')}，配置格式 ${c.configFormat}，官方来源、部署要点及安全注意事项。
schemaType: SoftwareApplication
platforms:
  ${c.platforms.map(p => `- ${p}`).join('\n  ')}
pubDate: 2026-11-27
updatedDate: 2026-11-28
---

# ${c.name} 客户端软件全解（2026 架构与配置档案）

<strong>核心结论（Answer-First）</strong>：<strong>${c.name}</strong> 是基于 <strong>${c.kernel}</strong> 内核的第三方代理客户端，主打“${c.positioning}”。支持 <strong>${c.platforms.join('、')}</strong>，主要读取 <strong>${c.configFormat}</strong> 格式配置文件，当前维护状态标注为 <strong>${c.maintenanceStatus === 'active' ? '活跃维护' : c.maintenanceStatus === 'limited' ? '维护受限（含安全警告）' : '需单独核查更新状态'}</strong>。请注意所有第三方开源或买断空壳客户端本身<strong>不包含任何节点流量</strong>，使用前须核实机场是否开放第三方通用订阅导入。

<SourceNote
  status="${c.maintenanceStatus === 'active' ? 'verified' : c.maintenanceStatus === 'limited' ? 'conflict' : 'historical'}"
  verifiedAt="2026-11-28"
  updatedAt="2026-11-28"
  :sources="['第三方代理客户端.txt', 'data/clients.json', 'GitHub / 官方商店公开信息']"
  :limitations="[
    '客户端软件版本更新迅速，实际菜单文案或图标路径随最新 Release 版本微调',
    '本文为纯粹工程选型与安全规范档案，不绑定任何机场返佣或推广跳转链接'
  ]"
/>

## 一、核心技术参数与官方渠道

| 属性维度 | 核实规格详情 |
| :--- | :--- |
| 软件名称 | ${c.name}${c.aliases.length ? `（别名：${c.aliases.join(' / ')}）` : ''} |
| 代理内核 | ${c.kernel} |
| 支持操作系统 | ${c.platforms.join('、')} |
| 支持协议 | ${c.protocols.join('、')} |
| 配置文件格式 | ${c.configFormat} |
| 获取与下载渠道 | ${c.downloadSource}（[官方项目/商店地址 ↗](${c.officialUrl})） |
| 授权模式 | ${c.license} |
| 维护状态 | ${c.maintenanceStatus === 'active' ? '活跃维护' : c.maintenanceStatus === 'limited' ? '维护受限（含安全警告）' : '需单独核查更新状态'} |

## 二、${isRouter ? '路由器部署机理与架构特性' : isIosOnly ? '苹果沙盒机制与外区规范' : isAndroidFocus ? '安卓系统虚拟网卡与后台保活要点' : '系统代理与 TUN 接管能力解析'}

${archetypeNote}

- <strong>主要优势</strong>：${c.pros.join('；')}
- <strong>现实限制</strong>：${c.limitations.join('；')}
- <strong>适用人群</strong>：${c.suitableUsers.join('；')}

## 三、三步安全获取与基础部署清单

${deploymentGuide.map((step, idx) => `${idx + 1}. ${step}`).join('\n')}

## 四、下载安全与高危仿冒预警

${c.riskNotes.map(r => `- <strong>安全提醒</strong>：${r}`).join('\n')}
${isLimited ? `\n> <strong>维护提醒</strong>：由于 ${c.name} 在现阶段被标记为“${c.maintenanceStatus === 'limited' ? '维护受限' : '状态需单独复核'}”，若您正在筹备新设备环境且非强依赖其特化功能，建议同步对比同阵营活跃工具后再安装。\n` : ''}

## 五、机场订阅兼容边界（勿盲目安装空壳软件）

并非所有机场服务商都允许将节点导出到 <strong>${c.name}</strong> 中。根据本站整理的品牌档案，包括飞猫云、隐形人、SOGO云、Firefly（2026-10起）、灵猫网络（2026-10起）、无忧链接（2026-10起）、闪跃、全球云在内的品牌当前资料显示仅限自家专属客户端登录，不提供通用 Clash/Base64/sing-box 订阅。建议购买任何套餐前先打开 [客户端兼容性查询工具](/tools/compatibility/?client=${c.clientId}) 一键过滤可用品牌。

${cPairs.length ? `## 六、同定位软件对比入口\n\n${cPairs.map(p => `- [${p.targetKeyword}](${p.targetUrl})`).join('\n')}\n` : ''}
## ${cPairs.length ? '七' : '六'}、常见问题（FAQ）

<details>
<summary><strong>1. 安装完 ${c.name} 之后就能直接连接外网吗？</strong></summary>
<p>不能。${c.name} 仅是本地代理协议与规则调度器（俗称空壳客户端），不含任何免费或付费境外服务器节点。您必须自行部署节点或从支持第三方订阅导入的机场获取 <code>${c.configFormat}</code> 配置链路后方可使用。</p>
</details>

<details>
<summary><strong>2. 如果某款机场只给了官网客户端、不支持导入 ${c.name} 怎么办？</strong></summary>
<p>纯专属客户端服务商通常在服务器端禁用通用订阅格式拉取，强行转化无法绕过鉴权机制。若您的设备必须依赖 ${c.name}，在选型阶段请优先筛掉仅限专属端品牌，选择如 <a href="/reviews/guangsu/">光速云</a> 或其他开放通用订阅的服务商。</p>
</details>

<details>
<summary><strong>3. 在哪里可以对比 ${c.name} 与其他同类客户端的功能差异？</strong></summary>
<p>您可以使用本站的 <a href="/tools/client-compare/?clientA=${c.clientId}">交互式客户端比较器</a> 自选另一款工具同台核对内核、协议及平台授权差异。</p>
</details>

<RelatedArticles
  :items="[
    { title: '客户端横向比较器', href: '/tools/client-compare/', desc: '自选两款客户端比对内核与平台' },
    { title: '桌面端安装配置教程', href: '/guides/desktop-setup/', desc: 'Win/macOS/Linux 安装与架构区分' },
    { title: '移动端配置安全指南', href: '/guides/mobile-setup/', desc: 'iOS 外区安全下载与安卓防仿冒' }
  ]"
/>
`;
  ensureWrite(`clients/${c.slug}/index.md`, md, true);
  clientCount++;
}

// 4. Generate 29 curated comparison pair pages (excluding vpn-vs-airport & iepl-vs-iplc already hand-authored)
let cmpCount = 0;
for (const cp of pairs) {
  if (cp.comparisonId === 'vpn-vs-airport' || cp.comparisonId === 'iepl-vs-iplc') continue;
  const relFile = cp.targetUrl.replace(/^\/+/, '') + 'index.md';

  if (cp.productType === 'airport') {
    const a = brands.find(b => b.brandId === cp.productA);
    const b = brands.find(x => x.brandId === cp.productB);
    if (!a || !b) continue;
    const isDuplicateSpeedWarning =
      (a.brandId === 'guangsu' && b.brandId === 'xiaoming') ||
      (a.brandId === 'xiaoming' && b.brandId === 'guangsu');

    const md = `---
title: ${cp.targetKeyword}：套餐价格、线路协议、客户端与实测证据全面对比
description: 深入比较 ${a.brandName} 与 ${b.brandName} 的月付/年付门槛、每GB成本、IEPL/IPLC线路资料、第三方客户端兼容性、AI/流媒体支持及数据冲突。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
comparisonId: ${cp.comparisonId}
primaryKeyword: ${cp.targetKeyword}
canonical: ${cp.canonicalUrl}
---

# ${cp.targetKeyword}（2026 多维度实证对比）

<strong>核心结论（Answer-First）</strong>：
- <strong>选 [${a.brandName}](/reviews/${a.slug}/)</strong>（[套餐详情](/brands/${a.slug}/)）：${a.suitableUsers.join('；')}。${a.thirdPartySubscription === true ? '支持第三方 Clash/Shadowrocket 订阅。' : a.thirdPartySubscription === false ? '仅限自研专属客户端。' : ''}
- <strong>选 [${b.brandName}](/reviews/${b.slug}/)</strong>（[套餐详情](/brands/${b.slug}/)）：${b.suitableUsers.join('；')}。${b.thirdPartySubscription === true ? '支持第三方 Clash/Shadowrocket 订阅。' : b.thirdPartySubscription === false ? '仅限自研专属客户端。' : ''}
- <strong>价格门槛差异</strong>：${a.brandName} 月付最低 ${a.minMonthlyPrice !== null ? `¥${a.minMonthlyPrice}/月` : '无独立月付'}（折算最低 ¥${a.minMonthlyEquivalent ?? '待核'}/月），${b.brandName} 月付最低 ${b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}/月` : '无独立月付'}（折算最低 ¥${b.minMonthlyEquivalent ?? '待核'}/月）。
${isDuplicateSpeedWarning ? '\n> <strong>重大数据审计警示</strong>：原始文本资料中，光速云与小明Cloud 的 2026-10-19 5 地区文本测速数字完全一字不差，疑似复制串行，因此两者均禁止使用该组文本数值宣称速度胜出。\n' : ''}

## 一、核心参数并排对比表

| 比较维度 | ${a.brandName} | ${b.brandName} |
|---|---|---|
| 运营年份(资料) | ${a.foundedYear || '待核实'} | ${b.foundedYear || '待核实'} |
| 月付最低门槛 | ${a.minMonthlyPrice !== null ? `¥${a.minMonthlyPrice}/月` : '无独立月付记录'} | ${b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}/月` : '无独立月付记录'} |
| 折算最低月价 | ${a.minMonthlyEquivalent !== null ? `¥${a.minMonthlyEquivalent}/月` : '待核实'} | ${b.minMonthlyEquivalent !== null ? `¥${b.minMonthlyEquivalent}/月` : '待核实'} |
| 一次性不限时包 | ${a.hasUnlimitedPack ? '有' : '无记录'} | ${b.hasUnlimitedPack ? '有' : '无记录'} |
| 线路架构(声明) | ${a.networkTypes.join(' / ') || '待核实'} | ${b.networkTypes.join(' / ') || '待核实'} |
| 协议资料 | ${a.protocols.join(' / ') || '待核实'} | ${b.protocols.join(' / ') || '待核实'} |
| 自研客户端 | ${a.proprietaryClient === true ? '有' : a.proprietaryClient === false ? '无' : '待核实'} | ${b.proprietaryClient === true ? '有' : b.proprietaryClient === false ? '无' : '待核实'} |
| 第三方订阅导入 | ${a.thirdPartySubscription === true ? '支持' : a.thirdPartySubscription === false ? '不支持' : '待核实'} | ${b.thirdPartySubscription === true ? '支持' : b.thirdPartySubscription === false ? '不支持' : '待核实'} |
| 08-11 原始测速图 | ${a.hasMeasuredScreenshot ? '有原始截图' : '暂无'} | ${b.hasMeasuredScreenshot ? '有原始截图' : '暂无'} |
| 设备在线限制 | ${a.deviceLimit} | ${b.deviceLimit} |
| 优惠码 | ${a.couponCode || '待核实'} | ${b.couponCode || '待核实'} |

## 二、具体差异与场景决策

1. <strong>客户端自由度差异</strong>：${a.brandName}（${a.clientNotes}）；而 ${b.brandName}（${b.clientNotes}）。如果您有软路由 OpenClash 或 iPhone Shadowrocket 使用需求，务必避开仅支持专属客户端的一方。
2. <strong>入门预算与容错成本</strong>：${a.brandName} 月付最低 ${a.minMonthlyPrice !== null ? `¥${a.minMonthlyPrice}/月` : '暂无月付纪录'}（折算低至 ${a.minMonthlyEquivalent !== null ? `¥${a.minMonthlyEquivalent}/月` : '待核实'}），${a.hasUnlimitedPack ? '支持不限时按量包' : '无不限时按量包记录'}；${b.brandName} 月付最低 ${b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}/月` : '暂无月付纪录'}（折算低至 ${b.minMonthlyEquivalent !== null ? `¥${b.minMonthlyEquivalent}/月` : '待核实'}），${b.hasUnlimitedPack ? '支持不限时按量包' : '无不限时按量包记录'}。首次验证强烈建议选月付而非直接年付。
3. <strong>数据透明度与冲突提醒</strong>：
   - <strong>${a.brandName}</strong>：${a.conflicts.join('；') || '暂无记录冲突'}
   - <strong>${b.brandName}</strong>：${b.conflicts.join('；') || '暂无记录冲突'}

## 三、常见选购疑问与实证对比结论（FAQ）

<details>
<summary><strong>1. ${a.brandName} 和 ${b.brandName} 新手先买哪家的试用风险更低？</strong></summary>
<p>优先选择月付起步门槛更低、支持不限设备数或具备 2026-08-11 原始测速截图的一方进行首月晚高峰（20:00–23:30）实测验收。${a.hasMeasuredScreenshot && !b.hasMeasuredScreenshot ? `${a.brandName} 具备原始 08-11 截图记录；` : !a.hasMeasuredScreenshot && b.hasMeasuredScreenshot ? `${b.brandName} 具备原始 08-11 截图记录；` : ''}严禁首单直接购买两年或三年长约。</p>
</details>

<details>
<summary><strong>2. 如果我家里有 OpenWrt 软路由或 iPhone 小火箭（Shadowrocket），两家都能用吗？</strong></summary>
<p>${a.brandName}：${a.clientNotes}；${b.brandName}：${b.clientNotes}。只要标注为“仅限专属客户端”，就无法导出通用订阅给软路由或第三方开源客户端。</p>
</details>

## 四、独立评测、套餐核实与交互对比

- 阅读独立中立评测：[${a.brandName} 独立评测](/reviews/${a.slug}/) · [${b.brandName} 独立评测](/reviews/${b.slug}/)
- 核查商业套餐与注册入口：[${a.brandName} 商业详情](/brands/${a.slug}/) · [${b.brandName} 商业详情](/brands/${b.slug}/)
- 在 [多产品交互比较中心](/compare/?type=airport&ids=${a.brandId},${b.brandId}) 继续添加第 3、4 个品牌并排审视，或阅读 [20元左右月付机场挑选指南](/articles/20-yuan-monthly-airport-guide/) 与 [如何判断晚高峰真实质量](/articles/how-to-judge-airport-evening-peak/)。

## 五、注册入口（商业披露）

<AffiliateCTA brand-id="${a.brandId}" compact />
<AffiliateCTA brand-id="${b.brandId}" compact />
`;
    ensureWrite(relFile, md, true);
    cmpCount++;
  } else if (cp.productType === 'vpn') {
    const a = vpns.find(v => v.brandId === cp.productA);
    const b = vpns.find(v => v.brandId === cp.productB);
    if (!a || !b) continue;
    const md = `---
title: ${cp.targetKeyword}：管辖区、审计、设备数与续费成本全面对比
description: 对比传统 VPN ${a.brandName} 与 ${b.brandName} 的法律管辖、RAM-only、开源透明、独立无日志审计、同时在线设备与多年总支出差异。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-28
canonical: ${cp.canonicalUrl}
---

# ${cp.targetKeyword}（传统加密 VPN 横向对比）

<strong>核心结论（Answer-First）</strong>：
- <strong>选 [${a.brandName}](/vpn/reviews/${a.slug}/)</strong>：${a.suitableUsers.join('；')}。
- <strong>选 [${b.brandName}](/vpn/reviews/${b.slug}/)</strong>：${b.suitableUsers.join('；')}。
- <strong>共性边界限制</strong>：两款产品在中国内地三网直连表现均处于 <strong>尚未测试（\`not_tested\`）</strong> 状态，且本站对双方均<strong>无商业联盟返佣合作</strong>（按钮直达官网）。

<SourceNote
  status="verified"
  verifiedAt="2026-11-28"
  updatedAt="2026-11-28"
  :sources="['data/vpn-products.json', 'data/security-evidence.json']"
  :limitations="[
    '传统商业 VPN 重点对比海外隐私法律管辖、独立审计与多年续费差价，不承诺内地穿墙直连稳定性',
    '美元/欧元参考月价随官方活动或当地税率微调，续费标准价见各品牌账户后台账单页'
  ]"
/>

## 一、核心技术、隐私管辖与定价并排对比

| 比较维度 | ${a.brandName} | ${b.brandName} |
| :--- | :--- | :--- |
| 司法管辖区 | ${a.jurisdiction} | ${b.jurisdiction} |
| 核心协议 | ${a.protocols.join(' / ')} | ${b.protocols.join(' / ')} |
| RAM-Only 无盘服务器 | ${a.ramOnlyServers ? '是' : '否'} | ${b.ramOnlyServers ? '是' : '否'} |
| 客户端开源透明度 | ${a.openSourceClients ? '全部开源' : '闭源/部分开源'} | ${b.openSourceClients ? '全部开源' : '闭源/部分开源'} |
| 独立无日志审计 | ${a.noLogsAudit} | ${b.noLogsAudit} |
| 同时在线设备上限 | ${a.deviceLimit === -1 ? '不限' : `${a.deviceLimit} 台`} | ${b.deviceLimit === -1 ? '不限' : `${b.deviceLimit} 台`} |
| 免费版本情况 | ${a.freeTier ? a.freeTierNote : '无'} | ${b.freeTier ? b.freeTierNote : '无'} |
| 无条件退款保障 | ${a.refundDays > 0 ? `${a.refundDays} 天` : '无固定承诺'} | ${b.refundDays > 0 ? `${b.refundDays} 天` : '无固定承诺'} |
| 月付 / 长约折算 | ${a.pricing.currency} ${a.pricing.monthlyPrice} / ${a.pricing.twoYearMonthlyEquivalent ?? a.pricing.annualMonthlyEquivalent} | ${b.pricing.currency} ${b.pricing.monthlyPrice} / ${b.pricing.twoYearMonthlyEquivalent ?? b.pricing.annualMonthlyEquivalent} |

## 二、真实使用场景抉择：谁更适合您？

1. <strong>隐私管辖与开源审计敏感度对比</strong>：${a.brandName} 归属于 ${a.jurisdiction}（${a.noLogsAudit}）；${b.brandName} 归属于 ${b.jurisdiction}（${b.noLogsAudit}）。若您对客户端源码完全开源及 RAM-Only 无硬盘运作有严苛要求，请结合 [全部 11 款传统 VPN 隐私安全审计矩阵](/risk/privacy-audits/) 核对差异。
2. <strong>3 年持有总账与自动续费防坑</strong>：${a.brandName} 续费机制提示为“${a.pricing.renewalNote}”；${b.brandName} 为“${b.pricing.renewalNote}”。使用 [VPN 续费长期成本计算器](/tools/renewal-cost/) 可直接算出第 2–3 年账单涨幅差异。
3. <strong>国内访问刚需警示</strong>：如果您的真实目标是“在国内低延迟连 ChatGPT / Claude / 4K YouTube 并区分微信直连”，两者均非专门为国内跨境中转设计，应阅读 [VPN 与机场区别](/compare/vpn-vs-airport/) 或直接从 [独立机场评测库](/reviews/) 选型。

## 三、常见问题（FAQ）

<details>
<summary><strong>1. ${a.brandName} 和 ${b.brandName} 哪一款更适合多设备家庭同时挂机？</strong></summary>
<p>${a.brandName} 支持 ${a.deviceLimit === -1 ? '不限数量设备' : `${a.deviceLimit} 台设备`}（${a.deviceLimitNote}）；${b.brandName} 支持 ${b.deviceLimit === -1 ? '不限数量设备' : `${b.deviceLimit} 台设备`}（${b.deviceLimitNote}）。如果家中设备超过上限，可考虑安装官方路由器配置方案。</p>
</details>

<details>
<summary><strong>2. 这两款 VPN 的长期续费会涨价吗？如何避免续费扣款？</strong></summary>
<p>除 Mullvad 坚持 €5/月固定费率外，绝大多数传统商业 VPN 首期 1–2 年促销结束后都会按官网标准价大幅上调续费单价。下单后可在账户结算页面提前关闭自动续费，并在日历设置到期前 7 天提醒。</p>
</details>

延伸工具与评测：[${a.brandName} 独立档案](/vpn/reviews/${a.slug}/) · [${b.brandName} 独立档案](/vpn/reviews/${b.slug}/) · [在比较器中添加第 3 款 VPN](/compare/?type=vpn&ids=${a.brandId},${b.brandId})
`;
    ensureWrite(relFile, md, true);
    cmpCount++;
  } else if (cp.productType === 'client') {
    const a = clients.find(c => c.clientId === cp.productA);
    const b = clients.find(c => c.clientId === cp.productB);
    const md = `---
title: ${cp.targetKeyword}（2026 内核、平台、配置格式与选型差异）
description: 对比 ${cp.productA} 与 ${cp.productB} 的代理内核、平台兼容、配置格式兼容性、免费与付费门槛及安全维护状态。
pubDate: 2026-11-27
updatedDate: 2026-11-28
canonical: ${cp.canonicalUrl}
---

# ${cp.targetKeyword}

<strong>核心结论（Answer-First）</strong>：${a && b ? `<strong>${a.name}</strong> 主打“${a.positioning}”（内核：<code>${a.kernel}</code>）；<strong>${b.name}</strong> 主打“${b.positioning}”（内核：<code>${b.kernel}</code>）。两者均为纯本地代理“空壳软件”，自身不含节点，使用前须确认目标机场提供对应 <code>${a.configFormat}</code> / <code>${b.configFormat}</code> 通用订阅且仅从官方源码仓库或官方商店获取。` : '<strong>Mihomo（Clash.Meta 延续）</strong>生态侧重标准 Clash YAML 与可视化分流策略组，兼容市面上绝大多数机场一键订阅；<strong>sing-box</strong> 生态则采用统一高性能原生 JSON 内核，对现代新协议支持积极且适合极简路由配置。'}

<SourceNote
  status="verified"
  verifiedAt="2026-11-28"
  updatedAt="2026-11-28"
  :sources="['第三方代理客户端.txt', 'data/clients.json']"
  :limitations="[
    '客户端吞吐与内存表现受订阅规则数量与设备硬件配置影响，本文专注架构、格式兼容与权限维护边界对比',
    '本文不捆绑任何付费软件推广链接或具体机场商业广告'
  ]"
/>

## 一、核心技术规格与授权对比

${a && b ? `
| 对比维度 | ${a.name} | ${b.name} |
| :--- | :--- | :--- |
| 核心内核 | ${a.kernel} | ${b.kernel} |
| 支持系统 | ${a.platforms.join(' / ')} | ${b.platforms.join(' / ')} |
| 配置格式 | ${a.configFormat} | ${b.configFormat} |
| 授权费用 | ${a.license} | ${b.license} |
| 主要优势 | ${a.pros.join('；')} | ${b.pros.join('；')} |
| 风险提示 | ${a.riskNotes.join(' ')} | ${b.riskNotes.join(' ')} |
` : `
| 对比维度 | Mihomo (Clash.Meta) 生态 | sing-box 生态 |
| :--- | :--- | :--- |
| 代表客户端 | Clash Verge Rev、FlClash、Clash Mi、OpenClash、Nikki | sing-box 官方(SFA/SFI/SFM)、Hiddify、Karing、HomeProxy |
| 配置格式 | Clash YAML（国内机场生态普及率极高） | 原生 JSON（结构严谨，内存占用低） |
| 选型建议 | 机场直接给 Clash 订阅且偏好现成规则时首选 | 自建节点/多协议整合或追求极简现代内核时首选 |
`}

## 二、工程决策与部署注意事项

1. <strong>机场订阅兼容性决定先决门槛</strong>：如果您购买的机场仅提供标准 Clash YAML 链接而未提供 sing-box JSON 链接，选用 Mihomo 内核工具可免除本地规则转换损耗；若选择原生支持多格式的客户端（如 Karing / Hiddify），则对混合自建与机场订阅整合更省心。
2. <strong>严防非官方下载渠道投毒</strong>：切勿在搜索引擎竞价排名前列站点或国内第三方打包站下载所谓“绿色汉化版”，务必从官方 GitHub Releases 或外区 App Store 正规页面安装。
3. <strong>设备迁移与路由冲突防踩坑</strong>：在同一设备测试两款客户端时，切勿同时打开两者的系统代理或 TUN 虚拟网卡，切换软件前应彻底退出旧客户端并还原代理端口设置。

## 三、常见问题（FAQ）

<details>
<summary><strong>1. 从其中一个客户端迁移到另一个客户端时，需要重新买机场套餐吗？</strong></summary>
<p>不需要。只要您的服务商支持第三方通用订阅（而非飞猫云/隐形人等纯专属登录客户端），同一份订阅账号可以直接改用新客户端支持的配置格式参数导入（如改用 <code>&flag=clash</code> 或 <code>sing-box</code> 格式），注意绝对不要把带 Token 的私有订阅复制给未知的陌生在线转换网站。</p>
</details>

<details>
<summary><strong>2. 两款客户端谁的网速上限更高？</strong></summary>
<p>在现代 PC 与旗舰手机芯片上，代理实际体感速度 95% 以上取决于机场跨境链路质量与本地运营商晚高峰拥堵情况；本地软件本身造成的传输速率差异微乎其微，更应关注操作界面顺手度、TUN 驱动稳定性与规则覆写能力。</p>
</details>

使用工具交互对比任意客户端：[客户端比较器](/tools/client-compare/) · [客户端兼容性查询](/tools/compatibility/)
`;
    ensureWrite(relFile, md, true);
    cmpCount++;
  }
}

console.log(`Generated pages -> brands: ${brandCount}, vpns: ${vpnCount}, clients: ${clientCount}, comparisons: ${cmpCount}`);
