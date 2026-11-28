<script setup lang="ts">
import { ref, computed } from 'vue';
import pricingData from '@data/pricing.json';
import brandsData from '@data/brands.json';
import { trackEvent } from '../analytics';

const budgetTier = ref('all');
const cycleFilter = ref('all');
const brandFilter = ref('all');

const brandNameMap = Object.fromEntries(brandsData.items.map((b) => [b.brandId, b.brandName]));

const filteredPlans = computed(() => {
  return pricingData.items.filter((p) => {
    if (brandFilter.value !== 'all' && p.brandId !== brandFilter.value) return false;
    if (cycleFilter.value !== 'all' && p.billingCycle !== cycleFilter.value) return false;
    const eq = p.monthlyEquivalent ?? p.totalPrice;
    if (budgetTier.value === 'lt5' && eq >= 5) return false;
    if (budgetTier.value === '5-10' && (eq < 5 || eq > 10)) return false;
    if (budgetTier.value === '10-20' && (eq <= 10 || eq > 20)) return false;
    if (budgetTier.value === '20-30' && (eq <= 20 || eq > 30)) return false;
    if (budgetTier.value === '30-50' && (eq <= 30 || eq > 50)) return false;
    if (budgetTier.value === '50-100' && (eq <= 50 || eq > 100)) return false;
    if (budgetTier.value === '100-300' && (eq <= 100 || eq > 300)) return false;
    if (budgetTier.value === 'custom' && eq <= 300) return false;
    return true;
  }).slice(0, 80);
});
</script>

<template>
  <div>
    <div class="vb-pf-controls">
      <select v-model="budgetTier" class="vb-select" @change="trackEvent('pricing_view', { meta: { tier: budgetTier } })">
        <option value="all">全部预算区间</option>
        <option value="lt5">折算月价 5 元以内</option>
        <option value="5-10">折算月价 5–10 元</option>
        <option value="10-20">折算月价 10–20 元</option>
        <option value="20-30">折算月价 20–30 元</option>
        <option value="30-50">折算月价 30–50 元</option>
        <option value="50-100">折算月价 50–100 元</option>
        <option value="100-300">高端网络服务 (100–300 元)</option>
        <option value="custom">商业定制服务 (300 元以上)</option>
      </select>

      <select v-model="cycleFilter" class="vb-select">
        <option value="all">全部计费周期</option>
        <option value="monthly">月付</option>
        <option value="annual">年付</option>
        <option value="one_time">一次性不限时</option>
        <option value="quarterly">季付</option>
        <option value="semiannual">半年付</option>
      </select>

      <select v-model="brandFilter" class="vb-select">
        <option value="all">全部品牌 (32家)</option>
        <option v-for="b in brandsData.items" :key="b.brandId" :value="b.brandId">
          {{ b.brandName }}
        </option>
      </select>
    </div>

    <p class="vb-pf-hint">
      显示 {{ filteredPlans.length }} 条匹配套餐（统一区分实付总额与折算月价；1年总流量包按年度总量除以计算）。
    </p>

    <div class="vb-table-wrap">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>计费方式</th>
            <th>实付总额</th>
            <th>折算月价</th>
            <th>流量与周期</th>
            <th>名义每 GB</th>
            <th>备注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in filteredPlans" :key="p.planId">
            <td><a :href="`/brands/${p.brandId}/`">{{ brandNameMap[p.brandId] || p.brandId }}</a></td>
            <td>{{ p.planName }}</td>
            <td>{{ p.billingCycleLabel }}</td>
            <td class="tabular-nums">¥{{ p.totalPrice }}</td>
            <td class="tabular-nums">{{ p.monthlyEquivalent !== null ? `¥${p.monthlyEquivalent}/月` : '一次性' }}</td>
            <td>{{ p.trafficQuotaRaw }}（{{ p.trafficResetCycle }}）</td>
            <td class="tabular-nums">{{ p.nominalCostPerGB !== null ? `¥${p.nominalCostPerGB}` : '待核实' }}</td>
            <td>{{ p.note || '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.vb-pf-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  margin-bottom: 10px;
}
.vb-select {
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 13.5px;
  background: #ffffff;
}
.vb-pf-hint {
  font-size: 13px;
  color: #667085;
  margin-bottom: 10px;
}
.vb-table-wrap { overflow-x: auto; }
</style>
