# France SI dashboard

Web interface for a private SI, project, consultation and KPI dashboard. Sign in with an authorized email to access the data.

This repository contains the browser interface. Business data is stored in Supabase and protected by authentication and database access policies.

## 网站流量与点击

看板顶部工具栏提供「网站流量与点击」入口，在 Devis 生成器之前，仅负责人登录后显示。链接到 https://yealinkfr.pages.dev/analytics 并在新标签页打开；流量后台仍单独验证负责人账号，不向新页面传递登录令牌。
