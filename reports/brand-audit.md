# 品牌实体审计报告（Brand Audit）

审计时间：2026-11-27  
审计对象：32 家机场品牌实体 + 11 家传统 VPN 产品实体

## 一、32 家机场品牌归并结果

经过对 `推广机场品牌清单.txt` 全文 1,257 行逐行扫描，共识别出 32 个独立机场品牌实体，并完成重复实体归并：

| 序号 | brandId | 中文名 / 别名 | 运营年份(资料) | 推广链接状态 | 套餐完整性 | 2026-08-11 原始测速图 | 2026-10-19 文本测速 | 资料完整度分级 |
|---:|---|---|---|---|---|---|---|---|
| 1 | `guangsu` | 光速云 (LightSpeed) | 2020 | 完整（主推） | 7 档（含冲突记录） | 有（SS） | 有（与小明数值重复） | 高（主推） |
| 2 | `muguang` | 暮光加速 (muguang) | 2023 | 完整 | 9 档 | 无 | 有 | 高 |
| 3 | `feimao` | 飞猫云 (feimao) | 2023 | 完整 | 7 档 | 有（SS） | 有 | 高 |
| 4 | `weifeng` | 微风网络 (weifeng) | 2023 | 完整 | 6 档 | 有（SS） | 有 | 高 |
| 5 | `dalaoyun` | 大佬云 (dalaoyun) | 2024 | 完整 | 仅起步价(5.6元/月 60G) | 无 | 无 | 简略（待补充完整套餐） |
| 6 | `xingdaomeng` | 星岛梦 (xingdaomeng) | 2020 | 完整 | 9 档 | 有（SS） | 有 | 高 |
| 7 | `yinxingren` | 隐形人 (yinxingren) | 2024 | 完整 | 9 档 | 无 | 全项为 `—` | 中（缺测速） |
| 8 | `xiaoming` | 小明Cloud | 2024 | 仅主域无 code | 5 档 | 无 | 有（与光速云完全一致） | 中（存在重号/冲突） |
| 9 | `wuyou` | 无忧链接 (wuyou) | 2025 | 完整 | 7 档 | 另有 2 张 JPG | 有 | 高 |
| 10 | `weitu` | 唯兔云 (weitu / V2云) | 2023 | 完整 | 10 档 | 有（SS） | 有 | 高 |
| 11 | `firefly` | Firefly（已归并 Firefly 萤火虫） | 2026-08-09 历史资料称 8 年团队 | 存在两套 code | 24 档（含多周期展开） | 无 | 有 | 高（已归并重复条目） |
| 12 | `ermao` | 二猫云 (ermao / 2mao) | 2023 | 完整 | 6 档 | 有（SS） | 有 | 高 |
| 13 | `yuzhou` | 宇宙云 (yuzhou) | 未标注 | 完整 | 仅历史年付 ¥96 | 有（VLESS） | 明确标注暂无 | 低（套餐待核实） |
| 14 | `u1s1` | U1S1 (有一说一) | 2025 | 完整 | 5 档 | 有（SS） | 有 | 高 |
| 15 | `lingmao` | 灵猫网络 (lingmao) | 2025 | 完整 | 6 档 | 有（SS） | 有 | 中（优惠码存在冲突） |
| 16 | `jilian` | 极连云 (jilian) | 2024 | 完整 | 仅入门价(18元/100G) | 有（SS） | 无 | 简略（有测速图缺完整套餐） |
| 17 | `guangnian` | 光年梯 (guangnian) | 2025 | 完整 | 仅入门价(18元/110G) | 有（SS） | 无 | 简略（有测速图缺完整套餐） |
| 18 | `yifan` | 一翻云 (yifan / 1fly) | 2025 | 完整 | 8 档 | 有（SS） | 有 | 高（优惠码存在冲突） |
| 19 | `sogo` | SOGO云 (sogo) | 2026（表内）/ 未标（正文） | 完整 | 9 档 | 有（SS） | 有 | 中（优惠码/年份冲突） |
| 20 | `kexin` | 可信云 (kexin) | 2024 | 完整 | 仅入门价(25元/150G) | 有（SS，日期推算） | 无 | 简略（品牌诚实声明缺解锁数据） |
| 21 | `sujie` | 速界 (sujie) | 2024 | 完整 | 仅入门价(25元/150G) | 有（SS） | 无 | 简略（主打 AI 工具） |
| 22 | `shanyue` | 闪跃 (shanyue) | 未标注 | 完整 | 5 档 | 无 | 有 | 中 |
| 23 | `quanqiu` | 全球云 (quanqiu) | 2026（表内）/ 未标（正文） | 完整 | 9 档 | 有（SS） | 有 | 中（优惠码/起步价冲突） |
| 24 | `shandianshu` | 闪电鼠 (shandianshu) | 2024 | 完整 | 仅起步价(5.6元/月 60G) | 无 | 无 | 简略 |
| 25 | `yunjiexian` | 云界线 (yunjiexian) | 2024 | 存在两套 code 且缺 `#` | 仅起步价(5.6元/月 60G) | 无 | 无 | 简略 |
| 26 | `liulianyun` | 榴莲云 (liulianyun) | 2024 | 完整（`#` 前无 `/`） | 仅起步价(5.6元/月 60G) | 无 | 无 | 简略（协议未明） |
| 27 | `shenxing` | 神行加速 (shenxing) | 2024 | 完整 | 仅起步价(14元/月 120G) | 无 | 无 | 简略 |
| 28 | `huanqiuti` | 环球梯 (huanqiuti) | 2024 | 缺 `#` | 仅起步价(5.6元/月 60G) | 无 | 无 | 简略 |
| 29 | `tiziyun` | 梯子云 (tiziyun / LadderCloud) | 2025 | 完整 | 仅起步价(约7.4元/月 60G) | 无 | 无 | 简略（强调双支持） |
| 30 | `lingdong` | 灵动云 (lingdong) | 2025 | 历史入口 | 29 档（多周期展开，定制流量被遮挡） | 无（另有文字摘要） | 无 | 高（含 2026-07-20/21 文字实测） |
| 31 | `langwang` | 浪网 (langwang / WaveNet) | 未标注 | 历史入口 | 29 档（入门 150G 标注“截150G”） | 无 | 明确未实测 | 中（多字段遮挡待核实） |
| 32 | `edgenova` | 边缘节点 (EdgeNova) | 未标注 | 历史入口 | 18 档 | 无 | 未提供 | 中 |

## 二、重复归并与排除实体说明

1. **Firefly 与 Firefly 萤火虫**：原文第 381 行（#8 Firefly）与第 1186 行（末尾补充 Firefly 萤火虫）均指向 `https://vip02.fireflyaff.com/#/?code=...` 与优惠码 `firefly`，已合并为同一实体 `firefly`，两套历史邀请码和补充支付/多周期价格记录在 `data-conflicts.md` 与品牌详情页中合并保留。
2. **快狸 KuaiLi**：在 `机场测速实测资料包_2026-08-11_发布整理版_V2.zip`、`logos/kuaili_logo.png`、`24个站点的aff替换前缀.txt` 中出现，但未列入本次 32 家清单。已录入 `reports/missing-data.md` 与 `reports/test-evidence-audit.md`，暂不混入 32 家列表，待后续扩展导入。
3. **11 家传统 VPN 实体**：NordVPN、ExpressVPN、Surfshark、Proton VPN、Mullvad VPN、Windscribe、PureVPN、CyberGhost、IPVanish、Private Internet Access、TunnelBear，全部独立存储于 `data/vpn-products.json`，与机场品牌严格分离，无虚构联盟链接。
