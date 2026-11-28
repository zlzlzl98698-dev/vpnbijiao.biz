<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import brandsData from '@data/brands.json';
import vpnData from '@data/vpn-products.json';
import pricingData from '@data/pricing.json';
import clientsData from '@data/clients.json';
import compatData from '@data/compatibility.json';
import CompareCenter from './CompareCenter.vue';
import AffiliateCTA from './AffiliateCTA.vue';
import { trackEvent } from '../analytics';

type ToolId =
  | 'vpn-compare'
  | 'airport-compare'
  | 'vpn-selector'
  | 'plan-calculator'
  | 'cost-per-gb'
  | 'renewal-cost'
  | 'vpn-or-airport'
  | 'client-compare'
  | 'compatibility'
  | 'speed-loss'
  | 'traffic-calculator'
  | 'alternative-selector';

const props = defineProps<{ toolId: ToolId }>();

// 3. VPN Selector state
const vpnBudget = ref('any');
const vpnFreeOnly = ref(false);
const vpnOpenSourceOnly = ref(false);
const vpnMinDevices = ref(1);

const matchedVpns = computed(() =>
  vpnData.items.filter((v) => {
    if (vpnFreeOnly.value && !v.freeTier) return false;
    if (vpnOpenSourceOnly.value && !v.openSourceClients) return false;
    const dev = v.deviceLimit === -1 ? 999 : v.deviceLimit;
    if (dev < vpnMinDevices.value) return false;
    if (vpnBudget.value === 'low' && (v.pricing.twoYearMonthlyEquivalent ?? v.pricing.annualMonthlyEquivalent) > 3.5) return false;
    return true;
  })
);

// 4. Plan Calculator state
const calcBrandId = ref('guangsu');
const calcYears = ref(2);
const calcSelectedPlans = computed(() =>
  pricingData.items.filter((p) => p.brandId === calcBrandId.value)
);
const calcPlanId = ref('guangsu-2');
const currentPlan = computed(() =>
  calcSelectedPlans.value.find((p) => p.planId === calcPlanId.value) || calcSelectedPlans.value[0]
);
const calcMultiYearCost = computed(() => {
  const p = currentPlan.value;
  if (!p) return null;
  if (p.billingCycle === 'one_time') return { total: p.totalPrice, note: '一次性不过期，按单次总额计（不随年数翻倍）' };
  const months = calcYears.value * 12;
  const perMonth = p.monthlyEquivalent ?? p.totalPrice;
  const total = Math.round(perMonth * months * 100) / 100;
  return { total, note: `按当前已知折算月价 ¥${perMonth}/月 × ${months} 个月估算（续费变价以官网为准）` };
});

// 5. Cost per GB state
const gbPrice = ref(25);
const gbQuota = ref(168);
const gbMonths = ref(1);
const gbMultiplier = ref(1);
const gbCostResult = computed(() => {
  if (gbPrice.value <= 0 || gbQuota.value <= 0 || gbMonths.value <= 0 || gbMultiplier.value <= 0) {
    return null;
  }
  const totalNominalGB = gbQuota.value * gbMonths.value;
  const effectiveGB = totalNominalGB / gbMultiplier.value;
  return {
    nominalPerGB: (gbPrice.value / totalNominalGB).toFixed(4),
    effectivePerGB: (gbPrice.value / effectiveGB).toFixed(4),
    effectiveGB: effectiveGB.toFixed(1)
  };
});

// 6. VPN Renewal Cost state
const renYears = ref(3);
const renUsdRate = ref(7.2);
const renewalRows = computed(() =>
  vpnData.items.map((v) => {
    const firstMo = v.pricing.twoYearMonthlyEquivalent ?? v.pricing.annualMonthlyEquivalent;
    const firstBlockMonths = v.pricing.twoYearMonthlyEquivalent ? 24 : 12;
    const renewMo = v.pricing.monthlyPrice; // conservative upper bound when official renewal varies
    const totalMonths = renYears.value * 12;
    const m1 = Math.min(totalMonths, firstBlockMonths);
    const m2 = Math.max(0, totalMonths - firstBlockMonths);
    const totalForeign =
      v.brandId === 'mullvad'
        ? 5 * totalMonths
        : Math.round((firstMo * m1 + v.pricing.annualMonthlyEquivalent * 1.45 * m2) * 100) / 100;
    return {
      brandName: v.brandName,
      currency: v.pricing.currency,
      firstPeriodMo: firstMo,
      mullvadFlat: v.brandId === 'mullvad',
      estTotalForeign: totalForeign,
      estTotalCny: Math.round(totalForeign * renUsdRate.value),
      note: v.pricing.renewalNote
    };
  })
);

