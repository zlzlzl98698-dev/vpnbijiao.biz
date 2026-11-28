<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import keywordMap from '../../../../data/keywords/article-keyword-map.json';
import brandsDb from '../../../../data/brands.json';
import comparisonDb from '../../../../data/comparison-pairs.json';

interface LinkCard {
  title: string;
  href: string;
  tag: string;
  desc?: string;
}

const { page } = useData();

const currentRoute = computed(() => {
  const rel = (page.value.relativePath || '').replace(/\\/g, '/');
  if (!rel || rel === 'index.md') return '/';
  const cleaned = rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/');
  return '/' + cleaned.replace(/^\/+/, '');
});

const publishedMap = computed(() =>
  (keywordMap.items || []).filter((r: any) => r.contentStatus === 'published' && r.targetUrl)
);

const brandBySlug = computed(() => {
  const map = new Map<string, any>();
  for (const b of brandsDb.items || []) map.set(b.slug, b);
  return map;
});

const brandById = computed(() => {
  const map = new Map<string, any>();
  for (const b of brandsDb.items || []) map.set(b.brandId, b);
  return map;
});

const routeLabels: Record<string, string> = {
  '/recommend/': '机场推荐总览',
  '/recommend/budget/': '平价与20元预算机场专题',
  '/recommend/beginners/': '新手机场选购指南',
  '/recommend/iepl-iplc/': 'IEPL/IPLC 专线机场专题',
  '/pricing/': '价格与套餐中心',
  '/pricing/budget-tiers/': '便宜机场与低预算梯队对比',
  '/pricing/billing-cycles/': '月付、年付与不限时包比较',
  '/pricing/cost-per-gb/': '每GB流量成本与倍率核算',
  '/clients/': '客户端软件百科',
  '/clients/desktop/': 'Windows/macOS 桌面端对比',
  '/clients/mobile-router/': '手机与软路由客户端对比',
  '/network/': '线路性能分析中心',
  '/network/routes-and-ips/': '线路架构与原生IP解析',
  '/network/regions/': '香港、日本、新加坡与美国节点对比',
  '/services/': 'AI 与流媒体解锁中心',
  '/services/streaming/': 'Netflix / YouTube 流媒体解锁',
  '/services/ai-tools/': 'ChatGPT / Gemini 地区与IP专题',
  '/guides/': '教程与配置文档',
  '/guides/desktop-setup/': '桌面端订阅与分流教程',
  '/guides/mobile-setup/': '手机端配置与排查',
  '/guides/rules-tun-dns/': 'TUN 模式与分流规则教程',
  '/troubleshooting/': '故障排查中心',
  '/troubleshooting/subscription-errors/': '订阅拉取异常排查',
  '/troubleshooting/connection-timeout/': '节点超时与网络隔离排查',
  '/risk/': '运营安全与防踩坑',
  '/risk/pitfalls-free-vpn/': '机场跑路风险与高危话术识别',
  '/risk/alternatives/': '节点失联与多机场热备方案',
  '/compare/': '综合横向对比中心',
  '/vpn/': 'VPN 与加速器对比',
  '/vpn/mobile/': '手机端 VPN 与加速器对比',
  '/vpn/protocols/': 'WireGuard / OpenVPN 协议对比',
  '/articles/': '三级长尾深度文章库',
  '/reviews/': '32家机场独立评测库',
  '/brands/': '32家机场品牌商业数据库'
};

const bridgeTitle = computed(() => {
  const r = currentRoute.value;
  if (r.startsWith('/articles/')) return '所属专题与延伸决策入口';
  if (r.startsWith('/reviews/')) return '商业套餐核查、竞品对比与延伸攻略';
  if (r.startsWith('/brands/')) return '独立中立评测、竞品对比与避坑指南';
  if (r.startsWith('/clients/')) return '关联客户端图文教程与排错指南';
  return '关联深度长尾指南与横向评测';
});

