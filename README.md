<div align="center">
  <img src="docs/public/images/site-avatar.webp" alt="VPN比较 (VPN Compare)" width="76" height="76" />
  <h1>VPN比较 · vpnbijiao.biz</h1>
  <p><strong>比较之后，再做选择。</strong>｜同一标准，多维比较，让网络服务选择更简单。</p>
  <p>
    <img src="https://img.shields.io/badge/VitePress-1.6-646CFF?style=flat-square&logo=vitepress&logoColor=white" alt="VitePress" />
    <img src="https://img.shields.io/badge/Vue-3.5-42B883?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Pagefind-zh--cn_83k+_words-087E8B?style=flat-square" alt="Pagefind Search" />
    <img src="https://img.shields.io/badge/Static_Pages-233_HTML-175CD3?style=flat-square" alt="233 Static Pages" />
  </p>
</div>

---

**VPN比较（VPN Compare · `https://vpnbijiao.biz/`）** 是一个基于 **VitePress + Vue 3 + TypeScript + Pagefind** 构建的简体中文网络服务选购决策平台与横向比较数据库，覆盖 **传统商业 VPN、跨境中转/专线机场品牌、套餐单价与倍率成本算账、六大平台代理客户端、实测截图证据归档、AI/流媒体可用性及工程排障手册**。

## ✨ 核心特性

- **双轨内容隔离（公信力与商业披露分离）**
  - **独立深度评测（`/reviews/`）**：共 `32` 篇（含主推旗舰 `光速云` `9,302` 汉字深度长文），聚焦客观实测截图、三网延迟分化、`C01/C03` 数据冲突提示与不适用人群。
  - **商业详情与入口（`/brands/`）**：共 `32` 篇，集中展示最新套餐梯队、优惠码适用范围与带有 `rel="nofollow sponsored noopener"` 标识的 `<AffiliateCTA>` 透明跳转入口。
  - **工具与排障指南严格去广告**：桌面/移动端安装教程、TUN/DNS 修复与 AI/IDE 代理指南全篇保持工具中立，不强插返佣推广。
- **七级实证数据边界标注（零幻觉 / 零虚假评分）**
  - 严格区分 `verified`（已核实）、`measured`（原始测速图证）、`vendor`（品牌声明）、`historical`（历史记录）、`conflict`（文档冲突）、`unverified`（待核实）与 `not_tested`（尚未测试）。
  - 全站不使用虚假星级评比或虚构 `AggregateRating`；传统 VPN（11 款）国内直连状态与未附带 `2026-08-11` 原始截图的品牌均在显著位置提示缺口。
- **全静态 SSR 内容 + 轻量交互工具工作台**
  - **233** 个 Markdown 页面全部在构建阶段输出完整静态 HTML 正文、Canonical、Open Graph、JSON-LD 与 `<AutoLinkBridge />` 双向关联卡片（`173` 页含静态桥接网格），搜索引擎无需执行复杂 JS 即可完整抓取。
  - 提供 **12 项本地计算与比较工具（`/tools/`）** 与多品牌交互中心（`/compare/`），支持 URL 查询参数回填与一键复制参数分享链接。
- **自动化 SEO / GEO / 外链防回归门禁**
  - `npm run build` 内置五重脚本校验及 `Dist DOM/Schema Guard`：自动检验 233 份构建 HTML，拦截 Hidden `FAQPage` Schema、缺失 `nofollow` 外部出站链接、Markdown 字面 `**` 漏渲、死链及关键词食人冲突。

---

## 📊 内容与数据库规模（已核实构建基准）

| 内容模块 | 路由前缀 | 数量与体量 | 核心职责 |
| :--- | :--- | :--- | :--- |
| **首页与十大一级频道** | `/`、`/recommend/` 等 10 栏 | `1 + 10` 页 | 总导航枢纽与核心决策分发 |
| **二级细分专题中心** | `/recommend/budget/` 等 | `28` 专题页 | 场景、价格带、线路与排障横向归类 |
| **三级长尾深度指南** | `/articles/<slug>/` | `38` 篇正文 + `1` 总索引（`123,915` 汉字） | 具体问题直答、价格算账、AI 与故障逐项排查 |
| **机场独立评测档案** | `/reviews/<slug>/` | `32` 篇正文 + `1` 总索引（`51,385` 汉字） | 实证截图等级、数据冲突审计与优缺点结论 |
| **机场商业数据库** | `/brands/<slug>/` | `32` 篇详情 + `1` 数据库索引 | 套餐价格折算、优惠码条款与合规转化入口 |
| **传统商业 VPN 档案** | `/vpn/reviews/<slug>/` | `11` 款主流产品 | 司法管辖区、RAM-Only、独立审计与 3 年续费成本 |
| **六大平台代理客户端** | `/clients/<slug>/` | `24` 款工具（覆盖 Win/Mac/Linux/iOS/Android/OpenWrt） | 内核架构、官方安全下载渠道、防仿冒与兼容边界 |
| **多维度静态对比页** | `/compare/...` | `31` 组对比（18 机场 + 6 VPN + 5 客户端 + 2 跨类/专线） | 同口径参数对照与适用人群决策 |
| **交互式选购工作台** | `/tools/`、`/compare/` | `12` 个纯本地工具 + 多品牌并排对比器 | 每 GB 倍率单价、续费总账、兼容查询与流量估算 |
| **构建产物与全文检索** | `docs/.vitepress/dist/` | `233` HTML｜`232` Sitemap URL｜`83,846` 中文分词 | Pagefind 正文精确隔离检索（`data-pagefind-body`）与 36 条 RSS |

