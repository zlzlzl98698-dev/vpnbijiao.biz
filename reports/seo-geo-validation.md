# SEO / GEO / AEO 与全站静态构建验收报告（SEO & GEO Validation）

> 验证基准：`npm run build` + `npm run keywords:update` + `scripts/audit-all.mjs` + 静态产物扫描（2026-11-27）

## 1. 全站构建与索引生成数据

| 验证项目 | 执行命令 | 实际观测结果 |
| :--- | :--- | :--- |
| **VitePress 静态构建** | `vitepress build docs` | 耗时 `24.18s`，生成 **233 个 HTML 页面** 与自动 `sitemap.xml` |
| **Pagefind 中文全文索引** | `pagefind --site docs/.vitepress/dist --output-subdir pagefind` | 已启用 `data-pagefind-body` 隔离导航/页脚噪音；扫描 `233` 文件，收录 **`232` 个正文页**，索引 **`83,112` 个中文词条** |
| **RSS Feed 输出** | `node scripts/generate-rss.mjs` | 输出 **`36` 条订阅条目** -> `docs/.vitepress/dist/rss.xml` |
| **SEO Meta / Canonical / Frontmatter** | `node scripts/audit-seo.mjs` | 检查 `233` 个 Markdown 文件，**`errors=0`**；全量 `233` 页补齐默认 `og:image` / `twitter:image`、`BreadcrumbList` 中文化与 `151` 页 `FAQPage` JSON-LD |
| **内容质量与排版防错审计** | `node scripts/audit-content.mjs` | 检查 `233` 个文件，**`errors=0, warnings=0, boldRiskPages=0`** |
| **全站 Markdown 死链校验** | `node scripts/audit-links.mjs` | 检查 `233` 个页面，**`broken=0`** |
| **商业与推广链接规范校验** | `node scripts/audit-affiliate-links.mjs` | `hardcoded_md=0, missing_sponsored_rel=0` |
| **构建产物星号残留专项排查** | `docs/.vitepress/dist/**/*.html` 静态 DOM 扫描 | 233 个 HTML 页面中可见正文字面 `**` 残留：**`litStars=0`** |
| **SSR 自动内链组件渲染校验** | `docs/.vitepress/dist/**/*.html` 扫描 `vb-auto-bridge` | **`173` 个频道/专题/实体/文章/评测静态 HTML** 已直出 `<section class="vb-auto-bridge">` 真实超链接且 `brokenBridge=[]` |
| **关键词无食人 / 映射完备性** | `npm run keywords:update` | `cluster total=68, cannibalization=0, unmapped=0`；统一表 `133` 条，`publishedTier3=38, plannedBacklog=0` |

## 2. GEO 与 AI 搜索引擎可读性结构检查

1. **Answer-First 首段直答**：全部 22 篇三级文章与 32 篇独立评测开篇即以「核心结论」或「核心评测结论」给出可执行判断，方便 AI Overviews / Perplexity / ChatGPT Search 直接抽取摘要。
2. **证据标尺与 `<SourceNote>` 溯源框**：明确标注资料日期（`2026-08-11` PNG / `2026-08-19` 三网与流媒体实测 / `2026-10-19` 冲突隔离 / `not_tested` 状态），避免把品牌营销声明或冲突文本当作客观结论引用。
3. **独立 `<AutoLinkBridge />` SSR 呈现**：区别于纯客户端异步加载，基于 VitePress Build 阶段静态导入 `article-keyword-map.json` 等数据源，在构建产物 HTML 中直接生成 `<a href="...">` 结构化关联阅读网格。
