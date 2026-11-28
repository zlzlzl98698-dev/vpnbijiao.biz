<script setup lang="ts">
import { computed } from 'vue';
import brandsData from '@data/brands.json';
import testData from '@data/test-records.json';
import availData from '@data/availability-records.json';
import pricingData from '@data/pricing.json';
import compatData from '@data/compatibility.json';
import securityData from '@data/security-evidence.json';
import vpnData from '@data/vpn-products.json';

type ReportMode =
  | 'performance'
  | 'cross-brand'
  | 'availability'
  | 'topology'
  | 'snapshot'
  | 'pricing-value'
  | 'compatibility'
  | 'security';

const props = withDefaults(
  defineProps<{
    mode: ReportMode;
    brandId?: string;
    brandIds?: string[];
    title?: string;
  }>(),
  { brandId: 'guangsu' }
);

const brand = computed(() =>
  brandsData.items.find((b) => b.brandId === props.brandId) || brandsData.items[0]
);

const textRecord = computed(() =>
  testData.items.find((t) => t.brandId === props.brandId && t.batch.includes('2026-10-19'))
);

const pngRecord = computed(() =>
  testData.items.find((t) => t.brandId === props.brandId && t.batch.includes('2026-08-11'))
);

const availRecord = computed(() =>
  availData.items.find((a) => a.brandId === props.brandId)
);

const brandPlans = computed(() =>
  pricingData.items.filter((p) => p.brandId === props.brandId)
);

const compatRecord = computed(() =>
  compatData.items.find((c) => c.brandId === props.brandId)
);

const crossRecords = computed(() => {
  const ids = props.brandIds?.length
    ? props.brandIds
    : ['guangsu', 'muguang', 'feimao', 'weifeng', 'xingdaomeng', 'weitu'];
  return ids.map((id) => {
    const b = brandsData.items.find((x) => x.brandId === id);
    const rec = testData.items.find((t) => t.brandId === id && t.batch.includes('2026-10-19'));
    const hk = rec?.metrics?.find((m: any) => m.region === '香港');
    const sg = rec?.metrics?.find((m: any) => m.region === '新加坡');
    const jp = rec?.metrics?.find((m: any) => m.region === '日本');
    return {
      brandId: id,
      brandName: b?.brandName || id,
      accent: b?.accentColor || '#38bdf8',
      status: rec?.dataStatus || 'not_tested',
      hk,
      sg,
      jp
    };
  });
});

function availDotClass(status: string) {
  if (status.includes('supported')) return 'obs-dot--green';
  if (status.includes('node_dependent') || status.includes('limited')) return 'obs-dot--amber';
  return 'obs-dot--slate';
}

function availLabel(status: string) {
  if (status === 'measured_supported') return 'Measured · Supported';
  if (status === 'vendor_supported') return 'Vendor · Supported';
  if (status === 'node_dependent') return 'Conditional · Node Dependent';
  if (status === 'measured_limited') return 'Measured · Limited / Fail';
  return 'Unverified / Not Tested';
}
</script>

