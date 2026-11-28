<script setup lang="ts">
import { ref, computed } from 'vue';
import clientsData from '@data/clients.json';
import StatusBadge from './StatusBadge.vue';

const platform = ref('all');
const kernel = ref('all');
const search = ref('');

const PLATFORMS = ['all', 'Windows', 'Android', 'iOS', 'macOS', 'Linux', 'OpenWrt'];

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  return clientsData.items.filter((c) => {
    if (platform.value !== 'all' && !c.platforms.some((p) => p.includes(platform.value))) return false;
    if (kernel.value !== 'all' && !c.kernel.toLowerCase().includes(kernel.value.toLowerCase())) return false;
    if (q) {
      const hay = `${c.name} ${c.positioning} ${c.kernel} ${c.protocols.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});
</script>

<template>
  <div>
    <div class="vb-plat-tabs">
      <button
        v-for="p in PLATFORMS"
        :key="p"
        type="button"
        :class="['vb-ptab', { active: platform === p }]"
        @click="platform = p"
      >
        {{ p === 'all' ? '全部平台 (24)' : p }}
      </button>
    </div>

    <div class="vb-dir-controls">
      <input v-model="search" type="search" class="vb-input" placeholder="搜索客户端名称、内核或协议（如：Clash Verge Rev、sing-box、小火箭）" />
      <select v-model="kernel" class="vb-select" aria-label="内核筛选">
        <option value="all">全部内核</option>
        <option value="Mihomo">Mihomo (Clash.Meta)</option>
        <option value="sing-box">sing-box</option>
        <option value="Xray">Xray-core</option>
        <option value="自研">iOS/macOS 商业独立内核</option>
      </select>
    </div>

    <div class="vb-client-grid">
      <article v-for="c in filtered" :key="c.clientId" class="vb-card vb-client-card">
        <div class="vb-cc-head">
          <h3><a :href="`/clients/${c.slug}/`">{{ c.name }}</a></h3>
          <StatusBadge
            :status="c.maintenanceStatus === 'active' ? 'verified' : c.maintenanceStatus === 'limited' ? 'conflict' : 'historical'"
            :label="c.maintenanceStatus === 'active' ? '活跃维护' : c.maintenanceStatus === 'limited' ? '维护受限/警示' : '需核实状态'"
          />
        </div>
        <p class="vb-cc-pos">{{ c.positioning }}</p>
        <div class="vb-cc-meta">
          <div><strong>内核：</strong>{{ c.kernel }}</div>
          <div><strong>平台：</strong>{{ c.platforms.join(' / ') }}</div>
          <div><strong>配置：</strong>{{ c.configFormat }}</div>
          <div><strong>来源：</strong>{{ c.downloadSource }}</div>
        </div>
        <div v-if="c.riskNotes?.length" class="vb-cc-risk">
          {{ c.riskNotes[0] }}
        </div>
        <div class="vb-cc-actions">
          <a :href="`/clients/${c.slug}/`" class="vb-btn vb-btn--primary vb-btn--sm">查看档案与安装注意</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.vb-plat-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.vb-ptab {
  border: 1px solid #d0d5dd;
  background: #ffffff;
  color: #344054;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.vb-ptab.active {
  background: #175cd3;
  border-color: #175cd3;
  color: #ffffff;
}
.vb-dir-controls {
  display: grid;
  grid-template-columns: 1fr 220px;
  gap: 10px;
  margin-bottom: 14px;
}
@media (max-width: 640px) { .vb-dir-controls { grid-template-columns: 1fr; } }
.vb-input, .vb-select {
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 13.5px;
  background: #ffffff;
}
.vb-client-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}
.vb-client-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.vb-cc-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}
.vb-cc-head h3 { margin: 0; font-size: 16px; }
.vb-cc-head a { color: #101828; text-decoration: none; }
.vb-cc-head a:hover { color: #175cd3; }
.vb-cc-pos { margin: 0; font-size: 13px; color: #475467; }
.vb-cc-meta { font-size: 12.5px; color: #344054; line-height: 1.6; background: #f5f7fa; padding: 8px 10px; border-radius: 8px; }
.vb-cc-risk { font-size: 12px; color: #b54708; background: #fffaeb; padding: 6px 8px; border-radius: 6px; }
.vb-cc-actions { margin-top: auto; }
.vb-btn--sm { width: 100%; padding: 6px 12px; font-size: 13px; }
</style>