// 7. VPN or Airport decision helper
const needChinaBypass = ref('yes');
const needOpenSourceAudit = ref('balanced');
const needCostControl = ref('monthly_traffic');

const decisionOutput = computed(() => {
  if (needChinaBypass.value === 'no' && needOpenSourceAudit.value === 'strict') {
    return {
      choice: '优先考虑：传统审计型 VPN（如 Mullvad / Proton VPN）',
      reason: '您无需针对中国内地跨境专线优化，且强依赖独立无日志审计、RAM-only 与法律管辖保护。',
      links: [{ text: '查看 Mullvad vs Proton VPN', href: '/compare/vpn/proton-vpn-vs-mullvad/' }]
    };
  }
  if (needChinaBypass.value === 'yes' && needCostControl.value === 'monthly_traffic') {
    return {
      choice: '优先考虑：代理机场服务（按月/年付流量计费，如光速云、星岛梦等）',
      reason: '您身处中国内地并注重低延迟访问 AI/流媒体与分流规则，代理机场的 IEPL/IPLC 专线与第三方客户端分流（Clash/小火箭）通常更契合。',
      links: [
        { text: '查看光速云评测', href: '/brands/guangsu/' },
        { text: '比较 32 家机场', href: '/compare/?type=airport' }
      ]
    };
  }
  return {
    choice: '建议：对比两种路线的具体差异后按主次需求双轨配置',
    reason: '若既要求海外端对端隐私审计又需内地稳定跨境传输，不建议盲目混为一谈，请先阅读区别分析。',
    links: [{ text: 'VPN 与机场区别深度分析', href: '/compare/vpn-vs-airport/' }]
  };
});

// 8. Client Compare state
const clientA = ref('clash-verge-rev');
const clientB = ref('flclash');
const clientObjA = computed(() => clientsData.items.find((c) => c.clientId === clientA.value) || clientsData.items[0]);
const clientObjB = computed(() => clientsData.items.find((c) => c.clientId === clientB.value) || clientsData.items[1]);

// 9. Compatibility Query state
const compatTargetClient = ref('clash-verge-rev');
const compatRows = computed(() =>
  compatData.items.map((c) => ({
    brandId: c.brandId,
    brandName: c.brandName,
    state: (c.clients as Record<string, string>)[compatTargetClient.value] || 'unverified',
    notes: c.notes
  }))
);

// 10. Speed Loss Calculator state
const baseMbps = ref(500);
const vpnMbps = ref(320);
const speedLossResult = computed(() => {
  if (baseMbps.value <= 0 || vpnMbps.value < 0) return null;
  const retention = Math.min(100, Math.max(0, (vpnMbps.value / baseMbps.value) * 100));
  const loss = 100 - retention;
  return {
    retention: retention.toFixed(1),
    loss: loss.toFixed(1)
  };
});

// 11. Traffic Estimator state
const hoursWeb = ref(2);
const hours1080p = ref(1);
const hours4k = ref(0.5);
const aiPrompts = ref(30);
const estMonthlyGB = computed(() => {
  // Explicit transparent assumptions: Web ~150MB/h, 1080p ~2.5GB/h, 4K ~7GB/h, AI text/images ~5MB/prompt
  const dailyGB = hoursWeb.value * 0.15 + hours1080p.value * 2.5 + hours4k.value * 7.0 + aiPrompts.value * 0.005;
  return Math.round(dailyGB * 30 * 10) / 10;
});

