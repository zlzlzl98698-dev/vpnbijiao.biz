import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'data');
const KW_DIR = path.join(DATA, 'keywords');
const DOCS = path.join(ROOT, 'docs');

fs.mkdirSync(KW_DIR, { recursive: true });

const brands = JSON.parse(fs.readFileSync(path.join(DATA, 'brands.json'), 'utf8')).items;
const vpns = JSON.parse(fs.readFileSync(path.join(DATA, 'vpn-products.json'), 'utf8')).items;
const pairs = JSON.parse(fs.readFileSync(path.join(DATA, 'comparison-pairs.json'), 'utf8')).items;
const existingKw = JSON.parse(fs.readFileSync(path.join(DATA, 'keyword-database.json'), 'utf8')).items;

function urlExists(targetUrl) {
  const rel = targetUrl.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!rel) return fs.existsSync(path.join(DOCS, 'index.md'));
  return fs.existsSync(path.join(DOCS, rel + '.md')) || fs.existsSync(path.join(DOCS, rel, 'index.md'));
}

// High-value Tier-3 article definitions across all 10 pillars
const tier3Articles = [
  {
    slug: '20-yuan-monthly-airport-guide',
    keyword: '20元以内月付机场怎么选',
    primaryKeyword: '20元以内月付机场推荐',
    secondaryKeywords: ['20元左右机场对比', '性价比月付机场', '20元机场流量', '月付专线门槛'],
    longTailQuestions: ['20元以内能买到真IEPL专线吗？', '20元月付通常包含多少GB流量？', '低价年付折算20元和真月付20元区别在哪？'],
    searchIntent: 'Commercial Investigation',
    audience: '预算敏感且希望月付试错的个人主力/备用用户',
    contentType: 'comparison',
    pillar: '/recommend/',
    parentTopic: '/recommend/budget/',
    parentCluster: 'budget-tiers',
    articleTitle: '20元以内月付机场怎么选：真实档位、专线门槛与流量单价对比（2026）',
    contentOutline: ['直接结论与预算边界', '真月付 vs 年付折算口径陷阱', '20元内可核实主力及入门品牌清单', '流量与倍率折算方法', '同价位横向比较与选购建议', 'FAQ'],
    relatedArticles: ['/articles/airport-traffic-multiplier-explained/', '/articles/one-yuan-airport-truth/', '/articles/how-to-judge-airport-evening-peak/'],
    relatedBrands: ['muguang', 'guangsu', 'weifeng', 'kexin'],
    conversionIntent: 'compare_then_select_plan',
    contentPriority: 'P0',
    sourceRequirements: ['data/pricing.json', 'data/brands.json']
  },
  {
    slug: 'how-to-judge-airport-evening-peak',
    keyword: '如何判断机场晚高峰是否稳定',
    primaryKeyword: '机场晚高峰稳定性测试方法',
    secondaryKeywords: ['晚高峰测速标准', '21点节点卡顿', '三网晚高峰丢包', '非晚高峰测速局限'],
    longTailQuestions: ['几点算机场真正的晚高峰？', '为什么白天空闲测速400Mbps晚上依然看不了4K？', '电信联通移动晚高峰表现为什么不同？'],
    searchIntent: 'How-to',
    audience: '希望用科学口径检验现有或新购机场的实用型用户',
    contentType: 'tutorial',
    pillar: '/recommend/',
    parentTopic: '/recommend/iepl-iplc/',
    parentCluster: 'peak-verification',
    articleTitle: '如何判断机场晚高峰是否稳定：20:00–23:30 真实检验指标与误区',
    contentOutline: ['直接判定结论', '适用环境与准备', '五步晚高峰验收流程', '单线程4K与HTTPS延迟判读', '三网差异案例与常见错误', 'FAQ'],
    relatedArticles: ['/articles/how-to-read-airport-speedtest/', '/articles/iepl-vs-bgp-transit/', '/articles/all-nodes-timeout-checklist/'],
    relatedBrands: ['guangsu', 'ermao', 'xingdaomeng', 'lingdong'],
    conversionIntent: 'diagnostic_to_trial',
    contentPriority: 'P0',
    sourceRequirements: ['2026-08-19 光速云MiaoKo截图', 'methodology/testing']
  },
  {
    slug: 'airport-traffic-multiplier-explained',
    keyword: '机场流量倍率是什么意思',
    primaryKeyword: '机场流量倍率计算方法',
    secondaryKeywords: ['2x流量倍率', '3倍节点扣费', '实际流量怎么算', '每GB真实单价'],
    longTailQuestions: ['1.5x 和 2x 倍率节点看 1GB 视频实际扣多少流量？', '为什么同样 100GB 有时候一周就耗尽？', 'IEPL 专线都是高倍率吗？'],
    searchIntent: 'Informational',
    audience: '看套餐只看名义 GB 数字却常遭遇流量提前见底的用户',
    contentType: 'pricing',
    pillar: '/pricing/',
    parentTopic: '/pricing/cost-per-gb/',
    parentCluster: 'cost-multiplier',
    articleTitle: '机场流量倍率是什么意思：1x/1.5x/2x/3x 真实扣除算法与省流攻略',
    contentOutline: ['核心定义与换算公式', '可核实品牌真实倍率案例', '高倍率场景下的真实每GB成本重算', '节省高倍率流量实操规则', '常见误区与核实方法', 'FAQ'],
    relatedArticles: ['/articles/100gb-vs-300gb-traffic-usage/', '/articles/20-yuan-monthly-airport-guide/', '/articles/unlimited-time-pack-limits/'],
    relatedBrands: ['guangsu', 'dalaoyun', 'yifan', 'u1s1'],
    conversionIntent: 'pricing_calculation',
    contentPriority: 'P0',
    sourceRequirements: ['data/pricing.json', 'data/brands.json']
  },
  {
    slug: '100gb-vs-300gb-traffic-usage',
    keyword: '100GB和300GB机场套餐够用多久',
    primaryKeyword: '100GB与300GB机场流量怎么选',
    secondaryKeywords: ['500GB套餐适合谁', '月度流量需求估算', '看4K耗多少流量', 'AI对话耗流量吗'],
    longTailQuestions: ['只用ChatGPT和查网页100GB能用一个月吗？', '每天看2小时4K YouTube需要买多大套餐？', '开全局模式会多浪费多少流量？'],
    searchIntent: 'Commercial Investigation',
    audience: '在多档流量套餐之间犹豫不知选大还是选小的购买决策者',
    contentType: 'pricing',
    pillar: '/pricing/',
    parentTopic: '/pricing/cost-per-gb/',
    parentCluster: 'quota-sizing',
    articleTitle: '100GB、300GB 与 500GB 机场套餐够用多久：按场景消耗量化对照表',
    contentOutline: ['快速配额结论', '不同场景实测级单位耗流参考', '三档人群真实月消耗拆解', '避免无端烧流量的三大客户端设置', '对应代表套餐档位对照', 'FAQ'],
    relatedArticles: ['/articles/airport-traffic-multiplier-explained/', '/articles/unlimited-time-pack-limits/', '/articles/20-yuan-monthly-airport-guide/'],
    relatedBrands: ['guangsu', 'muguang', 'feimao', 'weitu'],
    conversionIntent: 'tier_selection',
    contentPriority: 'P0',
    sourceRequirements: ['data/pricing.json', 'tools/traffic-calculator']
  },
  {
    slug: 'one-yuan-airport-truth',
    keyword: '一元机场适合长期使用吗',
    primaryKeyword: '一元机场与一分机场真实限制',
    secondaryKeywords: ['一元机场靠谱吗', '极低价机场风险', '为什么一元机场老断', '低价跑路预警'],
    longTailQuestions: ['一元机场和一分机场怎么盈利不亏钱？', '几元月付的机场常见有哪些隐形限制？', '作为备用应急方案买极低价套餐要注意什么？'],
    searchIntent: 'Commercial Investigation',
    audience: '被超低价广告吸引但担心稳定性与资金安全的用户',
    contentType: 'risk',
    pillar: '/pricing/',
    parentTopic: '/pricing/budget-tiers/',
    parentCluster: 'low-budget-risks',
    articleTitle: '一元机场和一分钱试用适合长期用吗：成本结构、超售限制与应急用法',
    contentOutline: ['核心风险与适用边界', '跨境带宽基本成本与超售逻辑', '极低价套餐四大常见限制', '可核实小额入门 vs 极低价盘对照', '安全应急用法与替代升级建议', 'FAQ'],
    relatedArticles: ['/articles/20-yuan-monthly-airport-guide/', '/articles/airport-shutdown-emergency-plan/', '/articles/unlimited-time-pack-limits/'],
    relatedBrands: ['dalaoyun', 'shandianshu', 'yunjiexian', 'guangsu'],
    conversionIntent: 'risk_aware_upgrade',
    contentPriority: 'P0',
    sourceRequirements: ['data/pricing.json', 'reports/missing-data.md']
  },
  {
    slug: 'unlimited-time-pack-limits',
    keyword: '不限时机场流量包有什么限制',
    primaryKeyword: '不限时流量包与月付对比',
    secondaryKeywords: ['按量计费机场', '一次性不过期套餐', '光速云147永久套餐', '备用流量包怎么选'],
    longTailQuestions: ['不限时套餐真的永久不过期吗？', '每GB单价贵出几倍为什么还要买不限时包？', '轻度用户每月用不到15GB选月付还是按量包划算？'],
    searchIntent: 'Commercial Investigation',
    audience: '低频使用者与希望配置主备双订阅防断联的用户',
    contentType: 'pricing',
    pillar: '/pricing/',
    parentTopic: '/pricing/billing-cycles/',
    parentCluster: 'billing-cycles',
    articleTitle: '不限时机场流量包有什么限制：和普通月付哪个更划算（附回本算式）',
    contentOutline: ['核心对比结论', '可核实不限时代表套餐参数对照', '半年/全年财务盈亏平衡线测算', '不限时包的四大隐藏运营约束', '主力月付+冷备按量双轨方案', 'FAQ'],
    relatedArticles: ['/articles/100gb-vs-300gb-traffic-usage/', '/articles/airport-shutdown-emergency-plan/', '/articles/20-yuan-monthly-airport-guide/'],
    relatedBrands: ['guangsu', 'muguang', 'xingdaomeng', 'feimao'],
    conversionIntent: 'backup_plan_selection',
    contentPriority: 'P0',
    sourceRequirements: ['data/pricing.json', 'data/brands.json']
  },
  {
    slug: 'iepl-vs-bgp-transit',
    keyword: 'IEPL专线与BGP中转有什么不同',
    primaryKeyword: 'IEPL专线与BGP中转区别',
    secondaryKeywords: ['专线机场原理', '三网中转优化', '如何辨别真假IEPL', '公网直连与专线差异'],
    longTailQuestions: ['BGP中转和IEPL专线在跨境段走的路径有什么不同？', '为什么很多IEPL专线依然取决于你本地到入口机房的质量？', '怎么识别夸大宣传的伪专线？'],
    searchIntent: 'Informational',
    audience: '想搞懂机场宣传术语并辨别真实线路含金量的进阶买家',
    contentType: 'knowledge',
    pillar: '/network/',
    parentTopic: '/network/routes-and-ips/',
    parentCluster: 'route-engineering',
    articleTitle: 'IEPL 专线机场与 BGP 公网中转有什么区别：传输路径与声明核实方法',
    contentOutline: ['简明技术结论', '两端三跳网络拓扑对比', '各自核心优势与短板', '品牌资料中的声明状态与冲突披露', '普通用户三步选线自检建议', 'FAQ'],
    relatedArticles: ['/articles/how-to-judge-airport-evening-peak/', '/articles/native-ip-vs-datacenter-ip/', '/articles/how-to-read-airport-speedtest/'],
    relatedBrands: ['guangsu', 'muguang', 'xingdaomeng', 'xiaoming'],
    conversionIntent: 'technical_education_to_compare',
    contentPriority: 'P0',
    sourceRequirements: ['data/brands.json', 'compare/network/iepl-vs-iplc']
  },
  {
    slug: 'native-ip-vs-datacenter-ip',
    keyword: '原生IP和机房IP有什么区别',
    primaryKeyword: '原生IP住宅IP与机房IP区别',
    secondaryKeywords: ['商宽机房IP解锁', '广播IP识别偏欧', 'TikTok对IP要求', 'Gemini风控与ASN'],
    longTailQuestions: ['机房IP是不是一定解锁不了Netflix和ChatGPT？', '为什么广播IP会导致台湾节点识别成西班牙或送中？', '普通办公看视频需要买住宅独享IP吗？'],
    searchIntent: 'Informational',
    audience: '因解锁报错或IP风控而疑惑IP属性差异的用户',
    contentType: 'knowledge',
    pillar: '/network/',
    parentTopic: '/network/routes-and-ips/',
    parentCluster: 'ip-reputation',
    articleTitle: '原生 IP、住宅 IP 与商宽机房 IP 有什么区别：风控、成本与解锁实测',
    contentOutline: ['核心定义与差异摘要', '四大出口IP属性对比表', '光速云08-19机房段真实解锁案例', '灵动云台湾广播IP偏欧实测原理', '不同场景下的性价比选择底线', 'FAQ'],
    relatedArticles: ['/articles/chatgpt-region-not-supported-fix/', '/articles/netflix-youtube-slow-or-cn/', '/articles/iepl-vs-bgp-transit/'],
    relatedBrands: ['guangsu', 'lingdong', 'yifan', 'weifeng'],
    conversionIntent: 'scenario_matching',
    contentPriority: 'P0',
    sourceRequirements: ['光速云 08-19 实测图', '灵动云 07-20/21 实测摘要']
  },
  {
    slug: 'hong-kong-vs-japan-vs-singapore-nodes',
    keyword: '日本节点与香港新加坡节点怎么选',
    primaryKeyword: '香港日本新加坡节点选择对比',
    secondaryKeywords: ['香港节点延迟标准', '新加坡节点用途', '为什么香港打不开Gemini', '美国节点什么时候必用'],
    longTailQuestions: ['香港节点延迟最低为什么不能全局用来跑AI？', '新加坡、台湾和日本三个亚太低延迟节点怎么分工？', '延迟低是否就等于下载速度最快？'],
    searchIntent: 'Comparison',
    audience: '连接后面对节点列表不知道选香港、日本、新加坡还是美国的用户',
    contentType: 'comparison',
    pillar: '/network/',
    parentTopic: '/network/regions/',
    parentCluster: 'region-routing',
    articleTitle: '香港、日本、新加坡与美国节点怎么选：延迟、AI 限制与分流组搭配',
    contentOutline: ['直接结论与地区分工', '四大主力地区核心参数对比', '为什么最低延迟的香港反而是AI雷区', '三网运营商下港日新分化实例', 'Clash策略组最优拆分建议', 'FAQ'],
    relatedArticles: ['/articles/chatgpt-region-not-supported-fix/', '/articles/gemini-something-went-wrong-fix/', '/articles/how-to-read-airport-speedtest/'],
    relatedBrands: ['guangsu', 'ermao', 'xingdaomeng', 'sogo'],
    conversionIntent: 'client_policy_setup',
    contentPriority: 'P0',
    sourceRequirements: ['2026-08-19 5张实测图', 'data/brands.json']
  },
  {
    slug: 'clash-verge-rev-import-subscribe',
    keyword: 'Clash Verge Rev 如何安装和导入订阅',
    primaryKeyword: 'Clash Verge Rev安装与导入订阅教程',
    secondaryKeywords: ['Clash Verge无法启动', 'Clash Verge TUN设置', 'Mac苹果芯片M系列Clash', 'Clash端口冲突'],
    longTailQuestions: ['Clash Verge Rev去哪里下载才是正版安全包？', 'macOS打开提示已损坏怎么放行？', '导入订阅后为什么必须安装服务模式才能开TUN？'],
    searchIntent: 'How-to',
    audience: 'Windows、macOS 与 Linux 首次配置 Clash Verge Rev 的桌面端用户',
    contentType: 'tutorial',
    pillar: '/clients/',
    parentTopic: '/guides/desktop-setup/',
    parentCluster: 'desktop-tutorials',
    articleTitle: 'Clash Verge Rev 安装、导入订阅与开启 TUN 服务模式完整教程（2026）',
    contentOutline: ['适用环境与防钓鱼前提', '三平台官方包与芯片架构识别', '订阅链接导入与Rule模式设置', '系统代理 vs 服务模式TUN开启步骤', '生效验收与启动闪退排查', 'FAQ'],
    relatedArticles: ['/articles/mihomo-vs-clash-history/', '/articles/subscription-200-empty-fix/', '/articles/all-nodes-timeout-checklist/'],
    relatedBrands: ['guangsu', 'tiziyun', 'sujie', 'xiaoming'],
    conversionIntent: 'tutorial_assistance',
    contentPriority: 'P0',
    sourceRequirements: ['data/clients.json', '第三方代理客户端.txt']
  },
  {
    slug: 'shadowrocket-iphone-setup-errors',
    keyword: 'Shadowrocket 如何添加订阅及连不上排查',
    primaryKeyword: 'Shadowrocket小火箭添加订阅与连不上解决',
    secondaryKeywords: ['iPhone小火箭配置', '外区App Store防锁机', 'Shadowrocket开关弹回', '小火箭按需连接'],
    longTailQuestions: ['如何安全切换外区Apple ID下载Shadowrocket不锁机？', 'Shadowrocket导入订阅后全局路由应该选配置还是代理？', '开关打开瞬间自动弹回怎么修复？'],
    searchIntent: 'How-to',
    audience: 'iPhone 与 iPad 上配置 Shadowrocket 的移动用户',
    contentType: 'tutorial',
    pillar: '/guides/',
    parentTopic: '/guides/mobile-setup/',
    parentCluster: 'ios-tutorials',
    articleTitle: 'Shadowrocket（小火箭）添加订阅、规则设置与连不上排查全指南',
    contentOutline: ['适用设备与防锁机安全规范', '四步导入机场订阅配置', '全局路由选“配置”防国内绕路', '按需连接与AI节点分流技巧', '连不上/开关弹回排查与免付费替代端', 'FAQ'],
    relatedArticles: ['/articles/v2rayn-vs-v2rayng-setup/', '/articles/wifi-ok-or-blocked-vs-cellular/', '/articles/subscription-200-empty-fix/'],
    relatedBrands: ['guangsu', 'tiziyun', 'weitu', 'xingdaomeng'],
    conversionIntent: 'tutorial_assistance',
    contentPriority: 'P0',
    sourceRequirements: ['data/clients.json', 'data/compatibility.json']
  },
  {
    slug: 'v2rayn-vs-v2rayng-setup',
    keyword: 'v2rayN 与 v2rayNG 如何导入订阅更新',
    primaryKeyword: 'v2rayN与v2rayNG订阅导入教程',
    secondaryKeywords: ['v2rayN教程', 'v2rayNG教程', '安卓分应用代理', 'Xray与sing-box切换'],
    longTailQuestions: ['v2rayN与v2rayNG各自从哪里下载正版？', '更新订阅时为什么老提示连接超时，要不要勾选通过代理更新？', '安卓锁屏后断网和微信转圈怎么设置分应用绕过？'],
    searchIntent: 'How-to',
    audience: '偏好轻量经典的 Windows/Linux/Android 用户与自建混用用户',
    contentType: 'tutorial',
    pillar: '/clients/',
    parentTopic: '/clients/desktop/',
    parentCluster: 'v2ray-tutorials',
    articleTitle: 'v2rayN（电脑）与 v2rayNG（安卓）导入订阅、核心切换与保活教程',
    contentOutline: ['软件定位与格式匹配前提', 'GitHub官方版本与APK架构选择', 'v2rayN多核模式与订阅导入步骤', 'v2rayNG真连接测试与安卓保活绕过', '常见报错处理与NekoBox安全对照', 'FAQ'],
    relatedArticles: ['/articles/clash-verge-rev-import-subscribe/', '/articles/subscription-200-empty-fix/', '/articles/all-nodes-timeout-checklist/'],
    relatedBrands: ['guangsu', 'xiaoming', 'kexin', 'dalaoyun'],
    conversionIntent: 'tutorial_assistance',
    contentPriority: 'P0',
    sourceRequirements: ['data/clients.json', '第三方代理客户端.txt']
  },
  {
    slug: 'mihomo-vs-clash-history',
    keyword: 'Mihomo 和 Clash 是什么关系',
    primaryKeyword: 'Mihomo与Clash和sing-box区别',
    secondaryKeywords: ['Clash.Meta内核是什么', 'Clash Verge Rev内核', 'sing-box配置文件', '为什么不能用旧版Clash'],
    longTailQuestions: ['原来Clash停更删库后现在为什么大家都在用Mihomo？', 'FlClash和Clash Verge Rev底层的内核是一样的吗？', 'Mihomo YAML和sing-box JSON两种配置能直接混用吗？'],
    searchIntent: 'Informational',
    audience: '分不清众多Clash分支名称与内核演进关系的新老用户',
    contentType: 'knowledge',
    pillar: '/clients/',
    parentTopic: '/clients/desktop/',
    parentCluster: 'client-architecture',
    articleTitle: 'Mihomo、原版 Clash 与 sing-box 是什么关系：内核演进与安全迁移指南',
    contentOutline: ['两句话厘清演进脉络', '内核与前端GUI客户端对应图谱', '为什么仍用古董原版Clash会无法连接新协议', 'Mihomo YAML vs sing-box JSON差异', 'FlClash/Clash Verge Rev/Hiddify迁移选型', 'FAQ'],
    relatedArticles: ['/articles/clash-verge-rev-import-subscribe/', '/articles/v2rayn-vs-v2rayng-setup/', '/articles/subscription-200-empty-fix/'],
    relatedBrands: ['guangsu', 'tiziyun', 'sujie'],
    conversionIntent: 'client_selection',
    contentPriority: 'P0',
    sourceRequirements: ['data/clients.json', 'compare/clients/mihomo-vs-sing-box']
  },
  {
    slug: 'chatgpt-region-not-supported-fix',
    keyword: 'ChatGPT 提示地区不支持怎么办',
    primaryKeyword: 'ChatGPT地区不支持与1020报错解决',
    secondaryKeywords: ['ChatGPT无法访问原因', 'Claude连接失败', 'AI工具节点选择', 'ChatGPT降智排查'],
    longTailQuestions: ['为什么节点能看YouTube一打开ChatGPT就报错1020或地区不支持？', '香港节点在App能用但网页端不行是什么原因？', '用Claude最怕哪些节点操作习惯导致封号？'],
    searchIntent: 'Troubleshooting',
    audience: '高频使用 ChatGPT 和 Claude 但频繁被风控或地区拒绝的 AI 用户',
    contentType: 'troubleshooting',
    pillar: '/services/',
    parentTopic: '/services/ai-tools/',
    parentCluster: 'ai-troubleshooting',
    articleTitle: 'ChatGPT 提示地区不支持、1020 拦截与 Claude 连接失败排查与解决指南',
    contentOutline: ['症状区分（账户vs地区vsIP信誉）', '核心原因逐层定位', '五步即时修复与浏览器隔离步骤', 'Clash防跳区固定节点策略组写法', '节点验证方法与同型AI备选节点建议', 'FAQ'],
    relatedArticles: ['/articles/gemini-something-went-wrong-fix/', '/articles/hong-kong-vs-japan-vs-singapore-nodes/', '/articles/native-ip-vs-datacenter-ip/'],
    relatedBrands: ['guangsu', 'xingdaomeng', 'muguang', 'ermao'],
    conversionIntent: 'scenario_upgrade',
    contentPriority: 'P0',
    sourceRequirements: ['08-19 MiaoKo实测图', 'data/availability-records.json']
  },
  {
    slug: 'gemini-something-went-wrong-fix',
    keyword: 'Gemini 出现 Something went wrong 怎么办',
    primaryKeyword: 'Gemini地区报错与访问异常排查',
    secondaryKeywords: ['Google Gemini支持地区', '为什么日本节点Gemini失败', 'Gemini账号风控', '送中导致Gemini打不开'],
    longTailQuestions: ['同一家机场的日本和香港节点为什么都能开OpenAI却打不开Gemini？', '为什么新加坡节点有时候也会遇到Gemini地区受限或送中？', '如何区分是Google账号本身被锁还是当前节点IP不行？'],
    searchIntent: 'Troubleshooting',
    audience: '遭遇 Google Gemini 不受支持或 Something went wrong 报错的用户',
    contentType: 'troubleshooting',
    pillar: '/services/',
    parentTopic: '/services/ai-tools/',
    parentCluster: 'gemini-troubleshooting',
    articleTitle: 'Google Gemini 报错地区不支持或 Something went wrong 排查手册',
    contentOutline: ['快速定界（账号地区归属 vs 节点GeoIP）', '光速云08-19逐节点Gemini实测分布事实', '五步系统排查与缓存清理流程', 'YouTube/Google送中联动检测方法', '长期稳定使用的分流建议与验证标准', 'FAQ'],
    relatedArticles: ['/articles/chatgpt-region-not-supported-fix/', '/articles/netflix-youtube-slow-or-cn/', '/articles/hong-kong-vs-japan-vs-singapore-nodes/'],
    relatedBrands: ['guangsu', 'muguang', 'sogo', 'yifan'],
    conversionIntent: 'scenario_upgrade',
    contentPriority: 'P0',
    sourceRequirements: ['光速云 08-19 实测截图', '灵动云实测摘要']
  },
  {
    slug: 'netflix-youtube-slow-or-cn',
    keyword: 'Netflix 解锁失败与 YouTube 送中排查',
    primaryKeyword: 'Netflix解锁失败与YouTube送中解决',
    secondaryKeywords: ['Netflix只显示自制剧', 'YouTube显示CN送中', '流媒体代理错误排查', '广播IP地区漂移'],
    longTailQuestions: ['为什么Netflix能打开但搜不到热门剧集只剩自制剧？', 'YouTube首页定位变成中国内地（送中）还能改回来吗？', '如何排查流媒体提示检测到使用代理或VPN错误？'],
    searchIntent: 'Troubleshooting',
    audience: '观看流媒体时遇到锁区、只看自制剧、画质降档或 YouTube 送中的用户',
    contentType: 'troubleshooting',
    pillar: '/services/',
    parentTopic: '/services/streaming/',
    parentCluster: 'streaming-troubleshooting',
    articleTitle: 'Netflix 仅看自制剧、代理报错与 YouTube 送中排查修复教程',
    contentOutline: ['三大常见异常现象自检', '原因分类（非原生机房/送中/广播IP/客户端泄漏）', '五步快速切换与客户端排漏步骤', '单线程带宽对4K画质的最低需求验收', '不同地区版权库实测状态对照', 'FAQ'],
    relatedArticles: ['/articles/native-ip-vs-datacenter-ip/', '/articles/hong-kong-vs-japan-vs-singapore-nodes/', '/articles/how-to-judge-airport-evening-peak/'],
    relatedBrands: ['guangsu', 'lingdong', 'weitu', 'sogo'],
    conversionIntent: 'scenario_matching',
    contentPriority: 'P0',
    sourceRequirements: ['08-19 70节点解锁图', '灵动云 07-20/21 摘要']
  },
  {
    slug: 'all-nodes-timeout-checklist',
    keyword: '所有机场节点突然超时怎么办',
    primaryKeyword: '所有节点Timeout延迟全红排查步骤',
    secondaryKeywords: ['节点全红连不上', '系统时间偏差导致超时', '端口占用端口冲突', '判断服务端还是客户端问题'],
    longTailQuestions: ['如何一眼分辨是机场本身宕机还是我本地电脑出了故障？', '系统时间偏差一两分钟真的会让全部节点直接超时吗？', '开着网游加速器或杀毒软件时为什么节点测试全是-1？'],
    searchIntent: 'Troubleshooting',
    audience: '遇到全列表节点测速 Timeout 或 -1 急需按顺序排障的用户',
    contentType: 'troubleshooting',
    pillar: '/troubleshooting/',
    parentTopic: '/troubleshooting/connection-timeout/',
    parentCluster: 'timeout-diagnostics',
    articleTitle: '所有机场节点突然全部超时（Timeout）怎么办：3 分钟定位客户端与服务端问题',
    contentOutline: ['症状判断与30秒交叉定界法', '五大典型原因分类（时钟/过期/冲突/防火墙/服务端）', '五步标准检查顺序与修复动作', '不同协议(TCP vs HY2 UDP)局部超时识别', '修复后三项联网结果验收与备胎启用', 'FAQ'],
    relatedArticles: ['/articles/wifi-ok-or-blocked-vs-cellular/', '/articles/subscription-200-empty-fix/', '/articles/airport-shutdown-emergency-plan/'],
    relatedBrands: ['guangsu', 'muguang', 'feimao', 'xiaoming'],
    conversionIntent: 'pure_troubleshooting',
    contentPriority: 'P0',
    sourceRequirements: ['data/clients.json', 'troubleshooting/connection-timeout']
  },
  {
    slug: 'subscription-200-empty-fix',
    keyword: '订阅链接返回200但内容为空怎么办',
    primaryKeyword: '订阅返回200为空与更新失败排查',
    secondaryKeywords: ['订阅更新失败怎么办', '节点列表为空', 'Clash YAML解析错误', '订阅Token重置失效'],
    longTailQuestions: ['HTTP明明是200成功但节点列表却是空的怎么回事？', '把Base64通用链接填进Clash里会报什么错？', '为什么部分机场后台压根没有提供订阅链接？'],
    searchIntent: 'Troubleshooting',
    audience: '导入或更新订阅遇到空白列表、YAML解析失败与状态码错误的用户',
    contentType: 'troubleshooting',
    pillar: '/troubleshooting/',
    parentTopic: '/troubleshooting/subscription-errors/',
    parentCluster: 'subscription-diagnostics',
    articleTitle: '机场订阅返回 200 但内容为空、列表消失与更新失败排查手册',
    contentOutline: ['症状速判（仅专属端 vs 格式错配 vs 账户耗尽）', 'HTTP 200空白/403/401/Parse Error真因对照', '逐项排查与记事本验真操作', '死代理阻塞自身更新的破局办法', '严禁滥用不明第三方在线订阅转换的警告', 'FAQ'],
    relatedArticles: ['/articles/all-nodes-timeout-checklist/', '/articles/clash-verge-rev-import-subscribe/', '/articles/wifi-ok-or-blocked-vs-cellular/'],
    relatedBrands: ['feimao', 'wuyou', 'firefly', 'guangsu'],
    conversionIntent: 'pure_troubleshooting_compatibility',
    contentPriority: 'P0',
    sourceRequirements: ['data/compatibility.json', 'troubleshooting/subscription-errors']
  },
  {
    slug: 'wifi-ok-or-blocked-vs-cellular',
    keyword: 'Wi-Fi无法连接但手机流量可以怎么办',
    primaryKeyword: 'WiFi连不上代理但移动流量正常排查',
    secondaryKeywords: ['校园网公司内网屏蔽VPN', '电脑连不上手机能连', '光猫DNS劫持排查', 'UDP端口被宽带拦截'],
    longTailQuestions: ['手机开5G好好的，连回家里宽带或公司Wi-Fi全部超时是为什么？', '如何绕开学校或公司网络对非80/443端口或UDP协议的限制？', '关闭IPv6和修改本地网卡DNS能解决多少Wi-Fi断流？'],
    searchIntent: 'Troubleshooting',
    audience: '在不同网络环境下出现明显连通性割裂的居家、校园与办公用户',
    contentType: 'troubleshooting',
    pillar: '/troubleshooting/',
    parentTopic: '/troubleshooting/connection-timeout/',
    parentCluster: 'network-isolation',
    articleTitle: 'Wi-Fi 无法连接但手机 4G/5G 流量可以连接怎么办：路由、端口与 UDP 阻断排查',
    contentOutline: ['故障症状与手机热点对照实验', '本地Wi-Fi/宽带阻断的四层根因', '针对光猫DNS/IPv6/非标端口/UDP的四步逐项排障', '笔记本电脑与手机跨端异常对比', '恢复验证标准与协议切换兜底', 'FAQ'],
    relatedArticles: ['/articles/all-nodes-timeout-checklist/', '/articles/subscription-200-empty-fix/', '/articles/vpn-vs-proxy-client-vs-game-booster/'],
    relatedBrands: ['guangsu', 'tiziyun', 'muguang'],
    conversionIntent: 'pure_troubleshooting',
    contentPriority: 'P0',
    sourceRequirements: ['data/clients.json', 'troubleshooting/tun-dns-conflicts']
  },
  {
    slug: 'airport-shutdown-emergency-plan',
    keyword: '机场突然停止服务应该怎么办',
    primaryKeyword: '机场跑路停运确认与应急替代指南',
    secondaryKeywords: ['如何确认机场停运', '官网打不开是不是跑路', '年付跑路怎么止损', '机场迁移前检查'],
    longTailQuestions: ['机场官网失联打不开就一定是跑路吗，怎么区分临时维护和停服？', '一旦遇到疑似跑路还有哪些自救核查和替代迁徙动作？', '换用新品牌前本地客户端要做什么清理与防连带保护？'],
    searchIntent: 'Troubleshooting',
    audience: '遭遇主力服务突然全面失联、官网打不开且急需判定状态并无缝平替的用户',
    contentType: 'risk',
    pillar: '/risk/',
    parentTopic: '/risk/alternatives/',
    parentCluster: 'incident-response',
    articleTitle: '机场突然打不开或疑似停运怎么办：区分维护与跑路的核实及迁移清单',
    contentOutline: ['突发断联首10分钟事实核查', '区分“订阅域名被污染/临时维护”与“真正停服跑路”', '已证实信息 vs 未证实传言的处理原则', '停服后账单保留与安全防钓鱼提醒', '四步无损迁移与双轨迹备用方案搭建', 'FAQ'],
    relatedArticles: ['/articles/one-yuan-airport-truth/', '/articles/unlimited-time-pack-limits/', '/articles/subscription-200-empty-fix/'],
    relatedBrands: ['guangsu', 'tiziyun', 'sujie', 'muguang'],
    conversionIntent: 'replacement_migration',
    contentPriority: 'P0',
    sourceRequirements: ['reports/missing-data.md', 'data/brands.json']
  },
  {
    slug: 'vpn-vs-proxy-client-vs-game-booster',
    keyword: 'VPN代理软件与游戏加速器有什么区别',
    primaryKeyword: 'VPN与代理客户端与游戏加速器区别',
    secondaryKeywords: ['VPN和代理有什么不同', 'VPN与代理客户端能否共存', '游戏加速器能翻墙看AI吗', '传统VPN和机场差异'],
    longTailQuestions: ['为什么游戏加速器不能拿来打开Google和ChatGPT？', '传统商业VPN和Clash/v2rayN这种开源代理客户端是同一种东西吗？', '电脑上同时开着游戏加速器和代理软件为什么会全部断网？'],
    searchIntent: 'Comparison',
    audience: '概念混淆导致买错产品或双开虚拟网卡引起断网的初学者',
    contentType: 'comparison',
    pillar: '/vpn/',
    parentTopic: '/vpn/mobile/',
    parentCluster: 'product-taxonomy',
    articleTitle: 'VPN、第三方代理客户端与游戏加速器有什么区别，为什么绝对不能双开 TUN',
    contentOutline: ['一句话划清四类产品界限', '四维底层机制横向比较表', '关键混淆误区逐一破除', '不同设备与用途的正确产品选型组合', '三层网卡共存冲突机制与合规提示', 'FAQ'],
    relatedArticles: ['/articles/mihomo-vs-clash-history/', '/articles/all-nodes-timeout-checklist/', '/articles/20-yuan-monthly-airport-guide/'],
    relatedBrands: ['guangsu', 'feimao', 'muguang'],
    conversionIntent: 'product_category_routing',
    contentPriority: 'P0',
    sourceRequirements: ['data/vpn-products.json', 'data/clients.json', 'compare/vpn-vs-airport']
  },
  {
    slug: 'how-to-read-airport-speedtest',
    keyword: '机场节点测速应该看哪些指标',
    primaryKeyword: '机场测速指标TLS与HTTPS延迟解读',
    secondaryKeywords: ['延迟低为什么还是慢', '单线程 vs 多线程测速', 'MiaoKo测速图怎么看', '速度保留率怎么算'],
    longTailQuestions: ['延迟25ms的香港节点就一定比60ms的新加坡节点打开网页更快吗？', '测速图里的TLS RTT、HTTPS延迟与Download最高速度各代表什么？', '为什么不同测速软件同一天测出来速度差几倍？'],
    searchIntent: 'Informational',
    audience: '经常看测评晒图却无法把数值对应到真实日常体感的研究型买家',
    contentType: 'knowledge',
    pillar: '/network/',
    parentTopic: '/network/regions/',
    parentCluster: 'benchmark-literacy',
    articleTitle: '机场节点测速应该看哪些指标：看懂 TLS RTT、HTTPS 延迟与线程口径差异',
    contentOutline: ['核心读图结论', '五大测速核心指标工程含义对照表', '以光速云08-11与08-19为例的真实口径拆解', '单线程4K vs 32线程峰值的现实体感映射', '识别虚假或不可比测速图的四大反例', 'FAQ'],
    relatedArticles: ['/articles/how-to-judge-airport-evening-peak/', '/articles/iepl-vs-bgp-transit/', '/articles/hong-kong-vs-japan-vs-singapore-nodes/'],
    relatedBrands: ['guangsu', 'feimao', 'ermao', 'weitu'],
    conversionIntent: 'methodology_to_lab',
    contentPriority: 'P0',
    sourceRequirements: ['2026-08-11 原始测速图', '2026-08-19 光速云5张测速图', 'methodology/testing']
  }
];