const cards = computed<LinkCard[]>(() => {
  const r = currentRoute.value;
  if (r === '/' || r === '/404/' || r === '/articles/' || r === '/reviews/' || r === '/brands/') {
    return [];
  }

  const out: LinkCard[] = [];
  const seen = new Set<string>([r]);

  const pushCard = (item: LinkCard) => {
    if (!item.href || !item.href.startsWith('/') || seen.has(item.href)) return;
    seen.add(item.href);
    out.push(item);
  };

  // Case A: Inside a published Tier-3 /articles/<slug>/ page
  if (r.startsWith('/articles/')) {
    const entry = publishedMap.value.find((it: any) => it.targetUrl === r);
    if (entry) {
      if (entry.parentTopic && entry.parentTopic.startsWith('/')) {
        pushCard({
          title: routeLabels[entry.parentTopic] || `返回上级专题 (${entry.parentTopic})`,
          href: entry.parentTopic,
          tag: '二级专题',
          desc: '查看本问题所属的完整横向选型地图与多方案对比。'
        });
      }
      if (entry.pillar && entry.pillar.startsWith('/') && entry.pillar !== entry.parentTopic) {
        pushCard({
          title: routeLabels[entry.pillar] || `返回一级频道 (${entry.pillar})`,
          href: entry.pillar,
          tag: '一级频道',
          desc: '回到频道总览查看更多预算与场景分支。'
        });
      }
      for (const relUrl of entry.relatedArticles || []) {
        const hit = publishedMap.value.find((it: any) => it.targetUrl === relUrl);
        pushCard({
          title: hit?.articleTitle || routeLabels[relUrl] || relUrl,
          href: relUrl,
          tag: '延伸文章',
          desc: hit ? `核心主题：${hit.primaryKeyword}` : '查看同一知识集群的上下游深入解答。'
        });
      }
      for (const bSlug of (entry.relatedBrands || []).slice(0, 3)) {
        const brand = brandBySlug.value.get(bSlug);
        if (brand) {
          pushCard({
            title: `${brand.brandName} 独立评测`,
            href: `/reviews/${brand.slug}/`,
            tag: '独立评测',
            desc: `查看实测证据、冲突声明与理性优缺点评价。`
          });
        }
      }
    }
    return out.slice(0, 8);
  }

  // Case B: Inside /reviews/<slug>/ or /brands/<slug>/
  if (r.startsWith('/reviews/') || r.startsWith('/brands/')) {
    const parts = r.split('/').filter(Boolean);
    const slug = parts[1];
    const brand = brandBySlug.value.get(slug);
    if (brand) {
      if (r.startsWith('/reviews/')) {
        pushCard({
          title: `${brand.brandName} 商业套餐与官网详情页`,
          href: `/brands/${brand.slug}/`,
          tag: '套餐价格',
          desc: '核实最新资费阶梯、优惠码说明与注册入口披露。'
        });
      } else {
        pushCard({
          title: `${brand.brandName} 独立中立评测与实证审计`,
          href: `/reviews/${brand.slug}/`,
          tag: '独立评测',
          desc: '剥离营销话术，查看原始测速图、冲突标记与优缺点结论。'
        });
      }
      // Related direct comparison pages
      const pairs = (comparisonDb.items || []).filter(
        (cp: any) =>
          cp.productType === 'airport' &&
          (cp.productA === brand.brandId || cp.productB === brand.brandId)
      );
      for (const cp of pairs.slice(0, 3)) {
        const otherId = cp.productA === brand.brandId ? cp.productB : cp.productA;
        const other = brandById.value.get(otherId);
        if (other && cp.targetUrl) {
          pushCard({
            title: `${brand.brandName} vs ${other.brandName}`,
            href: cp.targetUrl,
            tag: '双品牌直比',
            desc: '对比月付门槛、客户端自由度、冲突记录与适用场景。'
          });
        }
      }
      // Related Tier-3 articles mentioning this brand
      for (const art of publishedMap.value) {
        if (art.targetUrl.startsWith('/articles/') && (art.relatedBrands || []).includes(slug)) {
          pushCard({
            title: art.articleTitle,
            href: art.targetUrl,
            tag: '选型长尾',
            desc: `关键词：${art.primaryKeyword}`
          });
        }
      }
      if (out.length < 6) {
        pushCard({
          title: '如何判断机场晚高峰真实速度',
          href: '/articles/how-to-judge-airport-evening-peak/',
          tag: '排坑必读',
          desc: '避开非晚高峰单图陷阱，用三项实操指标验收试用期。'
        });
      }
    }
    return out.slice(0, 8);
  }

  // Case C: Secondary or Primary Hubs + Client Entity Pages
  // 1) Exact parentTopic match
  for (const it of publishedMap.value) {
    if (it.targetUrl.startsWith('/articles/') && it.parentTopic === r) {
      pushCard({
        title: it.articleTitle,
        href: it.targetUrl,
        tag: it.contentPriority || '深度专题',
        desc: `长尾聚焦：${it.primaryKeyword}`
      });
    }
  }
  // 2) pillar match (for primary hubs like /pricing/, /network/, /troubleshooting/)
  for (const it of publishedMap.value) {
    if (it.targetUrl.startsWith('/articles/') && it.pillar === r) {
      pushCard({
        title: it.articleTitle,
        href: it.targetUrl,
        tag: it.contentPriority || '深度长尾',
        desc: `聚焦词：${it.primaryKeyword}`
      });
    }
  }
  // 3) Client entity pages (/clients/clash-verge-rev/, /clients/shadowrocket/, etc.)
  if (r.startsWith('/clients/') && r !== '/clients/') {
    const seg = r.replace(/^\/clients\/|\/$/g, '');
    for (const it of publishedMap.value) {
      if (!it.targetUrl.startsWith('/articles/')) continue;
      const hay = `${it.targetUrl} ${it.primaryKeyword} ${(it.secondaryKeywords || []).join(' ')}`.toLowerCase();
      if (
        hay.includes(seg.replace(/-/g, ' ')) ||
        hay.includes(seg) ||
        (seg === 'mihomo-party' && hay.includes('mihomo')) ||
        (seg === 'clash-verge-rev' && hay.includes('clash'))
      ) {
        pushCard({
          title: it.articleTitle,
          href: it.targetUrl,
          tag: '配置与排错',
          desc: `相关指南：${it.primaryKeyword}`
        });
      }
    }
  }
  // 4) Compare pages linking back to articles hub & reviews hub
  if (r.startsWith('/compare/')) {
    pushCard({
      title: '32 家机场独立评测总索引',
      href: '/reviews/',
      tag: '独立评测库',
      desc: '查看每一家的实证截图等级与客观数据冲突审计。'
    });
    pushCard({
      title: '20元左右月付机场挑选指南',
      href: '/articles/20-yuan-monthly-airport-guide/',
      tag: '预算实战',
      desc: '拆解主力入门档位的单价陷阱、流量倍率与设备限制。'
    });
  }

  return out.slice(0, 9);
});

