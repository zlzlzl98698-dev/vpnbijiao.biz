import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DESKTOP = 'C:\\Users\\Pro User\\Desktop';
const SOURCE_LIST_PATH = path.join(DESKTOP, '机场品牌信息', '推广机场品牌清单.txt');
const MANIFEST_PATH = path.join(ROOT, 'docs', 'public', 'reports', 'speedtest-2026-08-11', 'speedtest-manifest.json');
const LOGOS_DIR = path.join(ROOT, 'docs', 'public', 'logos');
const VPN_PATH = path.join(ROOT, 'data', 'vpn-products.json');
const CLIENTS_PATH = path.join(ROOT, 'data', 'clients.json');

const listRaw = fs.readFileSync(SOURCE_LIST_PATH, 'utf8').replace(/\r\n/g, '\n');
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const vpnData = JSON.parse(fs.readFileSync(VPN_PATH, 'utf8'));
const clientsData = JSON.parse(fs.readFileSync(CLIENTS_PATH, 'utf8'));
const logoFiles = new Set(fs.readdirSync(LOGOS_DIR));

// Exact commercial order of 32 brands as specified
const BRAND_SPECS = [
  {
    brandId: 'guangsu',
    order: 1,
    isPrimary: true,
    brandName: '光速云',
    aliases: ['LightSpeed', '光速云机场'],
    slug: 'guangsu',
    accentColor: '#175CD3',
    logoFile: '光速云主图.png',
    foundedYear: 2020,
    affiliateUrl: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    couponCode: 'AMM',
    couponRestrictions: '致敬斯诺克147永久套餐与99元年付轻量版标注不打折；极速版及定制版支持半年9折/年付8折/两年75折/三年7折',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    protocols: ['VLESS', 'Shadowsocks (2026-08-11/19 测速截图显示)'],
    networkTypes: ['IEPL专线', '企业级内网专线', 'IPLC/隧道中转（不同文档口径存在差异）'],
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '马来西亚', '英国', '法国', '德国', '土耳其', '泰国', '巴西'],
    nodeCount: '62–70+（2026-08-19 测速截图显示 62/70 节点；官网覆盖12+地区）',
    deviceLimit: '不限设备',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '提供自研客户端，同时支持 Clash、Shadowrocket 等第三方订阅导入',
    refundPolicy: '特殊商品不支持退款，建议先购月付或小额实测',
    positioning: '老牌综合型主推品牌｜IEPL/IPLC 资料、自研+第三方双支持、全价位梯度与实测图最完整',
    conflicts: [
      '轻量版99元/年流量在文档第8行写59GB/月，在套餐表写69GB/月（标记 conflict）',
      '线路表述同时出现 IEPL+企业级内网专线、全球IPLC 与 IPLC+隧道中转',
      '2026-10-19 文本测速 5 组地区数值与小明Cloud 完全一致，禁止作为独立排榜依据'
    ],
    vendorClaims: ['单节点最高 2.5Gbps', '7×24 运维', '支持跨境电商/TikTok/远程办公'],
    suitableUsers: ['注重老牌运营记录、需要 Clash/Shadowrocket 双支持、从轻量年付到高流量多档位可选的用户'],
    unsuitableUsers: ['期待所有节点无条件原生解锁 Gemini 且要求无条件退款的用户'],
    sectionMarker: '主推## 1. 光速云',
    nextMarker: '## 2. 暮光加速'
  },
  {
    brandId: 'muguang',
    order: 2,
    brandName: '暮光加速',
    aliases: ['muguang', '暮光网络'],
    slug: 'muguang',
    accentColor: '#4F46E5',
    logoFile: null,
    foundedYear: 2023,
    affiliateUrl: 'https://varnexa.twilightaff.com/#/?code=D1LHglg3',
    couponCode: 'muguang5555',
    couponRestrictions: '介绍正文曾提及“未查到公开优惠码”，与基础数据 muguang5555 冲突，下单前核实',
    paymentMethods: [],
    protocols: [],
    networkTypes: ['BGP 智能调度', '专线级出口'],
    regions: ['香港', '台湾', '新加坡', '日本', '美国'],
    nodeCount: '未标注',
    deviceLimit: '多设备同时在线',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '覆盖 Windows、macOS、iOS、Android、Linux 全平台，客户端形态待官网核实',
    refundPolicy: '待核实',
    positioning: '多设备跨平台与 120GB–1500GB 大流量梯度比较',
    conflicts: ['起步价口径差异：月付 ¥20/月 vs 年付折算 ¥9.08/月（¥109/年）', '优惠码 muguang5555 与介绍正文“未查到公开优惠码”冲突'],
    vendorClaims: ['7×24 小时真人客服', 'BGP 智能调度专线级出口'],
    suitableUsers: ['团队或个人多设备同时在线、需要 700GB–1500GB 大流量档位或一次性不限时包的用户'],
    unsuitableUsers: ['必须先核验透明协议列表（VLESS/Trojan）与独立实测截图再下单的用户'],
    sectionMarker: '## 2. 暮光加速',
    nextMarker: '## 3. 飞猫云'
  },
  {
    brandId: 'feimao',
    order: 3,
    brandName: '飞猫云',
    aliases: ['feimao'],
    slug: 'feimao',
    accentColor: '#0284C7',
    logoFile: '飞猫云主图.png',
    foundedYear: 2023,
    affiliateUrl: 'https://guangs.flycataff.com/#/?code=6uq0Xe9y',
    couponCode: 'flycat888',
    couponRestrictions: '汇总表标注 7元档 + 8折，具体适用套餐以结账页为准',
    paymentMethods: [],
    protocols: ['Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['常规优化中转（非顶级专线定位）'],
    regions: ['亚太', '欧美', '香港', '台湾', '新加坡', '日本', '美国'],
    nodeCount: '未标注',
    deviceLimit: '未标注',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '仅走专属客户端模式，下载登录即用，不需配 Clash/订阅链接',
    refundPolicy: '待核实',
    positioning: '专属客户端免配置、新手易用性与 ¥84/年低门槛对比',
    conflicts: ['2026-08-11 原始测速图显示 Shadowsocks 协议，官网未详列协议细节'],
    vendorClaims: ['下载登录即用、免订阅配置', '轻快连接'],
    suitableUsers: ['不想折腾 Clash/Shadowrocket 订阅转换、追求开箱即用的轻度新手'],
    unsuitableUsers: ['需要在软路由 OpenClash 或 Shadowrocket 中自行编写分流规则的进阶玩家'],
    sectionMarker: '## 3. 飞猫云',
    nextMarker: '## 4. 微风网络'
  },
  {
    brandId: 'weifeng',
    order: 4,
    brandName: '微风网络',
    aliases: ['weifeng', 'Breezenet'],
    slug: 'weifeng',
    accentColor: '#0D9488',
    logoFile: null,
    foundedYear: 2023,
    affiliateUrl: 'https://edp01.breezenetaff.com/#/?code=t3huofyI',
    couponCode: 'flat888',
    couponRestrictions: '汇总表标注 7元档 + 9折，实际年付表最低为 ¥137/年',
    paymentMethods: [],
    protocols: ['VLESS', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IEPL 专线'],
    regions: ['香港', '新加坡', '日本', '美国', '台湾'],
    nodeCount: '未标注',
    deviceLimit: '未标注',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '客户端形态未在文本中详写，待核实',
    refundPolicy: '待核实',
    positioning: '入门级 IEPL + VLESS 与多档不限时流量包比较',
    conflicts: ['基础数据写“年付约7元/月 50GB/月”，套餐表最低为清风 ¥137/年 100GB/月（¥11.42/月），介绍称 11 元/月起'],
    vendorClaims: ['原生 IP 节点', '7×24 在线客服（夜间 AI 值守）'],
    suitableUsers: ['需要 IEPL 入门价格、看重客服响应的新手或轻度/中度用户'],
    unsuitableUsers: ['超重度流媒体下载用户（基础年付 100GB/月）'],
    sectionMarker: '## 4. 微风网络',
    nextMarker: '## 5. 大佬云'
  },
  {
    brandId: 'dalaoyun',
    order: 5,
    brandName: '大佬云',
    aliases: ['dalaoyun'],
    slug: 'dalaoyun',
    accentColor: '#334155',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://qwerty.dalaoyunaff.com/#/?code=jCPLmoWN',
    couponCode: 'dly888',
    couponRestrictions: '季付及以上 7 折（品牌资料标注）',
    paymentMethods: [],
    protocols: ['VLESS'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '资料标注支持自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '5.6元/月（年付折算）极限平价 IEPL+VLESS 方案对比',
    conflicts: ['与闪电鼠、云界线、榴莲云、环球梯参数高度雷同，缺少完整套餐表与实测截图'],
    vendorClaims: ['IEPL专线 + VLESS + 60GB/月（年付折算约5.6元/月）'],
    suitableUsers: ['预算极低、需要同时支持第三方订阅的低价试水用户'],
    unsuitableUsers: ['依赖独立实测证据和完整退款条款才购买的谨慎用户'],
    sectionMarker: '## 5. 大佬云',
    nextMarker: '## 6. 星岛梦'
  },
  {
    brandId: 'xingdaomeng',
    order: 6,
    brandName: '星岛梦',
    aliases: ['xingdaomeng', 'StarDream'],
    slug: 'xingdaomeng',
    accentColor: '#7C3AED',
    logoFile: 'xdm_logo.webp',
    foundedYear: 2020,
    affiliateUrl: 'https://guangs.xingdaomeng.com/#/?code=1TynBYnR',
    couponCode: 'nmw888',
    couponRestrictions: '适用范围待结账页核实',
    paymentMethods: [],
    protocols: ['Trojan (介绍原文)', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IEPL 专线'],
    regions: ['香港', '台湾', '日本', '美国', '新加坡', '韩国', '东南亚'],
    nodeCount: '未标注具体总数',
    deviceLimit: '不限设备',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '1 倍流量且不限设备，客户端形态待官网复核',
    refundPolicy: '待核实',
    positioning: '2020年老牌运营、1倍流量不限设备与永久不限时套餐比较',
    conflicts: ['介绍原文标注 Trojan 协议，而 2026-08-11 测速图显示 Shadowsocks 协议'],
    vendorClaims: ['2020 年起运营', '1 倍流量不限设备', '海外技术团队与多人客服'],
    suitableUsers: ['家庭或小团队多设备共用、需要不限时流量包与韩国/东南亚延伸节点的用户'],
    unsuitableUsers: ['仅认准 VLESS 协议的用户'],
    sectionMarker: '## 6. 星岛梦',
    nextMarker: '小明Cloud'
  },
  {
    brandId: 'yinxingren',
    order: 7,
    brandName: '隐形人',
    aliases: ['yinxingren'],
    slug: 'yinxingren',
    accentColor: '#1E293B',
    logoFile: '隐形人256x256.png',
    foundedYear: 2024,
    affiliateUrl: 'https://yinxingren1.invisibleaff.com/#/?code=kcyEeoJT',
    couponCode: 'moon80 / yxr888',
    couponRestrictions: '正文标注 moon80（8折），汇总表标注 yxr888，均待官网核实',
    paymentMethods: [],
    protocols: [],
    networkTypes: ['企业级 IPLC 专线直连'],
    regions: ['香港', '日本', '美国', '新加坡', '台湾'],
    nodeCount: '60+ 节点（汇总表备注详细清单）',
    deviceLimit: '以套餐而定',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '明确不提供第三方订阅链接，必须使用自带专属客户端（Clash/Shadowrocket 不可用）',
    refundPolicy: '待核实（无免费试用）',
    positioning: '企业级 IPLC、专属客户端封闭生态与 24 元/144GB 偏高价位对比',
    conflicts: ['基础摘要写 24元/月 100GB 与优惠码 yxr888，而套餐表白银纪元为 ¥24/月 144GB、优惠码 moon80', '2026-10-19 测速表全部地区为 “—”'],
    vendorClaims: ['企业级 IPLC 晚高峰零卡顿', '1 小时修复承诺', '秒开 4K/8K 流媒体'],
    suitableUsers: ['愿意完全使用专属客户端且预算充裕的高频流媒体用户'],
    unsuitableUsers: ['必须使用软路由 OpenClash、Shadowrocket 或 Clash Verge Rev 的用户'],
    sectionMarker: '## 27. 隐形人',
    nextMarker: '## 28. 梯子云'
  },
  {
    brandId: 'xiaoming',
    order: 8,
    brandName: '小明Cloud',
    aliases: ['xiaoming', '小明云'],
    slug: 'xiaoming',
    accentColor: '#EA580C',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://gs.xiaomingtg.com',
    couponCode: 'xm688',
    couponRestrictions: '推广链接仅为主域，无独立 code 参数',
    paymentMethods: [],
    protocols: ['VLESS'],
    networkTypes: ['内网穿透专线', '三网精品优化（Gomami/DMIT/NEBURST 线路表述）'],
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    nodeCount: '未标注',
    deviceLimit: '未标注',
    proprietaryClient: false,
    thirdPartySubscription: true,
    clientNotes: '支持第三方订阅导入（Clash、Shadowrocket）',
    refundPolicy: '待核实',
    positioning: '极致低价大流量（¥5/600G、365天总量包）与每GB最低成本解析',
    conflicts: ['2026-10-19 文本测速 5 组数字与光速云完全相同（疑似复制错误），禁止参与独立速度对比', '365天-600G(¥20) 与 365天-2000G(¥40) 为全年总流量而非每月重置'],
    vendorClaims: ['低至 1 元 120G', '香港/新加坡 Gomami、美国 DMIT、台湾/日本 NEBURST 三网精品线路'],
    suitableUsers: ['追求极低每 GB 名义成本、需要支持 Clash/Shadowrocket 的高性价比尝试者'],
    unsuitableUsers: ['把 365 天总量包误以为每月重置或要求独立实测截图验证的用户'],
    sectionMarker: '\n小明Cloud\n',
    nextMarker: '## 7. 二猫云'
  },
  {
    brandId: 'wuyou',
    order: 9,
    brandName: '无忧链接',
    aliases: ['wuyou', '无忧'],
    slug: 'wuyou',
    accentColor: '#16A34A',
    logoFile: null,
    foundedYear: 2025,
    affiliateUrl: 'https://wep01.worryfreeaff.com/#/?code=4ZoSbLdL',
    couponCode: 'wuyou666',
    couponRestrictions: '适用条件待核实',
    paymentMethods: [],
    protocols: [],
    networkTypes: ['全线无倍率（线路底层架构未详述）'],
    regions: ['香港', '新加坡', '日本', '美国', '台湾'],
    nodeCount: '未标注',
    deviceLimit: '不限设备数量',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '资料标注 2026 年 10 月起改用官方专属客户端登录即用（汇总表曾备注“订阅无需转换”，存在版本演进差异）',
    refundPolicy: '待核实',
    positioning: '¥79/年（40GB/月）低门槛入门、跨境电商/TikTok与不限设备对比',
    conflicts: ['正文称 2026 年 10 月起直接用专属客户端免折腾订阅，汇总表旧备注写“订阅无需转换”'],
    vendorClaims: ['无倍率、不限速、不限设备', 'TikTok 跨区直连', '7×24 客服（夜间 AI）'],
    suitableUsers: ['轻量级新手、低成本备用机场或轻度 TikTok 场景用户'],
    unsuitableUsers: ['重度视频与大文件下载用户（年付档每月仅 40GB）'],
    sectionMarker: '## 7. 无忧链接',
    nextMarker: '## 7. 唯兔云'
  },
  {
    brandId: 'weitu',
    order: 10,
    brandName: '唯兔云',
    aliases: ['weitu', 'V2云'],
    slug: 'weitu',
    accentColor: '#EC4899',
    logoFile: 'v2云主图.png',
    foundedYear: 2023,
    affiliateUrl: 'https://guangs.v2yunvipaff.com/#/?code=xIutqOBA',
    couponCode: 'weitu666',
    couponRestrictions: '下单前请在官网确认节假日限时款与折扣是否生效',
    paymentMethods: [],
    protocols: ['Trojan (介绍原文)', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IPLC 专线'],
    regions: ['香港', '台湾', '新加坡', '日本', '美国'],
    nodeCount: '60+ 节点（汇总表备注）',
    deviceLimit: '不限设备连接',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '客户端细节未明示，1 倍流量不限速不限设备',
    refundPolicy: '待核实',
    positioning: 'IPLC 专线定位、¥79.9/年轻量档与 100G/200G/500G 不限时套餐',
    conflicts: ['介绍标注 Trojan 协议，2026-08-11 测速截图显示 Shadowsocks'],
    vendorClaims: ['IPLC 专线 1 倍流量', '不限速不限设备', '60+ 节点三网优化与智能负载均衡'],
    suitableUsers: ['看重不限时流量包与 AI/流媒体综合兼容的中等预算家庭用户'],
    unsuitableUsers: ['需要明确官网自研客户端或第三方 Clash 订阅文档先确认再买的用户'],
    sectionMarker: '## 7. 唯兔云',
    nextMarker: '## 8. Firefly'
  },
  {
    brandId: 'firefly',
    order: 11,
    brandName: 'Firefly',
    aliases: ['Firefly 萤火虫', '飞为', 'firefly'],
    slug: 'firefly',
    accentColor: '#D97706',
    logoFile: null,
    foundedYear: 2018,
    affiliateUrl: 'https://vip02.fireflyaff.com/#/?code=2n7VURre',
    couponCode: 'firefly',
    couponRestrictions: '新用户 8 折（年付版不适用）；历史补充记录季9/半85/年8折',
    paymentMethods: ['支付宝', 'USDT（历史资料标注无微信）'],
    protocols: ['VLESS'],
    networkTypes: ['IPLC 专线'],
    regions: ['香港', '新加坡', '日本', '美国', '台湾'],
    nodeCount: '未标注',
    deviceLimit: '不限客户端及设备数量',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '2026 年 10 月起改用专属客户端下载登录即用（不提供订阅链接）',
    refundPolicy: '待核实',
    positioning: 'IPLC + VLESS、专属客户端免翻墙访问官网与多周期折扣（已归并 Firefly 萤火虫历史资料）',
    conflicts: ['存在 #8 主条目 (code=2n7VURre) 与末尾 Firefly 萤火虫补充 (code=jTp9wSgZ)，已归并为单一实体；历史补充称 8 年团队且与微风/飞鸟/一云梯存在同系关系'],
    vendorClaims: ['IPLC 专线、全节点不限速、不限设备', '原生 IP', '免翻墙访问官网'],
    suitableUsers: ['看重 IPLC 晚高峰定位与多设备共享、习惯专属客户端的用户'],
    unsuitableUsers: ['需要微信支付或必须导出 Clash/Shadowrocket 订阅链接的用户'],
    sectionMarker: '## 8. Firefly',
    nextMarker: '## 10. 宇宙云'
  },
  {
    brandId: 'ermao',
    order: 12,
    brandName: '二猫云',
    aliases: ['ermao', '2mao'],
    slug: 'ermao',
    accentColor: '#F59E0B',
    logoFile: '2mao_logo.webp',
    foundedYear: 2023,
    affiliateUrl: 'https://guangs.2maoyunaff.cc/#/?code=7mjvgGbW',
    couponCode: 'ermao5555',
    couponRestrictions: '适用条件待核实',
    paymentMethods: [],
    protocols: ['VLESS', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['全线 IEPL 专线'],
    regions: ['香港', '日本', '美国', '台湾(测速含)', '新加坡(存在文档冲突)'],
    nodeCount: '未标注',
    deviceLimit: '不限设备连接数',
    proprietaryClient: true,
    thirdPartySubscription: null,
    clientNotes: '配备独家定制客户端；第三方订阅导入情况未在正文写明',
    refundPolicy: '待核实',
    positioning: '全线 IEPL、不限设备数与 ¥89/年小包/¥99 不限时对比',
    conflicts: ['2026-10-19 测速表含新加坡（46ms / 407Mbps），但介绍正文写“比不少同类机场少了新加坡这一站”', '正文标注 VLESS，2026-08-11 截图显示 Shadowsocks'],
    vendorClaims: ['海外技术团队主理', '全线 IEPL 专线、不限设备', '覆盖月付到三年付'],
    suitableUsers: ['有长期稳定订阅诉求、同时有多台设备需要在线的用户'],
    unsuitableUsers: ['需要明确承诺全节点解锁 Claude / Gemini 的用户（官方对两者标注视节点而定）'],
    sectionMarker: '## 7. 二猫云',
    nextMarker: '## 7. 无忧链接'
  },
  {
    brandId: 'yuzhou',
    order: 13,
    brandName: '宇宙云',
    aliases: ['yuzhou', 'YuZhou'],
    slug: 'yuzhou',
    accentColor: '#6366F1',
    logoFile: 'yuzhou_logo.webp',
    foundedYear: null,
    affiliateUrl: 'https://wzjc.yuzoucloud.cc/#/?code=yrThwMP1',
    couponCode: 'YUZHOU553',
    couponRestrictions: '历史资料称新用户 8 折，当前是否有效待核实',
    paymentMethods: [],
    protocols: ['VLESS (历史资料及 2026-08-11 喵速截图均为 VLESS)'],
    networkTypes: ['IEPL 专线(汇总表)', '三网优化(历史资料)'],
    regions: [],
    nodeCount: '60+ 节点（历史品牌资料）',
    deviceLimit: '待核实',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '正文标注“使用方式待核实（不默认专属客户端或订阅链接）”；汇总表曾提“自研客户端”',
    refundPolicy: '待核实',
    positioning: '历史品牌档案、2026-08-11 VLESS 实测证据与套餐缺口核实',
    conflicts: ['仅保留历史年付 ¥96 起步价且月流量未知，无法构建完整套餐表', '2026-08-11 有真实喵速 VLESS 截图，但 2026-10-19 文本测速标明“暂无可核实实测数据”'],
    vendorClaims: ['60+ 节点、三网优化、智能负载均衡（历史资料）'],
    suitableUsers: ['仅建议先行访问官网核实最新套餐后再决定，不适合盲目长周期下单'],
    unsuitableUsers: ['需要完整公开价目表与明确退款保障再购买的常规用户'],
    sectionMarker: '## 10. 宇宙云',
    nextMarker: '## 11. U1S1'
  },
  {
    brandId: 'u1s1',
    order: 14,
    brandName: 'U1S1',
    aliases: ['u1s1', '有一说一'],
    slug: 'u1s1',
    accentColor: '#059669',
    logoFile: 'u1s1主图.png',
    foundedYear: 2025,
    affiliateUrl: 'https://guangs.vipaff.cc/#/?code=xhX5X22f',
    couponCode: 'akaka',
    couponRestrictions: '公开优惠信息有限，下单前验证',
    paymentMethods: [],
    protocols: ['Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IPLC 专线'],
    regions: ['香港', '台湾', '新加坡', '日本', '美国'],
    nodeCount: '未标注',
    deviceLimit: '不限设备同时连接',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '客户端形态未在文本明确说明，待核实',
    refundPolicy: '待核实',
    positioning: '2025年新锐 IPLC、2000Mbps 带宽声明与 1500GB 超大月流量对比',
    conflicts: ['正文介绍曾提及“还有 1000GB 的一次性大流量包”，但套餐表格中仅列出 5 档月付/年付套餐（缺失 1000GB 价格）'],
    vendorClaims: ['2000Mbps 高速带宽', '晚高峰不限速', '不限设备'],
    suitableUsers: ['能接受新机场短期月付试水、需要 700GB–1500GB 大流量档的用户'],
    unsuitableUsers: ['只选 3 年以上老牌运营记录或直接冲大额年付的保守用户'],
    sectionMarker: '## 11. U1S1',
    nextMarker: '## 12. 灵猫网络'
  },
  {
    brandId: 'lingmao',
    order: 15,
    brandName: '灵猫网络',
    aliases: ['lingmao', '灵猫'],
    slug: 'lingmao',
    accentColor: '#9333EA',
    logoFile: null,
    foundedYear: 2025,
    affiliateUrl: 'https://vip01.civetnet.com/#/?code=8MIAyxak',
    couponCode: 'lmao888 / lingmao',
    couponRestrictions: 'lingmao 标注 8 折（年付小包不适用）；基础数据同时列 lmao888',
    paymentMethods: [],
    protocols: ['Shadowsocks (2026-08-11 测速截图显示，文本未标注)'],
    networkTypes: ['中转优化线路'],
    regions: ['香港', '台湾', '日本', '美国', '新加坡'],
    nodeCount: '未标注',
    deviceLimit: '不限设备使用',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '2026 年 10 月起采用专属客户端下载登录即用（不提供订阅链接）',
    refundPolicy: '待核实',
    positioning: '中转优化、不限设备、年付小包/季付多周期选择',
    conflicts: ['优惠码同时出现 lmao888 与 lingmao', '文本未标注底层协议，仅 2026-08-11 截图显示 Shadowsocks'],
    vendorClaims: ['1 倍流量、不限速、不限设备'],
    suitableUsers: ['家庭多设备共用、预算在 ¥19–¥25/月或 ¥85/年小包的专属客户端用户'],
    unsuitableUsers: ['必须导出 Clash/Shadowrocket 订阅的用户'],
    sectionMarker: '## 12. 灵猫网络',
    nextMarker: '## 13. 极连云'
  },
  {
    brandId: 'jilian',
    order: 16,
    brandName: '极连云',
    aliases: ['jilian'],
    slug: 'jilian',
    accentColor: '#2563EB',
    logoFile: '极连云主图.png',
    foundedYear: 2024,
    affiliateUrl: 'https://guangs.jlyvipaff.com/#/?code=VM1rKGUu',
    couponCode: 'ji8888',
    couponRestrictions: '适用范围待官网确认',
    paymentMethods: [],
    protocols: ['Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '资料明确标注支持自研客户端 + 第三方客户端',
    refundPolicy: '待核实',
    positioning: '18元/100GB 档位 IEPL、双客户端支持与 AI 工具场景',
    conflicts: ['仅提供 18 元/100GB 单档入门信息，其余高阶套餐与详细区域清单待补充'],
    vendorClaims: ['IEPL专线', '覆盖常见 AI 工具使用场景'],
    suitableUsers: ['18 元左右预算、兼顾 AI 工具访问与第三方客户端的用户'],
    unsuitableUsers: ['需要事先查清全档位年付/不限时价格再做规划的用户'],
    sectionMarker: '## 13. 极连云',
    nextMarker: '## 14. 光年梯'
  },
  {
    brandId: 'guangnian',
    order: 17,
    brandName: '光年梯',
    aliases: ['guangnian'],
    slug: 'guangnian',
    accentColor: '#0EA5E9',
    logoFile: '光年梯主图.png',
    foundedYear: 2025,
    affiliateUrl: 'https://guangs.gntaff.com/#/?code=X1FoxjGE',
    couponCode: 'gnt6666',
    couponRestrictions: '适用范围待核实',
    paymentMethods: [],
    protocols: ['VLESS', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '支持自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '18元/110GB 档位 IEPL+VLESS（同价位比极连云多 10GB）',
    conflicts: ['2026-08-11 测速截图显示 Shadowsocks，文字资料标 VLESS', '仅掌握 18 元/110GB 起步档'],
    vendorClaims: ['介于低价套餐和综合型专线套餐之间', '支持常见 AI 工具与主流流媒体场景'],
    suitableUsers: ['对比 18 元档位（110GB vs 100GB）、偏好 VLESS 与订阅导入的用户'],
    unsuitableUsers: ['对 2025 年新品牌长期稳定记录有严苛要求的用户'],
    sectionMarker: '## 14. 光年梯',
    nextMarker: '## 15. 一翻云'
  },
  {
    brandId: 'yifan',
    order: 18,
    brandName: '一翻云',
    aliases: ['yifan', '1fly'],
    slug: 'yifan',
    accentColor: '#10B981',
    logoFile: '1fly_logo.webp',
    foundedYear: 2025,
    affiliateUrl: 'https://guangs.1flyunaff.cc/#/register?code=Yr7FhB7r',
    couponCode: 'yfy6666 / 1FLYYUN',
    couponRestrictions: '介绍正文称 1FLYYUN 打 9 折；基础数据与汇总表为 yfy6666',
    paymentMethods: [],
    protocols: ['Hysteria 2', 'VLESS-Reality', 'Shadowsocks'],
    networkTypes: ['全节点 IEPL 物理专线', '原生住宅 IP 声明'],
    regions: ['香港', '日本', '美国', '新加坡', '台湾'],
    nodeCount: '未标注',
    deviceLimit: '不限设备数量',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '支持 Hysteria2 / VLESS-Reality / Shadowsocks 三协议，兼容主流第三方客户端',
    refundPolicy: '无试用，退款政策待核实',
    positioning: '三协议可选（含 Hysteria 2 + VLESS-Reality）、IEPL + 不限时包对比',
    conflicts: ['优惠码同时出现 yfy6666 与 1FLYYUN'],
    vendorClaims: ['晚高峰 0 丢包、单节点 2Gbps 带宽', '原生住宅 IP'],
    suitableUsers: ['希望在 Hysteria 2 / VLESS-Reality / SS 间切换、看重台湾节点与不限时包的用户'],
    unsuitableUsers: ['必须先免费试用再付费的用户'],
    sectionMarker: '## 15. 一翻云',
    nextMarker: '## 16. SOGO 云'
  },
  {
    brandId: 'sogo',
    order: 19,
    brandName: 'SOGO云',
    aliases: ['sogo', 'Sogo 云'],
    slug: 'sogo',
    accentColor: '#22C55E',
    logoFile: 'sogo.webp',
    foundedYear: 2026,
    affiliateUrl: 'https://guangs.sogoyunaff.cc/#/?code=327Vs0w7',
    couponCode: 'SOGO10000 / sss777',
    couponRestrictions: 'SOGO10000 标注 9 折；汇总表另注 sss777',
    paymentMethods: [],
    protocols: ['VLESS', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['全线 IEPL 专线', '三网 BGP 优化'],
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国等15个国家地区'],
    nodeCount: '覆盖 15 个国家和地区（收录中地区较广）',
    deviceLimit: '不限设备数量',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '仅自研客户端（支持 Win/macOS/iOS/Android/主流软路由），不提供订阅链接',
    refundPolicy: '无试用，退款条件待核实',
    positioning: '15 国/地区覆盖、全平台自研客户端（含软路由）与不限时大流量包',
    conflicts: ['优惠码存在 SOGO10000 与 sss777 两种记录', '汇总表写 2026 年新品牌，正文未标注年份'],
    vendorClaims: ['覆盖 15 个国家地区', '不限速不限设备'],
    suitableUsers: ['需要较多冷门/跨区节点、接受自研客户端的用户'],
    unsuitableUsers: ['必须使用第三方 Clash/Shadowrocket 订阅链接的用户'],
    sectionMarker: '## 16. SOGO 云',
    nextMarker: '## 17. 可信云'
  },
  {
    brandId: 'kexin',
    order: 20,
    brandName: '可信云',
    aliases: ['kexin'],
    slug: 'kexin',
    accentColor: '#0891B2',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://guangs.kosingaff.com/#/register?code=UYDtNlCY',
    couponCode: 'kkk333',
    couponRestrictions: '适用范围待官网确认',
    paymentMethods: [],
    protocols: ['VLESS', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: null,
    thirdPartySubscription: true,
    clientNotes: '支持第三方客户端',
    refundPolicy: '待核实',
    positioning: '25元/150GB 档位、唯一在品牌资料中诚实声明“AI与流媒体缺实测”的透明品牌',
    conflicts: ['2026-08-11 测速截图底部完整日期不清晰（manifest 标注 date-inferred），需复核原始记录', '缺乏完整多档套餐与 AI/流媒体测试数据'],
    vendorClaims: ['IEPL + VLESS', '如实披露尚缺 AI/流媒体统一实测数据'],
    suitableUsers: ['看重信息透明度、反感夸大宣传的 25 元档用户'],
    unsuitableUsers: ['购买前就要求明确流媒体/Gemini 逐项解锁承诺的用户'],
    sectionMarker: '## 17. 可信云',
    nextMarker: '## 18. 速界'
  },
  {
    brandId: 'sujie',
    order: 21,
    brandName: '速界',
    aliases: ['sujie', 'SuJie'],
    slug: 'sujie',
    accentColor: '#3B82F6',
    logoFile: 'sujie_logo.webp',
    foundedYear: 2024,
    affiliateUrl: 'https://guangs.speedworldaff.cc/#/register?code=xgXzEfZB',
    couponCode: 'sss1111',
    couponRestrictions: '适用范围待官网确认',
    paymentMethods: [],
    protocols: ['VLESS', 'Shadowsocks (2026-08-11 测速截图显示)'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '支持自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '25元/150GB 档位唯一明确突出 ChatGPT / Claude / Gemini AI 工具场景的品牌',
    conflicts: ['仅掌握 25 元/150GB 单档资料，全套餐表与独立 AI 解锁截图待补测'],
    vendorClaims: ['强调 AI 使用场景并同时声明“不承诺永久稳定支持所有 AI 平台”'],
    suitableUsers: ['25 元预算内以 AI 工具访问为核心目标且需要第三方订阅支持的用户'],
    unsuitableUsers: ['对高流量（500G+）定价和长周期折扣有明确对比需求的重度用户'],
    sectionMarker: '## 18. 速界',
    nextMarker: '## 19. 闪跃'
  },
  {
    brandId: 'shanyue',
    order: 22,
    brandName: '闪跃',
    aliases: ['shanyue', 'FlashLeap'],
    slug: 'shanyue',
    accentColor: '#F43F5E',
    logoFile: null,
    foundedYear: null,
    affiliateUrl: 'https://vip02.flashleapaff.com/#/?code=3lgzm9mm',
    couponCode: 'shanyue',
    couponRestrictions: '8折优惠仅限闪动 / 飞跃 / 瞬移 / 跃迁月付档，年付版不适用',
    paymentMethods: [],
    protocols: [],
    networkTypes: ['纯 IPLC 专线', '骨干网接入'],
    regions: ['香港', '台湾', '新加坡', '日本', '美国'],
    nodeCount: '未标注',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '专属客户端下载登录即用（不提供订阅链接）',
    refundPolicy: '待核实',
    positioning: '纯 IPLC 专线定位、¥24–¥134 阶梯价格与年付 ¥96 小包对比',
    conflicts: ['协议原文未标注，无 2026-08-11 原始测速截图'],
    vendorClaims: ['纯 IPLC 专线', '骨干网晚高峰不掉速', '原生 IP 全解锁'],
    suitableUsers: ['高频办公或深夜流媒体需求、习惯专属客户端的用户'],
    unsuitableUsers: ['低频轻度浏览用户及第三方客户端订阅用户'],
    sectionMarker: '## 19. 闪跃',
    nextMarker: '## 20. 全球云'
  },
  {
    brandId: 'quanqiu',
    order: 23,
    brandName: '全球云',
    aliases: ['quanqiu'],
    slug: 'quanqiu',
    accentColor: '#0284C7',
    logoFile: '全球云主图.png',
    foundedYear: 2026,
    affiliateUrl: 'https://guangs.gcvipaff.com/#/?code=Ov2nvU9C',
    couponCode: 'qq88 / qqy7777',
    couponRestrictions: '正文标注 qq88（8折），汇总表标注 qqy7777',
    paymentMethods: [],
    protocols: ['Trojan', 'Shadowsocks'],
    networkTypes: ['IPLC/IEPL 专线中转', 'BGP 智能优化'],
    regions: ['香港', '台湾', '新加坡', '日本', '美国等60+节点'],
    nodeCount: '60+ 节点（品牌资料）',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: false,
    clientNotes: '专属客户端下载登录即用，不提供订阅链接',
    refundPolicy: '待核实',
    positioning: 'Trojan/SS 双协议、60+ 节点规模与专属客户端多套餐比较',
    conflicts: ['优惠码 qq88 与 qqy7777 冲突', '正文标起步 ¥20/月，但套餐表含 ¥99/年轻量版（¥8.25/月）'],
    vendorClaims: ['60+ 全球节点', '2Gbps+ 带宽资源'],
    suitableUsers: ['看重较多地区节点覆盖且接受专属客户端的用户'],
    unsuitableUsers: ['必须使用第三方客户端导入订阅的用户'],
    sectionMarker: '## 20. 全球云',
    nextMarker: '## 21. 闪电鼠'
  },
  {
    brandId: 'shandianshu',
    order: 24,
    brandName: '闪电鼠',
    aliases: ['shandianshu'],
    slug: 'shandianshu',
    accentColor: '#EAB308',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://qwerty.shandianshuaff.com/#/?code=rUE75iYh',
    couponCode: 'sd88',
    couponRestrictions: '季付及以上 7 折（品牌资料标注）',
    paymentMethods: [],
    protocols: ['VLESS'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '5.6元/月（年付折算）60GB 极限平价档比较',
    conflicts: ['与大佬云、云界线、榴莲云、环球梯参数高度一致；缺多档套餐表与实测图'],
    vendorClaims: ['IEPL + VLESS + 60GB，季付以上 7 折'],
    suitableUsers: ['预算极低且需要第三方订阅支持的轻度用户'],
    unsuitableUsers: ['对高流量或已有独立实测截图有硬性要求的重度用户'],
    sectionMarker: '## 21. 闪电鼠',
    nextMarker: '## 23. 云界线'
  },
  {
    brandId: 'yunjiexian',
    order: 25,
    brandName: '云界线',
    aliases: ['yunjiexian'],
    slug: 'yunjiexian',
    accentColor: '#64748B',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://qwerty.yunjiexianaff.com/?code=aycnwNUi',
    couponCode: 'yjx888',
    couponRestrictions: '季付及以上 7 折；推广链接缺少 # 号且汇总表 code 为 HBaZ91c6，需验证可用性',
    paymentMethods: [],
    protocols: ['VLESS'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '5.6元低预算档对比与推广入口格式异常核实提醒',
    conflicts: ['推广链接缺少 # 路由符，且正文章节 code=aycnwNUi 与汇总表 code=HBaZ91c6 不一致'],
    vendorClaims: ['IEPL + VLESS + 60GB'],
    suitableUsers: ['超低预算备用试水用户（注册前先核实链接跳转）'],
    unsuitableUsers: ['不愿折腾链接验证或追求高保障的商业办公用户'],
    sectionMarker: '## 23. 云界线',
    nextMarker: '## 24. 榴莲云'
  },
  {
    brandId: 'liulianyun',
    order: 26,
    brandName: '榴莲云',
    aliases: ['liulianyun'],
    slug: 'liulianyun',
    accentColor: '#84CC16',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://qwerty.liulianyunaff.com#/?code=hS5pvbfE',
    couponCode: 'll88',
    couponRestrictions: '季付及以上 7 折；链接 # 前缺少斜杠，访问前确认',
    paymentMethods: [],
    protocols: [],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '5.6元平价档中唯一未明确协议细节的对照样本',
    conflicts: ['协议类型品牌资料未统一提供；推广链接格式略有差异'],
    vendorClaims: ['IEPL 专线 + 60GB'],
    suitableUsers: ['只关注极低预算且不在意特定协议（如必须 VLESS）的用户'],
    unsuitableUsers: ['明确要求 VLESS / Hysteria2 等特定协议的用户'],
    sectionMarker: '## 24. 榴莲云',
    nextMarker: '## 25. 神行加速'
  },
  {
    brandId: 'shenxing',
    order: 27,
    brandName: '神行加速',
    aliases: ['shenxing'],
    slug: 'shenxing',
    accentColor: '#F97316',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://qwerty.shenxingaff.com/#/?code=gawDQqVE',
    couponCode: 'xs0077',
    couponRestrictions: '新用户 7 折（品牌资料标注）',
    paymentMethods: [],
    protocols: ['VLESS'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '14元/月（年付折算）120GB 中等流量带位置定位',
    conflicts: ['缺乏完整月付价格梯队与独立测速截图'],
    vendorClaims: ['年付约 14 元/月 120GB（为 5.6 元档的两倍流量）', '新用户 7 折'],
    suitableUsers: ['年付预算 150 元左右、需要每月 120GB 中等流量且支持订阅导入的用户'],
    unsuitableUsers: ['仅接受按月短租且看重实测截图验证的用户'],
    sectionMarker: '## 25. 神行加速',
    nextMarker: '## 26. 环球梯'
  },
  {
    brandId: 'huanqiuti',
    order: 28,
    brandName: '环球梯',
    aliases: ['huanqiuti'],
    slug: 'huanqiuti',
    accentColor: '#06B6D4',
    logoFile: null,
    foundedYear: 2024,
    affiliateUrl: 'https://qwerty.huanqiutiaff.com/?code=9I4KRNPH',
    couponCode: 'HQ66',
    couponRestrictions: '季付及以上 7 折；推广链接缺少 # 号，下单前先验证',
    paymentMethods: [],
    protocols: ['VLESS'],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '自研客户端 + 第三方订阅导入',
    refundPolicy: '待核实',
    positioning: '5.6元平价档对比与异常 URL 结构核实案例',
    conflicts: ['推广链接缺少 # 路由符；缺乏多档套餐与独立测速数据'],
    vendorClaims: ['IEPL + VLESS + 60GB'],
    suitableUsers: ['超低预算备选对比对象（须先验证入口可用性）'],
    unsuitableUsers: ['对高可用保障和详细节点披露有要求的用户'],
    sectionMarker: '## 26. 环球梯',
    nextMarker: '## 27. 隐形人'
  },
  {
    brandId: 'tiziyun',
    order: 29,
    brandName: '梯子云',
    aliases: ['tiziyun', 'LadderCloud'],
    slug: 'tiziyun',
    accentColor: '#14B8A6',
    logoFile: '梯子云256x256.png',
    foundedYear: 2025,
    affiliateUrl: 'https://tiziyun3.ladderaff.com/#/?code=7EmnpHs0',
    couponCode: 'tiziyun',
    couponRestrictions: '具体折扣力度待官网确认',
    paymentMethods: [],
    protocols: ['VLESS'],
    networkTypes: ['IEPL 专线'],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '60+ 节点（品牌资料）',
    deviceLimit: '待核实',
    proprietaryClient: true,
    thirdPartySubscription: true,
    clientNotes: '核心卖点为“自研全平台一键登录客户端 + 支持通用订阅双支持”',
    refundPolicy: '待核实',
    positioning: '自研全平台一键客户端与通用订阅双支持（比纯封闭客户端更灵活）',
    conflicts: ['仅掌握约 7.4 元/月 60GB 起步档，全档位价目表与本站实测截图待补充'],
    vendorClaims: ['60+ 节点', '2Gbps+ 独立带宽（含 500Mbps 高峰冗余）', '完美解锁 Netflix/Disney+/TikTok/ChatGPT/Claude'],
    suitableUsers: ['需要一键傻瓜客户端上手、同时保留未来切换到 Clash/Shadowrocket 自由度的新手'],
    unsuitableUsers: ['购买前必须查看完整多档套餐表和本站实测曲线的用户'],
    sectionMarker: '## 28. 梯子云',
    nextMarker: '## 完整数据表'
  },
  {
    brandId: 'lingdong',
    order: 30,
    brandName: '灵动云',
    aliases: ['lingdong'],
    slug: 'lingdong',
    accentColor: '#8B5CF6',
    logoFile: '灵动云256x256.png',
    foundedYear: 2025,
    affiliateUrl: 'https://varnexa.lingdongaff.com/#/?code=wZvEhEoI',
    couponCode: null,
    couponRestrictions: '优惠码尚未核实；推广链接来自 2026-08-09 历史记录',
    paymentMethods: ['支付宝', 'USDT（微信需联系客服，历史资料）'],
    protocols: ['VLESS (实测)', 'Trojan (页面文案混提)'],
    networkTypes: ['IEPL 专线'],
    regions: ['香港', '台湾(识别偏欧 ES)', '日本', '新加坡', '美国'],
    nodeCount: '60+ 节点（2026-07-20/21 测试记录提及 60 测速/60 解锁）',
    deviceLimit: '不限速不限设备',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '客户端支持详情待最新官网核实',
    refundPolicy: '待核实',
    positioning: '历史实测摘要（OpenAI 全解锁亮点与 TikTok/YT 送中实情并存）及多周期阶梯',
    conflicts: ['实测为 VLESS 而文案混提 VLESS/Trojan', '至尊私人定制 ¥620 档流量因“截图遮挡”未明', '入口链接标明不保证当前有效'],
    vendorClaims: ['IEPL 专线、不限速不限设备'],
    suitableUsers: ['主要关注 OpenAI 解锁表现、接受多周期阶梯定价并愿意自行复测当前可用性的用户'],
    unsuitableUsers: ['重度依赖 TikTok 解锁或台湾原生地区识别（实测台湾落地偏欧、新/台 YT 送中）的用户'],
    sectionMarker: '\n 灵动云\n',
    nextMarker: '\n浪网\n'
  },
  {
    brandId: 'langwang',
    order: 31,
    brandName: '浪网',
    aliases: ['langwang', 'WaveNet'],
    slug: 'langwang',
    accentColor: '#0369A1',
    logoFile: null,
    foundedYear: null,
    affiliateUrl: 'https://varnexa.wavenetaff.com/#/?code=xwAM4tTd',
    couponCode: null,
    couponRestrictions: '优惠码尚未核实；来自 2026-08-09 历史记录',
    paymentMethods: [],
    protocols: [],
    networkTypes: ['IEPL 专线'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '客户端与协议字段待核实',
    refundPolicy: '待核实',
    positioning: '高价位商业/大流量周期梯度（高达 2000GB/月）与长期成本剖析',
    conflicts: ['入门档标注“截150G”（原始截图截断）', '明确未实测且缺少设备限制、节点地区、协议与支付方式'],
    vendorClaims: ['IEPL 专线，提供入门至 2000GB 商业周期及定制线路'],
    suitableUsers: ['有 800GB–2000GB 大流量商业需求且愿意下单前先与客服核实最新状态的买家'],
    unsuitableUsers: ['希望先参考详尽实测图和协议文档再付款的普通个人用户'],
    sectionMarker: '\n浪网\n',
    nextMarker: '\n边缘节点 EdgeNova\n'
  },
  {
    brandId: 'edgenova',
    order: 32,
    brandName: '边缘节点 EdgeNova',
    aliases: ['edgenova', '边缘节点'],
    slug: 'edgenova',
    accentColor: '#1D4ED8',
    logoFile: 'edgenova_logo.webp',
    foundedYear: null,
    affiliateUrl: 'https://work.edgenovaaff.cc/#/register?code=cl3iB5YG',
    couponCode: 'TH888',
    couponRestrictions: '8 折（2026-08-09 历史资料记录，当前有效性待核实）',
    paymentMethods: ['支付宝', '微信', 'USDT'],
    protocols: [],
    networkTypes: ['高速直连 / IPLC', '多线路自动分配'],
    regions: [],
    nodeCount: '待核实',
    deviceLimit: '待核实',
    proprietaryClient: null,
    thirdPartySubscription: null,
    clientNotes: '客户端形态与具体协议待核实',
    refundPolicy: '待核实',
    positioning: '多线路自动分配定位与限时月付 ¥15/72G 到极限 1000G 多周期对比',
    conflicts: ['未提供可比的逐地区测速数据与 AI/流媒体逐项实测，不能推断解锁支持'],
    vendorClaims: ['高速直连 / IPLC、多线路自动分配'],
    suitableUsers: ['关注限时月付 ¥15/72G 门槛及主流国内支付方式的用户（购买前需核实最新入口与解锁情况）'],
    unsuitableUsers: ['必须依赖明确 AI/流媒体逐项实测数据才做决策的用户'],
    sectionMarker: '\n边缘节点 EdgeNova\n',
    nextMarker: 'Firefly 萤火虫'
  }
];

function extractBlock(text, startStr, endStr) {
  const sIdx = text.indexOf(startStr);
  if (sIdx === -1) return '';
  const eIdx = endStr ? text.indexOf(endStr, sIdx + startStr.length) : -1;
  return eIdx === -1 ? text.slice(sIdx) : text.slice(sIdx, eIdx);
}

function parseBillingCycle(label) {
  if (/一次性/.test(label)) return { cycle: 'one_time', months: null, reset: '一次性总流量（不过期）' };
  if (/两年/.test(label)) return { cycle: 'biennial', months: 24, reset: '每月重置' };
  if (/三年/.test(label)) return { cycle: 'triennial', months: 36, reset: '每月重置' };
  if (/半年/.test(label)) return { cycle: 'semiannual', months: 6, reset: '每月重置' };
  if (/季/.test(label)) return { cycle: 'quarterly', months: 3, reset: '每月重置' };
  if (/1年|年付/.test(label)) return { cycle: 'annual', months: 12, reset: '每月重置' };
  if (/月付/.test(label)) return { cycle: 'monthly', months: 1, reset: '每月重置' };
  return { cycle: 'other', months: null, reset: '待核实' };
}

function parseQuotaGB(raw) {
  if (!raw || /遮挡|待核实|—/.test(raw)) return null;
  const clean = raw.replace(/截/g, '').trim();
  const tb = clean.match(/([\d.]+)\s*T/i);
  if (tb) return Math.round(parseFloat(tb[1]) * 1024 * 10) / 10;
  const gb = clean.match(/([\d.]+)\s*G/i);
  if (gb) return parseFloat(gb[1]);
  return null;
}

function parsePlansFromBlock(block, brandId) {
  const lines = block.split('\n');
  const plans = [];
  let inTable = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('套餐名称') || line.startsWith('套餐名\t')) {
      inTable = true;
      continue;
    }
    if (inTable) {
      if (!line || line.startsWith('测速') || line.startsWith('此表') || line.startsWith('现有资料')) {
        inTable = false;
        continue;
      }
      // Split by tab or 2+ spaces
      const cols = line.includes('\t') ? line.split('\t').map(c => c.trim()) : line.split(/\s{2,}/).map(c => c.trim());
      if (cols.length >= 4) {
        const [planName, billingLabel, priceRaw, quotaRaw, cycleRaw = ''] = cols;
        if (planName === '待补充') continue;
        const priceNum = parseFloat(priceRaw.replace(/[¥元,\s]/g, ''));
        if (Number.isNaN(priceNum)) continue;
        let { cycle, months, reset } = parseBillingCycle(billingLabel);
        let quotaGB = parseQuotaGB(quotaRaw);
        let note = '';
        // Special handling for 小明Cloud 365天 total quota!
        if (brandId === 'xiaoming' && /1年/.test(cycleRaw)) {
          reset = '1年总流量（不按月重置）';
          note = '注意：此为 365 天共享总流量，非每月重置';
        }
        if (/截/.test(quotaRaw)) {
          note = '原截图疑似截断/遮挡，流量数值待核实';
        }
        if (/遮挡/.test(quotaRaw)) {
          note = '原截图遮挡，流量待核实';
        }
        const monthlyEquivalent = months ? Math.round((priceNum / months) * 100) / 100 : null;
        let nominalCostPerGB = null;
        if (quotaGB && quotaGB > 0) {
          if (cycle === 'one_time' || reset.includes('1年总流量')) {
            nominalCostPerGB = Math.round((priceNum / quotaGB) * 1000) / 1000;
          } else if (months) {
            nominalCostPerGB = Math.round((priceNum / (quotaGB * months)) * 1000) / 1000;
          }
        }
        plans.push({
          planId: `${brandId}-${plans.length + 1}`,
          brandId,
          planName,
          currency: 'CNY',
          billingCycle: cycle,
          billingCycleLabel: billingLabel,
          billingMonths: months,
          totalPrice: priceNum,
          monthlyEquivalent,
          initialPrice: priceNum,
          renewalPrice: null,
          renewalNote: '待核实（以官网当期续费页为准）',
          trafficQuotaGB: quotaGB,
          trafficQuotaRaw: quotaRaw,
          trafficResetCycle: reset,
          trafficMultiplier: brandId === 'guangsu' && planName.includes('极速') ? '×1' : null,
          nominalCostPerGB,
          note,
          dataStatus: brandId === 'lingdong' || brandId === 'langwang' || brandId === 'edgenova' ? 'historical' : 'vendor',
          verifiedAt: '2026-11-27'
        });
      }
    }
  }
  return plans;
}

// Entry-only fallback plans for brands that only have summary entry pricing in source
const ENTRY_ONLY_PLANS = {
  dalaoyun: [{ planName: '入门年付档（摘要）', billingLabel: '年付（折算）', billingCycle: 'annual', billingMonths: 12, totalPrice: 67.2, monthlyEquivalent: 5.6, quotaGB: 60, note: '来源仅标注“年付约5.6元/月 60GB”，总价按 5.6×12 推算并标待核实', dataStatus: 'unverified' }],
  jilian: [{ planName: '标准月付档（摘要）', billingLabel: '月付', billingCycle: 'monthly', billingMonths: 1, totalPrice: 18, monthlyEquivalent: 18, quotaGB: 100, note: '资料明确标注 18元/月 100GB', dataStatus: 'vendor' }],
  guangnian: [{ planName: '标准月付档（摘要）', billingLabel: '月付', billingCycle: 'monthly', billingMonths: 1, totalPrice: 18, monthlyEquivalent: 18, quotaGB: 110, note: '资料明确标注 18元/月 110GB', dataStatus: 'vendor' }],
  kexin: [{ planName: '标准月付档（摘要）', billingLabel: '月付', billingCycle: 'monthly', billingMonths: 1, totalPrice: 25, monthlyEquivalent: 25, quotaGB: 150, note: '资料明确标注 25元/月 150GB', dataStatus: 'vendor' }],
  sujie: [{ planName: '标准月付档（摘要）', billingLabel: '月付', billingCycle: 'monthly', billingMonths: 1, totalPrice: 25, monthlyEquivalent: 25, quotaGB: 150, note: '资料明确标注 25元/月 150GB', dataStatus: 'vendor' }],
  shandianshu: [{ planName: '入门年付档（摘要）', billingLabel: '年付（折算）', billingCycle: 'annual', billingMonths: 12, totalPrice: 67.2, monthlyEquivalent: 5.6, quotaGB: 60, note: '来源仅标注“年付约5.6元/月 60GB”', dataStatus: 'unverified' }],
  yunjiexian: [{ planName: '入门年付档（摘要）', billingLabel: '年付（折算）', billingCycle: 'annual', billingMonths: 12, totalPrice: 67.2, monthlyEquivalent: 5.6, quotaGB: 60, note: '来源仅标注“年付约5.6元/月 60GB”', dataStatus: 'unverified' }],
  liulianyun: [{ planName: '入门年付档（摘要）', billingLabel: '年付（折算）', billingCycle: 'annual', billingMonths: 12, totalPrice: 67.2, monthlyEquivalent: 5.6, quotaGB: 60, note: '来源仅标注“年付约5.6元/月 60GB”', dataStatus: 'unverified' }],
  shenxing: [{ planName: '入门年付档（摘要）', billingLabel: '年付（折算）', billingCycle: 'annual', billingMonths: 12, totalPrice: 168, monthlyEquivalent: 14, quotaGB: 120, note: '来源仅标注“年付约14元/月 120GB”', dataStatus: 'unverified' }],
  huanqiuti: [{ planName: '入门年付档（摘要）', billingLabel: '年付（折算）', billingCycle: 'annual', billingMonths: 12, totalPrice: 67.2, monthlyEquivalent: 5.6, quotaGB: 60, note: '来源仅标注“年付约5.6元/月 60GB”', dataStatus: 'unverified' }],
  tiziyun: [{ planName: '入门年付档（摘要）', billingLabel: '年付（折算）', billingCycle: 'annual', billingMonths: 12, totalPrice: 88.8, monthlyEquivalent: 7.4, quotaGB: 60, note: '来源仅标注“年付约7.4元/月 60GB”', dataStatus: 'unverified' }],
  yuzhou: [{ planName: '历史年付起价（流量未知）', billingLabel: '年付', billingCycle: 'annual', billingMonths: 12, totalPrice: 96, monthlyEquivalent: 8, quotaGB: null, note: '历史起步价 ¥96/年，月流量未能从当前资料确定', dataStatus: 'historical' }]
};

function parseTextSpeed(block) {
  const match = block.match(/测速（2026-10-19[^\n]*）\n节点\s+延迟\s+下载\n([\s\S]*?)(?:\n\n|流媒体)/);
  if (!match) return [];
  const rows = [];
  for (const line of match[1].split('\n')) {
    const t = line.trim();
    if (!t || t.includes('暂无') || t.includes('—')) continue;
    const parts = t.split(/\s+/);
    if (parts.length >= 3) {
      const region = parts[0];
      const latencyMs = parseInt(parts[1].replace(/ms/i, ''), 10);
      const downloadMbps = parseFloat(parts[2].replace(/Mbps/i, ''));
      if (!Number.isNaN(latencyMs) && !Number.isNaN(downloadMbps)) {
        rows.push({ region, latencyMs, downloadMbps });
      }
    }
  }
  return rows;
}

function parseAvailability(block, brandId) {
  const services = ['ChatGPT', 'Claude', 'Gemini', 'Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify'];
  const result = {};
  for (const s of services) result[s] = { status: 'unverified', note: '待核实' };

  const m = block.match(/流媒体\s*&\s*AI\s*解锁\n([\s\S]*?)(?:\n介绍说明|\n---|$)/);
  if (m) {
    const lines = m[1].split('\n');
    for (const line of lines) {
      if (line.includes('视节点而定：')) {
        for (const s of services) {
          if (line.includes(s)) result[s] = { status: 'node_dependent', note: '视节点而定（厂商/历史资料）' };
        }
      } else if (line.includes('支持：') && !line.includes('待核实')) {
        for (const s of services) {
          if (line.includes(s)) result[s] = { status: 'vendor_supported', note: '品牌/资料标注支持（实际受 IP 与地区影响）' };
        }
      }
    }
  }
  // Overrides for explicit special notes
  if (brandId === 'kexin') {
    for (const s of services) result[s] = { status: 'unverified', note: '品牌方明确声明当前缺乏统一实测数据' };
  } else if (brandId === 'sujie') {
    for (const s of ['ChatGPT', 'Claude', 'Gemini']) result[s] = { status: 'vendor_supported', note: '品牌资料强调 AI 场景，但不承诺永久稳定支持' };
  } else if (brandId === 'lingdong') {
    result['ChatGPT'] = { status: 'measured_supported', note: '2026-07-20/21 实测 OpenAI 各地区基本全解锁' };
    result['TikTok'] = { status: 'measured_limited', note: '2026-07-20/21 实测 TikTok 多失败' };
    result['YouTube'] = { status: 'measured_limited', note: '实测新加坡/台湾部分节点送中' };
    result['Netflix'] = { status: 'measured_limited', note: '实测台湾落地识别偏欧（ES）' };
    result['Disney+'] = { status: 'measured_limited', note: '实测台湾落地识别偏欧（ES）' };
  }
  return result;
}

const manifestByBrand = new Map();
for (const a of manifest.assets) {
  manifestByBrand.set(a.brand.replace(/\s+/g, ''), a);
}

const allBrands = [];
const allPlans = [];
const allTests = [];
const allAvailability = [];
const allAffiliateLinks = [];
const allCompatibility = [];

for (const spec of BRAND_SPECS) {
  const block = extractBlock(listRaw, spec.sectionMarker, spec.nextMarker);
  let plans = parsePlansFromBlock(block, spec.brandId);
  if (plans.length === 0 && ENTRY_ONLY_PLANS[spec.brandId]) {
    plans = ENTRY_ONLY_PLANS[spec.brandId].map((p, idx) => ({
      planId: `${spec.brandId}-${idx + 1}`,
      brandId: spec.brandId,
      planName: p.planName,
      currency: 'CNY',
      billingCycle: p.billingCycle,
      billingCycleLabel: p.billingLabel,
      billingMonths: p.billingMonths,
      totalPrice: p.totalPrice,
      monthlyEquivalent: p.monthlyEquivalent,
      initialPrice: p.totalPrice,
      renewalPrice: null,
      renewalNote: '待核实',
      trafficQuotaGB: p.quotaGB,
      trafficQuotaRaw: p.quotaGB ? `${p.quotaGB}GB` : '未知',
      trafficResetCycle: p.quotaGB ? '每月重置（摘要口径）' : '待核实',
      trafficMultiplier: null,
      nominalCostPerGB: p.quotaGB ? Math.round((p.totalPrice / (p.quotaGB * (p.billingMonths || 1))) * 1000) / 1000 : null,
      note: p.note,
      dataStatus: p.dataStatus,
      verifiedAt: '2026-11-27'
    }));
  }
  allPlans.push(...plans);

  const monthlyPlans = plans.filter(p => p.billingCycle === 'monthly');
  const annualPlans = plans.filter(p => p.billingCycle === 'annual');
  const minMonthly = monthlyPlans.length ? Math.min(...monthlyPlans.map(p => p.totalPrice)) : null;
  const minMonthlyEq = plans.filter(p => p.monthlyEquivalent !== null).length
    ? Math.min(...plans.filter(p => p.monthlyEquivalent !== null).map(p => p.monthlyEquivalent))
    : null;
  const hasUnlimitedPack = plans.some(p => p.billingCycle === 'one_time');

  const manifestEntry = manifestByBrand.get(spec.brandName.replace(/\s+/g, '')) || manifestByBrand.get(spec.brandName.split(' ')[0]);
  const textSpeed = parseTextSpeed(block);

  if (manifestEntry) {
    allTests.push({
      recordId: `test-0811-${spec.brandId}`,
      brandId: spec.brandId,
      brandName: spec.brandName,
      batch: '2026-08-11 实测资料包 V2',
      testedAt: manifestEntry.testedAt,
      timezone: 'Asia/Shanghai',
      backend: manifestEntry.toolFamily.includes('miaosu') ? '珠海联通 9Gbps / 32线程' : '珠海联通 5Gbps / 32线程',
      protocolDisplayed: manifestEntry.protocolDisplayed,
      toolFamily: manifestEntry.toolFamily,
      evidenceImage: `/reports/speedtest-2026-08-11/${manifestEntry.file}`,
      dataStatus: 'measured',
      dateConfidence: manifestEntry.dateConfidence,
      limitations: manifest.commonLimitations,
      notes: manifestEntry.reviewNote || '保留全部原始节点（含0B或异常高延迟节点），仅代表该时间点单次快照'
    });
  }
  if (spec.brandId === 'guangsu') {
    allTests.push({
      recordId: 'test-0819-guangsu-miaoko',
      brandId: 'guangsu',
      brandName: '光速云',
      batch: '2026-08-19 光速云 MiaoKo 专项测试归档',
      testedAt: '2026-08-19',
      timezone: 'Asia/Shanghai',
      backend: '长沙电信 2Gbps / 广西移动 2Gbps / 河北联通 2Gbps (62节点) + 珠海联通 9Gbps (70节点)',
      protocolDisplayed: 'Shadowsocks / VLESS / AnyTLS',
      toolFamily: 'MiaoKo 自定义测试 (主端 4.3.3)',
      evidenceImages: [
        '/reports/guangsu-2026-08-19/photo_2026-08-19_12-13-01.jpg',
        '/reports/guangsu-2026-08-19/photo_2026-08-19_12-13-50.jpg',
        '/reports/guangsu-2026-08-19/photo_2026-08-19_12-13-58.jpg',
        '/reports/guangsu-2026-08-19/photo_2026-08-19_12-18-40.jpg',
        '/reports/guangsu-2026-08-19/photo_2026-08-19_12-20-10.jpg'
      ],
      dataStatus: 'measured',
      limitations: ['三网测试为 6 线程普通测速，70 节点流媒体/速度测试为单线程，不同测试条件不可直接等同'],
      notes: '显示香港专线01~20及新加坡/日本/台湾/美国/欧亚节点实际解锁情况，其中香港专线 OpenAI 标注“仅APP(HK)”、Gemini 部分区域失败'
    });
  }
  if (textSpeed.length > 0) {
    allTests.push({
      recordId: `test-1019-${spec.brandId}`,
      brandId: spec.brandId,
      brandName: spec.brandName,
      batch: '2026-10-19 文本测速记录（非晚高峰）',
      testedAt: '2026-10-19',
      timezone: 'Asia/Shanghai',
      backend: '未标注运营商与测速工具',
      metrics: textSpeed,
      dataStatus: spec.brandId === 'guangsu' || spec.brandId === 'xiaoming' ? 'conflict' : 'historical',
      limitations: [
        '非晚高峰单次记录，缺少运营商、基准带宽与原始截图',
        ...(spec.brandId === 'guangsu' || spec.brandId === 'xiaoming'
          ? ['警告：光速云与小明Cloud 此组 5 项数值完全相同，疑似复制串行，严禁参与独立排名']
          : [])
      ]
    });
  }

  const avail = parseAvailability(block, spec.brandId);
  allAvailability.push({
    brandId: spec.brandId,
    brandName: spec.brandName,
    services: avail,
    updatedAt: '2026-11-27'
  });

  const logoPath = spec.logoFile && logoFiles.has(spec.logoFile) ? `/logos/${spec.logoFile}` : null;

  allAffiliateLinks.push({
    brandId: spec.brandId,
    brandName: spec.brandName,
    productType: 'airport',
    affiliateUrl: spec.affiliateUrl,
    couponCode: spec.couponCode,
    couponRestrictions: spec.couponRestrictions,
    isPrimary: Boolean(spec.isPrimary),
    isHistoricalEntry: spec.order >= 30,
    formatWarning: spec.brandId === 'yunjiexian' || spec.brandId === 'huanqiuti' || spec.brandId === 'liulianyun'
      ? '链接结构与标准 /#/?code= 存在细微差异，打开前请确认可正常跳转'
      : null,
    disclosure: '本站部分链接包含推广关系，通过相关链接注册或购买，本站可能获得佣金，不影响用户支付价格。',
    verifiedAt: '2026-11-27'
  });

  const thirdPartyOk = spec.thirdPartySubscription === true;
  const propOnly = spec.proprietaryClient === true && spec.thirdPartySubscription === false;
  allCompatibility.push({
    brandId: spec.brandId,
    brandName: spec.brandName,
    proprietaryClient: spec.proprietaryClient,
    thirdPartySubscription: spec.thirdPartySubscription,
    clients: {
      'clash-verge-rev': thirdPartyOk ? 'supported' : propOnly ? 'unsupported' : 'unverified',
      'v2rayn': thirdPartyOk ? 'supported' : propOnly ? 'unsupported' : 'unverified',
      'flclash': thirdPartyOk ? 'supported' : propOnly ? 'unsupported' : 'unverified',
      'shadowrocket': thirdPartyOk ? 'supported' : propOnly ? 'unsupported' : 'unverified',
      'stash': thirdPartyOk ? 'supported' : propOnly ? 'unsupported' : 'unverified',
      'openclash': thirdPartyOk ? 'supported' : propOnly ? 'unsupported' : 'unverified',
      'hiddify': thirdPartyOk ? 'partial_or_supported' : propOnly ? 'unsupported' : 'unverified'
    },
    notes: spec.clientNotes,
    dataStatus: spec.thirdPartySubscription === null ? 'unverified' : 'vendor'
  });

  allBrands.push({
    brandId: spec.brandId,
    commercialOrder: spec.order,
    isPrimary: Boolean(spec.isPrimary),
    productType: 'airport',
    brandName: spec.brandName,
    aliases: spec.aliases,
    slug: spec.slug,
    accentColor: spec.accentColor,
    logo: logoPath,
    officialWebsite: null,
    affiliateUrl: spec.affiliateUrl,
    couponCode: spec.couponCode,
    couponRestrictions: spec.couponRestrictions,
    foundedYear: spec.foundedYear,
    serviceStatus: spec.order >= 30 ? 'historical_record_check_required' : 'vendor_active_unverified',
    positioning: spec.positioning,
    paymentMethods: spec.paymentMethods,
    protocols: spec.protocols,
    networkTypes: spec.networkTypes,
    regions: spec.regions,
    nodeCount: spec.nodeCount,
    deviceLimit: spec.deviceLimit,
    proprietaryClient: spec.proprietaryClient,
    thirdPartySubscription: spec.thirdPartySubscription,
    clientNotes: spec.clientNotes,
    refundPolicy: spec.refundPolicy,
    minMonthlyPrice: minMonthly,
    minMonthlyEquivalent: minMonthlyEq,
    hasUnlimitedPack,
    planCount: plans.length,
    hasMeasuredScreenshot: Boolean(manifestEntry) || spec.brandId === 'guangsu',
    hasTextSpeed: textSpeed.length > 0,
    conflicts: spec.conflicts,
    vendorClaims: spec.vendorClaims,
    suitableUsers: spec.suitableUsers,
    unsuitableUsers: spec.unsuitableUsers,
    sources: [
      'src-airport-list',
      ...(spec.brandId === 'guangsu' ? ['src-gsy-info', 'src-gsy-miaoko'] : []),
      ...(manifestEntry ? ['src-speedtest-zip'] : [])
    ],
    verifiedAt: '2026-11-27',
    updatedAt: '2026-11-27'
  });
}

// Add 11 VPN brands to affiliate registry (as null)
for (const v of vpnData.items) {
  allAffiliateLinks.push({
    brandId: v.brandId,
    brandName: v.brandName,
    productType: 'traditional_vpn',
    affiliateUrl: null,
    couponCode: null,
    couponRestrictions: '本站暂未建立商业联盟合作，仅保留官网知识档案与中立对比',
    isPrimary: false,
    isHistoricalEntry: false,
    formatWarning: null,
    disclosure: '无推广合作关系；外链直达品牌官方网站。',
    verifiedAt: '2026-11-27'
  });
}

// Build curated comparison pairs (no reverse duplicates!)
const comparisonPairs = [
  // Guangsu comparisons (10+)
  { id: 'guangsu-vs-feimao', a: 'guangsu', b: 'feimao', type: 'airport', kw: '光速云与飞猫云哪个好', url: '/compare/airports/guangsu-vs-feimao/' },
  { id: 'guangsu-vs-muguang', a: 'guangsu', b: 'muguang', type: 'airport', kw: '光速云与暮光加速区别', url: '/compare/airports/guangsu-vs-muguang/' },
  { id: 'guangsu-vs-xingdaomeng', a: 'guangsu', b: 'xingdaomeng', type: 'airport', kw: '光速云与星岛梦对比', url: '/compare/airports/guangsu-vs-xingdaomeng/' },
  { id: 'guangsu-vs-ermao', a: 'guangsu', b: 'ermao', type: 'airport', kw: '光速云与二猫云对比', url: '/compare/airports/guangsu-vs-ermao/' },
  { id: 'guangsu-vs-weifeng', a: 'guangsu', b: 'weifeng', type: 'airport', kw: '光速云与微风网络对比', url: '/compare/airports/guangsu-vs-weifeng/' },
  { id: 'guangsu-vs-xiaoming', a: 'guangsu', b: 'xiaoming', type: 'airport', kw: '光速云与小明Cloud对比', url: '/compare/airports/guangsu-vs-xiaoming/' },
  { id: 'guangsu-vs-weitu', a: 'guangsu', b: 'weitu', type: 'airport', kw: '光速云与唯兔云对比', url: '/compare/airports/guangsu-vs-weitu/' },
  { id: 'guangsu-vs-firefly', a: 'guangsu', b: 'firefly', type: 'airport', kw: '光速云与Firefly对比', url: '/compare/airports/guangsu-vs-firefly/' },
  { id: 'guangsu-vs-wuyou', a: 'guangsu', b: 'wuyou', type: 'airport', kw: '光速云与无忧链接对比', url: '/compare/airports/guangsu-vs-wuyou/' },
  { id: 'guangsu-vs-tiziyun', a: 'guangsu', b: 'tiziyun', type: 'airport', kw: '光速云与梯子云对比', url: '/compare/airports/guangsu-vs-tiziyun/' },
  // Key airport peer pairs
  { id: 'feimao-vs-firefly', a: 'feimao', b: 'firefly', type: 'airport', kw: '飞猫云与Firefly对比', url: '/compare/airports/feimao-vs-firefly/' },
  { id: 'ermao-vs-xingdaomeng', a: 'ermao', b: 'xingdaomeng', type: 'airport', kw: '二猫云与星岛梦对比', url: '/compare/airports/ermao-vs-xingdaomeng/' },
  { id: 'weifeng-vs-wuyou', a: 'weifeng', b: 'wuyou', type: 'airport', kw: '微风网络与无忧链接对比', url: '/compare/airports/weifeng-vs-wuyou/' },
  { id: 'jilian-vs-guangnian', a: 'jilian', b: 'guangnian', type: 'airport', kw: '极连云与光年梯对比', url: '/compare/airports/jilian-vs-guangnian/' },
  { id: 'kexin-vs-sujie', a: 'kexin', b: 'sujie', type: 'airport', kw: '可信云与速界对比', url: '/compare/airports/kexin-vs-sujie/' },
  { id: 'lingmao-vs-feimao', a: 'lingmao', b: 'feimao', type: 'airport', kw: '灵猫网络与飞猫云对比', url: '/compare/airports/lingmao-vs-feimao/' },
  { id: 'dalaoyun-vs-shandianshu', a: 'dalaoyun', b: 'shandianshu', type: 'airport', kw: '大佬云与闪电鼠对比', url: '/compare/airports/dalaoyun-vs-shandianshu/' },
  { id: 'yunjiexian-vs-huanqiuti', a: 'yunjiexian', b: 'huanqiuti', type: 'airport', kw: '云界线与环球梯对比', url: '/compare/airports/yunjiexian-vs-huanqiuti/' },
  // VPN comparisons
  { id: 'nordvpn-vs-expressvpn', a: 'nordvpn', b: 'expressvpn', type: 'vpn', kw: 'NordVPN vs ExpressVPN', url: '/compare/vpn/nordvpn-vs-expressvpn/' },
  { id: 'nordvpn-vs-surfshark', a: 'nordvpn', b: 'surfshark', type: 'vpn', kw: 'NordVPN vs Surfshark', url: '/compare/vpn/nordvpn-vs-surfshark/' },
  { id: 'expressvpn-vs-surfshark', a: 'expressvpn', b: 'surfshark', type: 'vpn', kw: 'ExpressVPN vs Surfshark', url: '/compare/vpn/expressvpn-vs-surfshark/' },
  { id: 'proton-vpn-vs-mullvad', a: 'proton-vpn', b: 'mullvad', type: 'vpn', kw: 'Proton VPN vs Mullvad', url: '/compare/vpn/proton-vpn-vs-mullvad/' },
  { id: 'proton-vpn-vs-windscribe', a: 'proton-vpn', b: 'windscribe', type: 'vpn', kw: 'Proton VPN vs Windscribe', url: '/compare/vpn/proton-vpn-vs-windscribe/' },
  { id: 'purevpn-vs-surfshark', a: 'purevpn', b: 'surfshark', type: 'vpn', kw: 'PureVPN vs Surfshark', url: '/compare/vpn/purevpn-vs-surfshark/' },
  // Client & Network & Cross-category comparisons
  { id: 'clash-verge-rev-vs-flclash', a: 'clash-verge-rev', b: 'flclash', type: 'client', kw: 'Clash Verge Rev 与 FlClash 对比', url: '/compare/clients/clash-verge-rev-vs-flclash/' },
  { id: 'clash-verge-rev-vs-v2rayn', a: 'clash-verge-rev', b: 'v2rayn', type: 'client', kw: 'Clash Verge Rev 与 v2rayN 区别', url: '/compare/clients/clash-verge-rev-vs-v2rayn/' },
  { id: 'shadowrocket-vs-stash', a: 'shadowrocket', b: 'stash', type: 'client', kw: 'Shadowrocket 与 Stash 比较', url: '/compare/clients/shadowrocket-vs-stash/' },
  { id: 'mihomo-vs-sing-box', a: 'mihomo', b: 'sing-box', type: 'client', kw: 'Mihomo 与 sing-box 对比', url: '/compare/clients/mihomo-vs-sing-box/' },
  { id: 'openclash-vs-passwall2', a: 'openclash', b: 'passwall2', type: 'client', kw: 'OpenClash 与 PassWall2 比较', url: '/compare/clients/openclash-vs-passwall2/' },
  { id: 'vpn-vs-airport', a: 'traditional_vpn', b: 'airport', type: 'cross', kw: 'VPN与机场有什么区别', url: '/compare/vpn-vs-airport/' },
  { id: 'iepl-vs-iplc', a: 'iepl', b: 'iplc', type: 'network', kw: 'IEPL与IPLC区别', url: '/compare/network/iepl-vs-iplc/' }
].map(item => ({
  comparisonId: item.id,
  productA: item.a,
  productB: item.b,
  productType: item.type,
  targetKeyword: item.kw,
  searchIntent: 'commercial_investigation',
  comparisonDimensions: ['价格与周期', '协议与线路', '设备与客户端', '性能与证据', '适用场景与限制'],
  targetUrl: item.url,
  canonicalUrl: `https://vpnbijiao.biz${item.url}`,
  evidenceCoverage: item.type === 'vpn' ? 'official_docs_verified_china_not_tested' : 'vendor_plus_batch_evidence',
  dataStatus: 'verified',
  contentStatus: 'published',
  updatedAt: '2026-11-27'
}));

// Keyword database (searchVolume = null to avoid fabricated numbers)
const keywordDb = [
  { keyword: 'VPN比较', variants: ['VPN对比', 'VPN哪个好', '2026 VPN比较'], primaryKeyword: 'VPN比较', secondaryKeywords: ['VPN对比', 'VPN推荐对比'], entityA: null, entityB: null, entityType: 'hub', comparisonDimension: '综合比较', searchIntent: 'commercial_investigation', decisionStage: 'consideration', userScenario: '综合选型', topicCluster: 'vpn', targetUrl: '/vpn/', canonicalUrl: 'https://vpnbijiao.biz/vpn/', searchVolume: null, impressions: null, clicks: null, ctr: null, averagePosition: null, conversionEvents: 0, source: 'editorial-taxonomy', collectedAt: '2026-11-27', priority: 'P0', contentStatus: 'published', updatedAt: '2026-11-27' },
  { keyword: '免费VPN对比', variants: ['免费VPN', '免费与付费VPN区别'], primaryKeyword: '免费VPN对比', secondaryKeywords: ['免费VPN风险', 'Proton VPN免费版'], entityA: 'proton-vpn', entityB: 'windscribe', entityType: 'vpn', comparisonDimension: '价格与安全', searchIntent: 'commercial_investigation', decisionStage: 'awareness', userScenario: '零预算试水', topicCluster: 'vpn', targetUrl: '/vpn/free-vs-paid/', canonicalUrl: 'https://vpnbijiao.biz/vpn/free-vs-paid/', searchVolume: null, impressions: null, clicks: null, ctr: null, averagePosition: null, conversionEvents: 0, source: 'editorial-taxonomy', collectedAt: '2026-11-27', priority: 'P0', contentStatus: 'published', updatedAt: '2026-11-27' },
  { keyword: '手机VPN比较', variants: ['Android VPN对比', 'iPhone VPN比较'], primaryKeyword: '手机VPN比较', secondaryKeywords: ['安卓VPN对比', 'iOS代理客户端'], entityA: null, entityB: null, entityType: 'device', comparisonDimension: '移动端兼容性', searchIntent: 'commercial_investigation', decisionStage: 'consideration', userScenario: '移动设备', topicCluster: 'vpn', targetUrl: '/vpn/mobile/', canonicalUrl: 'https://vpnbijiao.biz/vpn/mobile/', searchVolume: null, impressions: null, clicks: null, ctr: null, averagePosition: null, conversionEvents: 0, source: 'editorial-taxonomy', collectedAt: '2026-11-27', priority: 'P0', contentStatus: 'published', updatedAt: '2026-11-27' },
  { keyword: 'VPN与机场区别', variants: ['VPN与机场有什么区别', 'VPN和代理的区别'], primaryKeyword: 'VPN与机场区别', secondaryKeywords: ['VPN与加速器区别', '专属客户端与通用订阅'], entityA: 'traditional_vpn', entityB: 'airport', entityType: 'cross', comparisonDimension: '技术路线与用途', searchIntent: 'informational', decisionStage: 'awareness', userScenario: '概念厘清', topicCluster: 'compare', targetUrl: '/compare/vpn-vs-airport/', canonicalUrl: 'https://vpnbijiao.biz/compare/vpn-vs-airport/', searchVolume: null, impressions: null, clicks: null, ctr: null, averagePosition: null, conversionEvents: 0, source: 'editorial-taxonomy', collectedAt: '2026-11-27', priority: 'P0', contentStatus: 'published', updatedAt: '2026-11-27' },
  { keyword: 'VPN价格比较', variants: ['VPN续费价格', '每GB流量成本', '机场套餐比较'], primaryKeyword: 'VPN价格比较', secondaryKeywords: ['VPN续费陷阱', '便宜机场对比'], entityA: null, entityB: null, entityType: 'pricing', comparisonDimension: '长期成本', searchIntent: 'commercial_investigation', decisionStage: 'decision', userScenario: '预算规划', topicCluster: 'pricing', targetUrl: '/pricing/', canonicalUrl: 'https://vpnbijiao.biz/pricing/', searchVolume: null, impressions: null, clicks: null, ctr: null, averagePosition: null, conversionEvents: 0, source: 'editorial-taxonomy', collectedAt: '2026-11-27', priority: 'P0', contentStatus: 'published', updatedAt: '2026-11-27' },
  ...allBrands.map(b => ({
    keyword: `${b.brandName}评测`,
    variants: [`${b.brandName}怎么样`, `${b.brandName}价格`, `${b.brandName}官网`],
    primaryKeyword: `${b.brandName}评测`,
    secondaryKeywords: [`${b.brandName}套餐`, `${b.brandName}优惠码`],
    entityA: b.brandId,
    entityB: null,
    entityType: 'airport',
    comparisonDimension: '品牌全维评测',
    searchIntent: 'commercial_investigation',
    decisionStage: 'decision',
    userScenario: '单品牌核查',
    topicCluster: 'brands',
    targetUrl: `/brands/${b.slug}/`,
    canonicalUrl: `https://vpnbijiao.biz/brands/${b.slug}/`,
    searchVolume: null,
    impressions: null,
    clicks: null,
    ctr: null,
    averagePosition: null,
    conversionEvents: 0,
    source: 'brand-database',
    collectedAt: '2026-11-27',
    priority: b.isPrimary ? 'P0' : 'P1',
    contentStatus: 'published',
    updatedAt: '2026-11-27'
  })),
  ...comparisonPairs.map(cp => ({
    keyword: cp.targetKeyword,
    variants: [cp.targetKeyword.replace('与', '和'), cp.targetKeyword.replace('对比', '区别')],
    primaryKeyword: cp.targetKeyword,
    secondaryKeywords: cp.comparisonDimensions,
    entityA: cp.productA,
    entityB: cp.productB,
    entityType: cp.productType,
    comparisonDimension: '双品牌横向比较',
    searchIntent: cp.searchIntent,
    decisionStage: 'decision',
    userScenario: '二选一决策',
    topicCluster: 'compare',
    targetUrl: cp.targetUrl,
    canonicalUrl: cp.canonicalUrl,
    searchVolume: null,
    impressions: null,
    clicks: null,
    ctr: null,
    averagePosition: null,
    conversionEvents: 0,
    source: 'comparison-pairs',
    collectedAt: '2026-11-27',
    priority: 'P1',
    contentStatus: 'published',
    updatedAt: '2026-11-27'
  }))
];

// GEO Questions & Entities
const geoQuestions = [
  { id: 'gq-1', question: 'VPN 和代理机场到底有什么区别？', targetUrl: '/compare/vpn-vs-airport/', answerSummary: '传统 VPN（如 NordVPN、Proton VPN）采用 WireGuard/OpenVPN 加密全局隧道并主打隐私司法管辖与无日志审计；代理机场（如光速云、星岛梦）基于 VLESS/Trojan/Shadowsocks 与中转/IEPL 专线按月流量计费，侧重中国内地跨境连接效率与流媒体/AI 分流。', dataStatus: 'verified' },
  { id: 'gq-2', question: '光速云 99 元一年的轻量版套餐究竟是每月 59GB 还是 69GB？', targetUrl: '/brands/guangsu/', answerSummary: '本站审计发现《主推光速云品牌信息.txt》第 8 行摘要写“59GB”，而第 26 行及清单套餐表写“69GB/月”。该字段已标记为 conflict，折算月成本为 ¥8.25/月（¥99÷12），建议下单前以光速云结账页实时显示为准。', dataStatus: 'conflict' },
  { id: 'gq-3', question: '为什么小明Cloud 的 365 天 600G/2000G 套餐不能按每月 600G 计算？', targetUrl: '/brands/xiaoming/', answerSummary: '小明Cloud 的“365天-600G (¥20)”与“365天-2000G (¥40)”属于一年周期共享总流量包，耗尽即止而非每月 1 号重置，其名义单位成本分别为 ¥0.033/GB 与 ¥0.020/GB。', dataStatus: 'verified' },
  { id: 'gq-4', question: '哪些机场不能使用 Clash Verge Rev 或 Shadowrocket？', targetUrl: '/tools/compatibility/', answerSummary: '根据现有品牌资料，飞猫云、隐形人、Firefly（2026-10起）、灵猫网络（2026-10起）、SOGO云、闪跃、全球云、无忧链接（2026-10起）采用专属客户端模式且不提供通用订阅链接；光速云、梯子云、速界等则同时支持自研客户端与第三方订阅导入。', dataStatus: 'vendor' },
  { id: 'gq-5', question: 'Proton VPN 和 Mullvad 在续费价格与隐私审计上有什么核心区别？', targetUrl: '/compare/vpn/proton-vpn-vs-mullvad/', answerSummary: 'Mullvad 采用极简 €5/月统一定价无续费涨价套路且无需邮箱注册，但不以流媒体解锁为目标；Proton VPN 位于瑞士、客户端开源并有免费不限流量基础层，付费版两年约 $2.99/月且续费价格上升。', dataStatus: 'verified' },
  { id: 'gq-6', question: 'NekoBox for Android 和 Nikki 安装前有哪些必须注意的风险？', targetUrl: '/clients/', answerSummary: 'NekoBox 官方仓库明确提示维护资源有限且警告切勿使用被第三方控制的 Google Play 同名版本；OpenWrt 路由插件 Nikki 硬性要求系统版本为 OpenWrt 24.10 及以上。', dataStatus: 'verified' }
];

const entities = [
  ...allBrands.map(b => ({ entityId: b.brandId, type: 'airport', name: b.brandName, slug: `/brands/${b.slug}/`, status: b.serviceStatus })),
  ...vpnData.items.map(v => ({ entityId: v.brandId, type: 'traditional_vpn', name: v.brandName, slug: `/vpn/reviews/${v.slug}/`, status: v.serviceStatus })),
  ...clientsData.items.map(c => ({ entityId: c.clientId, type: 'proxy_client', name: c.name, slug: `/clients/${c.slug}/`, status: c.maintenanceStatus }))
];

const entityRelations = [
  ...comparisonPairs.map(cp => ({ from: cp.productA, relation: 'compared_with', to: cp.productB, url: cp.targetUrl })),
  ...allBrands.filter(b => b.thirdPartySubscription === true).map(b => ({ from: b.brandId, relation: 'supports_client', to: 'clash-verge-rev', url: `/brands/${b.slug}/` }))
];

const out = {
  'brands.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', total: allBrands.length, items: allBrands },
  'pricing.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', totalPlans: allPlans.length, items: allPlans },
  'price-history.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', snapshots: [{ date: '2026-08-09', note: '历史补录：灵动云、浪网、边缘节点、Firefly 萤火虫' }, { date: '2026-11-27', note: '全站初始基线入库（32家机场 + 11家VPN）' }] },
  'compatibility.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', items: allCompatibility },
  'test-records.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', items: allTests },
  'availability-records.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', items: allAvailability },
  'affiliate-links.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', items: allAffiliateLinks },
  'comparison-pairs.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', total: comparisonPairs.length, items: comparisonPairs },
  'keyword-database.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', total: keywordDb.length, items: keywordDb },
  'geo-questions.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', items: geoQuestions },
  'entities.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', total: entities.length, items: entities },
  'entity-relations.json': { schemaVersion: '1.0', updatedAt: '2026-11-27', total: entityRelations.length, items: entityRelations }
};

for (const [filename, content] of Object.entries(out)) {
  fs.writeFileSync(path.join(ROOT, 'data', filename), JSON.stringify(content, null, 2), 'utf8');
}

console.log(`Generated JSON DBs:
  brands: ${allBrands.length}
  plans: ${allPlans.length}
  tests: ${allTests.length}
  comparisons: ${comparisonPairs.length}
  keywords: ${keywordDb.length}
  entities: ${entities.length}
`);
