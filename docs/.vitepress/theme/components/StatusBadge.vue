<script setup lang="ts">
const props = defineProps<{
  status: string;
  label?: string;
}>();

const LABELS: Record<string, string> = {
  verified: '已核实',
  measured: '实测记录',
  vendor: '品牌资料',
  supplied: '提供资料',
  historical: '历史资料',
  conflict: '存在冲突',
  unverified: '待核实',
  not_tested: '尚未测试',
  primary: '第一主推'
};
</script>

<template>
  <span :class="['vb-badge', `vb-badge--${status}`]">
    {{ label || LABELS[status] || status }}
  </span>
</template>
