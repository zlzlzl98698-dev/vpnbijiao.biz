<script setup lang="ts">
import { ref, computed } from 'vue';
import vpnData from '@data/vpn-products.json';
import StatusBadge from './StatusBadge.vue';

const search = ref('');
const filterMode = ref('all');

const items = computed(() => {
  const q = search.value.trim().toLowerCase();
  return vpnData.items.filter((v) => {
    if (q) {
      const hay = `${v.brandName} ${v.jurisdiction} ${v.protocols.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filterMode.value === 'free' && !v.freeTier) return false;
    if (filterMode.value === 'open_source' && !v.openSourceClients) return false;
    if (filterMode.value === 'ram_only' && !v.ramOnlyServers) return false;
    if (filterMode.value === 'unlimited_dev' && v.deviceLimit !== -1) return false;
    return true;
  });
});
</script>

<template>
  <div class="vb-vpn-dir">
    <div class="vb-dir-controls">
      <input v-model="search" type="search" class="vb-input" placeholder="筛选 VPN 名称、管辖区或协议（如：Proton、瑞士、WireGuard）" />
      <select v-model="filterMode" class="vb-select" aria-label="VPN 特性筛选">
        <option value="all">全部 11 款传统 VPN</option>
        <option value="free">提供免费层 (Proton / Windscribe / TunnelBear)</option>
        <option value="open_source">客户端 100% 开源</option>
        <option value="ram_only">RAM-Only 无盘服务器</option>
        <option value="unlimited_dev">不限同时连接设备数</option>
      </select>
    </div>

    <div class="vb-vpn-grid">
      <article v-for="v in items" :key="v.brandId" class="vb-card vb-vpn-card">
        <div class="vb-vc-head">
          <div>
            <h3><a :href="`/vpn/reviews/${v.slug}/`">{{ v.brandName }}</a></h3>
            <div class="vb-vc-sub">{{ v.jurisdiction }} · {{ v.foundedYear }} 年成立</div>
          </div>
          <div class="vb-vc-badges">
            <StatusBadge status="verified" label="官方文档核实" />
            <StatusBadge v-if="v.freeTier" status="measured" label="含免费版" />
          </div>
        </div>

        <div class="vb-vc-metrics">
          <div><span>月付参考</span><strong>{{ v.pricing.currency }} {{ v.pricing.monthlyPrice }}</strong></div>
          <div><span>长约折算</span><strong>{{ v.pricing.twoYearMonthlyEquivalent ? `${v.pricing.currency} ${v.pricing.twoYearMonthlyEquivalent}/月` : `${v.pricing.currency} ${v.pricing.annualMonthlyEquivalent}/月` }}</strong></div>
          <div><span>同时设备</span><strong>{{ v.deviceLimit === -1 ? '不限' : `${v.deviceLimit} 台` }}</strong></div>
          <div><span>中国实测</span><strong>尚未测试</strong></div>
        </div>

        <p class="vb-vc-audit"><strong>审计与架构：</strong>{{ v.noLogsAudit }}</p>

        <div class="vb-vc-actions">
          <a :href="`/vpn/reviews/${v.slug}/`" class="vb-btn vb-btn--primary vb-btn--sm">完整档案与续费分析</a>
          <a :href="`/compare/?type=vpn&ids=nordvpn,${v.brandId}`" class="vb-btn vb-btn--secondary vb-btn--sm">对比参数</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.vb-dir-controls {
  display: grid;
  grid-template-columns: 1fr 260px;
  gap: 10px;
  margin-bottom: 14px;
}
@media (max-width: 640px) {
  .vb-dir-controls { grid-template-columns: 1fr; }
}
.vb-input, .vb-select {
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 13.5px;
  background: #ffffff;
}
.vb-vpn-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 14px;
}
.vb-vpn-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.vb-vc-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.vb-vc-head h3 { margin: 0; font-size: 17px; }
.vb-vc-head a { color: #101828; text-decoration: none; }
.vb-vc-head a:hover { color: #175cd3; }
.vb-vc-sub { font-size: 12.5px; color: #667085; margin-top: 2px; }
.vb-vc-badges { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
.vb-vc-metrics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  background: #f5f7fa;
  padding: 10px;
  border-radius: 8px;
  font-size: 12.5px;
}
.vb-vc-metrics span { display: block; color: #667085; }
.vb-vc-metrics strong { color: #182230; font-variant-numeric: tabular-nums; }
.vb-vc-audit { margin: 0; font-size: 13px; color: #475467; line-height: 1.5; }
.vb-vc-actions { display: flex; gap: 8px; margin-top: auto; }
.vb-btn--sm { padding: 6px 12px; font-size: 13px; flex: 1; }
</style>
