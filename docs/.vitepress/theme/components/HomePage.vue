<script setup lang="ts">
import { ref, computed } from 'vue';
import brandsData from '@data/brands.json';
import vpnData from '@data/vpn-products.json';
import clientsData from '@data/clients.json';
import SearchPanel from './SearchPanel.vue';
import ObservatoryReport from './ObservatoryReport.vue';
import AffiliateCTA from './AffiliateCTA.vue';
import StatusBadge from './StatusBadge.vue';

const quickA = ref('guangsu');
const quickB = ref('feimao');
const quickVpnA = ref('nordvpn');
const quickVpnB = ref('expressvpn');
const budgetQuick = ref<'all' | 'lt10' | '10-25' | 'unlimited'>('all');

const guangsu = computed(() => brandsData.items.find((b) => b.brandId === 'guangsu')!);

const filteredAirportsPreview = computed(() => {
  return brandsData.items.filter((b) => {
    if (budgetQuick.value === 'lt10') return (b.minMonthlyEquivalent ?? 999) <= 10;
    if (budgetQuick.value === '10-25') return (b.minMonthlyPrice ?? 999) >= 10 && (b.minMonthlyPrice ?? 999) <= 25;
    if (budgetQuick.value === 'unlimited') return b.hasUnlimitedPack;
    return true;
  }).slice(0, 12);
});

const heroMetricsPreview = computed(() => {
  const a = brandsData.items.find((b) => b.brandId === quickA.value) || brandsData.items[0];
  const b = brandsData.items.find((x) => x.brandId === quickB.value) || brandsData.items[2];
  return { a, b };
});

const topicNineGrid = [
  { title: 'VPN 比较', desc: '11 款传统 VPN 与 32 家机场多维参数对照', href: '/compare/' },
  { title: 'VPN 推荐', desc: '按设备、预算与隐私需求独立决策', href: '/vpn/' },
  { title: '免费 VPN', desc: 'Proton VPN / Windscribe 免费额度与风险', href: '/vpn/free-vs-paid/' },
  { title: '手机 VPN', desc: 'Android 与 iPhone/iPad 客户端及套餐选择', href: '/vpn/mobile/' },
  { title: '价格比较', desc: '首购价、续费涨价与每 GB 真实流量成本', href: '/pricing/' },
  { title: '机场对比', desc: '32 家机场品牌档案与同价位横向评测', href: '/brands/' },
  { title: '线路比较', desc: 'IEPL、IPLC、BGP 中转与原生 IP 技术解析', href: '/network/' },
  { title: '客户端比较', desc: 'Clash Verge Rev、FlClash、Shadowrocket 对比', href: '/clients/' },
  { title: '安全与隐私', desc: '无日志审计、司法管辖区与跑路避坑', href: '/risk/' }
];
</script>

