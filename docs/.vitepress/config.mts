import { defineConfig, type HeadConfig } from 'vitepress';
import { fileURLToPath, URL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import { SITE_CONFIG } from './site.config';
import brandsData from '../../data/brands.json' with { type: 'json' };
import vpnData from '../../data/vpn-products.json' with { type: 'json' };
import clientsData from '../../data/clients.json' with { type: 'json' };

const BREADCRUMB_LABELS: Record<string, string> = {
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

const DOCS_DIR = fileURLToPath(new URL('..', import.meta.url));

function extractVisibleFaq(relativePath: string): { q: string; a: string }[] {
  try {
    const full = path.join(DOCS_DIR, relativePath);
    if (!fs.existsSync(full)) return [];
    const raw = fs.readFileSync(full, 'utf8');
    const secMatch = raw.match(/\n##\s+[^\n]*(?:常见问题|FAQ)[^\n]*\n([\s\S]*?)(?=\n##\s|$)/i);
    if (!secMatch) return [];
    const block = secMatch[1];
    const qaList: { q: string; a: string }[] = [];
    // Support both semantic <details><summary>Q</summary>A</details> and ### Q headings
    const detailMatches = [...block.matchAll(/<details>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)];
    if (detailMatches.length > 0) {
      for (const m of detailMatches) {
        const q = m[1].replace(/<[^>]+>/g, '').replace(/`/g, '').replace(/^(?:Q?\d+[\.、：:]\s*)/i, '').trim();
        const a = m[2]
          .replace(/<[^>]+>/g, ' ')
          .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
          .replace(/`/g, '')
          .replace(/\s+/g, ' ')
          .trim();
        if (q && a) qaList.push({ q, a: a.slice(0, 320) });
        if (qaList.length >= 8) break;
      }
      return qaList;
    }
    const parts = block.split(/\n###\s+/).slice(1);
    for (const part of parts) {
      const nl = part.indexOf('\n');
      if (nl === -1) continue;
      const q = part
        .slice(0, nl)
        .replace(/\{#[^}]+\}\s*$/, '')
        .replace(/^(?:Q?\d+[\.、：:]\s*)/i, '')
        .replace(/<[^>]+>/g, '')
        .replace(/`/g, '')
        .trim();
      const ansRaw = part
        .slice(nl + 1)
        .replace(/```[\s\S]*?```/g, '')
        .replace(/<[^>]+>/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/`/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (q && ansRaw) qaList.push({ q, a: ansRaw.slice(0, 320) });
      if (qaList.length >= 8) break;
    }
    return qaList;
  } catch {
    return [];
  }
}

function normalizeRoutePath(relativePath: string): string {
  let clean = relativePath.replace(/\\/g, '/').replace(/\.md$/, '');
  if (clean === 'index') return '/';
  if (clean.endsWith('/index')) {
    clean = clean.slice(0, -'index'.length);
  } else {
    clean = `${clean}/`;
  }
  return clean.startsWith('/') ? clean : `/${clean}`;
}

export default defineConfig({
  lang: SITE_CONFIG.lang,
  title: SITE_CONFIG.siteName,
  titleTemplate: `:title｜${SITE_CONFIG.siteName}`,
  description:
    'VPN比较提供 VPN 产品对比、免费与付费 VPN 比较、机场品牌评测、套餐价格、网络性能、隐私安全、客户端兼容性及交互式选购工具，帮助用户根据预算、设备和使用场景选择适合的网络服务。',
  cleanUrls: true,
  lastUpdated: true,

  vite: {
    resolve: {
      alias: {
        '@data': fileURLToPath(new URL('../../data', import.meta.url)),
        '@': fileURLToPath(new URL('.', import.meta.url))
      }
    }
  },

  sitemap: {
    hostname: SITE_CONFIG.siteUrl,
    transformItems: (items) =>
      items.filter((item) => {
        const u = item.url || '';
        return (
          !u.includes('404') &&
          !u.includes('draft') &&
          !u.includes('?') &&
          !u.includes('search')
        );
      })
  },

  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/images/site-avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#175CD3' }],
    ['meta', { property: 'og:site_name', content: SITE_CONFIG.siteName }],
    ['meta', { property: 'og:locale', content: SITE_CONFIG.locale }],
    ['meta', { property: 'og:image', content: `${SITE_CONFIG.siteUrl}/images/site-avatar.webp` }],
    ['meta', { name: 'twitter:image', content: `${SITE_CONFIG.siteUrl}/images/site-avatar.webp` }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_CONFIG.siteName} RSS`, href: `${SITE_CONFIG.siteUrl}/rss.xml` }],
    ...(SITE_CONFIG.verification.google
      ? [['meta', { name: 'google-site-verification', content: SITE_CONFIG.verification.google }] as HeadConfig]
      : []),
    ...(SITE_CONFIG.verification.bing
      ? [['meta', { name: 'msvalidate.01', content: SITE_CONFIG.verification.bing }] as HeadConfig]
      : []),
    ...(SITE_CONFIG.verification.shenma
      ? [['meta', { name: 'shenma-site-verification', content: SITE_CONFIG.verification.shenma }] as HeadConfig]
      : []),
    ...(SITE_CONFIG.verification.baidu
      ? [['meta', { name: 'baidu-site-verification', content: SITE_CONFIG.verification.baidu }] as HeadConfig]
      : [])
  ],

  transformHead({ pageData }) {
    const heads: HeadConfig[] = [];
    const routePath = normalizeRoutePath(pageData.relativePath);
    const canonical =
      (pageData.frontmatter.canonical as string | undefined) ||
      `${SITE_CONFIG.siteUrl}${routePath}`;
    const title = pageData.title || SITE_CONFIG.siteName;
    const description =
      (pageData.frontmatter.description as string | undefined) || pageData.description || '';
    const isNoindex = Boolean(pageData.frontmatter.noindex || pageData.frontmatter.draft);

    heads.push(['link', { rel: 'canonical', href: canonical }]);
    heads.push([
      'meta',
      { name: 'robots', content: isNoindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large' }
    ]);

    heads.push(['meta', { property: 'og:title', content: title }]);
    heads.push(['meta', { property: 'og:description', content: description }]);
    heads.push(['meta', { property: 'og:url', content: canonical }]);
    heads.push([
      'meta',
      { property: 'og:type', content: routePath === '/' ? 'website' : 'article' }
    ]);
    heads.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }]);
    heads.push(['meta', { name: 'twitter:title', content: title }]);
    heads.push(['meta', { name: 'twitter:description', content: description }]);

    if (pageData.frontmatter.pubDate) {
      heads.push(['meta', { property: 'article:published_time', content: String(pageData.frontmatter.pubDate) }]);
    }
    if (pageData.frontmatter.updatedDate) {
      heads.push(['meta', { property: 'article:modified_time', content: String(pageData.frontmatter.updatedDate) }]);
    }

    // Build accurate JSON-LD matching visible content
    const schemas: Record<string, unknown>[] = [];
    const orgSchema = {
      '@type': 'Organization',
      name: SITE_CONFIG.siteName,
      alternateName: SITE_CONFIG.siteNameEn,
      url: SITE_CONFIG.siteUrl
    };

    if (routePath === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.siteName,
        alternateName: SITE_CONFIG.siteNameEn,
        url: SITE_CONFIG.siteUrl,
        description,
        publisher: orgSchema
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_CONFIG.siteName,
        alternateName: SITE_CONFIG.siteNameEn,
        url: SITE_CONFIG.siteUrl,
        logo: `${SITE_CONFIG.siteUrl}/images/site-avatar.webp`
      });
    } else {
      const segments = routePath.split('/').filter(Boolean);
      const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_CONFIG.siteUrl}/` }
      ];
      let acc = '';
      segments.forEach((seg, idx) => {
        acc += `/${seg}`;
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? title : (BREADCRUMB_LABELS[seg] || seg),
          item: `${SITE_CONFIG.siteUrl}${acc}/`
        });
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems
      });

      const schemaType = (pageData.frontmatter.schemaType as string | undefined) || 'Article';
      if (schemaType === 'CollectionPage') {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonical
        });
      } else if (schemaType === 'SoftwareApplication') {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: title,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: (pageData.frontmatter.platforms as string[] | undefined)?.join(', ') || 'Cross-platform',
          description,
          url: canonical
        });
      } else {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': schemaType === 'WebPage' ? 'WebPage' : 'Article',
          headline: title,
          description,
          url: canonical,
          datePublished: pageData.frontmatter.pubDate || '2026-11-27',
          dateModified: pageData.frontmatter.updatedDate || '2026-11-27',
          author: { '@type': 'Organization', name: SITE_CONFIG.defaultAuthor },
          publisher: orgSchema
        });
      }

      const visibleFaq = extractVisibleFaq(pageData.relativePath);
      const faqList =
        visibleFaq.length > 0
          ? visibleFaq
          : Array.isArray(pageData.frontmatter.faq) && pageData.frontmatter.faq.length > 0
            ? (pageData.frontmatter.faq as { q: string; a: string }[])
            : [];
      if (faqList.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqList.map((q) => ({
            '@type': 'Question',
            name: q.q,
            acceptedAnswer: { '@type': 'Answer', text: q.a }
          }))
        });
      }
    }

    for (const s of schemas) {
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(s)]);
    }

    return heads;
  },

  transformHtml(code) {
    return code
      .replace('<header class="VPNav"', '<header data-pagefind-ignore="all" class="VPNav"')
      .replace('<aside class="VPSidebar"', '<aside data-pagefind-ignore="all" class="VPSidebar"')
      .replace('class="VPDocAside"', 'data-pagefind-ignore="all" class="VPDocAside"')
      .replace('class="vp-doc', 'data-pagefind-body class="vp-doc')
      .replace('class="vb-home-wrap"', 'data-pagefind-body class="vb-home-wrap"')
      .replace(/<a\b([^>]*href="https?:\/\/(?!(?:www\.)?vpnbijiao\.biz)[^"]*"[^>]*)>/gi, (full, attrs) => {
        if (/rel="[^"]*nofollow/i.test(attrs)) return full;
        if (/rel="([^"]*)"/i.test(attrs)) {
          return `<a${attrs.replace(/rel="([^"]*)"/i, 'rel="nofollow noopener $1"')}>`;
        }
        return `<a${attrs} rel="nofollow noopener noreferrer">`;
      });
  },

  themeConfig: {
    siteTitle: SITE_CONFIG.siteName,
    logo: { src: '/images/site-avatar.webp', alt: 'VPN比较头像' },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '资料更新时间' },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '栏目目录',
    darkModeSwitchLabel: '外观',

    // 10 Mandatory Primary Navigation Categories (clickable hub + dropdown)
    nav: [
      {
        text: '机场推荐',
        link: '/recommend/',
        activeMatch: '^/recommend/',
        items: [
          { text: '机场推荐总览 (2026)', link: '/recommend/' },
          { text: '高性价比与预算分级', link: '/recommend/budget/' },
          { text: 'IEPL / IPLC 专线机场', link: '/recommend/iepl-iplc/' },
          { text: '新手与多设备机场', link: '/recommend/beginners/' },
          { text: 'AI 与流媒体场景机场', link: '/recommend/ai-streaming/' }
        ]
      },
      {
        text: '价格与套餐',
        link: '/pricing/',
        activeMatch: '^/pricing/',
        items: [
          { text: '价格与套餐总览', link: '/pricing/' },
          { text: '月付 / 年付 / 不限时对比', link: '/pricing/billing-cycles/' },
          { text: '每 GB 流量成本与倍率', link: '/pricing/cost-per-gb/' },
          { text: 'VPN 首次购买与续费成本', link: '/pricing/vpn-renewal/' },
          { text: '便宜与 5–20 元预算专题', link: '/pricing/budget-tiers/' }
        ]
      },
      {
        text: '机场品牌',
        link: '/brands/',
        activeMatch: '^/brands/',
        items: [
          { text: '32 家机场品牌数据库', link: '/brands/' },
          { text: '主推：光速云深度评测', link: '/brands/guangsu/' },
          { text: '暮光加速 / 飞猫云 / 星岛梦', link: '/brands/muguang/' },
          { text: '小明Cloud / 无忧 / 唯兔云', link: '/brands/xiaoming/' },
          { text: '跨品牌横向对比中心', link: '/compare/' }
        ]
      },
      {
        text: 'VPN与加速器',
        link: '/vpn/',
        activeMatch: '^/vpn/',
        items: [
          { text: 'VPN 推荐与比较中心', link: '/vpn/' },
          { text: '免费 VPN 与付费 VPN 对比', link: '/vpn/free-vs-paid/' },
          { text: '手机 VPN (Android / iPhone)', link: '/vpn/mobile/' },
          { text: 'VPN 协议与隐私安全对比', link: '/vpn/protocols/' },
          { text: 'VPN 与加速器 / 机场区别', link: '/compare/vpn-vs-airport/' }
        ]
      },
      {
        text: '客户端软件',
        link: '/clients/',
        activeMatch: '^/clients/',
        items: [
          { text: '六大平台客户端数据库', link: '/clients/' },
          { text: 'Windows / macOS / Linux', link: '/clients/desktop/' },
          { text: 'Android / iOS / OpenWrt', link: '/clients/mobile-router/' },
          { text: 'Clash Verge Rev 与 FlClash', link: '/compare/clients/clash-verge-rev-vs-flclash/' },
          { text: '客户端兼容性查询工具', link: '/tools/compatibility/' }
        ]
      },
      {
        text: 'AI与流媒体',
        link: '/services/',
        activeMatch: '^/services/',
        items: [
          { text: 'AI 与流媒体可用性中心', link: '/services/' },
          { text: 'ChatGPT / Claude / Gemini 指南', link: '/services/ai-tools/' },
          { text: 'Netflix / Disney+ / YouTube 4K', link: '/services/streaming/' },
          { text: 'TikTok 与跨境办公网络', link: '/services/tiktok-remote/' }
        ]
      },
      {
        text: '线路与节点',
        link: '/network/',
        activeMatch: '^/network/',
        items: [
          { text: '线路与网络指标总览', link: '/network/' },
          { text: 'IEPL 与 IPLC 专线解析', link: '/compare/network/iepl-vs-iplc/' },
          { text: 'BGP 中转 / 直连 / 原生 IP', link: '/network/routes-and-ips/' },
          { text: '香港 / 日本 / 新加坡 / 美国节点', link: '/network/regions/' },
          { text: '实验室测速档案 (/lab/)', link: '/lab/' }
        ]
      },
      {
        text: '使用教程',
        link: '/guides/',
        activeMatch: '^/guides/',
        items: [
          { text: '安装与选购教程总览', link: '/guides/' },
          { text: 'Clash Verge Rev / v2rayN 教程', link: '/guides/desktop-setup/' },
          { text: 'Shadowrocket / 手机配置教程', link: '/guides/mobile-setup/' },
          { text: '分流规则 / TUN 模式 / DNS', link: '/guides/rules-tun-dns/' }
        ]
      },
      {
        text: '故障排查',
        link: '/troubleshooting/',
        activeMatch: '^/troubleshooting/',
        items: [
          { text: '连接故障排查总览', link: '/troubleshooting/' },
          { text: '连不上 / 节点全部超时', link: '/troubleshooting/connection-timeout/' },
          { text: '订阅导入失败与更新异常', link: '/troubleshooting/subscription-errors/' },
          { text: 'DNS / TUN / Fake-IP 冲突', link: '/troubleshooting/tun-dns-conflicts/' }
        ]
      },
      {
        text: '风险与替代',
        link: '/risk/',
        activeMatch: '^/risk/',
        items: [
          { text: '风险预警与替代总览', link: '/risk/' },
          { text: '跑路避坑与免费 VPN 风险', link: '/risk/pitfalls-free-vpn/' },
          { text: '无日志审计与隐私泄漏', link: '/risk/privacy-audits/' },
          { text: '退款 / 取消自动续费', link: '/risk/refund-cancellation/' },
          { text: '品牌替代方案中心', link: '/risk/alternatives/' }
        ]
      }
    ],

    sidebar: {
      '/recommend/': [
        {
          text: '机场推荐决策专题',
          items: [
            { text: '机场推荐与选购总览', link: '/recommend/' },
            { text: '按预算选机场（5元–100元）', link: '/recommend/budget/' },
            { text: 'IEPL / IPLC 专线机场对比', link: '/recommend/iepl-iplc/' },
            { text: '新手与多设备机场选择', link: '/recommend/beginners/' },
            { text: 'AI 工具与流媒体场景选择', link: '/recommend/ai-streaming/' }
          ]
        }
      ],
      '/pricing/': [
        {
          text: '价格与长期成本',
          items: [
            { text: '价格与套餐总览', link: '/pricing/' },
            { text: '月付、年付、不限时周期对比', link: '/pricing/billing-cycles/' },
            { text: '每 GB 流量成本与倍率', link: '/pricing/cost-per-gb/' },
            { text: 'VPN 首购与续费涨价对比', link: '/pricing/vpn-renewal/' },
            { text: '低预算与 5–20 元区间实录', link: '/pricing/budget-tiers/' },
            { text: '交互式套餐价格计算器', link: '/tools/plan-calculator/' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '机场品牌库（32 家全录）',
          items: [
            { text: '机场品牌数据库首页', link: '/brands/' },
            ...brandsData.items.map((b) => ({
              text: `${b.isPrimary ? '★ ' : ''}${b.brandName}`,
              link: `/brands/${b.slug}/`
            }))
          ]
        }
      ],
      '/vpn/': [
        {
          text: 'VPN 专题与比较',
          items: [
            { text: 'VPN 比较与推荐总览', link: '/vpn/' },
            { text: '免费 VPN 与付费 VPN 对比', link: '/vpn/free-vs-paid/' },
            { text: '手机 VPN (Android / iOS)', link: '/vpn/mobile/' },
            { text: 'VPN 协议与隐私安全对比', link: '/vpn/protocols/' },
            { text: 'VPN 与机场核心区别', link: '/compare/vpn-vs-airport/' }
          ]
        },
        {
          text: '11 家传统 VPN 档案',
          items: vpnData.items.map((v) => ({
            text: v.brandName,
            link: `/vpn/reviews/${v.slug}/`
          }))
        }
      ],
      '/clients/': [
        {
          text: '客户端分类与平台',
          items: [
            { text: '六大平台客户端总览', link: '/clients/' },
            { text: '桌面端：Win / macOS / Linux', link: '/clients/desktop/' },
            { text: '移动端与软路由：Android / iOS / OpenWrt', link: '/clients/mobile-router/' }
          ]
        },
        {
          text: '核心客户端独立档案',
          items: clientsData.items.slice(0, 14).map((c) => ({
            text: c.name,
            link: `/clients/${c.slug}/`
          }))
        },
        {
          text: '更多客户端与路由插件',
          items: clientsData.items.slice(14).map((c) => ({
            text: c.name,
            link: `/clients/${c.slug}/`
          }))
        }
      ],
      '/services/': [
        {
          text: 'AI 与流媒体专题',
          items: [
            { text: 'AI 与流媒体可用性总览', link: '/services/' },
            { text: 'ChatGPT / Claude / Gemini 环境分析', link: '/services/ai-tools/' },
            { text: 'Netflix / Disney+ / YouTube 4K', link: '/services/streaming/' },
            { text: 'TikTok 与跨境协作网络', link: '/services/tiktok-remote/' }
          ]
        }
      ],
      '/network/': [
        {
          text: '线路、节点与指标',
          items: [
            { text: '线路与网络性能总览', link: '/network/' },
            { text: 'IEPL 与 IPLC 专线区别', link: '/compare/network/iepl-vs-iplc/' },
            { text: 'BGP 中转、直连与原生 IP', link: '/network/routes-and-ips/' },
            { text: '香港 / 日本 / 新加坡 / 美国节点', link: '/network/regions/' },
            { text: '测试方法与实测档案 (/lab/)', link: '/lab/' }
          ]
        }
      ],
      '/guides/': [
        {
          text: '安装与配置教程',
          items: [
            { text: '教程总览', link: '/guides/' },
            { text: 'Windows / macOS 客户端配置', link: '/guides/desktop-setup/' },
            { text: 'iPhone / Android 配置指南', link: '/guides/mobile-setup/' },
            { text: '分流规则、TUN 模式与 DNS', link: '/guides/rules-tun-dns/' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障排查手册',
          items: [
            { text: '故障排查总览', link: '/troubleshooting/' },
            { text: '连接不上与节点全部超时', link: '/troubleshooting/connection-timeout/' },
            { text: '订阅链接拉取与更新失败', link: '/troubleshooting/subscription-errors/' },
            { text: 'DNS 泄漏、TUN 与 Fake-IP 冲突', link: '/troubleshooting/tun-dns-conflicts/' }
          ]
        }
      ],
      '/risk/': [
        {
          text: '风险、隐私与替代方案',
          items: [
            { text: '风险预警总览', link: '/risk/' },
            { text: '机场跑路风险与免费 VPN 陷阱', link: '/risk/pitfalls-free-vpn/' },
            { text: 'VPN 隐私审计与数据安全', link: '/risk/privacy-audits/' },
            { text: '退款政策与取消自动续费', link: '/risk/refund-cancellation/' },
            { text: '品牌替代方案中心', link: '/risk/alternatives/' }
          ]
        }
      ],
      '/compare/': [
        {
          text: '交互比较与热门对比',
          items: [
            { text: '多产品交互比较中心', link: '/compare/' },
            { text: 'VPN 与机场有什么区别', link: '/compare/vpn-vs-airport/' },
            { text: '光速云 vs 飞猫云', link: '/compare/airports/guangsu-vs-feimao/' },
            { text: '光速云 vs 暮光加速', link: '/compare/airports/guangsu-vs-muguang/' },
            { text: '光速云 vs 星岛梦', link: '/compare/airports/guangsu-vs-xingdaomeng/' },
            { text: '光速云 vs 小明Cloud', link: '/compare/airports/guangsu-vs-xiaoming/' },
            { text: 'NordVPN vs ExpressVPN', link: '/compare/vpn/nordvpn-vs-expressvpn/' },
            { text: 'Proton VPN vs Mullvad', link: '/compare/vpn/proton-vpn-vs-mullvad/' },
            { text: 'Clash Verge Rev vs FlClash', link: '/compare/clients/clash-verge-rev-vs-flclash/' },
            { text: 'Shadowrocket vs Stash', link: '/compare/clients/shadowrocket-vs-stash/' }
          ]
        }
      ],
      '/tools/': [
        {
          text: '交互式选购工具中心 (12 工具)',
          items: [
            { text: '工具中心首页', link: '/tools/' },
            { text: '1. VPN 产品比较器', link: '/tools/vpn-compare/' },
            { text: '2. 机场品牌比较器', link: '/tools/airport-compare/' },
            { text: '3. VPN 产品选择助手', link: '/tools/vpn-selector/' },
            { text: '4. 套餐价格计算器', link: '/tools/plan-calculator/' },
            { text: '5. 每 GB 流量成本计算器', link: '/tools/cost-per-gb/' },
            { text: '6. VPN 续费成本计算器', link: '/tools/renewal-cost/' },
            { text: '7. VPN 与机场选择工具', link: '/tools/vpn-or-airport/' },
            { text: '8. 客户端比较器', link: '/tools/client-compare/' },
            { text: '9. 客户端兼容性查询', link: '/tools/compatibility/' },
            { text: '10. VPN 速度损耗计算器', link: '/tools/speed-loss/' },
            { text: '11. 流量需求估算器', link: '/tools/traffic-calculator/' },
            { text: '12. 品牌替代选择工具', link: '/tools/alternative-selector/' }
          ]
        }
      ],
      '/lab/': [
        {
          text: '网络观测实验室',
          items: [
            { text: '测速证据与方法论', link: '/lab/' },
            { text: '编辑标准与比较方法', link: '/methodology/comparison/' },
            { text: '测试口径与限制说明', link: '/methodology/testing/' }
          ]
        }
      ],
      '/reviews/': [
        {
          text: '独立品牌深度评测 (32 家)',
          items: [
            { text: '品牌独立评测中心首页', link: '/reviews/' },
            ...brandsData.items.map((b) => ({
              text: `${b.isPrimary ? '★ ' : ''}${b.brandName}评测`,
              link: `/reviews/${b.slug}/`
            }))
          ]
        }
      ],
      '/articles/': [
        {
          text: '三级长尾解答文章库 (38 篇)',
          items: [
            { text: '全部长尾文章索引 (/articles/)', link: '/articles/' },
            { text: '机场推荐看哪些核心指标', link: '/articles/airport-selection-metrics/' },
            { text: '10元左右机场套餐怎么选', link: '/articles/10-yuan-airport-guide/' },
            { text: '20元以内月付机场怎么选', link: '/articles/20-yuan-monthly-airport-guide/' },
            { text: '年付折算月价与风险怎么算', link: '/articles/annual-monthly-price-calc/' },
            { text: '如何判断机场晚高峰是否稳定', link: '/articles/how-to-judge-airport-evening-peak/' },
            { text: '节点丢包率 MTR/TCPing 测试', link: '/articles/node-packet-loss-testing/' },
            { text: '机场流量倍率计算方法', link: '/articles/airport-traffic-multiplier-explained/' },
            { text: '100GB/300GB/500GB 够用多久', link: '/articles/100gb-vs-300gb-traffic-usage/' },
            { text: '一元机场与一分试用真实限制', link: '/articles/one-yuan-airport-truth/' },
            { text: '不限时流量包与月付对比', link: '/articles/unlimited-time-pack-limits/' },
            { text: 'Clash Verge Rev 安装导入教程', link: '/articles/clash-verge-rev-import-subscribe/' },
            { text: 'Clash Verge TUN 权限与排查', link: '/articles/clash-verge-tun-permission/' },
            { text: 'FlClash vs Clash Verge Rev', link: '/articles/flclash-vs-clash-verge-detail/' },
            { text: 'OpenWrt Nikki vs OpenClash', link: '/articles/nikki-vs-openclash-openwrt/' },
            { text: 'Shadowrocket 添加订阅排查', link: '/articles/shadowrocket-iphone-setup-errors/' },
            { text: 'ChatGPT 地区报错与降智解决', link: '/articles/chatgpt-region-not-supported-fix/' },
            { text: 'Claude 封号与验证防坑规范', link: '/articles/claude-ban-prevention-ip/' },
            { text: 'Cursor / Copilot IDE 代理教程', link: '/articles/cursor-copilot-tun-setup/' },
            { text: '节点全红 Timeout 排查顺序', link: '/articles/all-nodes-timeout-checklist/' },
            { text: '订阅泄露盗刷止损重置指南', link: '/articles/subscription-token-leak-recovery/' },
            { text: '如何区分临时维护与彻底跑路', link: '/articles/maintenance-vs-shutdown/' },
            { text: '机场疑似停运与跑路应急清单', link: '/articles/airport-shutdown-emergency-plan/' }
          ]
        }
      ]
    }
  }
});
