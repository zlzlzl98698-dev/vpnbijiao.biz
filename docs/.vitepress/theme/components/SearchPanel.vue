<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import brandsData from '@data/brands.json';
import vpnData from '@data/vpn-products.json';
import clientsData from '@data/clients.json';
import comparisonsData from '@data/comparison-pairs.json';

interface SearchResultItem {
  title: string;
  url: string;
  excerpt: string;
  category: string;
}

const props = withDefaults(
  defineProps<{
    placeholder?: string;
    compact?: boolean;
  }>(),
  {
    placeholder: '搜索 VPN、机场品牌、客户端、套餐对比或故障排查（如：光速云、NordVPN、Shadowrocket、IEPL）',
    compact: false
  }
);

const query = ref('');
const selectedCategory = ref('全部');
const loading = ref(false);
const pagefindReady = ref(false);
const pfResults = ref<SearchResultItem[]>([]);
let pagefindApi: any = null;

const CATEGORIES = ['全部', '机场品牌', 'VPN产品', '品牌比较', '客户端软件', '专题工具'];

// Build rich static fallback index from verified JSON databases (used in dev server or instant preview)
const localIndex = computed<SearchResultItem[]>(() => {
  const list: SearchResultItem[] = [];
  for (const b of brandsData.items) {
    list.push({
      title: `${b.brandName} 深度评测与套餐价格`,
      url: `/brands/${b.slug}/`,
      excerpt: `${b.positioning}｜${b.networkTypes.join(' / ')}｜优惠码：${b.couponCode || '待核实'}`,
      category: '机场品牌'
    });
  }
  for (const v of vpnData.items) {
    list.push({
      title: `${v.brandName} 档案与安全评测`,
      url: `/vpn/reviews/${v.slug}/`,
      excerpt: `${v.jurisdiction}｜协议：${v.protocols.join(' / ')}｜设备数：${v.deviceLimit === -1 ? '不限' : v.deviceLimit}`,
      category: 'VPN产品'
    });
  }
  for (const c of clientsData.items) {
    list.push({
      title: `${c.name} 客户端指南`,
      url: `/clients/${c.slug}/`,
      excerpt: `${c.positioning}｜平台：${c.platforms.join(' / ')}｜内核：${c.kernel}`,
      category: '客户端软件'
    });
  }
  for (const cp of comparisonsData.items) {
    list.push({
      title: cp.targetKeyword,
      url: cp.targetUrl,
      excerpt: `横向参数对比｜维度：${cp.comparisonDimensions.join('、')}`,
      category: '品牌比较'
    });
  }
  list.push(
    { title: '多产品交互式比较中心', url: '/compare/', excerpt: '自选 2–4 个 VPN 或机场品牌并排对比参数、差异筛选与权重调节', category: '专题工具' },
    { title: '每 GB 流量成本与倍率计算器', url: '/tools/cost-per-gb/', excerpt: '按年付/月付/不限时包计算名义与倍率折算每 GB 成本', category: '专题工具' },
    { title: '客户端兼容性查询工具', url: '/tools/compatibility/', excerpt: '查询 32 家机场对 Clash Verge Rev、Shadowrocket 等软件的支持情况', category: '专题工具' },
    { title: '连接不上与节点全部超时排查', url: '/troubleshooting/connection-timeout/', excerpt: '问题表现→原因分类→检查顺序→解决方法系统排查', category: '专题工具' }
  );
  return list;
});

onMounted(async () => {
  try {
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    if (mod && typeof mod.search === 'function') {
      pagefindApi = mod;
      pagefindReady.value = true;
    }
  } catch {
    pagefindReady.value = false;
  }
});

