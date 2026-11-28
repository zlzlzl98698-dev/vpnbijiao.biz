# 全站四级闭环内链矩阵报告（Internal Link Matrix）

> 核心实现：`docs/.vitepress/theme/components/AutoLinkBridge.vue`（挂载于 `Layout.vue` `#doc-after` 插槽）+ `scripts/audit-links.mjs`

## 1. 不改动一/二级正文的 SSR 自动桥接机制

为严格遵守“不破坏已有首页、10 个一级频道及 28 个二级专题页原有正文”，站点在主题层构建阶段注入 `<AutoLinkBridge />`：
- **构建产物验证**：对 `docs/.vitepress/dist/` 全量 217 个 HTML 进行检查，共 **`149` 个内容页面在静态 HTML 首屏直出 `class="vb-auto-bridge"` 真实 `<a>` 链接块**（含全部一级频道、二级专题、实体页与评测/文章页，所有桥接 href 均已校验真实存在），无需依赖浏览器端二次异步请求即可被 Googlebot / Bingbot / AI 爬虫直接抓取。
- **全站 Markdown 链接完整性**：`node scripts/audit-links.mjs` 扫描全站 **217 个 Markdown 文件**，结果 **`broken=0`（0 条死链）**。

## 2. 四层双向互通流向图

1. **一级频道 & 二级专题（38 页） → 三级长尾与独立评测**：
   - `<AutoLinkBridge />` 按 `article-keyword-map.json` 中每篇文章的 `parentTopic` 与 `parentCluster` 自动汇总所属全部已发布 `/articles/*` 卡片，提供直达入口与 `/articles/` 总库引导。
2. **客户端实体页（`/clients/<slug>/`） → 图文配置与排错教程**：
   - 在 Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG、Mihomo Party 等客户端详情页底部，自动匹配关联安装订阅、内核迁移与 TUN/DNS 排错长尾文章。
3. **三级长尾正文（22 篇） ↔ 上级母专题、同簇文章与品牌评测**：
   - 正文内嵌入真实语境链接 + 底部 `<RelatedArticles>` + `#doc-after` 主题桥接三层防护，一键回到所属二级母专题、关联兄弟长尾、以及推荐先核实的 `/reviews/<slug>/`。
   - **中立红线隔离**：安装教程与排错文章内链指向通用工具/排错文档及中立评测，不强绑商业返佣页。
4. **独立评测（`/reviews/<slug>/`） ↔ 商业详情（`/brands/<slug>/`） ↔ 双品牌直比（`/compare/airports/*`）**：
   - 32 家品牌均已打通三角互跳闭环：评测底部提示先看商业细节再去比价；商业详情开头和底部指向客观审计评测；18 组双品牌直比同时指向双方的 `/reviews/` 与 `/brands/`。
5. **总索引保底兜底**：
   - `/reviews/` 显式列出全部 32 家独立评测路由；`/articles/` 显式列出全部 22 篇已发布长尾文章路由；`/brands/`、`/compare/` 与 VitePress 自动生成 Sidebar 确保全站零孤儿页面。
