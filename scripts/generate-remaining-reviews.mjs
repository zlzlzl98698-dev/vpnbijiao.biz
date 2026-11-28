import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const DATA = path.join(ROOT, 'data');

const brands = JSON.parse(fs.readFileSync(path.join(DATA, 'brands.json'), 'utf8')).items;
const plans = JSON.parse(fs.readFileSync(path.join(DATA, 'pricing.json'), 'utf8')).items;
const tests = JSON.parse(fs.readFileSync(path.join(DATA, 'test-records.json'), 'utf8')).items;
const pairs = JSON.parse(fs.readFileSync(path.join(DATA, 'comparison-pairs.json'), 'utf8')).items;

// Remaining 13 brands whose primary docs are single-entry summaries, PNG-only, 5.6-yuan tier, or truncated historical
const remainingSlugs = [
  'tiziyun', 'kexin', 'sujie', 'jilian', 'guangnian', 'yuzhou',
  'dalaoyun', 'shandianshu', 'yunjiexian', 'liulianyun', 'shenxing', 'huanqiuti', 'langwang'
];

function writeReview(slug, content) {
  const out = path.join(DOCS, 'reviews', slug, 'index.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, content, 'utf8');
}

for (const slug of remainingSlugs) {
  const b = brands.find(x => x.slug === slug);
  if (!b) throw new Error(`Missing brand in data/brands.json: ${slug}`);

  const bPlans = plans.filter(p => p.brandId === b.brandId);
  const bPng = tests.find(t => t.brandId === b.brandId && t.batch.includes('2026-08-11'));
  const peerPairs = pairs.filter(p => p.productType === 'airport' && (p.productA === b.brandId || p.productB === b.brandId));

  // Archetype classification per Chapter 7.3 & 7.4
  let archetype = 'dual-starter';
  if (slug === 'langwang') archetype = 'historical-truncated';
  else if (['dalaoyun', 'shandianshu', 'yunjiexian', 'liulianyun', 'shenxing', 'huanqiuti'].includes(slug)) archetype = 'low-entry-cluster';
  else if (slug === 'kexin' || slug === 'yuzhou') archetype = 'png-with-gaps';

  const planSummaryLine = bPlans.length
    ? `${bPlans[0].planName}（${bPlans[0].billingCycleLabel} ¥${bPlans[0].totalPrice} / ${bPlans[0].trafficQuotaRaw}）`
    : '套餐明细待核实';

  const pngSection = bPng
    ? `<figure class="vb-evidence-fig">
  <img src="${bPng.evidenceImage}" alt="${b.brandName} 2026-08-11 原始测速截图" width="1122" height="1402" loading="lazy" style="max-width:500px;width:100%;height:auto;border-radius:10px;border:1px solid #e4e7ec;" />
  <figcaption>测试时间：${bPng.testedAt}（${bPng.backend} · 显示协议：${bPng.protocolDisplayed}）。${bPng.notes}</figcaption>
</figure>`
    : `本期 \`2026-08-11\` 原始测速资料包及 \`2026-10-19\` 文本测试中均<strong>未收录 ${b.brandName} 的独立实测数据</strong>（状态：<code>not_tested</code>）。站在客观评测立场，本站严禁用其他品牌的跑分数字替代说明。`;

  const compareBlock = peerPairs.length
    ? peerPairs.map(p => `- [${p.targetKeyword}](${p.targetUrl})`).join('\n')
    : `- [在交互比较中心将 ${b.brandName} 与光速云等品牌并排比对](/compare/?type=airport&ids=guangsu,${b.brandId})`;

  const faqList = [
    {
      q: `${b.brandName}支持 Clash Verge Rev 和 Shadowrocket 第三方客户端吗？`,
      a: b.thirdPartySubscription === true
        ? `支持。现有资料表明 ${b.brandName} 允许通过第三方通用订阅导入 Clash/Shadowrocket 等开源客户端，部分资料同时提到配备自研端。`
        : `目前资料未明确确认第三方通用订阅或自研详情（clientNotes：${b.clientNotes}），购买前须先核实官方后台。`
    },
    {
      q: `${b.brandName}目前公开的资料还缺少哪些关键信息？`,
      a: b.conflicts.length
        ? `本站数据审计标注以下待核实与冲突项：${b.conflicts.join('；')}。另外该品牌均缺乏独立的 2026-08-19 分平台 AI/流媒体扫描与晚高峰三网追踪。`
        : `缺乏长期晚高峰测速图、完整设备并发规则及透明退款条文，下单前应遵循小额验证原则。`
    },
    {
      q: `${b.brandName}入库的价格入门门槛是多少？优惠码是什么？`,
      a: `当前入库首选记录为：${planSummaryLine}；记录优惠码为 ${b.couponCode || '暂无核实码'}（${b.couponRestrictions || '适用条件需以官网为准'}）。`
    }
  ];

  // Build distinctly ordered sections per archetype
  let sections = '';
  if (archetype === 'historical-truncated') {
    sections = `
## 一、高危历史保存警示与“截150G”数据残缺说明

<ObservatoryReport mode="snapshot" brand-id="${b.brandId}" />

1. <strong>为什么列为 <code>historical_record_check_required</code>？</strong> 浪网档案全部来自 <code>2026-08-09</code> 历史批次记录，未参与 <code>2026-08-11</code> 实测 PNG 验证与 <code>2026-10-19</code> 追踪更新，入口链接明确注明不保证当前依然有效。
2. <strong>入门档“截150G”截断冲突</strong>：原始资料中入门套餐流量截图遭到遮挡截断（仅可辨识为“截150G”字样），且官方未标明成立年份、支持国家地区、使用协议、支付方式及同时在线设备限制，也无法判断客户端是否支持第三方 Clash 导入。

## 二、29 条历史全周期价目记录（按月/季/半/年/两年/三年展开）

<ObservatoryReport mode="pricing-value" brand-id="${b.brandId}" title="浪网 29 条历史全周期价目归档" />

- <strong>核心价格定位观察</strong>：浪网历史套餐包含月付 ¥120（800G → ¥0.150/GB）等中高端容量与长周期阶梯，但由于缺乏连续活跃验证与任何测速截图，<strong>绝对不应在未彻底验证其现役可用性时预付季付至三年付大额周期</strong>。

## 三、测速实证缺口与理性替代路径

<ObservatoryReport mode="performance" brand-id="${b.brandId}" />

${pngSection}

- 若希望挑选信息透明、拥有清晰节点图证和双客户端支持的替代品，建议直接使用 [品牌替代方案中心](/risk/alternatives/) 或参阅 [光速云深度评测](/reviews/guangsu/)。`;
  } else if (archetype === 'low-entry-cluster') {
    const is56Group = ['dalaoyun', 'shandianshu', 'yunjiexian', 'liulianyun', 'huanqiuti'].includes(slug);
    sections = `
## 一、参数摘要定位与“低门槛梯队”审计提示

<ObservatoryReport mode="snapshot" brand-id="${b.brandId}" />

1. <strong>同系特征与参数高度重叠说明</strong>：${is56Group ? `${b.brandName} 属于当前资料库中的 5.6 元折算（¥67.2/年 / 每月 60GB，季付及以上 7 折）低入门梯队代表之一。审计显示它与同梯队的多个条目（大佬云、闪电鼠、云界线、榴莲云、环球梯）共享高度一致的文案结构、IEPL 声明及双支持客户端描述，且目前均只有单档入门摘要而缺乏多档完整月付表。` : `${b.brandName} 资料展示单档入门年付折算 ¥168/年（每月 120GB → 折合 ¥14/月），并主打新用户 7 折码 ${b.couponCode} 与“自研+第三方订阅双支持”。`}
2. <strong>具体冲突与格式警告</strong>：${b.conflicts.join('；')}。若推广入口或跳转链存在缺少 <code>#</code> 号或 <code>/</code> 符号等格式问题，本站组件已触发入口提示，点击跳转前需注意核对真实浏览器地址栏路径。

## 二、入库套餐算账：不要被“折算低月价”掩盖缺省信息

<ObservatoryReport mode="pricing-value" brand-id="${b.brandId}" title="${b.brandName} 已核实入门套餐档案" />

- 当前库内仅收录 ${bPlans.length} 条可用价目摘要（${planSummaryLine}）。由于缺少高阶大包月付表、设备在线上限数字以及透明退款承诺，若官网面板本身提供单月试水选项，建议优先花最小一笔月付测通后再考虑使用季付或年付 7 折码（<code>${b.couponCode}</code>）。

## 三、客户端开放兼容性评估与实测零记录披露

<ObservatoryReport mode="compatibility" brand-id="${b.brandId}" />

<ObservatoryReport mode="performance" brand-id="${b.brandId}" />

${pngSection}

## 四、横向同梯队比较与购买边界

${compareBlock}
- 同梯队低预算对比参考：[大佬云 vs 闪电鼠对比](/compare/airports/dalaoyun-vs-shandianshu/) · [云界线 vs 环球梯对比](/compare/airports/yunjiexian-vs-huanqiuti/) · [20元以内月付机场指南](/articles/20-yuan-monthly-airport-guide/)`;
  } else if (archetype === 'png-with-gaps') {
    sections = `
## 一、原始 PNG 实测图证与档案残缺的真实张力

<ObservatoryReport mode="performance" brand-id="${b.brandId}" />

${pngSection}

- <strong>核心实测与文本核查</strong>：${slug === 'kexin' ? '可信云虽拥有 2026-08-11 原始测速截图，但审计标注该截图底部完整日期文字不够清晰（manifest 记为 date-inferred 推算归档），同时正文标 VLESS 而截图显示 Shadowsocks；此外其完全未提供独立的 AI 与流媒体测试报告。' : '宇宙云在 2026-08-11 留存了一张清晰的喵速 VLESS 实测 PNG 截图（验证了当时确实采用 VLESS 节点），但在 2026-10-19 文本测速栏却彻底空缺，且客户端方面正文谨慎标明“待核实”而汇总表曾写“自研客户端”。'}

## 二、价格信息残缺情况（严格拒绝脑补填表）

<ObservatoryReport mode="pricing-value" brand-id="${b.brandId}" title="${b.brandName} 现有价格记录与缺失边界" />

- ${slug === 'kexin' ? `当前库内仅留存单一参考月付档（${planSummaryLine}，单价 ¥0.167/GB）及优惠码 <code>kkk333</code>，其余多档月付/年付或永久包价目均尚未公开核实。` : `宇宙云目前仅在档案中留下一笔历史年付起价（¥96/年），且<strong>具体每月流量 GB 额度至今未知</strong>，导致无法精确测算其每 GB 真实单价，亦无有效现役优惠码核实（历史称 YUZHOU553 8折）。`}

## 三、客户端与基础快照 + 同类对照

<ObservatoryReport mode="snapshot" brand-id="${b.brandId}" />

<ObservatoryReport mode="compatibility" brand-id="${b.brandId}" />

${compareBlock}`;
  } else {
    // dual-starter: tiziyun, sujie, jilian, guangnian
    sections = `
## 一、双模客户端优势（自研一键端 + 第三方 Clash/Shadowrocket 订阅）

<ObservatoryReport mode="compatibility" brand-id="${b.brandId}" />

- 在 2026 年下半年许多新机场只限死自家专属端的大环境下，<strong>${b.brandName}</strong> 资料明确支持 <strong>“官方自研客户端 + 第三方通用订阅导入”双模式</strong>（${b.clientNotes}）。这意味着无论是新手直接装官网一键软件，还是进阶用户导入 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或 [Shadowrocket](/clients/shadowrocket/) 写分流策略组，都不受生态锁死制约。

## 二、已入库入门价格与套餐缺口披露

<ObservatoryReport mode="pricing-value" brand-id="${b.brandId}" title="${b.brandName} 现有入门档与单位成本" />

- <strong>为什么当前只显示 1 档入门数据？</strong> 根据“缺资料绝不编造”原则，本站目前仅从原始档案中核实到 <strong>${planSummaryLine}</strong>（优惠码记录：<code>${b.couponCode}</code>），尚未取得其全套中大流量与不限时价格表，亦缺设备并发限制与退款政策声明，下单前需到官网商场页查看完整实时选项。

## 三、测速图证状态与协议差异核查

<ObservatoryReport mode="performance" brand-id="${b.brandId}" />

${pngSection}

- <strong>资料冲突提示</strong>：${b.conflicts.join('；') || '暂无直接数值矛盾，待补充更多周期及逐地区解锁报告'}。

## 四、同行直接对比与选型参考

<ObservatoryReport mode="snapshot" brand-id="${b.brandId}" />

${compareBlock}`;
  }

  const clientDeepNote = b.thirdPartySubscription === true
    ? `### 客户端实操与开源生态适配度（双支持优势分析）\n\n在实际部署环节，支持第三方通用订阅导入意味着您不需要被捆绑在单一的私有桌面软件之中。根据本站整理的 [客户端软件选型数据库](/clients/)：桌面端 Windows / macOS（区分 Intel 与 Apple Silicon M 系列芯片）及 Linux 桌面用户优先从 GitHub 官方 Releases 获取 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或 [v2rayN](/clients/v2rayn/)；苹果手机用户切记只在蓝色 App Store 登录外区账号获取 [Shadowrocket](/clients/shadowrocket/) 或免费平替 [Streisand](/clients/streisand/)，切勿登录系统设置 iCloud；安卓用户避开 Google Play 第三方接管的 NekoBox，改用官方签名 FlClash 或 v2rayNG。导入后保持 <code>Rule</code> 规则分流模式，切勿将订阅链接随意贴入陌生公共订阅转换网页以防 Token 泄露。\n\n### 买前资料完整性审查与理性消费底线\n\n哪怕 ${b.brandName} 具备上述双端兼容性与入门价格优势，评测依然坚持提醒读者关注两项客观事实边界：第一，本站收录的 ${b.brandName} 现有价目仅覆盖单条摘要，缺乏涵盖大流量月付、季度及不限时段的完整套餐表、明确设备同时在线数限制以及白纸黑字的退款条文；第二，缺少类似 [光速云深度评测](/reviews/guangsu/) 所归档的 \`2026-08-19\` 三网分化对照与 70 节点逐区 AI/流媒体扫描截图。因此最稳妥的决策路径始终是“先通过官方支持月付最小额度实地试跑自家晚上 21:00 宽带表现，验证节点延迟、协议连通性与 AI 可用度全部合格后，再决定是否加购长周期或优惠套餐”。`
    : `### 历史存续、缺失字段核实与替代迁移指导\n\n在本站建立品牌独立档案时，我们严格执行“不因缺少公开文档就自行脑补推荐”的编辑守则。针对 ${b.brandName} 当前呈现的信息缺口（例如缺少多周期完整价目表、缺少设备并发上限、或尚未经过独立 2026-08-19 逐平台解锁扫描测试），消费者在决策前应当采取更加审慎的保护措施：第一，绝对不要在未验证当前官方主站与工单可用性的前提下支付半年、年付乃至多年预付款；第二，核对结账页实时呈现的优惠码适用范围及支付渠道费用，谨防因链接路由符或旧批次文案滞后造成实付误差；第三，如果您的使用环境高度依赖 OpenWrt 家庭软路由（如 [OpenClash](/clients/openclash/)）或必须导入 [Clash Verge Rev](/clients/clash-verge-rev/) / [Shadowrocket](/clients/shadowrocket/) 精细定制规则，可先通过 [VPN 与客户端兼容性工具](/tools/compatibility/) 及 [品牌替代方案中心](/risk/alternatives/) 并排对比其他档案信息更完备、双模开放程度更明确的主力选项。`;

  const md = `---
title: ${b.brandName}深度评测：实测证据、价格信息核查与局限边界（2026）
description: ${b.brandName}独立评测档案：严格基于已核实数据评估其${b.networkTypes[0] || '线路架构'}、${planSummaryLine}门槛、客户端兼容性、08-11测速截图存在性及缺失数据边界，绝不填充虚假评测。
author: VPN比较研究编辑部
pubDate: 2026-11-27
updatedDate: 2026-11-27
verifiedAt: 2026-11-27
category: airport-review
primaryKeyword: ${b.brandName}深度评测
secondaryKeywords:
  - ${b.brandName}怎么样
  - ${b.brandName}测评
  - ${b.brandName}优惠码${b.couponCode || ''}
  - ${b.brandName}支持Clash吗
searchIntent: commercial_investigation
entityIds:
  - ${b.brandId}
dataStatus: ${b.serviceStatus === 'historical_record_check_required' ? 'historical' : b.hasMeasuredScreenshot ? 'measured' : 'vendor'}
faq:
${faqList.map(f => `  - q: ${f.q}\n    a: ${f.a}`).join('\n')}
---

# ${b.brandName}深度评测：真实档案边界、兼容性与待核实清单

<strong>核心评测结论（Answer-First）</strong>：<strong>${b.brandName}</strong>（${b.foundedYear ? `资料标注始于 ${b.foundedYear} 年` : '开业年份待核实'}）在本站的核心特征为：<strong>${b.positioning}</strong>。按照“有据可依才写结论、信息缺失必须留白”的原则，该品牌当前核实到的入门记录为 <strong>${planSummaryLine}</strong>，线路资料描述为 <strong>${b.networkTypes.join(' / ') || '待核实'}</strong>，客户端路线为 <strong>${b.clientNotes}</strong>。<strong>评测最重要的提醒在于“信息不完整度提示”</strong>：${b.conflicts.join('；') || '仍缺乏完整逐区晚高峰测速与 AI 逐项解锁报告'}，因此在核实清楚官网最新实时套餐与客户端后台前，切忌大额长周期预付。

> 本文专注于独立评测与资料缺口审查；查看套餐条目与商业官方直达入口，请访问 [${b.brandName}商业详情页](/brands/${b.brandId}/)。

<SourceNote
  status="${b.serviceStatus === 'historical_record_check_required' ? 'historical' : b.conflicts.length ? 'conflict' : b.hasMeasuredScreenshot ? 'measured' : 'vendor'}"
  verifiedAt="2026-11-27"
  updatedAt="2026-11-27"
  :sources="['推广机场品牌清单.txt'${bPng ? ", '2026-08-11 原始测速资料包 V2'" : ''}, 'data/brands.json', 'data/pricing.json']"
  :limitations="[
    '${(b.conflicts[0] || '缺少完整多档价目与设备并发详情').replace(/'/g, '')}',
    '未见第三方独立无日志安全审计与逐节点 AI/流媒体扫描截图，AI 解锁支持状态标为 unverified'
  ]"
/>

${sections}

${clientDeepNote}

## 五、常见问题（FAQ）

${faqList.map((f, i) => `### ${i + 1}. ${f.q}\n${f.a}`).join('\n\n')}

---

- 返回商业详情页查看套餐入口：[前往 ${b.brandName} 商业详情页 →](/brands/${b.slug}/)
- 前往交互比较中心添加对比：[在比较器中横向核对 ${b.brandName}](/compare/?type=airport&ids=guangsu,${b.brandId})

<AffiliateCTA brand-id="${b.brandId}" label="前往 ${b.brandName} 官方入口核实 ↗" />
`;

  writeReview(b.slug, md);
}

console.log(`Generated ${remainingSlugs.length} archetype-differentiated reviews under docs/reviews/`);