<template>
  <div class="vb-home-wrap">
    <!-- 2 & 3. Hero: Left Value Prop + Right Multi-Product Parameter Preview -->
    <section class="vb-hero">
      <div class="vb-hero-left">
        <div class="vb-hero-kicker">
          <img src="/images/site-avatar.webp" alt="VPN比较头像" width="24" height="24" class="vb-hero-avatar" />
          <span>VPN Compare · vpnbijiao.biz 数据库驱动决策平台</span>
        </div>
        <h1>VPN 比较与网络服务选购指南</h1>
        <p class="vb-hero-slogan">比较之后，再做选择。</p>
        <p class="vb-hero-sub">
          同一标准，多维比较，让网络服务选择更简单。聚合 11 款主流传统 VPN 档案、32 家代理机场与 24 款跨平台客户端，区分实测、厂商声明与数据冲突，拒绝盲目排行榜。
        </p>
        <div class="vb-hero-actions">
          <a href="/compare/" class="vb-btn vb-btn--primary">进入多产品交互比较中心</a>
          <a href="/tools/" class="vb-btn vb-btn--secondary">12 项成本与兼容性计算工具</a>
          <a href="/brands/guangsu/" class="vb-btn vb-btn--teal">查看主推：光速云档案</a>
        </div>
        <div class="vb-hero-search">
          <SearchPanel />
        </div>
      </div>

      <div class="vb-hero-right vb-card">
        <div class="vb-hr-head">
          <strong>实时双品牌参数对比预览</strong>
          <a :href="`/compare/?type=airport&ids=${quickA},${quickB}`">打开完整对比 →</a>
        </div>
        <div class="vb-hr-selects">
          <select v-model="quickA" aria-label="选择品牌 A">
            <option v-for="b in brandsData.items" :key="b.brandId" :value="b.brandId">{{ b.brandName }}</option>
          </select>
          <span>vs</span>
          <select v-model="quickB" aria-label="选择品牌 B">
            <option v-for="b in brandsData.items" :key="b.brandId" :value="b.brandId">{{ b.brandName }}</option>
          </select>
        </div>
        <table class="vb-hr-table">
          <thead>
            <tr>
              <th>维度</th>
              <th>{{ heroMetricsPreview.a.brandName }}</th>
              <th>{{ heroMetricsPreview.b.brandName }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>月付起步</td>
              <td class="tabular-nums">{{ heroMetricsPreview.a.minMonthlyPrice !== null ? `¥${heroMetricsPreview.a.minMonthlyPrice}` : '仅年付' }}</td>
              <td class="tabular-nums">{{ heroMetricsPreview.b.minMonthlyPrice !== null ? `¥${heroMetricsPreview.b.minMonthlyPrice}` : '仅年付' }}</td>
            </tr>
            <tr>
              <td>折算最低</td>
              <td class="tabular-nums">{{ heroMetricsPreview.a.minMonthlyEquivalent !== null ? `¥${heroMetricsPreview.a.minMonthlyEquivalent}/月` : '待核' }}</td>
              <td class="tabular-nums">{{ heroMetricsPreview.b.minMonthlyEquivalent !== null ? `¥${heroMetricsPreview.b.minMonthlyEquivalent}/月` : '待核' }}</td>
            </tr>
            <tr>
              <td>线路资料</td>
              <td>{{ heroMetricsPreview.a.networkTypes[0] || '待核实' }}</td>
              <td>{{ heroMetricsPreview.b.networkTypes[0] || '待核实' }}</td>
            </tr>
            <tr>
              <td>第三订阅</td>
              <td>{{ heroMetricsPreview.a.thirdPartySubscription === true ? '支持' : heroMetricsPreview.a.thirdPartySubscription === false ? '仅专属' : '待核实' }}</td>
              <td>{{ heroMetricsPreview.b.thirdPartySubscription === true ? '支持' : heroMetricsPreview.b.thirdPartySubscription === false ? '仅专属' : '待核实' }}</td>
            </tr>
            <tr>
              <td>08-11 实测图</td>
              <td>{{ heroMetricsPreview.a.hasMeasuredScreenshot ? '有原始图' : '暂无' }}</td>
              <td>{{ heroMetricsPreview.b.hasMeasuredScreenshot ? '有原始图' : '暂无' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 4. Quick VPN Selector Bar -->
    <section class="vb-section vb-card vb-card--soft">
      <div class="vb-sec-head">
        <h2>4. VPN 产品快速对比入口</h2>
        <a href="/compare/?type=vpn">全部 11 款 VPN 交互对比 →</a>
      </div>
      <div class="vb-quick-vpn-bar">
        <select v-model="quickVpnA" class="vb-input">
          <option v-for="v in vpnData.items" :key="v.brandId" :value="v.brandId">{{ v.brandName }}</option>
        </select>
        <span>对比</span>
        <select v-model="quickVpnB" class="vb-input">
          <option v-for="v in vpnData.items" :key="v.brandId" :value="v.brandId">{{ v.brandName }}</option>
        </select>
        <a :href="`/compare/?type=vpn&ids=${quickVpnA},${quickVpnB}`" class="vb-btn vb-btn--primary">立即对比这两款 VPN</a>
        <a href="/tools/vpn-selector/" class="vb-btn vb-btn--secondary">按条件筛选助手</a>
      </div>
    </section>

    <!-- 5. Popular VPN Brand Comparison -->
    <section class="vb-section">
      <div class="vb-sec-head">
        <h2>5. 热门传统 VPN 品牌核心参数对比</h2>
        <a href="/vpn/">查看 11 款 VPN 完整数据库 →</a>
      </div>
      <div class="vb-table-wrap">
        <table>
          <thead>
            <tr>
              <th>VPN 品牌</th>
              <th>管辖区</th>
              <th>核心协议</th>
              <th>设备上限</th>
              <th>独立审计 / RAM-only</th>
              <th>月付 / 长约折算</th>
              <th>国内实测状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="v in vpnData.items.slice(0, 6)" :key="v.brandId">
              <td><a :href="`/vpn/reviews/${v.slug}/`"><strong>{{ v.brandName }}</strong></a></td>
              <td>{{ v.jurisdiction.split('（')[0] }}</td>
              <td>{{ v.protocols.slice(0, 2).join(' / ') }}</td>
              <td class="tabular-nums">{{ v.deviceLimit === -1 ? '不限' : `${v.deviceLimit} 台` }}</td>
              <td>{{ v.ramOnlyServers ? 'RAM-Only · ' : '' }}{{ v.openSourceClients ? '开源已审计' : '已审计' }}</td>
              <td class="tabular-nums">{{ v.pricing.currency }} {{ v.pricing.monthlyPrice }} / {{ v.pricing.twoYearMonthlyEquivalent ?? v.pricing.annualMonthlyEquivalent }}</td>
              <td><StatusBadge status="not_tested" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 6. Free vs Paid VPN -->
    <section class="vb-section vb-grid-2">
      <div class="vb-card">
        <h2>6. 免费 VPN 与付费 VPN 核心差异</h2>
        <p>
          真正经过安全审计且可信赖的免费层极少（仅 <strong>Proton VPN</strong> 不限流量单设备、<strong>Windscribe</strong> 每月 10GB、<strong>TunnelBear</strong> 每月 2GB 等少数）。市面上来历不明的“永久免费高速 VPN”普遍存在流量转卖、日志记录或恶意广告注入风险。
        </p>
        <a href="/vpn/free-vs-paid/" class="vb-btn vb-btn--secondary">阅读免费与付费 VPN 深度对比 →</a>
      </div>
      <div class="vb-card">
        <h2>11. 传统 VPN 与代理机场本质区别</h2>
        <p>
          传统 VPN 基于 WireGuard / OpenVPN 全局加密，侧重海外隐私管辖与无日志审计；代理机场基于 VLESS / Trojan / Shadowsocks 与中转/IEPL 专线，按流量计费并配合 Clash / Shadowrocket 做精细分流，两者不应混用同一排行榜。
        </p>
        <a href="/compare/vpn-vs-airport/" class="vb-btn vb-btn--secondary">查看 VPN 与机场完整对照表 →</a>
      </div>
    </section>

    <!-- 7. 9-Grid Core Topics -->
    <section class="vb-section">
      <h2>7. 核心选购专题九宫格</h2>
      <div class="vb-nine-grid">
        <a v-for="item in topicNineGrid" :key="item.href" :href="item.href" class="vb-nine-card">
          <strong>{{ item.title }}</strong>
          <span>{{ item.desc }}</span>
        </a>
      </div>
    </section>

    <!-- 9. Primary Brand Card: Guangsu -->
    <section class="vb-section vb-primary-box">
      <div class="vb-pb-head">
        <div class="vb-pb-title">
          <img v-if="guangsu.logo" :src="guangsu.logo" alt="光速云 Logo" width="52" height="52" class="vb-pb-logo" />
          <div>
            <div class="vb-pb-badges">
              <StatusBadge status="primary" />
              <StatusBadge status="measured" label="含 08-11 & 08-19 实测截图" />
              <StatusBadge status="conflict" label="含轻量版流量冲突披露" />
            </div>
            <h2>9. 第一商业主推品牌：光速云（2020 年运营）</h2>
          </div>
        </div>
        <a href="/brands/guangsu/" class="vb-btn vb-btn--primary">阅读光速云完整深度评测 →</a>
      </div>
      <p>
        光速云提供 <strong>7 档完整套餐</strong>（含 ¥147 一次性 247GB 永久包、¥99/年轻量版、¥25/月极速版至 ¥680/月定制版），同时支持自研客户端与 Clash / Shadowrocket 第三方订阅导入。本站已如实披露其轻量版 59GB/69GB 文档冲突与 2026-10-19 文本测速重复冲突，并附带 5 张 MiaoKo 三网实测及 70 节点解锁原始截图。
      </p>
      <AffiliateCTA brand-id="guangsu" />
    </section>

    <!-- 8 & 10. Airport Database & Plan Price Filter -->
    <section class="vb-section">
      <div class="vb-sec-head">
        <h2>8 & 10. 32 家机场品牌数据库与套餐价格快速筛选</h2>
        <a href="/brands/">浏览全部 32 家品牌 →</a>
      </div>
      <div class="vb-budget-pills">
        <button type="button" :class="['vb-pill', { active: budgetQuick === 'all' }]" @click="budgetQuick = 'all'">前 12 展示品牌</button>
        <button type="button" :class="['vb-pill', { active: budgetQuick === 'lt10' }]" @click="budgetQuick = 'lt10'">折算 ≤ ¥10/月</button>
        <button type="button" :class="['vb-pill', { active: budgetQuick === '10-25' }]" @click="budgetQuick = '10-25'">月付 ¥10–25 区间</button>
        <button type="button" :class="['vb-pill', { active: budgetQuick === 'unlimited' }]" @click="budgetQuick = 'unlimited'">含一次性不限时流量包</button>
        <a href="/pricing/" class="vb-btn vb-btn--secondary vb-btn--xs">打开完整价格与每 GB 计算器 →</a>
      </div>
      <div class="vb-mini-brands">
        <a v-for="b in filteredAirportsPreview" :key="b.brandId" :href="`/brands/${b.slug}/`" class="vb-mb-card">
          <div class="vb-mb-top">
            <strong>{{ b.brandName }}</strong>
            <span class="tabular-nums">{{ b.minMonthlyPrice !== null ? `¥${b.minMonthlyPrice}/月起` : `折算¥${b.minMonthlyEquivalent}/月` }}</span>
          </div>
          <div class="vb-mb-sub">{{ b.networkTypes[0] || '线路待核' }} · {{ b.planCount }}档套餐</div>
        </a>
      </div>
    </section>

    <!-- 12, 13, 15. Dark Network Observatory Reports -->
    <section class="vb-section">
      <h2>12. 网络性能历史参考（Dark Network Observatory）</h2>
      <ObservatoryReport mode="cross-brand" />
      <ObservatoryReport mode="availability" brand-id="guangsu" title="15. 光速云 · AI 与流媒体可用性观测矩阵" />
      <ObservatoryReport mode="security" title="13. 传统 VPN 隐私架构与第三方独立审计对比" />
    </section>

    <!-- 14, 16, 17, 18. Clients, Reviews, Guides, Risk -->
    <section class="vb-section vb-four-cols">
      <div class="vb-card">
        <h3>14. 客户端软件比较</h3>
        <ul>
          <li><a href="/clients/">六大平台客户端数据库 (24款)</a></li>
          <li><a href="/compare/clients/clash-verge-rev-vs-flclash/">Clash Verge Rev vs FlClash</a></li>
          <li><a href="/compare/clients/shadowrocket-vs-stash/">Shadowrocket vs Stash</a></li>
          <li><a href="/tools/compatibility/">机场与客户端兼容性查询</a></li>
        </ul>
      </div>
      <div class="vb-card">
        <h3>16. 最新品牌深度评测</h3>
        <ul>
          <li><a href="/brands/guangsu/">光速云深度评测（主推）</a></li>
          <li><a href="/brands/muguang/">暮光加速评测与多设备分析</a></li>
          <li><a href="/brands/feimao/">飞猫云专属客户端与学生版评测</a></li>
          <li><a href="/vpn/reviews/proton-vpn/">Proton VPN 开源与免费层评测</a></li>
        </ul>
      </div>
      <div class="vb-card">
        <h3>17. 使用教程与故障排查</h3>
        <ul>
          <li><a href="/guides/desktop-setup/">Clash Verge Rev / v2rayN 配置</a></li>
          <li><a href="/guides/mobile-setup/">Shadowrocket / 安卓配置教程</a></li>
          <li><a href="/troubleshooting/connection-timeout/">连接不上与节点超时排查</a></li>
          <li><a href="/troubleshooting/tun-dns-conflicts/">TUN 模式与 Fake-IP 冲突修复</a></li>
        </ul>
      </div>
      <div class="vb-card">
        <h3>18. 风险预警与替代方案</h3>
        <ul>
          <li><a href="/risk/pitfalls-free-vpn/">机场跑路识别与免费 VPN 陷阱</a></li>
          <li><a href="/risk/refund-cancellation/">VPN 自动续费取消与退款规则</a></li>
          <li><a href="/risk/alternatives/">同预算可替代品牌矩阵</a></li>
          <li><a href="/tools/alternative-selector/">交互式替代品选择器</a></li>
        </ul>
      </div>
    </section>

    <!-- 19. Editorial Standards & Disclosure -->
    <section class="vb-section vb-card vb-card--soft">
      <h2>19. 编辑标准、数据分类与商业推广披露</h2>
      <p>
        本站所有参数严格区分为 <code>已核实 (verified)</code>、<code>原始截图实测 (measured)</code>、<code>品牌方声明 (vendor)</code>、<code>历史资料 (historical)</code>、<code>存在冲突 (conflict)</code> 与 <code>尚未测试 (not_tested)</code>。商业主推顺序（光速云）独立于客观测试与价格排序，11 款传统 VPN 当前均无联盟返佣链接。
      </p>
      <div class="vb-row-links">
        <a href="/editorial-standards/">编辑标准</a> ·
        <a href="/methodology/comparison/">比较方法</a> ·
        <a href="/methodology/testing/">测试口径</a> ·
        <a href="/disclosure/">推广关系披露</a> ·
        <a href="/corrections/">数据更正入口</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vb-hero {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  align-items: start;
  margin-bottom: 32px;
}
@media (max-width: 960px) {
  .vb-hero { grid-template-columns: 1fr; }
}
.vb-hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 700;
  color: #087e8b;
  letter-spacing: 0.03em;
  margin-bottom: 6px;
}
.vb-hero-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #d0d5dd;
}
.vb-hero h1 {
  font-size: 2.25rem;
  line-height: 1.2;
  margin: 0 0 10px;
  color: #101828;
}
.vb-hero-slogan {
  font-size: 1.2rem;
  font-weight: 700;
  color: #175cd3;
  margin: 0 0 8px;
}
.vb-hero-sub {
  color: #475467;
  font-size: 15px;
  line-height: 1.7;
  margin: 0 0 16px;
}
.vb-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}
.vb-hr-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 14px;
}
.vb-hr-selects {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.vb-hr-selects select {
  flex: 1;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 13.5px;
  background: #ffffff;
}
.vb-hr-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.vb-hr-table th, .vb-hr-table td {
  border: 1px solid #e4e7ec;
  padding: 7px 10px;
  text-align: left;
}
.vb-hr-table th { background: #f5f7fa; }
.vb-section { margin: 32px 0; }
.vb-sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 12px;
}
.vb-sec-head h2, .vb-section > h2 {
  font-size: 1.35rem;
  margin: 0 0 12px;
  color: #101828;
  border: none;
  padding: 0;
}
.vb-quick-vpn-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.vb-quick-vpn-bar select { min-width: 170px; }
.vb-input {
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 13.5px;
  background: #ffffff;
}
.vb-table-wrap { overflow-x: auto; }
.vb-table-wrap table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
}
.vb-table-wrap th, .vb-table-wrap td {
  border: 1px solid #e4e7ec;
  padding: 9px 12px;
  text-align: left;
}
.vb-table-wrap th { background: #f5f7fa; }
.vb-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
}
.vb-nine-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 820px) { .vb-nine-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 520px) { .vb-nine-grid { grid-template-columns: 1fr; } }
.vb-nine-card {
  border: 1px solid #e4e7ec;
  border-radius: 10px;
  padding: 14px 16px;
  background: #ffffff;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 0.15s;
}
.vb-nine-card:hover { border-color: #175cd3; }
.vb-nine-card strong { color: #101828; font-size: 15px; }
.vb-nine-card span { color: #667085; font-size: 13px; }
.vb-primary-box {
  border: 1px solid #b2ddff;
  background: #f8faff;
  border-radius: 14px;
  padding: 20px;
}
.vb-pb-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}
.vb-pb-title { display: flex; align-items: center; gap: 12px; }
.vb-pb-logo { width: 52px; height: 52px; border-radius: 10px; object-fit: cover; border: 1px solid #d0d5dd; }
.vb-pb-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 4px; }
.vb-pb-title h2 { margin: 0; font-size: 1.25rem; }
.vb-budget-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}
.vb-pill {
  border: 1px solid #d0d5dd;
  background: #ffffff;
  color: #344054;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 13px;
  cursor: pointer;
}
.vb-pill.active {
  background: #175cd3;
  border-color: #175cd3;
  color: #ffffff;
}
.vb-btn--xs { padding: 5px 12px; font-size: 12.5px; }
.vb-mini-brands {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px;
}
.vb-mb-card {
  border: 1px solid #e4e7ec;
  background: #ffffff;
  border-radius: 10px;
  padding: 12px;
  text-decoration: none;
  color: #182230;
}
.vb-mb-card:hover { border-color: #175cd3; }
.vb-mb-top { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 4px; }
.vb-mb-sub { font-size: 12.5px; color: #667085; }
.vb-four-cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
}
.vb-four-cols h3 { margin: 0 0 10px; font-size: 15.5px; }
.vb-four-cols ul { margin: 0; padding-left: 18px; font-size: 13.5px; line-height: 1.8; }
.vb-row-links { font-size: 13.5px; }
</style>