// 12. Alternative Selector state
const altBudgetMax = ref(25);
const altNeedThirdParty = ref(true);
const altNeedUnlimitedPack = ref(false);
const altMatches = computed(() =>
  brandsData.items.filter((b) => {
    const p = b.minMonthlyPrice ?? b.minMonthlyEquivalent ?? 999;
    if (p > altBudgetMax.value) return false;
    if (altNeedThirdParty.value && b.thirdPartySubscription !== true) return false;
    if (altNeedUnlimitedPack.value && !b.hasUnlimitedPack) return false;
    return true;
  })
);

const shareCopied = ref(false);

onMounted(() => {
  if (typeof window === 'undefined') return;
  const sp = new URLSearchParams(window.location.search);
  const b = sp.get('brand');
  if (b && brandsData.items.some((x) => x.brandId === b)) {
    calcBrandId.value = b;
    calcPlanId.value = sp.get('plan') || calcSelectedPlans.value[0]?.planId || '';
  }
  const y = Number(sp.get('years'));
  if (y >= 1 && y <= 5) {
    calcYears.value = y;
    renYears.value = y;
  }
  const price = Number(sp.get('price'));
  if (price > 0) gbPrice.value = price;
  const quota = Number(sp.get('quota'));
  if (quota > 0) gbQuota.value = quota;
  const months = Number(sp.get('months'));
  if (months > 0) gbMonths.value = months;
  const mult = Number(sp.get('mult'));
  if (mult >= 0.5) gbMultiplier.value = mult;
  const cli = sp.get('client');
  if (cli) compatTargetClient.value = cli;
  const cA = sp.get('clientA');
  const cB = sp.get('clientB');
  if (cA && clientsData.items.some((c) => c.clientId === cA)) clientA.value = cA;
  if (cB && clientsData.items.some((c) => c.clientId === cB)) clientB.value = cB;
  const bud = Number(sp.get('budget'));
  if (bud >= 5 && bud <= 200) altBudgetMax.value = bud;
});

async function copyToolShareLink() {
  if (typeof window === 'undefined') return;
  const sp = new URLSearchParams();
  if (props.toolId === 'plan-calculator') {
    sp.set('brand', calcBrandId.value);
    if (calcPlanId.value) sp.set('plan', calcPlanId.value);
    sp.set('years', String(calcYears.value));
  } else if (props.toolId === 'cost-per-gb') {
    sp.set('price', String(gbPrice.value));
    sp.set('quota', String(gbQuota.value));
    sp.set('months', String(gbMonths.value));
    sp.set('mult', String(gbMultiplier.value));
  } else if (props.toolId === 'compatibility') {
    sp.set('client', compatTargetClient.value);
  } else if (props.toolId === 'client-compare') {
    sp.set('clientA', clientA.value);
    sp.set('clientB', clientB.value);
  } else if (props.toolId === 'alternative-selector') {
    sp.set('budget', String(altBudgetMax.value));
  }
  const url = `${window.location.origin}${window.location.pathname}?${sp.toString()}`;
  try {
    await navigator.clipboard.writeText(url);
    shareCopied.value = true;
    setTimeout(() => {
      shareCopied.value = false;
    }, 2200);
  } catch {
    window.history.replaceState({}, '', `?${sp.toString()}`);
  }
}
</script>

