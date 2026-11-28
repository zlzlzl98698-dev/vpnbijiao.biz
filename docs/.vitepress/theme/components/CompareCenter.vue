<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import brandsData from '@data/brands.json';
import vpnData from '@data/vpn-products.json';
import availData from '@data/availability-records.json';
import metricsData from '@data/comparison-metrics.json';
import AffiliateCTA from './AffiliateCTA.vue';
import StatusBadge from './StatusBadge.vue';
import { trackEvent } from '../analytics';

type CompareMode = 'airport' | 'vpn';

const mode = ref<CompareMode>('airport');
const selectedIds = ref<string[]>(['guangsu', 'feimao', 'muguang']);
const onlyDiff = ref(false);
const search = ref('');
const maxMonthlyFilter = ref<number>(0);
const lineFilter = ref('all');
const protocolFilter = ref('all');
const clientFilter = ref('all');
const evidenceFilter = ref('all');
const shareCopied = ref(false);

// Custom user dimension weights (separate per product type)
const airportWeights = ref<Record<string, number>>(
  Object.fromEntries(metricsData.airportDimensions.map((d) => [d.id, d.weight]))
);
const vpnWeights = ref<Record<string, number>>(
  Object.fromEntries(metricsData.vpnDimensions.map((d) => [d.id, d.weight]))
);

onMounted(() => {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const t = params.get('type');
  if (t === 'vpn' || t === 'airport') mode.value = t;
  const ids = params.get('ids');
  if (ids) {
    const arr = ids.split(',').filter(Boolean).slice(0, 4);
    if (arr.length > 0) selectedIds.value = arr;
  } else if (mode.value === 'vpn') {
    selectedIds.value = ['nordvpn', 'expressvpn', 'proton-vpn'];
  }
  if (params.get('diff') === '1') onlyDiff.value = true;
  trackEvent('comparison_start', { productType: mode.value });
});

function syncUrl() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  params.set('type', mode.value);
  if (selectedIds.value.length) params.set('ids', selectedIds.value.join(','));
  if (onlyDiff.value) params.set('diff', '1');
  const next = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState({}, '', next);
}

watch([mode, selectedIds, onlyDiff], syncUrl, { deep: true });

function switchMode(next: CompareMode) {
  mode.value = next;
  selectedIds.value =
    next === 'airport'
      ? ['guangsu', 'feimao', 'muguang']
      : ['nordvpn', 'expressvpn', 'proton-vpn'];
  resetFilters();
}

function resetFilters() {
  search.value = '';
  maxMonthlyFilter.value = 0;
  lineFilter.value = 'all';
  protocolFilter.value = 'all';
  clientFilter.value = 'all';
  evidenceFilter.value = 'all';
}

const candidatePool = computed(() => {
  const q = search.value.trim().toLowerCase();
  if (mode.value === 'airport') {
    return brandsData.items.filter((b) => {
      if (q && !`${b.brandName} ${b.aliases.join(' ')} ${b.positioning}`.toLowerCase().includes(q)) return false;
      if (maxMonthlyFilter.value > 0 && (b.minMonthlyEquivalent ?? 9999) > maxMonthlyFilter.value) return false;
      if (lineFilter.value !== 'all' && !b.networkTypes.join(' ').toUpperCase().includes(lineFilter.value)) return false;
      if (protocolFilter.value !== 'all' && !b.protocols.join(' ').toUpperCase().includes(protocolFilter.value)) return false;
      if (clientFilter.value === 'third_party' && b.thirdPartySubscription !== true) return false;
      if (clientFilter.value === 'prop_only' && !(b.proprietaryClient === true && b.thirdPartySubscription === false)) return false;
      if (evidenceFilter.value === 'measured' && !b.hasMeasuredScreenshot) return false;
      return true;
    });
  }
  return vpnData.items.filter((v) => {
    if (q && !`${v.brandName} ${v.jurisdiction} ${v.protocols.join(' ')}`.toLowerCase().includes(q)) return false;
    if (clientFilter.value === 'free' && !v.freeTier) return false;
    if (clientFilter.value === 'open_source' && !v.openSourceClients) return false;
    return true;
  });
});

