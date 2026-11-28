# 商业推广链接与披露审计（Affiliate Audit）

审计时间：2026-11-27  
集中管理文件：`data/affiliate-links.json`

## 一、合规硬性要求

1. 全站 Markdown 正文禁止硬编码推广链接，必须通过统一 `<AffiliateCTA />` 组件从 `data/affiliate-links.json` 读取。
2. 所有推广链接必须输出 `target="_blank" rel="nofollow sponsored noopener"`。
3. 链接旁必须展示透明披露：「本站部分链接包含推广关系，通过相关链接注册或购买，本站可能获得佣金，不影响用户支付价格。」
4. 11 家传统 VPN 产品当前无联盟合作协议，**仅提供产品档案与官网参考域名，严禁虚构 AFF 链接**。

## 二、32 家机场推广入口核查异常项

| 品牌 | 正文推广链接 | 异常/冲突说明 | 建议处理 |
|---|---|---|---|
| `guangsu` (光速云) | `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y` | 第一主推品牌，链接完整，优惠码 `AMM` | 优先展示主推入口 |
| `xiaoming` (小明Cloud) | `https://gs.xiaomingtg.com` | 仅官网/主域入口，无独立邀请码参数 | 按一般入口标注 |
| `yunjiexian` (云界线) | `https://qwerty.yunjiexianaff.com/?code=aycnwNUi` vs `HBaZ91c6` | **缺少 `#` 路由符**，且正文与汇总表 `code` 不同 | 记录冲突，按钮旁提示先确认跳转 |
| `huanqiuti` (环球梯) | `https://qwerty.huanqiutiaff.com/?code=9I4KRNPH` | **缺少 `#` 路由符**，与常规 V2Board/XBoard 邀请链接格式不同 | 记录冲突，提示访问核实 |
| `liulianyun` (榴莲云) | `https://qwerty.liulianyunaff.com#/?code=hS5pvbfE` | 域名与 `#` 之间缺少 `/` | 保留原文并标记需确认跳转 |
| `firefly` (Firefly) | `https://vip02.fireflyaff.com/#/?code=2n7VURre` vs `jTp9wSgZ` | 存在主条目与历史补充两个 `code` | 统一采用主条目 `2n7VURre`，档案中记录历史码 |
| `lingdong` / `langwang` / `edgenova` | `varnexa.lingdongaff.com` / `varnexa.wavenetaff.com` / `work.edgenovaaff.cc` | 标注为 2026-08-09 历史记录入口，不保证当前有效 | 明确标为“历史保存入口，有效性待核实” |