const decisionShortcuts = computed<{ label: string; href: string }[]>(() => {
  const r = currentRoute.value;
  if (r.startsWith('/reviews/') && r !== '/reviews/') {
    const slug = r.split('/').filter(Boolean)[1];
    return [
      { label: '按预算 20 元内筛选同级替代', href: '/tools/alternative-selector/?budget=20' },
      { label: '按套餐算 2 年总支出', href: `/tools/plan-calculator/?brand=${slug}&years=2` },
      { label: '算一算倍率折算后每 GB 成本', href: '/tools/cost-per-gb/' },
      { label: '查全部 32 家并排参数对比', href: `/compare/?type=airport&ids=${slug},feimao,muguang` }
    ];
  }
  if (
    r.startsWith('/articles/') &&
    /(yuan|100gb|unlimited|multiplier|annual-monthly|selection-metrics|vpn-vs-proxy)/.test(r)
  ) {
    return [
      { label: '用 20 元预算筛品牌', href: '/tools/alternative-selector/?budget=20' },
      { label: '算一算每 GB 倍率真实单价', href: '/tools/cost-per-gb/' },
      { label: '估算你的每月真实流量需求', href: '/tools/traffic-calculator/' },
      { label: '查客户端导入兼容性', href: '/tools/compatibility/' }
    ];
  }
  return [];
});
</script>

<template>
  <section v-if="cards.length" class="vb-auto-bridge" data-pagefind-ignore="all" aria-label="内部关联知识网络">
    <div v-if="decisionShortcuts.length" class="vb-decision-bar">
      <span class="vb-decision-label">交互决策捷径：</span>
      <a v-for="s in decisionShortcuts" :key="s.href" :href="s.href" class="vb-decision-pill">{{ s.label }} →</a>
    </div>
    <div class="vb-bridge-head">
      <h3>{{ bridgeTitle }}</h3>
      <a href="/articles/" class="vb-bridge-more">全部三级深度长尾库 →</a>
    </div>
    <div class="vb-related-grid">
      <a v-for="item in cards" :key="item.href" :href="item.href" class="vb-related-card">
        <div class="vb-related-top">
          <span class="vb-related-tag">{{ item.tag }}</span>
          <strong>{{ item.title }}</strong>
        </div>
        <p v-if="item.desc">{{ item.desc }}</p>
      </a>
    </div>
  </section>
</template>

<style scoped>
.vb-auto-bridge {
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid #e4e7ec;
}
.vb-bridge-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}
.vb-bridge-head h3 {
  margin: 0;
  font-size: 16px;
}
.vb-bridge-more {
  font-size: 13px;
  color: #175cd3;
  text-decoration: none;
}
.vb-bridge-more:hover {
  text-decoration: underline;
}
.vb-related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin-top: 14px;
}
.vb-related-card {
  display: block;
  border: 1px solid #e4e7ec;
  background: #ffffff;
  border-radius: 10px;
  padding: 13px 14px;
  text-decoration: none !important;
  color: #182230 !important;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.vb-related-card:hover {
  border-color: #175cd3;
  box-shadow: 0 2px 10px rgba(23, 92, 211, 0.08);
}
.vb-related-top {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.vb-related-tag {
  font-size: 11.5px;
  font-weight: 600;
  color: #087e8b;
}
.vb-related-card p {
  margin: 6px 0 0;
  font-size: 12.5px;
  color: #667085;
  line-height: 1.5;
}
.vb-decision-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 10px 12px;
  background: #f5f7fa;
  border: 1px solid #e4e7ec;
  border-radius: 10px;
}
.vb-decision-label {
  font-size: 12.5px;
  font-weight: 700;
  color: #344054;
}
.vb-decision-pill {
  display: inline-block;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  color: #175cd3 !important;
  background: #ffffff;
  border: 1px solid #d0d5dd;
  border-radius: 999px;
  text-decoration: none !important;
}
.vb-decision-pill:hover {
  border-color: #175cd3;
  background: #eff4ff;
}
</style>