const selectedProducts = computed(() => {
  if (mode.value === 'airport') {
    return selectedIds.value
      .map((id) => brandsData.items.find((b) => b.brandId === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }
  return selectedIds.value
    .map((id) => vpnData.items.find((v) => v.brandId === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
});

function toggleProduct(id: string) {
  if (selectedIds.value.includes(id)) {
    if (selectedIds.value.length <= 2) return;
    selectedIds.value = selectedIds.value.filter((x) => x !== id);
  } else {
    if (selectedIds.value.length >= 4) return;
    selectedIds.value = [...selectedIds.value, id];
    trackEvent('product_added', { brandId: id, productType: mode.value });
    if (selectedIds.value.length >= 2) {
      trackEvent('comparison_completed', { productType: mode.value });
    }
  }
}

function swapProduct(index: number, nextId: string) {
  const copy = [...selectedIds.value];
  copy[index] = nextId;
  selectedIds.value = Array.from(new Set(copy));
}

function clearSelection() {
  selectedIds.value = mode.value === 'airport' ? ['guangsu', 'feimao'] : ['nordvpn', 'expressvpn'];
  onlyDiff.value = false;
  resetFilters();
}

function getAvailSummary(brandId: string, svc: string): string {
  const rec = availData.items.find((a) => a.brandId === brandId);
  const s = (rec?.services as any)?.[svc];
  if (!s) return '待核实';
  if (s.status === 'measured_supported') return '实测支持';
  if (s.status === 'vendor_supported') return '资料标注支持';
  if (s.status === 'node_dependent') return '视节点而定';
  if (s.status === 'measured_limited') return '实测部分失败/送中';
  return '待核实 / 未测试';
}

interface CompareRow {
  group: string;
  label: string;
  values: string[];
  isDiff: boolean;
}

const rows = computed<CompareRow[]>(() => {
  const prods = selectedProducts.value as any[];
  if (prods.length === 0) return [];

  const rawRows: Omit<CompareRow, 'isDiff'>[] =
    mode.value === 'airport'
      ? [
          { group: '基础信息', label: '服务类型', values: prods.map(() => '代理机场服务') },
          { group: '基础信息', label: '运营年份(资料)', values: prods.map((p) => (p.foundedYear ? `${p.foundedYear} 年` : '待核实')) },
          { group: '基础信息', label: '服务状态', values: prods.map((p) => (p.commercialOrder >= 30 ? '历史记录待复核' : '资料在营(未实时探活)')) },
          { group: '价格信息', label: '月付最低价', values: prods.map((p) => (p.minMonthlyPrice !== null ? `¥${p.minMonthlyPrice}/月` : '无独立月付记录')) },
          { group: '价格信息', label: '折算最低月成本', values: prods.map((p) => (p.minMonthlyEquivalent !== null ? `¥${p.minMonthlyEquivalent}/月` : '待核实')) },
          { group: '价格信息', label: '一次性不限时包', values: prods.map((p) => (p.hasUnlimitedPack ? '有' : '无记录/待核实')) },
          { group: '价格信息', label: '优惠码', values: prods.map((p) => p.couponCode || '待核实') },
          { group: '网络规格', label: '线路架构(声明)', values: prods.map((p) => p.networkTypes.join(' / ') || '待核实') },
          { group: '网络规格', label: '支持协议', values: prods.map((p) => p.protocols.join(' / ') || '待核实') },
          { group: '网络规格', label: '节点覆盖地区', values: prods.map((p) => (p.regions.length ? p.regions.slice(0, 6).join('、') : '待核实')) },
          { group: '性能证据', label: '08-11 原始测速图', values: prods.map((p) => (p.hasMeasuredScreenshot ? '有 (2026-08-11 批次)' : '暂无原始截图')) },
          { group: '性能证据', label: '10-19 文本测速', values: prods.map((p) => (p.brandId === 'guangsu' || p.brandId === 'xiaoming' ? '存在与同批冲突记录' : p.hasTextSpeed ? '有 (非晚高峰)' : '未提供')) },
          { group: '客户端', label: '自研客户端', values: prods.map((p) => (p.proprietaryClient === true ? '提供' : p.proprietaryClient === false ? '不提供' : '待核实')) },
          { group: '客户端', label: '第三方订阅导入', values: prods.map((p) => (p.thirdPartySubscription === true ? '支持 (Clash/小火箭)' : p.thirdPartySubscription === false ? '不支持(仅专属客户端)' : '待核实')) },
          { group: 'AI与流媒体', label: 'ChatGPT', values: prods.map((p) => getAvailSummary(p.brandId, 'ChatGPT')) },
          { group: 'AI与流媒体', label: 'Claude / Gemini', values: prods.map((p) => `Claude:${getAvailSummary(p.brandId, 'Claude')} / Gemini:${getAvailSummary(p.brandId, 'Gemini')}`) },
          { group: 'AI与流媒体', label: 'Netflix / Disney+', values: prods.map((p) => `NF:${getAvailSummary(p.brandId, 'Netflix')} / D+:${getAvailSummary(p.brandId, 'Disney+')}`) },
          { group: '商业条件', label: '设备同时在线限制', values: prods.map((p) => p.deviceLimit || '待核实') },
          { group: '商业条件', label: '退款规则', values: prods.map((p) => p.refundPolicy || '待核实') },
          { group: '安全与隐私', label: '独立无日志审计', values: prods.map(() => '待核实 (未见公开审计报告)') }
        ]
      : [
          { group: '基础信息', label: '服务类型', values: prods.map(() => '传统加密 VPN') },
          { group: '基础信息', label: '司法管辖区', values: prods.map((p) => p.jurisdiction) },
          { group: '基础信息', label: '成立年份', values: prods.map((p) => `${p.foundedYear} 年`) },
          { group: '价格信息', label: '月付参考价', values: prods.map((p) => `${p.pricing.currency} ${p.pricing.monthlyPrice}/月`) },
          { group: '价格信息', label: '年付折算月价', values: prods.map((p) => `${p.pricing.currency} ${p.pricing.annualMonthlyEquivalent}/月`) },
          { group: '价格信息', label: '2年/长约折算', values: prods.map((p) => (p.pricing.twoYearMonthlyEquivalent ? `${p.pricing.currency} ${p.pricing.twoYearMonthlyEquivalent}/月` : '无长约折扣')) },
          { group: '价格信息', label: '免费版本', values: prods.map((p) => (p.freeTier ? p.freeTierNote : '无永久免费版')) },
          { group: '价格信息', label: '退款保证天数', values: prods.map((p) => (p.refundDays > 0 ? `${p.refundDays} 天` : '无固定天数承诺')) },
          { group: '网络与协议', label: '支持协议', values: prods.map((p) => p.protocols.join(' / ')) },
          { group: '性能证据', label: '中国内地实测', values: prods.map(() => '尚未测试 (not_tested)') },
          { group: '安全与隐私', label: 'RAM-Only 无盘架构', values: prods.map((p) => (p.ramOnlyServers ? '是' : '否（全盘加密或混合）')) },
          { group: '安全与隐私', label: '客户端开源', values: prods.map((p) => (p.openSourceClients ? '全部开源' : '闭源/部分开源')) },
          { group: '安全与隐私', label: '无日志独立审计', values: prods.map((p) => p.noLogsAudit) },
          { group: '安全与隐私', label: 'Kill Switch / DNS 保护', values: prods.map((p) => `${p.killSwitch ? '支持' : '无'} / ${p.dnsLeakProtection ? '支持' : '无'}`) },
          { group: '商业条件', label: '同时连接设备上限', values: prods.map((p) => (p.deviceLimit === -1 ? '不限设备' : `${p.deviceLimit} 台`)) },
          { group: '商业条件', label: 'AI / 流媒体说明', values: prods.map((p) => `${p.aiStreaming.netflix}；${p.aiStreaming.chatgpt}`) }
        ];

  return rawRows
    .map((r) => {
      const normalized = new Set(r.values.map((v) => v.trim()));
      return { ...r, isDiff: normalized.size > 1 };
    })
    .filter((r) => (onlyDiff.value ? r.isDiff : true));
});

// Evidence-coverage check: never fake total composite score if critical performance evidence is missing
function calcWeightedStatus(prod: any): string {
  if (mode.value === 'vpn') {
    return '国内网络实测：not_tested（缺失 20% 速度权重，按规范不计算总分）';
  }
  const hasAnySpeed = prod.hasMeasuredScreenshot || prod.hasTextSpeed;
  if (!hasAnySpeed || prod.planCount <= 1) {
    return '关键指标覆盖不足（缺失完整套餐或实测图，不计算总分）';
  }
  return '可比指标完整度：高（请在上方分项表逐维对比）';
}

async function copyShareUrl() {
  if (typeof window === 'undefined') return;
  try {
    await navigator.clipboard.writeText(window.location.href);
    shareCopied.value = true;
    setTimeout(() => (shareCopied.value = false), 2200);
  } catch {
    shareCopied.value = false;
  }
}
</script>

<template>
  <div class="vb-compare-center">
    <div class="vb-cc-topbar">
      <div class="vb-mode-switch" role="tablist" aria-label="切换对比产品类型">
        <button
          type="button"
          :class="['vb-mode-btn', { active: mode === 'airport' }]"
          @click="switchMode('airport')"
        >
          代理机场对比 (32家)
        </button>
        <button
          type="button"
          :class="['vb-mode-btn', { active: mode === 'vpn' }]"
          @click="switchMode('vpn')"
        >
          传统 VPN 对比 (11款)
        </button>
      </div>

      <div class="vb-cc-tools">
        <label class="vb-diff-toggle">
          <input v-model="onlyDiff" type="checkbox" @change="trackEvent('differences_view', { productType: mode })" />
          <span>仅显示存在差异的参数</span>
        </label>
        <button type="button" class="vb-btn vb-btn--secondary vb-btn--xs" @click="copyShareUrl">
          {{ shareCopied ? '已复制分享链接 ✓' : '分享当前比较' }}
        </button>
        <button type="button" class="vb-btn vb-btn--secondary vb-btn--xs" @click="clearSelection">
          重置条件
        </button>
      </div>
    </div>

    <div class="vb-cc-notice">
      注意：传统 VPN 与代理机场属于不同产品形态，系统已按类型严格隔离比较；存在 <code>待核实 / 尚未测试</code> 的指标不会被转换为 0 分或“不支持”。
    </div>

    <!-- Filter & Selector Drawer -->
    <div class="vb-card vb-selector-box">
      <div class="vb-sel-filters">
        <input v-model="search" type="search" class="vb-input" :placeholder="mode === 'airport' ? '搜索机场名称或特征...' : '搜索 VPN 名称或管辖区...'" />
        <template v-if="mode === 'airport'">
          <select v-model.number="maxMonthlyFilter" class="vb-select">
            <option :value="0">不限月均预算</option>
            <option :value="10">折算 ≤ ¥10/月</option>
            <option :value="20">折算 ≤ ¥20/月</option>
            <option :value="30">折算 ≤ ¥30/月</option>
          </select>
          <select v-model="lineFilter" class="vb-select">
            <option value="all">全部线路</option>
            <option value="IEPL">IEPL 专线</option>
            <option value="IPLC">IPLC 专线</option>
            <option value="BGP">BGP</option>
          </select>
          <select v-model="clientFilter" class="vb-select">
            <option value="all">全部客户端</option>
            <option value="third_party">支持第三方订阅</option>
            <option value="prop_only">仅专属客户端</option>
          </select>
          <select v-model="evidenceFilter" class="vb-select">
            <option value="all">全部数据状态</option>
            <option value="measured">仅限有 08-11 原始测速图</option>
          </select>
        </template>
        <template v-else>
          <select v-model="clientFilter" class="vb-select">
            <option value="all">全部特征</option>
            <option value="free">含免费版本</option>
            <option value="open_source">客户端开源</option>
          </select>
        </template>
      </div>

      <div class="vb-pool-pills">
        <button
          v-for="item in candidatePool"
          :key="item.brandId"
          type="button"
          :class="['vb-pill', { selected: selectedIds.includes(item.brandId) }]"
          :disabled="!selectedIds.includes(item.brandId) && selectedIds.length >= 4"
          @click="toggleProduct(item.brandId)"
        >
          <span>{{ item.brandName }}</span>
          <span class="vb-pill-op">{{ selectedIds.includes(item.brandId) ? '✓' : '+' }}</span>
        </button>
      </div>
      <div class="vb-pool-hint">
        已选 <strong>{{ selectedProducts.length }}</strong> / 4 个对比对象（最少保留 2 个，最多同时对比 4 个）。
      </div>
    </div>

    <!-- Sticky Comparison Table -->
    <div class="vb-table-scroll">
      <table class="vb-cmp-table">
        <thead>
          <tr>
            <th class="vb-col-label">比较维度</th>
            <th v-for="(p, idx) in selectedProducts" :key="(p as any).brandId" class="vb-col-prod">
              <div class="vb-th-prod">
                <select
                  class="vb-swap-select"
                  :value="(p as any).brandId"
                  aria-label="更换对比对象"
                  @change="swapProduct(idx, ($event.target as HTMLSelectElement).value)"
                >
                  <option
                    v-for="cand in (mode === 'airport' ? brandsData.items : vpnData.items)"
                    :key="cand.brandId"
                    :value="cand.brandId"
                  >
                    {{ cand.brandName }}
                  </option>
                </select>
                <button
                  v-if="selectedProducts.length > 2"
                  type="button"
                  class="vb-rm-btn"
                  title="移除此对象"
                  @click="toggleProduct((p as any).brandId)"
                >
                  ×
                </button>
              </div>
              <div class="vb-th-sub">
                <StatusBadge
                  v-if="mode === 'airport' && (p as any).isPrimary"
                  status="primary"
                />
                <span class="vb-th-cov">{{ calcWeightedStatus(p) }}</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, rIdx) in rows" :key="`${row.group}-${row.label}-${rIdx}`" :class="{ 'vb-row-diff': row.isDiff }">
            <th class="vb-col-label">
              <span class="vb-row-group">{{ row.group }}</span>
              <div>{{ row.label }}</div>
            </th>
            <td v-for="(val, cIdx) in row.values" :key="cIdx">
              {{ val }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Configurable Weights Reference -->
    <details class="vb-card vb-weights-box">
      <summary>展开自定义决策权重配比（供核对您最看重的比较维度）</summary>
      <div class="vb-weights-grid">
        <div
          v-for="dim in (mode === 'airport' ? metricsData.airportDimensions : metricsData.vpnDimensions)"
          :key="dim.id"
          class="vb-w-item"
        >
          <div class="vb-w-top">
            <strong>{{ dim.name }}</strong>
            <span>{{ mode === 'airport' ? airportWeights[dim.id] : vpnWeights[dim.id] }}%</span>
          </div>
          <input
            v-if="mode === 'airport'"
            v-model.number="airportWeights[dim.id]"
            type="range"
            min="0"
            max="50"
            step="5"
          />
          <input
            v-else
            v-model.number="vpnWeights[dim.id]"
            type="range"
            min="0"
            max="50"
            step="5"
          />
          <p>{{ dim.description }}</p>
        </div>
      </div>
    </details>

    <!-- Transparent CTA Cards for Selected Products -->
    <div class="vb-cta-grid">
      <div v-for="p in selectedProducts" :key="(p as any).brandId">
        <AffiliateCTA :brand-id="(p as any).brandId" compact />
      </div>
    </div>
  </div>
</template>

<style scoped>
.vb-cc-topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.vb-mode-switch {
  display: inline-flex;
  background: #f2f4f7;
  padding: 4px;
  border-radius: 10px;
}
.vb-mode-btn {
  border: none;
  background: transparent;
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  color: #475467;
  cursor: pointer;
}
.vb-mode-btn.active {
  background: #ffffff;
  color: #175cd3;
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.08);
}
.vb-cc-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.vb-diff-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}
.vb-btn--xs { padding: 5px 10px; font-size: 12.5px; }
.vb-cc-notice {
  background: #eff8ff;
  border: 1px solid #b2ddff;
  color: #175cd3;
  padding: 9px 14px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 14px;
}
.vb-selector-box { margin-bottom: 16px; }
.vb-sel-filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.vb-input, .vb-select {
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 13px;
  background: #ffffff;
}
.vb-pool-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  max-height: 150px;
  overflow-y: auto;
}
.vb-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid #d0d5dd;
  background: #ffffff;
  color: #344054;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12.5px;
  cursor: pointer;
}
.vb-pill.selected {
  background: #175cd3;
  border-color: #175cd3;
  color: #ffffff;
}
.vb-pill:disabled { opacity: 0.45; cursor: not-allowed; }
.vb-pool-hint { margin-top: 8px; font-size: 12.5px; color: #667085; }
.vb-table-scroll {
  overflow-x: auto;
  border: 1px solid #e4e7ec;
  border-radius: 12px;
  background: #ffffff;
}
.vb-cmp-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
  margin: 0 !important;
  display: table !important;
}
.vb-cmp-table thead th {
  position: sticky;
  top: 0;
  background: #f5f7fa;
  z-index: 2;
  vertical-align: top;
}
.vb-cmp-table th, .vb-cmp-table td {
  border: 1px solid #e4e7ec;
  padding: 10px 12px;
  text-align: left;
}
.vb-col-label {
  min-width: 155px;
  background: #f9fafb;
}
.vb-col-prod { min-width: 195px; }
.vb-th-prod {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.vb-swap-select {
  flex: 1;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  padding: 4px 6px;
  font-weight: 700;
  font-size: 13.5px;
  background: #ffffff;
}
.vb-rm-btn {
  border: 1px solid #d0d5dd;
  background: #ffffff;
  border-radius: 6px;
  width: 24px;
  height: 24px;
  cursor: pointer;
}
.vb-th-sub {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.vb-th-cov { font-size: 11px; font-weight: 500; color: #667085; }
.vb-row-group { font-size: 11px; color: #087e8b; font-weight: 600; }
.vb-row-diff td { background: #fdfefe; }
.vb-weights-box { margin: 16px 0; font-size: 13.5px; }
.vb-weights-box summary { font-weight: 700; cursor: pointer; }
.vb-weights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin-top: 12px;
}
.vb-w-item { background: #f5f7fa; padding: 10px; border-radius: 8px; }
.vb-w-top { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 4px; }
.vb-w-item input { width: 100%; }
.vb-w-item p { margin: 4px 0 0; font-size: 12px; color: #667085; }
.vb-cta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
  margin-top: 16px;
}
</style>
