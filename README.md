# 法国 SI 推进看板 · 线上前端

[打开看板](https://yanghai-si.pages.dev/) · [网站流量与点击](https://yanghai-si.pages.dev/website-analytics) · [Devis 使用与维护说明](service-devis/README.md) · [客户资源中心](https://yealinkfr.pages.dev/)

看板用于跟踪法国 SI 客户、项目机会、方案咨询、待办、归档、KPI 和 Upsell。输入授权邮箱并打开邮件中的登录链接后，按账号权限使用看板或 Devis 报价工具。

## 仓库分工

本仓库保存 Cloudflare Pages 使用的静态前端。SI 业务数据保存于 Supabase，前端通过已授权的业务接口读取和保存。Supabase 函数、服务端权限和前端生成脚本在内部源码仓库维护。涉及数据模型、接口或权限规则时，分别更新对应的后端与前端，按各自流程部署和验证。

| 入口或文件 | 职责 |
| --- | --- |
| [index.html](index.html)、[app.css](app.css) | 主看板布局、导航、筛选、列表、侧栏与移动端显示 |
| [app.js](app.js)、[upsell-model.js](upsell-model.js) | 业务交互、加载和保存，以及 Upsell 项目分组与指标 |
| [auth.js](auth.js)、[config.js](config.js) | 邮箱登录、会话、授权请求、可见入口及前端服务配置 |
| [service-devis/](service-devis/README.md) | MS、SIP Phone、已有报价编辑及操作日志 |
| [website-analytics.html](website-analytics.html)、[website-analytics.js](website-analytics.js) | 客户资源中心流量与点击汇总 |
| [_headers](_headers) | Cloudflare Pages 的响应头配置 |

## 账号与访问权限

| 访问范围 | 登录后的行为 |
| --- | --- |
| 完整看板 | 使用 SI、项目、方案咨询、待办、归档、KPI、Upsell 和 Devis |
| 仅 Devis | 直接进入报价工具 |
| 暂停访问 | 清空可分配角色后暂停业务访问 |

权限管理提供「完整看板」和「Devis 生成器」两项，Upsell 随完整看板开放。负责人可从顶部工具栏进入权限管理和网站统计。服务端负责核验业务访问权限，页面入口按已返回的权限显示。

## 网站流量与点击

[统计页](https://yanghai-si.pages.dev/website-analytics) 可直接读取客户资源中心的公开汇总。登录后的 SI 看板只向负责人显示快捷入口。统计页独立于 SI 登录会话，返回按钮只返回看板。

- 默认显示「全部历史」，支持今天、最近 7、30、90 天以及按页面筛选，可导出点击明细 CSV。
- 浏览和点击按小时汇总，按北京时间展示。跨度超过 120 天的趋势按月展示。汇总历史持续保留，限流计数器按 180 天清理。
- PDF、PPT 数字统计的是入口点击次数。看板使用独立的资源中心汇总数据。
- `website-analytics.js` 与 [客户资源中心的报表脚本](https://github.com/yanghaide/yealinkfr/blob/main/assets/analytics-dashboard.js) 同步维护。调整筛选、统计字段或导出时，同时检查两处；新增统计页面时同步核对两处页面选项。

## 主看板界面约定

- 使用白色页面、顶栏、卡片与筛选区，正文和边框使用中性灰。绿色用于品牌、按钮与选中态，客户状态沿用语义色。
- 顶部工具靠近退出按钮。桌面端主导航平铺，手机端可横向滚动；工具栏在窄屏分行。
- 客户分类与年度潜力分层筛选。保留搜索、排序与条件筛选依赖的 DOM ID。列表突出客户名称、合作状态、最近进展及待办。
- 手机端保留客户和项目卡片，Upsell 宽表在自己的容器内滚动。详情、编辑侧栏、KPI 与 Upsell 沿用统一的边框、圆角和焦点样式。
- 修改样式或脚本后更新引用的版本参数，并检查手机端的工具入口与页面横向溢出。

## 本地预览与上线核对

在仓库根目录启动静态预览，然后打开 `http://localhost:8000/`。登录、保存和角色回归使用已配置的环境与测试账号。

```bash
python -m http.server 8000
```

1. 修改生成的前端文件前，先对比内部源码与主分支。回写时逐文件合并，保留线上单独维护的登录、报价、流量和导航。
2. 用测试记录核对客户筛选、手输日期、编辑保存、待办、归档及项目关联。新增 Upsell 跟进后刷新，确认产品、项目与历史记录显示正确。
3. 分别验证完整看板、仅 Devis 和暂停访问，检查负责人入口及退出行为。用手机宽度检查导航、报价入口和表格滚动。
4. 发布后在 Cloudflare Pages 查看部署记录，并从 [线上看板](https://yanghai-si.pages.dev/) 核对变更。涉及报价时按 [Devis 检查清单](service-devis/README.md) 回归；涉及统计时验证直接访问、筛选、CSV 和返回按钮。
5. 提交前检查差异。客户与项目数据、内部价格表、报价文件、登录凭证和服务端密钥保留在各自授权的系统中。

文档更新于 2026-12-15。
