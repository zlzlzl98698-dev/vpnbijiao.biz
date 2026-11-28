<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { computed } from 'vue';

const { Layout } = DefaultTheme;
const { page, frontmatter } = useData();

const isHome = computed(() => page.value.relativePath === 'index.md');
const breadcrumbs = computed(() => {
  const rel = page.value.relativePath.replace(/\.md$/, '');
  if (!rel || rel === 'index') return [];
  const parts = rel.split('/').filter((p) => p && p !== 'index');
  const mapNames: Record<string, string> = {
    recommend: '机场推荐',
    budget: '平价预算',
    beginners: '新手入门',
    'iepl-iplc': 'IEPL/IPLC 专线',
    pricing: '价格与套餐',
    'budget-tiers': '低价梯队',
    'billing-cycles': '付费周期',
    'cost-per-gb': '每GB流量成本',
    brands: '机场品牌',
    vpn: 'VPN与加速器',
    protocols: '加密协议',
    mobile: '手机端指南',
    reviews: '独立评测',
    articles: '长尾攻略',
    clients: '客户端软件',
    desktop: '桌面端软件',
    'mobile-router': '手机与软路由',
    services: 'AI与流媒体',
    'ai-tools': 'AI工具兼容',
    streaming: '流媒体解锁',
    network: '线路与节点',
    'routes-and-ips': '线路与原生IP',
    regions: '节点地区对比',
    guides: '使用教程',
    'desktop-setup': '桌面配置',
    'mobile-setup': '移动配置',
    'rules-tun-dns': '规则与TUN/DNS',
    troubleshooting: '故障排查',
    'subscription-errors': '订阅异常',
    'connection-timeout': '超时排查',
    risk: '风险与替代',
    'pitfalls-free-vpn': '防跑路与避坑',
    alternatives: '备选与热备',
    compare: '交互比较中心',
    airports: '机场对比',
    tools: '选购工具中心',
    lab: '观测实验室',
    methodology: '方法论'
  };
  let acc = '';
  return parts.map((p, i) => {
    acc += `/${p}`;
    return {
      label: i === parts.length - 1 ? (frontmatter.value.title || mapNames[p] || p) : (mapNames[p] || p),
      href: `${acc}/`,
      isLast: i === parts.length - 1
    };
  });
});
</script>

<template>
  <Layout>
    <template #layout-top>
      <div class="vb-subnav" data-pagefind-ignore="all">
        <div class="vb-subnav-inner">
          <div class="vb-subnav-links">
            <a href="/compare/"><strong>交互比较中心 (/compare/)</strong></a>
            <a href="/tools/">12 项选购工具 (/tools/)</a>
            <a href="/lab/">测速实验室 (/lab/)</a>
            <a href="/brands/guangsu/">主推：光速云</a>
          </div>
          <div class="vb-subnav-links">
            <a href="/editorial-standards/">编辑标准</a>
            <a href="/disclosure/">推广披露</a>
          </div>
        </div>
      </div>
    </template>

    <template #doc-before>
      <nav v-if="!isHome && breadcrumbs.length" class="vb-breadcrumb" aria-label="面包屑导航">
        <a href="/">首页</a>
        <template v-for="bc in breadcrumbs" :key="bc.href">
          <span class="vb-bc-sep">/</span>
          <span v-if="bc.isLast">{{ bc.label }}</span>
          <a v-else :href="bc.href">{{ bc.label }}</a>
        </template>
      </nav>
    </template>

    <template #doc-after>
      <AutoLinkBridge />
    </template>

    <template #layout-bottom>
      <footer class="vb-footer" data-pagefind-ignore="all">
        <div class="vb-footer-inner">
          <div class="vb-footer-grid">
            <div>
              <h4>核心比较与工具</h4>
              <ul>
                <li><a href="/compare/">多产品交互比较中心</a></li>
                <li><a href="/compare/vpn-vs-airport/">VPN 与机场区别</a></li>
                <li><a href="/tools/plan-calculator/">套餐与长期成本计算</a></li>
                <li><a href="/tools/cost-per-gb/">每 GB 流量成本计算</a></li>
                <li><a href="/tools/compatibility/">客户端兼容性查询</a></li>
              </ul>
            </div>
            <div>
              <h4>评测、长尾与品牌</h4>
              <ul>
                <li><a href="/reviews/">32 家机场独立评测库</a></li>
                <li><a href="/articles/">三级长尾解答文章库</a></li>
                <li><a href="/vpn/">传统 VPN 比较中心 (11款)</a></li>
                <li><a href="/reviews/guangsu/">光速云独立深度评测</a></li>
                <li><a href="/brands/guangsu/">光速云套餐与优惠详情</a></li>
              </ul>
            </div>
            <div>
              <h4>技术、客户端与故障</h4>
              <ul>
                <li><a href="/clients/">六大平台客户端 (24款)</a></li>
                <li><a href="/network/">IEPL / IPLC / BGP 线路</a></li>
                <li><a href="/services/">AI 与流媒体解锁矩阵</a></li>
                <li><a href="/guides/">安装配置使用教程</a></li>
                <li><a href="/troubleshooting/">故障排查手册</a></li>
              </ul>
            </div>
            <div>
              <h4>风险、方法论与合规</h4>
              <ul>
                <li><a href="/risk/">机场避坑与风险预警</a></li>
                <li><a href="/lab/">测速实验室 (/lab/)</a></li>
                <li><a href="/methodology/comparison/">多维比较标准</a></li>
                <li><a href="/methodology/testing/">网络测试口径说明</a></li>
                <li><a href="/editorial-standards/">编辑独立性标准</a></li>
              </ul>
            </div>
            <div>
              <h4>关于 VPN比较</h4>
              <ul>
                <li><a href="/about/">关于本站 (vpnbijiao.biz)</a></li>
                <li><a href="/disclosure/">商业推广关系披露</a></li>
                <li><a href="/privacy/">隐私政策</a></li>
                <li><a href="/terms/">使用条款</a></li>
                <li><a href="/corrections/">数据更正与反馈入口</a></li>
              </ul>
            </div>
          </div>
          <div style="border-top: 1px solid #e4e7ec; padding-top: 16px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;">
            <span>© 2026 VPN比较 (VPN Compare · vpnbijiao.biz) — 比较之后，再做选择。</span>
            <span>商业展示排序与客观实测数据分离；部分链接含推广关系，不影响用户支付价格。</span>
          </div>
        </div>
      </footer>
    </template>
  </Layout>
</template>

<style scoped>
.vb-breadcrumb {
  font-size: 13px;
  color: #667085;
  margin-bottom: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.vb-breadcrumb a {
  color: #475467;
  text-decoration: none;
}
.vb-breadcrumb a:hover {
  color: #175cd3;
}
.vb-bc-sep {
  color: #98a2b3;
}
</style>
