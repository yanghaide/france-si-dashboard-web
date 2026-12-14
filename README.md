# France SI dashboard

Web interface for a private SI, project, consultation and KPI dashboard. Sign in with an authorized email to access the data.

This repository contains the browser interface. Business data is stored in Supabase and protected by authentication and database access policies.

## 网站流量与点击

看板顶部工具栏在「Devis 生成器」前提供「网站流量与点击」入口，仅负责人登录看板后显示。打开 https://yanghai-si.pages.dev/website-analytics.html 。

按用户最新要求，统计页自身无需登录，任何知道地址的人均可读取汇总数据。入口隐藏不构成访问控制。SI 主看板及业务数据的登录和权限不变。

统计页源码为 `website-analytics.html` 和 `website-analytics.js`，与资源中心仓库的 `assets/analytics-dashboard.js` 同步。统计页不读取、刷新、复制或退出 SI 账号；返回按钮只返回看板。数据来自独立汇总表，不公开 SI 业务表。


## 主看板界面规范（2026-12-14）

- 使用纯白画布、白色顶栏、白色卡片与筛选区，正文和边框使用中性灰；绿色仅作品牌、按钮及选中态，客户状态保留语义色。避免大面积浅绿底和泛绿阴影。
- 顶部工具入口靠近退出按钮，包含流量、Devis 和权限管理，显示权限沿用 auth.js。
- 主工作区导航在电脑端平铺，手机端横向滚动；工具栏在窄屏分行并可横向滚动。
- 客户分类与年度潜力筛选分层展示；搜索、排序及条件筛选保持现有 DOM ID 和交互。
- 列表突出客户名称、合作状态、最近进展和待办。手机端保留客户/项目卡片布局；Upsell 宽表在独立容器内横向滚动。
- 详情与编辑侧栏、KPI、Upsell 卡片延续相同的边框、圆角和表单焦点样式。
- 本次仅调整 index.html 展示标记及 app.css，不修改业务 JavaScript、Auth、数据模型、编辑保存或删除权限。
- 样式变更更新首页 CSS 版本参数，避免浏览器长期使用旧样式。手机端不能隐藏功能入口或使整页横向溢出。

## 可分配的访问权限

权限管理只提供「Devis 生成器」和「完整看板」两项，可组合或清空以暂停访问。不再提供独立 Upsell 权限，后台也拒绝新增该角色；Upsell 功能继续包含在完整看板中。
