export const SITE_CONFIG = {
  siteUrl: (process.env.VITE_SITE_URL || 'https://vpnbijiao.biz').replace(/\/+$/, ''),
  siteName: process.env.VITE_SITE_NAME || 'VPN比较',
  siteNameEn: process.env.VITE_SITE_NAME_EN || 'VPN Compare',
  slogan: '比较之后，再做选择。',
  subSlogan: '同一标准，多维比较，让网络服务选择更简单。',
  locale: 'zh_CN',
  lang: 'zh-CN',
  defaultAuthor: 'VPN比较研究编辑部',
  primaryBrandId: 'guangsu',
  primaryBrandName: '光速云',
  affiliateDisclosure:
    '本站部分链接包含推广关系，通过相关链接注册或购买，本站可能获得佣金，不影响用户支付价格。',
  verification: {
    google: process.env.VITE_GSC_VERIFICATION || '',
    bing: process.env.VITE_BING_VERIFICATION || '',
    shenma: process.env.VITE_SHENMA_VERIFICATION || '',
    baidu: process.env.VITE_BAIDU_VERIFICATION || ''
  }
} as const;
