<script setup lang="ts">
import { computed } from 'vue';
import affiliateData from '@data/affiliate-links.json';
import vpnData from '@data/vpn-products.json';
import { trackEvent } from '../analytics';

const props = withDefaults(
  defineProps<{
    brandId: string;
    label?: string;
    compact?: boolean;
  }>(),
  { compact: false }
);

const entry = computed(() =>
  affiliateData.items.find((item) => item.brandId === props.brandId)
);

const vpnFallback = computed(() =>
  vpnData.items.find((v) => v.brandId === props.brandId)
);

function handleClick() {
  if (!entry.value) return;
  trackEvent('affiliate_click', {
    brandId: props.brandId,
    productType: entry.value.productType,
    targetUrl: entry.value.affiliateUrl || vpnFallback.value?.officialWebsite || ''
  });
}
</script>

<template>
  <div v-if="entry" class="vb-aff-box" :class="{ 'vb-aff-box--compact': compact }">
    <div class="vb-aff-row">
      <div class="vb-aff-meta">
        <strong>{{ entry.brandName }}</strong>
        <span v-if="entry.isPrimary" class="vb-badge vb-badge--primary">第一商业主推</span>
        <span v-if="entry.isHistoricalEntry" class="vb-badge vb-badge--historical">历史保存入口</span>
        <span v-if="entry.couponCode" class="vb-coupon">优惠码：<code>{{ entry.couponCode }}</code></span>
      </div>

      <div class="vb-aff-actions">
        <a
          v-if="entry.affiliateUrl"
          :href="entry.affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="vb-btn vb-btn--primary"
          @click="handleClick"
        >
          {{ label || `前往 ${entry.brandName} 注册入口 ↗` }}
        </a>
        <a
          v-else-if="vpnFallback?.officialWebsite"
          :href="vpnFallback.officialWebsite"
          target="_blank"
          rel="nofollow noopener"
          class="vb-btn vb-btn--secondary"
          @click="handleClick"
        >
          {{ label || `访问 ${entry.brandName} 官网 ↗` }}
        </a>
      </div>
    </div>

    <p v-if="!compact && entry.couponRestrictions" class="vb-aff-note">
      优惠说明：{{ entry.couponRestrictions }}
    </p>
    <p v-if="entry.formatWarning" class="vb-aff-warn">
      入口提示：{{ entry.formatWarning }}
    </p>
    <p class="vb-aff-disclosure">
      {{ entry.disclosure }}（核实日期：{{ entry.verifiedAt }}）
    </p>
  </div>
</template>

<style scoped>
.vb-aff-box {
  border: 1px solid #d0d5dd;
  background: #f8faff;
  border-radius: 12px;
  padding: 16px 18px;
  margin: 18px 0;
}
.vb-aff-box--compact {
  padding: 12px 14px;
  margin: 10px 0;
}
.vb-aff-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.vb-aff-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.vb-coupon {
  font-size: 13px;
  color: #344054;
}
.vb-aff-note {
  margin: 8px 0 0;
  font-size: 13px;
  color: #475467;
}
.vb-aff-warn {
  margin: 6px 0 0;
  font-size: 12.5px;
  color: #b54708;
  background: #fffaeb;
  padding: 4px 8px;
  border-radius: 6px;
}
.vb-aff-disclosure {
  margin: 8px 0 0;
  font-size: 12px;
  color: #667085;
  line-height: 1.5;
}
</style>
