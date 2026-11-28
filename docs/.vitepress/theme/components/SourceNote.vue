<script setup lang="ts">
import StatusBadge from './StatusBadge.vue';

defineProps<{
  status: string;
  verifiedAt?: string;
  updatedAt?: string;
  sources?: string[];
  limitations?: string[];
}>();
</script>

<template>
  <aside class="vb-source-note">
    <div class="vb-sn-head">
      <StatusBadge :status="status" />
      <span v-if="verifiedAt">核实日期：{{ verifiedAt }}</span>
      <span v-if="updatedAt">更新日期：{{ updatedAt }}</span>
    </div>
    <div v-if="sources?.length" class="vb-sn-list">
      <strong>资料来源：</strong>{{ sources.join(' / ') }}
    </div>
    <ul v-if="limitations?.length" class="vb-sn-limits">
      <li v-for="(lim, i) in limitations" :key="i">{{ lim }}</li>
    </ul>
  </aside>
</template>

<style scoped>
.vb-source-note {
  background: #f5f7fa;
  border: 1px solid #e4e7ec;
  border-left: 4px solid #175cd3;
  border-radius: 8px;
  padding: 12px 16px;
  margin: 16px 0;
  font-size: 13.5px;
  color: #475467;
}
.vb-sn-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 6px;
}
.vb-sn-list {
  margin: 4px 0;
}
.vb-sn-limits {
  margin: 6px 0 0;
  padding-left: 18px;
}
</style>
