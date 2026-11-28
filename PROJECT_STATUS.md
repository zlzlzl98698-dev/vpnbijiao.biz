# 项目建设进度与后续扩展规划（PROJECT_STATUS.md）

更新日期：2026-11-27  
项目域名：`https://vpnbijiao.biz/`（VPN比较 / VPN Compare）  
当前构建状态：**已可运行、可构建、可部署（161 个 HTML 页面全部通过 VitePress 静态构建、Pagefind 索引与全站 QA 审计）**

---

## 一、已完成的核心交付清单（V1.0 基线全量就绪）

### 1. 资料审计与冲突建档（`reports/`）
- [x] `source-inventory.md`：全量扫描并记录本地文本附件、30 个 Logo、16 家 2026-08-11 原始测速图、5 张 2026-08-19 光速云 MiaoKo 图与官方联网核查来源
- [x] `brand-audit.md`：完成 32 家机场品牌归并（合并 `Firefly` 与 `Firefly 萤火虫`）及 11 款传统 VPN 分库建档
- [x] `client-inventory.md`：完成 6 大平台 24 款客户端去重与安全风险标定（NekoBox Google Play 警告、Nikki ≥24.10、iOS 付费提示）
- [x] `pricing-audit.md`：统一折算月价、一次性包与小明Cloud 365 天总量包口径
- [x] `data-conflicts.md`：登记 18 项真实数据冲突（含光速云 59GB vs 69GB、光速云 vs 小明Cloud 10-19 文本测速完全重合等）
- [x] `test-evidence-audit.md` / `image-inventory.md` / `affiliate-audit.md` / `missing-data.md` / `qa-summary.md`

### 2. 结构化数据中心（`data/` 共 18 份 JSON）
- [x] `brands.json`（32 家机场）、`vpn-products.json`（11 家传统 VPN）、`clients.json`（24 款客户端）
- [x] `pricing.json`（211 档套餐）与 `price-history.json`
- [x] `compatibility.json`、`test-records.json`（32 条批次与文本记录）、`availability-records.json`、`security-evidence.json`
- [x] `comparison-metrics.json`、`comparison-rules.json`、`comparison-pairs.json`（31 组精选静态对比）
- [x] `keyword-database.json`（68 条去重核心词）、`geo-questions.json`、`entities.json`（67 实体）、`entity-relations.json`、`affiliate-links.json`、`sources.json`

### 3. VitePress 架构、简白主题与交互组件
- [x] `docs/.vitepress/config.mts`：10 个一级主导航（可点击首页 + 悬停/点击下拉菜单 + 移动端折叠）、多级侧边栏、`cleanUrls`、自动 `sitemap.xml`、Pagefind 适配、Canonical、Open Graph、Twitter Card、精确 JSON-LD（`WebSite`、`CollectionPage`、`Article`、`SoftwareApplication`、`BreadcrumbList`、`FAQPage`）
- [x] 原创简白主题（`#FFFFFF` / `#F5F7FA` / `#175CD3` / `#182230` / `#087E8B`）+ Dark Network Observatory 8 类数据报告组件（`ObservatoryReport.vue`）
- [x] 全部交互组件：`HomePage.vue`（20 模块首页）、`CompareCenter.vue`（2–4 产品对比、仅显示差异、URL 同步、权重调节）、`ToolWorkbench.vue`（全部 12 项选购计算与查询工具）、`BrandDirectory.vue`、`VpnDirectory.vue`、`ClientDirectory.vue`、`PricingExplorer.vue`、`SearchPanel.vue`（Pagefind）、`AffiliateCTA.vue`、`SourceNote.vue`、`RelatedArticles.vue`、`StatusBadge.vue`

### 4. 内容页面与部署验收
- [x] 161 个静态页面零死链通过构建（10 一级专题 + 26 二级专题 + 32 机场档案 + 11 VPN 档案 + 24 客户端档案 + 31 比较专题 + 13 工具页 + 实验室 + 8 合规治理页 + 首页 + 404）
- [x] 光速云第一主推专题（`/brands/guangsu/`）含 5 张 2026-08-19 MiaoKo 实测解读与 2026-08-11 原始截图
- [x] Apache `.htaccess`、HTTP/www→HTTPS 301、`robots.txt`、`llms.txt`、`rss.xml`（36 条）、`sitemap.xml`、Pagefind 索引（160 页 / 11,760 中文词条）

---

## 二、后续阶段扩展任务（按资料补充进度推进，禁止无依据注水）

1. **机场万字深度评测逐批扩写（阶段 II）**：
   - 目前 32 家机场均已具备结构化完整静态评测页与全部图表；后续在补充完缺失的 12 家完整多档套餐表（大佬云、宇宙云、极连云、光年梯、可信云、速界、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云）及各自 30 日实测数据后，逐批将正文深度扩充至 8,000–12,000 字。
   - **暂缺资料**：统一基准网络速度、长期丢包抖动记录、各机场公开无日志审计报告。
2. **传统 VPN 中国内地跨境实测补充**：
   - 目前 11 款 VPN 国内性能保持 `not_tested`；后续完成同条件三网实测后更新 `data/vpn-products.json` 与 `test-records.json`。
3. **长尾内容矩阵扩展（阶段 III）**：
   - 按 GSC / Bing Webmaster Tools 真实曝光与点击导入（`npm run keywords:update`），扩充三类集群：其余机场双品牌高搜索意图对比、细分设备安装教程（60–100 篇规划）及更多故障排查条目。
4. **推广链接与历史品牌核验**：
   - 上线前复核 `yunjiexian`、`huanqiuti`、`liulianyun` 推广 URL 跳转，以及 `lingdong`、`langwang`、`edgenova`（2026-08-09 历史记录）与新增候选品牌 `快狸 KuaiLi` 的当前在营状态。
5. **站长平台接入**：
   - 在根目录创建 `.env` 并填入 `VITE_GSC_VERIFICATION`、`VITE_BING_VERIFICATION`、`VITE_SHENMA_VERIFICATION`、`VITE_BAIDU_VERIFICATION`，重新执行 `npm run build` 后将 `docs/.vitepress/dist/` 部署至 Apache。