<template>
  <div class="vb-tool-wrap">
    <!-- 1 & 2: Reuse CompareCenter cleanly for vpn-compare / airport-compare -->
    <CompareCenter v-if="toolId === 'vpn-compare' || toolId === 'airport-compare'" />

    <!-- 3: VPN Selector -->
    <div v-else-if="toolId === 'vpn-selector'" class="vb-card">
      <div class="vb-form-grid">
        <label>预算偏好
          <select v-model="vpnBudget" class="vb-input">
            <option value="any">不限预算</option>
            <option value="low">长约折算 ≤ $3.5/月</option>
          </select>
        </label>
        <label>最少同时连接设备数
          <input v-model.number="vpnMinDevices" type="number" min="1" max="20" class="vb-input" />
        </label>
        <label class="vb-check"><input v-model="vpnFreeOnly" type="checkbox" /> 仅看提供免费版</label>
        <label class="vb-check"><input v-model="vpnOpenSourceOnly" type="checkbox" /> 仅看客户端开源</label>
      </div>
      <p class="vb-result-head">匹配到 <strong>{{ matchedVpns.length }}</strong> 款传统 VPN 产品（按官方公开资料筛选）：</p>
      <div class="vb-mini-grid">
        <div v-for="v in matchedVpns" :key="v.brandId" class="vb-mini-card">
          <strong><a :href="`/vpn/reviews/${v.slug}/`">{{ v.brandName }}</a></strong>
          <div>管辖区：{{ v.jurisdiction }}</div>
          <div>设备上限：{{ v.deviceLimit === -1 ? '不限' : `${v.deviceLimit} 台` }} · 退款：{{ v.refundDays }} 天</div>
        </div>
      </div>
    </div>

    <!-- 4: Plan Calculator -->
    <div v-else-if="toolId === 'plan-calculator'" class="vb-card">
      <div class="vb-form-grid">
        <label>选择机场品牌
          <select v-model="calcBrandId" class="vb-input" @change="calcPlanId = calcSelectedPlans[0]?.planId || ''; trackEvent('plan_calculated', { brandId: calcBrandId })">
            <option v-for="b in brandsData.items" :key="b.brandId" :value="b.brandId">{{ b.brandName }}</option>
          </select>
        </label>
        <label>选择套餐档位
          <select v-model="calcPlanId" class="vb-input">
            <option v-for="p in calcSelectedPlans" :key="p.planId" :value="p.planId">
              {{ p.planName }}（¥{{ p.totalPrice }} / {{ p.billingCycleLabel }}）
            </option>
          </select>
        </label>
        <label>计划使用年限（年）
          <input v-model.number="calcYears" type="number" min="1" max="5" class="vb-input" />
        </label>
      </div>
      <div v-if="currentPlan && calcMultiYearCost" class="vb-calc-result">
        <div><strong>单期实付总额：</strong>¥{{ currentPlan.totalPrice }}（{{ currentPlan.billingCycleLabel }}）</div>
        <div><strong>折算月价：</strong>{{ currentPlan.monthlyEquivalent !== null ? `¥${currentPlan.monthlyEquivalent}/月` : '一次性总包' }}</div>
        <div><strong>流量配额与重置：</strong>{{ currentPlan.trafficQuotaRaw }} · {{ currentPlan.trafficResetCycle }}</div>
        <div><strong>名义每 GB 成本：</strong>{{ currentPlan.nominalCostPerGB !== null ? `¥${currentPlan.nominalCostPerGB}/GB` : '待核实' }}</div>
        <div><strong>{{ calcYears }} 年估算总支出：</strong><span class="vb-big-num">¥{{ calcMultiYearCost.total }}</span>（{{ calcMultiYearCost.note }}）</div>
        <div class="vb-share-row">
          <button type="button" class="vb-share-btn" @click="copyToolShareLink">
            {{ shareCopied ? '已复制当前参数链接 ✓' : '复制当前测算参数链接' }}
          </button>
        </div>
        <AffiliateCTA :brand-id="calcBrandId" compact />
      </div>
    </div>

    <!-- 5: Cost per GB Calculator -->
    <div v-else-if="toolId === 'cost-per-gb'" class="vb-card">
      <div class="vb-form-grid">
        <label>套餐实付总价（元）<input v-model.number="gbPrice" type="number" min="1" step="0.1" class="vb-input" /></label>
        <label>单期流量额度（GB）<input v-model.number="gbQuota" type="number" min="1" class="vb-input" /></label>
        <label>总可用月数（一次性包填 1）<input v-model.number="gbMonths" type="number" min="1" class="vb-input" /></label>
        <label>节点平均倍率（如 1 / 1.5 / 2）<input v-model.number="gbMultiplier" type="number" min="0.5" step="0.5" class="vb-input" /></label>
      </div>
      <div v-if="gbCostResult" class="vb-calc-result">
        <div><strong>名义每 GB 成本：</strong><span class="vb-big-num">¥{{ gbCostResult.nominalPerGB }} / GB</span></div>
        <div><strong>按 {{ gbMultiplier }}× 倍率折算实际可用流量：</strong>{{ gbCostResult.effectiveGB }} GB</div>
        <div><strong>倍率折算实际每 GB 成本：</strong><span class="vb-big-num">¥{{ gbCostResult.effectivePerGB }} / GB</span></div>
        <div class="vb-share-row">
          <button type="button" class="vb-share-btn" @click="copyToolShareLink">
            {{ shareCopied ? '已复制当前参数链接 ✓' : '复制当前单价计算链接' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 6: VPN Renewal Cost Calculator -->
    <div v-else-if="toolId === 'renewal-cost'" class="vb-card">
      <div class="vb-form-grid">
        <label>订阅评估年数（1–5 年）<input v-model.number="renYears" type="number" min="1" max="5" class="vb-input" /></label>
        <label>汇率参考（1 外币 ≈ 人民币）<input v-model.number="renUsdRate" type="number" min="5" max="10" step="0.1" class="vb-input" /></label>
      </div>
      <p class="vb-muted">注：除 Mullvad 坚持 €5/月固定无涨价外，多数商业 VPN 首期低价结束后按官网标准价续费，下表对续费期按保守估算（实际续费以账户后台账单为准）。</p>
      <div class="vb-table-wrap">
        <table>
          <thead><tr><th>VPN</th><th>首期折算月价</th><th>{{ renYears }}年估算外币总额</th><th>约合人民币</th><th>续费机制说明</th></tr></thead>
          <tbody>
            <tr v-for="r in renewalRows" :key="r.brandName">
              <td><strong>{{ r.brandName }}</strong></td>
              <td class="tabular-nums">{{ r.currency }} {{ r.firstPeriodMo }}/月</td>
              <td class="tabular-nums">{{ r.currency }} {{ r.estTotalForeign }}</td>
              <td class="tabular-nums">约 ¥{{ r.estTotalCny }}</td>
              <td>{{ r.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 7: VPN or Airport Selector -->
    <div v-else-if="toolId === 'vpn-or-airport'" class="vb-card">
      <div class="vb-form-grid">
        <label>是否主要在中国内地使用且看重低延迟访问 AI/流媒体？
          <select v-model="needChinaBypass" class="vb-input">
            <option value="yes">是，主要在国内网络环境下使用</option>
            <option value="no">否，主要在海外或跨国出差使用</option>
          </select>
        </label>
        <label>对第三方无日志独立审计与法律管辖的严格度？
          <select v-model="needOpenSourceAudit" class="vb-input">
            <option value="balanced">一般（主要看连接速度与价格）</option>
            <option value="strict">极高（必须独立审计 + RAM-only + 强隐私法）</option>
          </select>
        </label>
        <label>计费与客户端偏好？
          <select v-model="needCostControl" class="vb-input">
            <option value="monthly_traffic">接受按月流量计费 + Clash/小火箭分流</option>
            <option value="flat_app">希望不限流量 + 官方一键客户端</option>
          </select>
        </label>
      </div>
      <div class="vb-calc-result">
        <h3>{{ decisionOutput.choice }}</h3>
        <p>{{ decisionOutput.reason }}</p>
        <div class="vb-row-links">
          <a v-for="l in decisionOutput.links" :key="l.href" :href="l.href" class="vb-btn vb-btn--primary">{{ l.text }}</a>
        </div>
      </div>
    </div>

    <!-- 8: Client Compare -->
    <div v-else-if="toolId === 'client-compare'" class="vb-card">
      <div class="vb-form-grid">
        <label>客户端 A
          <select v-model="clientA" class="vb-input">
            <option v-for="c in clientsData.items" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
          </select>
        </label>
        <label>客户端 B
          <select v-model="clientB" class="vb-input">
            <option v-for="c in clientsData.items" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
          </select>
        </label>
      </div>
      <table>
        <thead><tr><th>比较项</th><th>{{ clientObjA.name }}</th><th>{{ clientObjB.name }}</th></tr></thead>
        <tbody>
          <tr><td>核心内核</td><td>{{ clientObjA.kernel }}</td><td>{{ clientObjB.kernel }}</td></tr>
          <tr><td>支持系统</td><td>{{ clientObjA.platforms.join(' / ') }}</td><td>{{ clientObjB.platforms.join(' / ') }}</td></tr>
          <tr><td>配置格式</td><td>{{ clientObjA.configFormat }}</td><td>{{ clientObjB.configFormat }}</td></tr>
          <tr><td>支持协议</td><td>{{ clientObjA.protocols.join('、') }}</td><td>{{ clientObjB.protocols.join('、') }}</td></tr>
          <tr><td>授权/费用</td><td>{{ clientObjA.license }}</td><td>{{ clientObjB.license }}</td></tr>
          <tr><td>风险提醒</td><td>{{ clientObjA.riskNotes.join(' ') }}</td><td>{{ clientObjB.riskNotes.join(' ') }}</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 9: Compatibility Query -->
    <div v-else-if="toolId === 'compatibility'" class="vb-card">
      <div class="vb-form-grid">
        <label>选择您要使用的第三方代理客户端
          <select v-model="compatTargetClient" class="vb-input" @change="trackEvent('compatibility_view', { meta: { client: compatTargetClient } })">
            <option value="clash-verge-rev">Clash Verge Rev (Win/Mac/Linux)</option>
            <option value="v2rayn">v2rayN (Win/Mac/Linux)</option>
            <option value="flclash">FlClash (Win/Android/Mac/Linux)</option>
            <option value="shadowrocket">Shadowrocket 小火箭 (iOS)</option>
            <option value="stash">Stash (iOS/macOS)</option>
            <option value="openclash">OpenClash (OpenWrt 软路由)</option>
            <option value="hiddify">Hiddify (跨平台 sing-box)</option>
          </select>
        </label>
      </div>
      <div class="vb-table-wrap">
        <table>
          <thead><tr><th>机场品牌</th><th>兼容性状态</th><th>客户端模式说明</th></tr></thead>
          <tbody>
            <tr v-for="row in compatRows" :key="row.brandId">
              <td><a :href="`/brands/${row.brandId}/`">{{ row.brandName }}</a></td>
              <td>
                <strong :style="{ color: row.state === 'supported' ? '#067647' : row.state === 'unsupported' ? '#b42318' : '#475467' }">
                  {{ row.state === 'supported' ? '资料支持导入' : row.state === 'unsupported' ? '不支持（仅限专属客户端）' : row.state === 'partial_or_supported' ? '支持通用订阅导入' : '待核实' }}
                </strong>
              </td>
              <td>{{ row.notes }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 10: Speed Loss Calculator -->
    <div v-else-if="toolId === 'speed-loss'" class="vb-card">
      <div class="vb-form-grid">
        <label>直连基准下载速度（Mbps）<input v-model.number="baseMbps" type="number" min="1" class="vb-input" /></label>
        <label>连接节点后实测下载速度（Mbps）<input v-model.number="vpnMbps" type="number" min="0" class="vb-input" /></label>
      </div>
      <div v-if="speedLossResult" class="vb-calc-result">
        <div><strong>速度保留率：</strong><span class="vb-big-num">{{ speedLossResult.retention }}%</span></div>
        <div><strong>速度损耗率：</strong><span class="vb-big-num">{{ speedLossResult.loss }}%</span></div>
        <p class="vb-muted">计算公式：保留率 = 连接后速度 ÷ 基准速度 × 100%；损耗率 = 100% − 保留率。请确保两组测速在相同运营商、时段及测速节点下完成。</p>
      </div>
    </div>

    <!-- 11: Traffic Estimator -->
    <div v-else-if="toolId === 'traffic-calculator'" class="vb-card">
      <div class="vb-form-grid">
        <label>每日网页/文档/AI 网页浏览（小时）<input v-model.number="hoursWeb" type="number" min="0" step="0.5" class="vb-input" /></label>
        <label>每日 1080P 流媒体观看（小时）<input v-model.number="hours1080p" type="number" min="0" step="0.5" class="vb-input" /></label>
        <label>每日 4K 视频观看（小时）<input v-model.number="hours4k" type="number" min="0" step="0.5" class="vb-input" /></label>
        <label>每日 AI 对话/生图次数<input v-model.number="aiPrompts" type="number" min="0" class="vb-input" /></label>
      </div>
      <div class="vb-calc-result">
        <div><strong>估算月流量需求：</strong><span class="vb-big-num">约 {{ estMonthlyGB }} GB / 月</span></div>
        <p class="vb-muted">估算假设：网页 ~150MB/时、1080P 视频 ~2.5GB/时、4K 视频 ~7GB/时、AI 对话均值 ~5MB/次（按 30 天计；若使用高倍率节点请再乘以节点倍率）。</p>
      </div>
    </div>

    <!-- 12: Alternative Selector -->
    <div v-else-if="toolId === 'alternative-selector'" class="vb-card">
      <div class="vb-form-grid">
        <label>月均预算上限（元/月）<input v-model.number="altBudgetMax" type="number" min="5" max="200" class="vb-input" /></label>
        <label class="vb-check"><input v-model="altNeedThirdParty" type="checkbox" @change="trackEvent('alternative_view')" /> 必须支持第三方订阅 (Clash/小火箭)</label>
        <label class="vb-check"><input v-model="altNeedUnlimitedPack" type="checkbox" /> 必须含一次性不限时包</label>
      </div>
      <div class="vb-result-head" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span>找到 <strong>{{ altMatches.length }}</strong> 个备选机场品牌：</span>
        <button type="button" class="vb-share-btn" @click="copyToolShareLink">
          {{ shareCopied ? '已复制当前筛选链接 ✓' : '复制当前预算筛选链接' }}
        </button>
      </div>
      <div class="vb-mini-grid">
        <div v-for="b in altMatches" :key="b.brandId" class="vb-mini-card">
          <strong>{{ b.brandName }}</strong>
          <div>月付起：{{ b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}` : '仅年付' }} · 折算起：{{ b.minMonthlyEquivalent !== null ? `¥${b.minMonthlyEquivalent}/月` : '待核' }}</div>
          <div>{{ b.networkTypes.join(' / ') || '线路待核' }}</div>
          <div style="margin-top:6px;font-size:12px;">
            <a :href="`/reviews/${b.slug}/`">独立评测</a> · <a :href="`/brands/${b.slug}/`">套餐与官网</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vb-form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}
.vb-form-grid label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  color: #344054;
}
.vb-form-grid label.vb-check {
  flex-direction: row;
  align-items: center;
  padding-top: 20px;
}
.vb-input {
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 13.5px;
  background: #ffffff;
  color: #182230;
}
.vb-calc-result {
  background: #f5f7fa;
  border: 1px solid #e4e7ec;
  border-radius: 10px;
  padding: 16px;
  line-height: 1.75;
  font-size: 14px;
}
.vb-big-num {
  font-size: 1.3rem;
  font-weight: 700;
  color: #175cd3;
  font-variant-numeric: tabular-nums;
}
.vb-mini-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px;
}
.vb-mini-card {
  border: 1px solid #e4e7ec;
  border-radius: 8px;
  padding: 12px;
  font-size: 13px;
  background: #ffffff;
}
.vb-muted { font-size: 12.5px; color: #667085; margin-top: 8px; }
.vb-result-head { font-size: 14px; margin: 10px 0; }
.vb-row-links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
.vb-table-wrap { overflow-x: auto; }
.vb-share-row { margin-top: 10px; }
.vb-share-btn {
  border: 1px solid #d0d5dd;
  background: #ffffff;
  color: #182230;
  border-radius: 6px;
  padding: 5px 12px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.vb-share-btn:hover {
  border-color: #175cd3;
  color: #175cd3;
}
</style>
