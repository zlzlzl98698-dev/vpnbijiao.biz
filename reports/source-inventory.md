# 原始资料清单与来源审计（Source Inventory）

审计时间：2026-11-27  
工作目录：`c:\Users\Pro User\Desktop\vpnbijiao.biz`

## 一、目标项目初始状态

- 初始化前 `vpnbijiao.biz` 目录为空目录（0 个已有页面、0 个配置文件、0 个历史路由）。
- 因此本项目从零搭建完整 VitePress + Vue 3 + TypeScript 架构，直接输出至工作区根目录。

## 二、已读取的本地附件与资料源

| 编号 | 文件/目录 | 位置 | 大小/数量 | 资料性质 | 用途与处理结论 |
|---|---|---|---|---|---|
| S01 | `主推光速云品牌信息.txt` | Desktop/机场品牌信息/ | 4,178 B (84 行) | 商业推广与品牌基础资料 | 提取光速云 2020 年运营、IEPL/IPLC、VLESS、优惠码 `AMM`、套餐与推广链接 |
| S02 | `推广机场品牌清单.txt` | Desktop/机场品牌信息/ | 59,614 B (1,257 行) | 32 品牌清单、套餐、测速文本、合规提醒 | 提取全部 32 家机场品牌实体、套餐价格、优惠码、推广链接与冲突点 |
| S03 | `第三方代理客户端.txt` | Desktop/机场品牌信息/ | 5,863 B (107 行) | 6 大平台客户端清单 | 提取 Windows/Android/iOS/macOS/Linux/OpenWrt 代理软件定位与注意项 |
| S04 | `机场品牌图表样式.txt` | Desktop/机场品牌信息/ | 9,133 B (106 行) | 图表视觉系统规范 | 采用 Dark Network Observatory 风格构建 8 类数据报告组件 |
| S05 | `内容矩阵.txt` | Desktop/机场品牌信息/ | 5,549 B (179 行) | 内容架构与 SEO/GEO 规范 | 原文面向 Astro，按指令要求全部迁移至 VitePress 实现 |
| S06 | `机场测速实测资料包_2026-08-11_发布整理版_V2.zip` | Desktop/ | 38,667,049 B (21 文件) | 原始测速 PNG（16 家）+ 清单 + 说明 + 无忧链接 JPG×2 | 按只读 `measured` 证据提取至 `docs/public/reports/speedtest-2026-08-11/` |
| S07 | `光速云测试图解锁图/` | Desktop/ | 5 张 JPG | MiaoKo 测速与流媒体解锁截图（2026-08-19 归档） | 3 张 62 节点三网测速 + 2 张 70 节点流媒体/速度测试，归档至 `docs/public/reports/guangsu-2026-08-19/` |
| S08 | `logos/` | Desktop/ | 30 个图片文件 | 品牌 Logo / 主图素材 | 复制至 `docs/public/logos/`，按品牌精确匹配（17 家匹配成功，其余使用品牌识别徽标） |
| S09 | `24个站点的aff替换前缀.txt` | Desktop/反重力资料/ | 1,281 B (28 行) | 28 品牌基础推广前缀域名对照 | 用于核对推广域名一致性（含未列入 32 家清单的快狸、跨界、飞V） |
| S10 | 公开官方资料联网核查 | 2026-11-27 Web Search | 11 家传统 VPN + 9 个开源客户端 | 公开官方文档核实 | 核实 NordVPN、ExpressVPN 等 11 家 VPN 管辖权、协议、设备数、审计与价格结构，及 GitHub 仓库地址 |

## 三、待补充与缺失的原始附件

1. 独立“关键词优先级文件”与独立“GEO 长尾问题库”原始文件未在 `vpnbijiao.biz` 目录及附件中提供，已在本项目 `data/keyword-database.json` 与 `data/geo-questions.json` 中基于实际品牌、客户端、VPN 与搜索意图体系进行结构化建立，搜索量统一标注为 `null`（未接入 GSC/Bing 前不虚构数值）。
2. 11 家传统 VPN 的中文区真实测速截图尚未采集，统一标记为 `not_tested` / `unverified`。