<template>
  <section class="obs-panel" :style="{ '--brand-accent': brand.accentColor }">
    <header class="obs-header">
      <div>
        <div class="obs-title">
          {{
            title ||
              (mode === 'performance'
                ? `${brand.brandName} · Performance Monitoring Report`
                : mode === 'cross-brand'
                ? 'Cross-Brand Historical Reference (2026-10-19 Non-Peak)'
                : mode === 'availability'
                ? `${brand.brandName} · Service Availability Matrix`
                : mode === 'topology'
                ? `${brand.brandName} · Network Path Observatory（概念架构参考）`
                : mode === 'snapshot'
                ? `${brand.brandName} · Infrastructure Service Snapshot`
                : mode === 'pricing-value'
                ? 'Price & Value Cost Comparison'
                : mode === 'compatibility'
                ? 'Client Compatibility Matrix'
                : 'Privacy & Security Audit Comparison (Traditional VPN)')
          }}
        </div>
        <div class="obs-subtitle">
          OBSERVATORY CONSOLE · {{ mode.toUpperCase() }} · TZ: Asia/Shanghai (CST)
        </div>
      </div>
      <div class="obs-chips">
        <span class="obs-chip">
          <span class="obs-dot" :class="pngRecord ? 'obs-dot--green' : textRecord ? 'obs-dot--amber' : 'obs-dot--slate'" />
          {{ pngRecord ? 'Measured PNG (2026-08-11)' : textRecord ? 'Historical Text (2026-10-19)' : 'Vendor / Unverified' }}
        </span>
      </div>
    </header>

    <!-- A. Performance Monitoring Report -->
    <div v-if="mode === 'performance'" class="obs-body">
      <div v-if="textRecord?.metrics?.length" class="obs-bars">
        <div v-for="m in textRecord.metrics" :key="m.region" class="obs-bar-row">
          <span class="obs-region">{{ m.region }}</span>
          <div class="obs-track">
            <div
              class="obs-fill"
              :style="{
                width: `${Math.min(100, Math.round((m.downloadMbps / 560) * 100))}%`,
                background: brand.accentColor
              }"
            />
          </div>
          <span class="obs-mono obs-val">{{ m.latencyMs }}ms · {{ m.downloadMbps }} Mbps</span>
        </div>
      </div>
      <div v-else class="obs-empty">
        暂无可用的 2026-10-19 逐地区文本测速记录（状态：Not Tested / Unavailable）。
      </div>
      <div v-if="pngRecord" class="obs-evidence-note">
        原始实测截图证据：<code>{{ pngRecord.testedAt }}</code> · {{ pngRecord.backend }} · 图中协议：{{ pngRecord.protocolDisplayed }}
      </div>
    </div>

    <!-- B. Cross-brand Performance Comparison -->
    <div v-else-if="mode === 'cross-brand'" class="obs-table-wrap">
      <table class="obs-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>数据状态</th>
            <th>香港 (延迟 / 下载)</th>
            <th>新加坡 (延迟 / 下载)</th>
            <th>日本 (延迟 / 下载)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in crossRecords" :key="row.brandId">
            <td>
              <span class="obs-dot" :style="{ background: row.accent }" />
              <strong>{{ row.brandName }}</strong>
            </td>
            <td class="obs-mono">{{ row.status === 'conflict' ? 'CONFLICT (同源疑似重复)' : row.status }}</td>
            <td class="obs-mono">{{ row.hk ? `${row.hk.latencyMs}ms / ${row.hk.downloadMbps}Mbps` : 'Not Tested' }}</td>
            <td class="obs-mono">{{ row.sg ? `${row.sg.latencyMs}ms / ${row.sg.downloadMbps}Mbps` : 'Not Tested' }}</td>
            <td class="obs-mono">{{ row.jp ? `${row.jp.latencyMs}ms / ${row.jp.downloadMbps}Mbps` : 'Not Tested' }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- C. Service Availability Matrix -->
    <div v-else-if="mode === 'availability'" class="obs-grid-3">
      <div
        v-for="(val, svc) in availRecord?.services || {}"
        :key="svc"
        class="obs-card"
      >
        <div class="obs-card-top">
          <span class="obs-dot" :class="availDotClass(val.status)" />
          <strong>{{ svc }}</strong>
        </div>
        <div class="obs-mono obs-small">{{ availLabel(val.status) }}</div>
        <div class="obs-muted">{{ val.note }}</div>
      </div>
    </div>

    <!-- D. Network Path Observatory -->
    <div v-else-if="mode === 'topology'" class="obs-topo">
      <div class="obs-node">
        <div class="obs-node-label">用户终端</div>
        <div class="obs-mono obs-small">{{ brand.clientNotes }}</div>
      </div>
      <div class="obs-arrow">── 加密传输 ({{ brand.protocols.join(' / ') || '协议待核实' }}) ──▶</div>
      <div class="obs-node obs-node--accent">
        <div class="obs-node-label">接入与传输层（品牌资料声明）</div>
        <div class="obs-mono obs-small">{{ brand.networkTypes.join(' · ') || '待核实' }}</div>
      </div>
      <div class="obs-arrow">══ 跨境出口 ══▶</div>
      <div class="obs-node">
        <div class="obs-node-label">目标落地地区</div>
        <div class="obs-mono obs-small">{{ brand.regions.join(' / ') || '地区待核实' }}</div>
      </div>
    </div>

    <!-- E. Infrastructure Service Snapshot -->
    <div v-else-if="mode === 'snapshot'" class="obs-grid-2">
      <div class="obs-card">
        <div class="obs-muted">运营年份 / 设备限制</div>
        <div class="obs-mono">{{ brand.foundedYear || '待核实' }} · {{ brand.deviceLimit }}</div>
      </div>
      <div class="obs-card">
        <div class="obs-muted">线路与协议资料</div>
        <div class="obs-mono">{{ brand.networkTypes.join(' / ') || '待核实' }} | {{ brand.protocols.join(' / ') || '待核实' }}</div>
      </div>
      <div class="obs-card">
        <div class="obs-muted">月付起步 / 年付折算起步</div>
        <div class="obs-mono">
          {{ brand.minMonthlyPrice !== null ? `¥${brand.minMonthlyPrice}/月` : '无独立月付记录' }} ·
          {{ brand.minMonthlyEquivalent !== null ? `折合 ¥${brand.minMonthlyEquivalent}/月起` : '待核实' }}
        </div>
      </div>
      <div class="obs-card">
        <div class="obs-muted">客户端订阅模式</div>
        <div class="obs-mono">
          自研：{{ brand.proprietaryClient === true ? '是' : brand.proprietaryClient === false ? '否' : '待核实' }} ·
          第三方订阅：{{ brand.thirdPartySubscription === true ? '支持' : brand.thirdPartySubscription === false ? '不支持' : '待核实' }}
        </div>
      </div>
    </div>

    <!-- F. Price & Value Comparison -->
    <div v-else-if="mode === 'pricing-value'" class="obs-table-wrap">
      <table class="obs-table">
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>周期</th>
            <th>实付总额</th>
            <th>折算月价</th>
            <th>流量 / 重置</th>
            <th>名义 ¥/GB</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in brandPlans" :key="p.planId">
            <td>{{ p.planName }}</td>
            <td>{{ p.billingCycleLabel }}</td>
            <td class="obs-mono">¥{{ p.totalPrice }}</td>
            <td class="obs-mono">{{ p.monthlyEquivalent !== null ? `¥${p.monthlyEquivalent}/月` : '—' }}</td>
            <td class="obs-mono">{{ p.trafficQuotaRaw }} ({{ p.trafficResetCycle }})</td>
            <td class="obs-mono">{{ p.nominalCostPerGB !== null ? `¥${p.nominalCostPerGB}` : '待核实' }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- G. Client Compatibility Matrix -->
    <div v-else-if="mode === 'compatibility'" class="obs-grid-3">
      <div v-for="(state, clientKey) in compatRecord?.clients || {}" :key="clientKey" class="obs-card">
        <div class="obs-card-top">
          <span
            class="obs-dot"
            :class="state === 'supported' ? 'obs-dot--green' : state === 'unsupported' ? 'obs-dot--red' : 'obs-dot--slate'"
          />
          <strong class="obs-mono">{{ clientKey }}</strong>
        </div>
        <div class="obs-muted">{{ state === 'supported' ? '资料支持导入' : state === 'unsupported' ? '仅限专属客户端' : '待官网核实' }}</div>
      </div>
    </div>

    <!-- H. Privacy & Security Comparison (Traditional VPN) -->
    <div v-else-if="mode === 'security'" class="obs-table-wrap">
      <table class="obs-table">
        <thead>
          <tr>
            <th>VPN 品牌</th>
            <th>司法管辖区</th>
            <th>RAM-Only</th>
            <th>客户端开源</th>
            <th>第三方审计依据</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in securityData.traditionalVpnSecurity" :key="item.brandId">
            <td><strong>{{ vpnData.items.find(v => v.brandId === item.brandId)?.brandName || item.brandId }}</strong></td>
            <td>{{ item.jurisdiction }}</td>
            <td class="obs-mono">{{ item.ramOnly ? 'YES' : 'NO (Full-Disk/Mixed)' }}</td>
            <td class="obs-mono">{{ item.openSource ? 'OPEN SOURCE' : 'CLOSED' }}</td>
            <td>{{ item.audits.join('；') }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="obs-footer">
      <span>口径声明：未知或未实测项不按 0 分处理；商业推广排序独立于客观测试数据。</span>
      <span>来源核实日期：2026-11-27</span>
    </footer>
  </section>
</template>

<style scoped>
.obs-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.obs-bar-row {
  display: grid;
  grid-template-columns: 74px 1fr 160px;
  align-items: center;
  gap: 12px;
}
@media (max-width: 640px) {
  .obs-bar-row {
    grid-template-columns: 58px 1fr 130px;
    font-size: 12px;
  }
}
.obs-region {
  font-weight: 600;
  color: #e2e8f0;
}
.obs-track {
  height: 10px;
  background: #1a2744;
  border-radius: 999px;
  overflow: hidden;
}
.obs-fill {
  height: 100%;
  border-radius: 999px;
}
.obs-val {
  text-align: right;
  font-size: 12.5px;
  color: #e2e8f0;
}
.obs-table-wrap {
  overflow-x: auto;
}
.obs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.obs-table th,
.obs-table td {
  border: 1px solid var(--obs-border);
  padding: 8px 10px;
  color: #e2e8f0;
  background: transparent;
  text-align: left;
}
.obs-table th {
  background: var(--obs-surface);
  color: #94a3b8;
  font-weight: 600;
}
.obs-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
  gap: 10px;
}
.obs-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}
.obs-card {
  background: var(--obs-surface);
  border: 1px solid var(--obs-border);
  border-radius: 8px;
  padding: 12px;
}
.obs-card-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.obs-small {
  font-size: 12px;
  color: #cbd5e1;
}
.obs-muted {
  font-size: 12px;
  color: var(--obs-muted);
  margin-top: 4px;
  line-height: 1.45;
}
.obs-evidence-note {
  margin-top: 12px;
  font-size: 12.5px;
  color: #cbd5e1;
  background: var(--obs-surface);
  padding: 8px 12px;
  border-radius: 6px;
}
.obs-topo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.obs-node {
  flex: 1 1 180px;
  background: var(--obs-surface);
  border: 1px solid var(--obs-border);
  border-radius: 8px;
  padding: 12px;
}
.obs-node--accent {
  border-color: var(--brand-accent, #38bdf8);
}
.obs-node-label {
  font-size: 12.5px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}
.obs-arrow {
  font-size: 12px;
  color: var(--obs-blue);
  font-family: var(--vp-font-family-mono);
}
.obs-empty {
  padding: 14px;
  background: var(--obs-surface);
  border-radius: 8px;
  color: var(--obs-muted);
  font-size: 13px;
}
</style>
