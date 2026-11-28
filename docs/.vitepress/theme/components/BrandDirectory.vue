<script setup lang="ts">
import { ref, computed } from 'vue';
import brandsData from '@data/brands.json';
import StatusBadge from './StatusBadge.vue';
import { trackEvent } from '../analytics';

const search = ref('');
const lineFilter = ref('all');
const protocolFilter = ref('all');
const clientFilter = ref('all');
const extraFilter = ref('all');
const sortBy = ref<'commercial' | 'price_asc' | 'plans_desc'>('commercial');

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  let list = brandsData.items.filter((b) => {
    if (q) {
      const hay = `${b.brandName} ${b.aliases.join(' ')} ${b.positioning} ${b.networkTypes.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (lineFilter.value !== 'all') {
      const lines = b.networkTypes.join(' ').toUpperCase();
      if (!lines.includes(lineFilter.value)) return false;
    }
    if (protocolFilter.value !== 'all') {
      const protos = b.protocols.join(' ').toUpperCase();
      if (!protos.includes(protocolFilter.value)) return false;
    }
    if (clientFilter.value === 'third_party' && b.thirdPartySubscription !== true) return false;
    if (clientFilter.value === 'proprietary_only' && !(b.proprietaryClient === true && b.thirdPartySubscription === false)) return false;

    if (extraFilter.value === 'unlimited' && !b.hasUnlimitedPack) return false;
    if (extraFilter.value === 'measured_png' && !b.hasMeasuredScreenshot) return false;
    return true;
  });

  if (sortBy.value === 'price_asc') {
    list = [...list].sort((a, b) => (a.minMonthlyEquivalent ?? 9999) - (b.minMonthlyEquivalent ?? 9999));
  } else if (sortBy.value === 'plans_desc') {
    list = [...list].sort((a, b) => b.planCount - a.planCount);
  } else {
    list = [...list].sort((a, b) => a.commercialOrder - b.commercialOrder);
  }
  return list;
});

function resetFilters() {
  search.value = '';
  lineFilter.value = 'all';
  protocolFilter.value = 'all';
  clientFilter.value = 'all';
  extraFilter.value = 'all';
  sortBy.value = 'commercial';
}
</script>

<template>
  <div class="vb-dir">
    <div class="vb-dir-controls">
      <input
        v-model="search"
        type="search"
        class="vb-input"
        placeholder="筛选机场名称、线路或特色（如：光速云、IEPL、IPLC、不限时）"
      />
      <select v-model="lineFilter" class="vb-select" aria-label="线路类型筛选">
        <option value="all">全部线路</option>
        <option value="IEPL">IEPL 专线</option>
        <option value="IPLC">IPLC 专线</option>
        <option value="BGP">BGP 优化</option>
      </select>
      <select v-model="protocolFilter" class="vb-select" aria-label="协议筛选">
        <option value="all">全部协议</option>
        <option value="VLESS">VLESS</option>
        <option value="TROJAN">Trojan</option>
        <option value="SHADOWSOCKS">Shadowsocks</option>
        <option value="HYSTERIA">Hysteria 2</option>
      </select>
      <select v-model="clientFilter" class="vb-select" aria-label="客户端模式筛选">
        <option value="all">全部客户端模式</option>
        <option value="third_party">支持第三方订阅 (Clash/小火箭)</option>
        <option value="proprietary_only">仅专属客户端</option>
      </select>
      <select v-model="extraFilter" class="vb-select" aria-label="附加条件筛选">
        <option value="all">全部特性</option>
        <option value="unlimited">含一次性不限时包</option>
        <option value="measured_png">有 08-11 原始测速图</option>
      </select>
      <select v-model="sortBy" class="vb-select" aria-label="排序方式">
        <option value="commercial">商业展示顺序（非性能排名）</option>
        <option value="price_asc">折算月价从低到高</option>
        <option value="plans_desc">已录套餐档位最多</option>
      </select>
    </div>

    <div class="vb-dir-summary">
      <span>当前匹配 <strong>{{ filtered.length }}</strong> / {{ brandsData.total }} 家机场品牌</span>
      <span class="vb-muted">注：商业展示顺序（主推光速云）独立于实测性能与价格排序。</span>
    </div>

    <div v-if="filtered.length === 0" class="vb-empty">
      <p>没有符合当前筛选条件的机场品牌。</p>
      <button type="button" class="vb-btn vb-btn--secondary" @click="resetFilters">重置筛选条件</button>
    </div>

    <div v-else class="vb-brand-grid">
      <article
        v-for="b in filtered"
        :key="b.brandId"
        class="vb-brand-card"
        :class="{ 'vb-brand-card--primary': b.isPrimary }"
      >
        <div class="vb-bc-head">
          <div class="vb-bc-id">
            <img
              v-if="b.logo"
              :src="b.logo"
              :alt="`${b.brandName} 品牌标识`"
              width="44"
              height="44"
              class="vb-bc-logo"
              loading="lazy"
            />
            <div v-else class="vb-bc-monogram" :style="{ background: b.accentColor }">
              {{ b.brandName.slice(0, 2) }}
            </div>
            <div>
              <h3 class="vb-bc-name">
                <a :href="`/brands/${b.slug}/`" @click="trackEvent('brand_view', { brandId: b.brandId })">
                  {{ b.brandName }}
                </a>
              </h3>
              <div class="vb-bc-meta">
                <span v-if="b.foundedYear">{{ b.foundedYear }} 年运营</span>
                <span v-else>运营年份待核实</span>
                · {{ b.planCount }} 档套餐
              </div>
            </div>
          </div>
          <div class="vb-bc-badges">
            <StatusBadge v-if="b.isPrimary" status="primary" />
            <StatusBadge v-if="b.hasMeasuredScreenshot" status="measured" label="含实测图" />
            <StatusBadge v-else status="vendor" label="资料档案" />
          </div>
        </div>

        <p class="vb-bc-pos">{{ b.positioning }}</p>

        <div class="vb-bc-specs">
          <div><span>月付起步</span><strong>{{ b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}/月` : '仅年付/待核' }}</strong></div>
          <div><span>折算最低</span><strong>{{ b.minMonthlyEquivalent !== null ? `¥${b.minMonthlyEquivalent}/月` : '待核实' }}</strong></div>
          <div><span>第三订阅</span><strong>{{ b.thirdPartySubscription === true ? '支持' : b.thirdPartySubscription === false ? '不支持' : '待核实' }}</strong></div>
        </div>

        <div class="vb-bc-tags">
          <span v-for="n in b.networkTypes.slice(0, 2)" :key="n" class="vb-tag">{{ n }}</span>
          <span v-for="p in b.protocols.slice(0, 2)" :key="p" class="vb-tag">{{ p }}</span>
          <span v-if="b.hasUnlimitedPack" class="vb-tag vb-tag--teal">含不限时包</span>
        </div>

        <div class="vb-bc-actions">
          <a :href="`/brands/${b.slug}/`" class="vb-btn vb-btn--primary vb-btn--sm">深度评测与套餐</a>
          <a :href="`/compare/?type=airport&ids=guangsu,${b.brandId}`" class="vb-btn vb-btn--secondary vb-btn--sm">加入对比</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.vb-dir-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.vb-input, .vb-select {
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 13.5px;
  color: #182230;
  background: #ffffff;
}
.vb-dir-summary {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
  color: #475467;
  margin-bottom: 14px;
}
.vb-muted { color: #667085; }
.vb-brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 14px;
}
.vb-brand-card {
  border: 1px solid #e4e7ec;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.vb-brand-card--primary {
  border-color: #175cd3;
  background: #f8faff;
}
.vb-bc-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}
.vb-bc-id {
  display: flex;
  align-items: center;
  gap: 10px;
}
.vb-bc-logo {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid #e4e7ec;
}
.vb-bc-monogram {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  flex-shrink: 0;
}
.vb-bc-name {
  margin: 0;
  font-size: 16px;
}
.vb-bc-name a {
  color: #101828;
  text-decoration: none;
}
.vb-bc-name a:hover {
  color: #175cd3;
}
.vb-bc-meta {
  font-size: 12px;
  color: #667085;
}
.vb-bc-badges {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}
.vb-bc-pos {
  margin: 0;
  font-size: 13.5px;
  color: #475467;
  line-height: 1.5;
}
.vb-bc-specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  background: #f5f7fa;
  border-radius: 8px;
  padding: 8px;
  font-size: 12px;
}
.vb-bc-specs span { display: block; color: #667085; }
.vb-bc-specs strong { color: #182230; font-variant-numeric: tabular-nums; }
.vb-bc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.vb-tag {
  font-size: 11.5px;
  background: #f2f4f7;
  color: #344054;
  padding: 2px 8px;
  border-radius: 6px;
}
.vb-tag--teal {
  background: #ecfeff;
  color: #087e8b;
}
.vb-bc-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}
.vb-btn--sm {
  padding: 6px 12px;
  font-size: 13px;
  flex: 1;
}
.vb-empty {
  border: 1px dashed #d0d5dd;
  border-radius: 12px;
  padding: 28px;
  text-align: center;
  color: #667085;
}
</style>