const today = '2026-11-27';
const unifiedMap = [];

// 1. Add published Tier-3 articles
for (const a of tier3Articles) {
  const targetUrl = `/articles/${a.slug}/`;
  unifiedMap.push({
    ...a,
    targetUrl,
    existingUrl: urlExists(targetUrl) ? targetUrl : null,
    contentStatus: 'published',
    lastReviewedAt: today
  });
}

// 2. Add all 32 Independent Brand Review pages (/reviews/{slug}/)
for (const b of brands) {
  const reviewUrl = `/reviews/${b.slug}/`;
  const peerPairs = pairs.filter(p => p.productType === 'airport' && (p.productA === b.brandId || p.productB === b.brandId)).map(p => p.targetUrl);
  unifiedMap.push({
    keyword: `${b.brandName}评测`,
    primaryKeyword: `${b.brandName}深度评测`,
    secondaryKeywords: [`${b.brandName}怎么样`, `${b.brandName}靠谱吗`, `${b.brandName}适合谁`, `${b.brandName}优缺点`],
    longTailQuestions: [
      `${b.brandName}怎么样，适合哪些用户？`,
      `${b.brandName}支持Clash或Shadowrocket吗？`,
      `${b.brandName}有哪些数据冲突或未核实局限？`
    ],
    searchIntent: 'Commercial Investigation',
    audience: '正在评估该品牌真实优点、测试证据与局限性的待购用户',
    contentType: 'brand-review',
    pillar: '/brands/',
    parentTopic: '/brands/',
    parentCluster: 'brand-reviews',
    targetUrl: reviewUrl,
    articleTitle: `${b.brandName}深度评测：实测证据、线路兼容性、冲突核查与选购结论`,
    contentOutline: ['核心评测结论', '品牌背景与状态核查', '套餐分析与真实门槛', '线路协议与测试数据', 'AI/流媒体/客户端兼容', '优势局限与同类比较', 'FAQ与商业详情入口'],
    existingUrl: reviewUrl,
    relatedArticles: peerPairs.slice(0, 3).concat([`/brands/${b.slug}/`]),
    relatedBrands: [b.brandId],
    conversionIntent: 'review_to_commercial_detail',
    contentPriority: b.isPrimary ? 'P0' : 'P1',
    contentStatus: 'published',
    sourceRequirements: ['data/brands.json', 'data/pricing.json', 'data/test-records.json'],
    lastReviewedAt: today
  });
}

