# France SI dashboard

Web interface for a private SI, project, consultation and KPI dashboard. Sign in with an authorized email to access the data.

This repository contains the browser interface. Business data is stored in Supabase and protected by authentication and database access policies.

## 网站流量与点击

看板顶部工具栏提供「网站流量与点击」入口，在 Devis 生成器之前，仅负责人登录后显示。链接到同域的 https://yanghai-si.pages.dev/website-analytics.html 并在新标签页打开，直接复用 SI 看板已有登录状态。刷新令牌使用与主看板相同的浏览器锁，避免重复刷新；不通过 URL、跨域消息或新窗口传递令牌。流量后台仍验证负责人身份。

流量页源码为 `website-analytics.html` 和 `website-analytics.js`。前者的返回按钮只返回主看板，不退出 SI 账号；主看板退出登录后，已打开的流量页也会停止显示数据。维护时与资源中心仓库的 `assets/analytics-dashboard.js` 同步。