---

## 🗂️ 目录结构

```text
vpnbijiao.biz/
├── docs/
│   ├── .vitepress/
│   │   ├── site.config.ts              # 正式主域名、口号与站长平台环境变量配置
│   │   ├── config.mts                  # 10 级导航、侧边栏、JSON-LD 抽出与 Pagefind HTML 注入
│   │   └── theme/
│   │       ├── Layout.vue              # 顶部副导航、中文面包屑、#doc-after 自动内链桥与页脚
│   │       ├── components/             # ObservatoryReport、ToolWorkbench、CompareCenter、AffiliateCTA、AutoLinkBridge 等
│   │       └── styles/custom.css       # 简白基础主题 + Dark Network Observatory 数据面板样式
│   ├── public/
│   │   ├── .htaccess                   # Apache 301 重定向（HTTPS/裸域/尾斜杠）、cleanUrls、404 与安全响应头
│   │   ├── robots.txt                  # 允许 Googlebot / bingbot / Baiduspider / yisouspider 抓取与 Sitemap 声明
│   │   ├── llms.txt                    # AI/LLM 站点结构与事实分级说明
│   │   ├── images/                     # 站点头像与 OG 默认图片资源
│   │   └── logos/                      # 品牌主图与多批次原始测速证据截图
│   ├── articles/                       # 38 篇三级长尾指南与 /articles/ 总索引
│   ├── reviews/                        # 32 家机场独立评测与 /reviews/ 总索引
│   ├── brands/                         # 32 家机场商业详情与参数库
│   ├── vpn/                            # 传统 VPN 横向比较与 11 款产品档案
│   ├── clients/                        # 24 款全平台客户端与软路由指南
│   ├── compare/                        # 31 组静态对比专题与交互比较中心
│   ├── recommend/ pricing/ network/    # 预算、周期、每 GB 成本、IEPL/IPLC 专线专题
│   ├── services/ guides/               # AI/流媒体可用性与桌面/移动配置教程
│   └── troubleshooting/ risk/ tools/ lab/ methodology/  # 排障、防跑路、12 工具与观测实验室
├── data/
│   ├── brands.json pricing.json ...    # 18 份结构化主数据库（品牌/套餐/实测/冲突/兼容/VPN/客户端/对比）
│   └── keywords/                       # 统一关键词映射（article-keyword-map.json / cluster-map.json / CSV）
├── scripts/
│   ├── generate-entity-pages.mjs       # 实体与对比页生成器（含差异化骨架与 <details> FAQ）
│   ├── build-keyword-matrix.mjs        # 关键词矩阵与 P0/P1/P2 状态同步脚本
│   ├── import-gsc-metrics.mjs          # Search Console / Bing 真实词库展示量导入脚本
│   ├── generate-rss.mjs                # RSS Feed 生成器
│   └── audit-*.mjs                     # 冲突、SEO、内容厚度、内链、联盟外链及 Dist DOM/Schema 守卫审计
├── reports/                            # 33 份审计、冲突盘点、SEO/GEO 预防性诊断与交付验收报告
├── .env.example                        # 域名与 Google/Bing/神马/百度验证变量模板
└── package.json
```

---

## 🛠️ 本地开发、审计与构建

> **环境要求**：Node.js `>= 20`（当前校验环境 `v24.19.0`）与 `npm`

```bash
# 1. 安装依赖
npm install

# 2. 启动本地热更新预览
npm run dev

# 3. 完整生产构建（VitePress 静态渲染 -> Pagefind 中文索引 -> RSS -> 全站五重审计 + Dist DOM/Schema 守卫）
npm run build

# 4. 本地预览静态构建产物（http://localhost:4173）
npm run preview
```

### 常用运维与质量校验脚本

```bash
# 刷新关键词集群映射（检查零关键词冲突与全量 URL 覆盖）
npm run keywords:update

# 单独运行全站质量审计（冲突 / SEO / 内容厚度与加粗防错 / 死链 / 联盟外链 / Dist DOM 守卫）
npm run audit

# 从 Google Search Console / Bing 导出的 CSV 回填真实曝光与搜索量到 data/keywords/longtail-master.csv
node scripts/import-gsc-metrics.mjs path/to/gsc-queries.csv

# 生成最新 QA 摘要报告
npm run report:generate
```

---

## 🚀 静态部署与上线清单一览

1. **环境变量准备**（可选）：复制 `.env.example` 为 `.env`，填入 Google、Bing、神马、百度站长平台验证密钥后执行 `npm run build`。
2. **Apache 静态托管**：将 `docs/.vitepress/dist/` 全量文件（务必包含隐藏文件 `.htaccess`）部署到站根目录，确认启用 `mod_rewrite`、`mod_headers`、`mod_deflate`、`mod_expires` 且配置 `AllowOverride All`。
3. **CDN / Cloudflare 配置建议**：开启 `Full (Strict)` SSL 模式与 `www` → 裸域 301 跳转，确认未对 `Googlebot`、`bingbot`、`Baiduspider`、`yisouspider` 触发 JS Challenge。
4. **站长平台提交**：上线后分别向 Google Search Console、Bing Webmaster Tools、神马站长平台与百度搜索资源平台提交 `https://vpnbijiao.biz/sitemap.xml`。
