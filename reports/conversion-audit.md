# 商业转化路径与规范合规审计报告（Conversion Audit）

> 审计范围：`docs/brands/*`、`docs/reviews/*`、`docs/articles/*`、`docs/compare/*`、`data/affiliate-links.json` 及 `scripts/audit-affiliate-links.mjs`

## 1. 双轨内容与转化分层原则

为防止“评测公信力被返佣利益污染”，三级体系明确划分两类页面职责：
1. **客观评估层（`/reviews/<slug>/`、`/articles/*`）**：
   - `/reviews/<slug>/` 先完整披露数据冲突（如 `C01`/`C03`/`C07` 编号问题）、是否缺 `08-11` 原始截图及不适合的人群，页面底部提供跳转至 `/brands/<slug>/` 与交互比较器的理性引导，并将 `<AffiliateCTA>` 收敛为非强制披露入口。
   - `/articles/*` 中所有**客户端教程与故障排查文章**（如 Clash Verge Rev、Shadowrocket、v2rayN/v2rayNG、ChatGPT/Gemini 修复、订阅 200 空列表、Wi-Fi 与蜂窝隔离）**零商业推广插入**，保持纯技术中立。
   - **选型决策与成本对比文章**（如 20 元月付指南、100GB vs 300GB、不限时包、港日新节点选型、失联热备方案）通过内链将有购买意图的用户导流至 `/reviews/<slug>/`、`/compare/` 与 `/pricing/`。
2. **商业核实与转化层（`/brands/<slug>/`、`/compare/*`）**：
   - `data/affiliate-links.json` 共收录 `43` 条记录，其中 `32` 家推广机场具备明确链接目标，其余 `11` 款传统 VPN 保留纯粹知识档案、明确标注非联盟关系（无返佣链路）。
   - 所有商业出口统一经 `<AffiliateCTA>` 组件集中管理，`scripts/audit-affiliate-links.mjs` 验证显示：**Markdown 正文硬编码推广 URL = `0`，缺少 `rel="sponsored noopener noreferrer"` 标记的链接 = `0`**。

## 2. 用户购买决策漏斗转化设计

- **认知与排错入口（流量层）**：通过 `troubleshooting`、`guides`、`clients`、`ai` 长尾解决即时痛点并建立站点专业信任。
- **筛选与对比层（决策层）**：经 `<AutoLinkBridge />` 将读者导入 `/compare/`、`/pricing/cost-per-gb/` 或双品牌对比 `/compare/airports/*` 进行每 GB 单价与客户端兼容性核算。
- **单品牌独立审计层（信任层）**：跳转 `/reviews/<slug>/` 排查冲突与风险条款（例如无退款声明、仅专属客户端限制、缺实测图提醒）。
- **最终转化入口（行动层）**：进入 `/brands/<slug>/` 查看当期套餐明细、优惠码适用范围说明与合规注册直达入口。