// 3. Add all 32 Commercial Brand Detail pages (/brands/{slug}/)
for (const b of brands) {
  const brandUrl = `/brands/${b.slug}/`;
  unifiedMap.push({
    keyword: `${b.brandName}套餐价格`,
    primaryKeyword: `${b.brandName}套餐优惠码与官方入口`,
    secondaryKeywords: [`${b.brandName}价格`, `${b.brandName}优惠码${b.couponCode || ''}`.trim(), `${b.brandName}官网入口`, `${b.brandName}注册`],
    longTailQuestions: [`${b.brandName}最新套餐价格表是多少？`, `${b.brandName}优惠码怎么用与有哪些限制？`],
    searchIntent: 'Transactional',
    audience: '已经完成品牌筛选、准备核对最新套餐价格/优惠码及注册入口的转化期用户',
    contentType: 'brand-commercial',
    pillar: '/brands/',
    parentTopic: '/brands/',
    parentCluster: 'brand-commercial-details',
    targetUrl: brandUrl,
    articleTitle: `${b.brandName} 套餐价格、优惠码与官方注册入口（2026 商业档案）`,
    contentOutline: ['核心参数快照', '可核实套餐卡片与对比表', '优惠码及适用条件', '客户端兼容性速查', '购买前注意事项与FAQ', '深度评测入口与注册CTA'],
    existingUrl: brandUrl,
    relatedArticles: [`/reviews/${b.slug}/`, '/pricing/cost-per-gb/', '/tools/compatibility/'],
    relatedBrands: [b.brandId],
    conversionIntent: 'transactional_cta',
    contentPriority: b.isPrimary ? 'P0' : 'P1',
    contentStatus: 'published',
    sourceRequirements: ['data/brands.json', 'data/pricing.json', 'data/affiliate-links.json'],
    lastReviewedAt: today
  });
}

