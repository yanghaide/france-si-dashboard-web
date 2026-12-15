# Yealink France · Devis 报价工具

从 [SI 看板](https://yanghai-si.pages.dev/) 的「Devis 生成器」进入。登录后按账号权限使用。报价导出前需人工核对型号、PN、数量、服务期限和价格。

| 页面 | 用途 | 主要文件 |
| --- | --- | --- |
| [MS](https://yanghai-si.pages.dev/service-devis/) | 产品、服务、产品＋服务、编辑已有 Devis | [index.html](index.html)、[service-devis.js](service-devis.js)、[service-devis.css](service-devis.css) |
| [SIP Phone](https://yanghai-si.pages.dev/service-devis/sip.html) | 话机和 AMS、编辑已有报价 | [sip.html](sip.html)、[sip.js](sip.js)、[sip.css](sip.css) |
| [Log](log.html) | 查看操作记录 | `log.html` |

## MS 报价

1. 确认当前价格表。产品读取 `Price`，延保读取 `Warranty-AMS(new)`，Partner PrimeCare 读取 `Partner PrimeCare`。更新共享价格表前先核对工作表名称、表头、币种和版本。
2. 新报价选择「产品」或「产品＋服务」，设置客户等级、会议室数量和额外折扣。按型号与 PN 核对同名产品的不同版本。服务行的 Prix revendeur 等于服务 SMRP。
3. 选择「服务」可上传含 `Devis` 工作表的客户文件（.xlsx 或 .xlsm）。核对识别出的型号、数量、服务类型和年限。导出时在原报价后留两行再追加服务。
4. 选择「编辑已有 Devis」可增删产品和服务行。导出沿用上传文件名，保留销售资料、其他工作表及未修改区域。使用副本检查公式和格式，含宏文件另行检查宏是否保留。

## SIP Phone 报价

- 分别核对 SIP 产品与 AMS 工作表。填写项目编号、起止日期和 Exchange rate。Itancia Margin 可统一设置，也可逐行调整。已有文件使用 `cotation` 工作表。
- 产品行按 Special FOB、落地成本和 Itancia Margin 计算。AMS 按型号及 1、2、3 年服务期限匹配。出现缺失提示时检查对应 SKU 和期限。
- **AMS 的 SMRP = Reseller Price = 价格表中的服务报价 ÷ 当前 Exchange rate**。页面默认值为 1.14，计算应使用当前填写的汇率。导出时核对表头 G1、SMRP 列 E 和 Reseller Price 列 L。
- 回归示例：服务报价为 114，汇率为 1.14 时两列均为 100。改成 1.20 后两列均为 95。分别检查网页预览和 Excel 重算结果，避免重复换算。

## 维护与验收

- MS 与 SIP 分开测试。使用脱敏样本，覆盖新建、服务匹配、编辑、删除行、导出和重新打开。检查数量、金额、公式引用、原销售资料及其他工作表。
- 验证编辑弹窗可以正常打开和关闭。测试导出无需替换或删除线上共享价格表。
- 修改脚本或样式时，同步更新对应 HTML 的资源版本参数。确认从看板、报价页和 Log 之间跳转时登录状态正常。
- 客户文件、内部价格表、登录凭证和服务端密钥不得提交到前端仓库。看板权限及发布检查见[上级 README](../README.md)。
