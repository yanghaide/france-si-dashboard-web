# France SI dashboard

Web interface for a private SI, project, consultation and KPI dashboard. Sign in with an authorized email to access the data.

This repository contains the browser interface. Business data is stored in Supabase and protected by authentication and database access policies.

## 网站流量与点击

看板顶部工具栏在「Devis 生成器」前提供「网站流量与点击」入口，仅负责人登录看板后显示。打开 https://yanghai-si.pages.dev/website-analytics.html 。

按用户最新要求，统计页自身无需登录，任何知道地址的人均可读取汇总数据。入口隐藏不构成访问控制。SI 主看板及业务数据的登录和权限不变。

统计页源码为 `website-analytics.html` 和 `website-analytics.js`，与资源中心仓库的 `assets/analytics-dashboard.js` 同步。统计页不读取、刷新、复制或退出 SI 账号；返回按钮只返回看板。数据来自独立汇总表，不公开 SI 业务表。