// 4. Add Comparison Pairs & VPN Reviews
for (const cp of pairs) {
  unifiedMap.push({
    keyword: cp.targetKeyword,
    primaryKeyword: cp.targetKeyword,
    secondaryKeywords: cp.comparisonDimensions,
    longTailQuestions: [`${cp.targetKeyword}？核心区别和适用人群是什么？`],
    searchIntent: 'Comparison',
    audience: '在两款已知候选之间权衡取舍的决策期用户',
    contentType: 'comparison',
    pillar: '/compare/',
    parentTopic: '/compare/',
    parentCluster: `${cp.productType}-comparisons`,
    targetUrl: cp.targetUrl,
    articleTitle: `${cp.targetKeyword}（多维度同口径对比）`,
    contentOutline: ['核心结论', '同口径参数对比表', '场景与性价比差异', '各自评测与商业详情入口'],
    existingUrl: cp.targetUrl,
    relatedArticles: cp.productType === 'airport' ? [`/reviews/${cp.productA}/`, `/reviews/${cp.productB}/`] : ['/vpn/', '/compare/'],
    relatedBrands: [cp.productA, cp.productB],
    conversionIntent: 'comparison_to_decision',
    contentPriority: 'P1',
    contentStatus: 'published',
    sourceRequirements: ['data/comparison-pairs.json', 'data/brands.json', 'data/vpn-products.json'],
    lastReviewedAt: today
  });
}