async function runSearch() {
  const q = query.value.trim();
  if (!q) {
    pfResults.value = [];
    return;
  }
  if (pagefindApi) {
    loading.value = true;
    try {
      const res = await pagefindApi.search(q);
      const top = res.results.slice(0, 12);
      const items = await Promise.all(top.map((r: any) => r.data()));
      pfResults.value = items.map((d: any) => {
        const url = d.url || '/';
        let cat = '专题工具';
        if (url.startsWith('/brands/')) cat = '机场品牌';
        else if (url.startsWith('/vpn/')) cat = 'VPN产品';
        else if (url.startsWith('/compare/')) cat = '品牌比较';
        else if (url.startsWith('/clients/')) cat = '客户端软件';
        return {
          title: d.meta?.title || url,
          url,
          excerpt: (d.excerpt || '').replace(/<[^>]+>/g, ''),
          category: cat
        };
      });
    } finally {
      loading.value = false;
    }
  }
}

const displayedResults = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return [];
  const base = pagefindReady.value && pfResults.value.length > 0
    ? pfResults.value
    : localIndex.value.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.excerpt.toLowerCase().includes(q) ||
          item.url.toLowerCase().includes(q)
      );
  return selectedCategory.value === '全部'
    ? base.slice(0, 12)
    : base.filter((i) => i.category === selectedCategory.value).slice(0, 12);
});
</script>

<template>
  <div class="vb-search" :class="{ 'vb-search--compact': compact }">
    <div class="vb-search-bar">
      <input
        v-model="query"
        type="search"
        :placeholder="placeholder"
        aria-label="全站搜索"
        @input="runSearch"
      />
      <span class="vb-search-engine">
        {{ pagefindReady ? 'Pagefind 全文索引' : '本地数据库检索' }}
      </span>
    </div>

    <div v-if="query.trim()" class="vb-search-panel">
      <div class="vb-search-tabs">
        <button
          v-for="cat in CATEGORIES"
          :key="cat"
          type="button"
          :class="['vb-tab', { active: selectedCategory === cat }]"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div v-if="loading" class="vb-search-empty">正在检索 Pagefind 索引...</div>
      <div v-else-if="displayedResults.length === 0" class="vb-search-empty">
        未找到与“{{ query }}”匹配的条目。建议尝试：
        <a href="/compare/">打开交互比较中心</a> ·
        <a href="/brands/">浏览 32 家机场档案</a> ·
        <a href="/vpn/">查看 11 家 VPN 对比</a>
      </div>
      <ul v-else class="vb-search-list">
        <li v-for="item in displayedResults" :key="item.url">
          <a :href="item.url">
            <div class="vb-sr-top">
              <span class="vb-sr-cat">{{ item.category }}</span>
              <strong>{{ item.title }}</strong>
            </div>
            <p>{{ item.excerpt }}</p>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.vb-search {
  width: 100%;
  position: relative;
}
.vb-search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #d0d5dd;
  background: #ffffff;
  border-radius: 10px;
  padding: 6px 12px;
}
.vb-search-bar input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14.5px;
  color: #182230;
  background: transparent;
  min-width: 0;
}
.vb-search-engine {
  font-size: 11.5px;
  color: #667085;
  background: #f5f7fa;
  padding: 2px 8px;
  border-radius: 6px;
  white-space: nowrap;
}
.vb-search-panel {
  margin-top: 8px;
  border: 1px solid #e4e7ec;
  border-radius: 10px;
  background: #ffffff;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(16, 24, 40, 0.08);
}
.vb-search-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.vb-tab {
  border: 1px solid #e4e7ec;
  background: #f5f7fa;
  color: #475467;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  cursor: pointer;
}
.vb-tab.active {
  background: #175cd3;
  border-color: #175cd3;
  color: #ffffff;
}
.vb-search-list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 360px;
  overflow-y: auto;
}
.vb-search-list li + li {
  border-top: 1px solid #f2f4f7;
}
.vb-search-list a {
  display: block;
  padding: 9px 6px;
  text-decoration: none;
  color: #182230;
}
.vb-search-list a:hover {
  background: #f5f7fa;
}
.vb-sr-top {
  display: flex;
  align-items: center;
  gap: 8px;
}
.vb-sr-cat {
  font-size: 11px;
  color: #087e8b;
  background: #ecfeff;
  padding: 1px 7px;
  border-radius: 999px;
  font-weight: 600;
}
.vb-search-list p {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: #667085;
}
.vb-search-empty {
  padding: 12px 4px;
  font-size: 13px;
  color: #667085;
}
</style>