// 5. Add Planned (Unpublished Backlog) Strategic Long-Tail Candidates across pillars (clearly marked planned, NEVER published)
const plannedQueue = [
  ['机场推荐应该看哪些核心指标', 'airport-selection-metrics', 'Commercial Investigation', '/recommend/', '/recommend/beginners/', 'P1'],
  ['机场节点数量越多越好吗', 'more-nodes-better-myth', 'Informational', '/recommend/', '/recommend/beginners/', 'P2'],
  ['10元左右机场套餐怎么选', '10-yuan-airport-guide', 'Commercial Investigation', '/pricing/', '/pricing/budget-tiers/', 'P1'],
  ['机场年付折算月价与风险怎么算', 'annual-monthly-price-calc', 'Informational', '/pricing/', '/pricing/billing-cycles/', 'P1'],
  ['机场优惠码无法使用或失效怎么办', 'coupon-code-not-working', 'Troubleshooting', '/pricing/', '/pricing/budget-tiers/', 'P2'],
  ['如何判断机场官网真假与备用导航域', 'verify-official-airport-domain', 'Informational', '/brands/', '/risk/pitfalls-free-vpn/', 'P1'],
  ['品牌临时维护与彻底跑路停服怎么区分', 'maintenance-vs-shutdown', 'Informational', '/brands/', '/risk/alternatives/', 'P1'],
  ['VPN协议WireGuard与OpenVPN谁更快更安全', 'wireguard-vs-openvpn-speed', 'Comparison', '/vpn/', '/vpn/protocols/', 'P1'],
  ['VPN加密后电脑网速下降多少正常', 'vpn-speed-drop-benchmark', 'Informational', '/vpn/', '/vpn/protocols/', 'P2'],
  ['Clash Verge TUN模式详细配置与权限', 'clash-verge-tun-permission', 'How-to', '/clients/', '/guides/rules-tun-dns/', 'P1'],
  ['FlClash与Clash Verge Rev对比选谁', 'flclash-vs-clash-verge-detail', 'Comparison', '/clients/', '/clients/desktop/', 'P1'],
  ['OpenWrt软路由Nikki与OpenClash实测对比', 'nikki-vs-openclash-openwrt', 'Comparison', '/clients/', '/clients/mobile-router/', 'P1'],
  ['Claude 账号封号与高频触发验证防坑规范', 'claude-ban-prevention-ip', 'Troubleshooting', '/services/', '/services/ai-tools/', 'P1'],
  ['Cursor与GitHub Copilot桌面IDE代理接管教程', 'cursor-copilot-tun-setup', 'How-to', '/services/', '/services/ai-tools/', 'P1'],
  ['节点丢包率怎么测试：MTR与TCPing实操', 'node-packet-loss-testing', 'How-to', '/network/', '/network/routes-and-ips/', 'P2'],
  ['订阅泄露被盗刷流量如何紧急止损重置', 'subscription-token-leak-recovery', 'Troubleshooting', '/risk/', '/troubleshooting/subscription-errors/', 'P1']
];

function readMdTitle(targetUrl, fallback) {
  try {
    const rel = targetUrl.replace(/^\/+/, '').replace(/\/+$/, '');
    const p = fs.existsSync(path.join(DOCS, rel, 'index.md'))
      ? path.join(DOCS, rel, 'index.md')
      : path.join(DOCS, `${rel}.md`);
    if (!fs.existsSync(p)) return fallback;
    const raw = fs.readFileSync(p, 'utf8');
    const h1 = raw.match(/^#\s+(.+)$/m)?.[1]?.trim();
    return h1 || fallback;
  } catch {
    return fallback;
  }
}

let publishedExtra = 0;
let plannedCount = 0;
for (const [kw, slug, intent, pillar, parentTopic, prio] of plannedQueue) {
  const targetUrl = `/articles/${slug}/`;
  const isPublished = urlExists(targetUrl);
  if (isPublished) publishedExtra++;
  else plannedCount++;
  unifiedMap.push({
    keyword: kw,
    primaryKeyword: kw,
    secondaryKeywords: [],
    longTailQuestions: [kw],
    searchIntent: intent,
    audience: '长尾搜索意图细分受众',
    contentType: intent === 'Troubleshooting' ? 'troubleshooting' : intent === 'How-to' ? 'tutorial' : intent === 'Comparison' ? 'comparison' : 'knowledge',
    pillar,
    parentTopic,
    parentCluster: isPublished ? pillar.replace(/\//g, '') : `${pillar.replace(/\//g, '')}-backlog`,
    targetUrl,
    articleTitle: isPublished ? readMdTitle(targetUrl, kw) : `${kw}（规划选题）`,
    contentOutline: ['核心结论', '事实与边界', '步骤或对照分析', 'FAQ'],
    existingUrl: isPublished ? targetUrl : null,
    relatedArticles: [parentTopic],
    relatedBrands: [],
    conversionIntent: 'longtail_capture',
    contentPriority: prio,
    contentStatus: isPublished ? 'published' : 'planned',
    sourceRequirements: ['data/brands.json', 'data/clients.json'],
    lastReviewedAt: today
  });
}

// Write article-keyword-map.json
fs.writeFileSync(
  path.join(KW_DIR, 'article-keyword-map.json'),
  JSON.stringify({ schemaVersion: '1.0', updatedAt: today, total: unifiedMap.length, items: unifiedMap }, null, 2),
  'utf8'
);

// Write cluster-map.json grouped by pillar + parentTopic
const clusters = {};
for (const row of unifiedMap) {
  const key = row.parentTopic;
  if (!clusters[key]) clusters[key] = { parentTopic: key, pillar: row.pillar, publishedUrls: [], plannedUrls: [] };
  if (row.contentStatus === 'published') clusters[key].publishedUrls.push(row.targetUrl);
  else clusters[key].plannedUrls.push(row.targetUrl);
}
fs.writeFileSync(
  path.join(KW_DIR, 'cluster-map.json'),
  JSON.stringify({ schemaVersion: '1.0', updatedAt: today, totalClusters: Object.keys(clusters).length, items: Object.values(clusters) }, null, 2),
  'utf8'
);

// Write longtail-master.csv & content-priority.csv (UTF-8 BOM for clean Excel/CSV inspection)
function csvEsc(v) {
  const s = String(v ?? '').replace(/"/g, '""');
  return `"${s}"`;
}
const masterRows = [
  ['keyword', 'primaryKeyword', 'searchIntent', 'contentType', 'pillar', 'parentTopic', 'targetUrl', 'contentPriority', 'contentStatus', 'searchVolume', 'impressions', 'lastReviewedAt'].join(',')
];
const prioRows = [
  ['contentPriority', 'contentStatus', 'contentType', 'keyword', 'targetUrl', 'parentTopic', 'conversionIntent', 'relatedBrands'].join(',')
];
for (const row of unifiedMap) {
  masterRows.push([
    row.keyword, row.primaryKeyword, row.searchIntent, row.contentType,
    row.pillar, row.parentTopic, row.targetUrl, row.contentPriority,
    row.contentStatus, 'unverified', 'unverified', row.lastReviewedAt
  ].map(csvEsc).join(','));
  prioRows.push([
    row.contentPriority, row.contentStatus, row.contentType, row.keyword,
    row.targetUrl, row.parentTopic, row.conversionIntent, (row.relatedBrands || []).join(';')
  ].map(csvEsc).join(','));
}
fs.writeFileSync(path.join(KW_DIR, 'longtail-master.csv'), '\uFEFF' + masterRows.join('\n'), 'utf8');
fs.writeFileSync(path.join(KW_DIR, 'content-priority.csv'), '\uFEFF' + prioRows.join('\n'), 'utf8');

console.log(`Generated data/keywords/* -> unifiedMap=${unifiedMap.length}, publishedTier3=${tier3Articles.length + publishedExtra}, plannedBacklog=${plannedCount}`);
