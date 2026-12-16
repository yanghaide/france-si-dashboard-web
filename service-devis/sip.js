(()=>{"use strict";
const el=id=>document.getElementById(id),API="https://vaqkfjkgyzuvamkfwdzn.supabase.co",KEY="sb_publishable_yF_OPkoRcrUZp2xxUtF0NA_btoFvxJI";
const state={products:[],priceProducts:[],services:[],editProducts:[],editServices:[],original:null,originalName:"",canEdit:false,msName:""};
const money=n=>Number(n||0).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2});
const safe=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&#39;"}[c]));
const norm=v=>String(v??"").toUpperCase().replace(/[^A-Z0-9]/g,"");
const value=c=>{let v=c?.value;if(v&&typeof v==="object"&&"result"in v)v=v.result;if(v&&typeof v==="object"&&Array.isArray(v.richText))return v.richText.map(x=>x.text||"").join("");if(v&&typeof v==="object"&&"text"in v)return v.text;return v};
const number=v=>{const n=Number(v);return Number.isFinite(n)?n:0};
function script(name){if(window[name==="exceljs"?"ExcelJS":"JSZip"])return Promise.resolve();return new Promise((resolve,reject)=>{const x=document.createElement("script");x.src="./vendor/"+name+".min.js";x.onload=resolve;x.onerror=()=>reject(new Error("Excel 组件加载失败"));document.head.append(x)})}
async function request(type,method="GET",body,usage=""){
 let session=JSON.parse(localStorage.getItem("france-si-session")||"null");
 if(!session?.access_token)throw new Error("请先登录看板");
 if(session.expires_at<Date.now()/1000+60){const r=await fetch(API+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:session.refresh_token})});if(!r.ok)throw new Error("登录已过期");session=await r.json();session.expires_at=Date.now()/1000+session.expires_in;localStorage.setItem("france-si-session",JSON.stringify(session))}
 const r=await fetch(API+"/functions/v1/service-devis-pricing"+(type==="sip"?"?type=sip"+(usage?"&usage="+usage:""):(usage?"?usage="+usage:"")),{method,headers:{apikey:KEY,Authorization:"Bearer "+session.access_token,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
 const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||"价格表操作失败");return data
}
async function usageEvent(action){try{await request("sip","POST",{action},"event")}catch(error){console.warn("使用日志记录失败",error)}}
function priceStatus(text,error=false){const x=el("sipPriceStatus");if(x){x.textContent=text;x.className="status"+(error?" error":"")}}
function status(text,error=false,id="sipQuoteStatus"){const x=el(id);if(x){x.textContent=text;x.className="status"+(error?" error":"")}}
async function refresh(){
 const sip=await request("sip");
 state.canEdit=!!sip.canEditPricing;state.priceProducts=(sip.rows||[]).filter(x=>x.kind==="SIPProduct");state.services=(sip.rows||[]).filter(x=>x.kind==="SIPAMS");
 if(el("sipPriceName"))el("sipPriceName").textContent=sip.filename||"尚未上传";
 if(el("sipPriceFile"))el("sipPriceFile").disabled=!!sip.filename||!state.canEdit;
 if(el("sipUploadBtn"))el("sipUploadBtn").disabled=!!sip.filename||!state.canEdit;
 if(el("sipDeleteBtn"))el("sipDeleteBtn").disabled=!sip.filename||!state.canEdit;
 if(el("sipPricingPanel"))el("sipPricingPanel").classList.toggle("sip-readonly",!state.canEdit);
 if(el("sipProducts"))el("sipProducts").innerHTML=state.priceProducts.map(x=>'<option value="'+safe(x.sku)+'">'+safe(x.pn)+'</option>').join("");
 if(el("sipServices"))el("sipServices").innerHTML=state.services.map(x=>'<option value="'+safe(x.sku)+'">'+safe(x.pn)+'</option>').join("");
 render()
}
function parsePrice(ws){
 const head=ws.getRow(2);if(norm(value(head.getCell(2)))!=="MODEL"||norm(value(head.getCell(3)))!=="REFNUMBER")throw new Error("SIP 产品表缺少 Model / Ref number 表头");
 const rows=[];for(let r=3;r<=Math.min(ws.rowCount,1000);r++){const row=ws.getRow(r),sku=String(value(row.getCell(2))||"").trim(),pn=String(value(row.getCell(3))||"").trim(),fob=number(value(row.getCell(4))),smrp=number(value(row.getCell(14)));if(!sku||!pn||!fob||!smrp)continue;rows.push({kind:"SIPProduct",sku,pn,fob,smrp,msrp:number(value(row.getCell(15))),term:0})}return rows
}
function parseAms(ws){
 if(norm(value(ws.getRow(3).getCell(1)))!=="MODEL")throw new Error("AMS 工作表缺少 MODEL 表头");
 const rows=[];for(let r=4;r<=Math.min(ws.rowCount,500);r++){const row=ws.getRow(r),base=String(value(row.getCell(1))||"").trim();if(!/^AMS-/i.test(base))continue;
 for(let term=1;term<=3;term++){const pn=String(value(row.getCell(1+term))||"").trim(),fob=number(value(row.getCell(10+term))),list=number(value(row.getCell(4+term))),suggested=number(value(row.getCell(7+term)));if(!pn||!fob||!suggested)continue;rows.push({kind:"SIPAMS",sku:base+"-"+term+"Year",model:base.replace(/^AMS-/i,""),pn,fob,smrp:suggested,msrp:suggested,reseller:suggested,term})}
 }return rows
}
function productFor(text){const n=norm(text);return state.priceProducts.find(x=>norm(x.sku)===n||norm(x.pn)===n)}
function serviceFor(p,term){return state.services.find(x=>x.term===Number(term)&&norm(x.model)===norm(p.sku))}
function serviceByText(text){const n=norm(text);return state.services.find(x=>norm(x.sku)===n||norm(x.pn)===n)}
function quoteProduct(p,rate){const fob=number(p.fob),smrp=number(p.smrp),support=number(p.support),margin=number(p.margin),special=fob-support,landing=special*1.02/rate,reseller=margin>=1?0:landing/(1-margin);return {supportPct:fob?support/fob:0,special,landing,reseller,discount:smrp?(smrp-reseller)/smrp:0}}
function rate(){return Math.max(.001,number(el("sipExchange").value)||1.14)}
function validatedRate(){
 const exchange=Number(el("sipExchange").value);
 if(!Number.isFinite(exchange)||exchange<=0)throw new Error("汇率必须大于 0");
 if(el("sipFrom").value&&el("sipTo").value&&el("sipFrom").value>el("sipTo").value)throw new Error("结束日期不能早于开始日期");
 return exchange;
}
function applyHeader(ws,editing=false){
 for(const [id,ref] of Object.entries({sipProject:"B1",sipFrom:"B3",sipTo:"B4"})){
  const cell=ws.getCell(ref),old=value(cell),next=el(id).value.trim();
  const prior=old instanceof Date?old.toISOString().slice(0,10):String(old??"");
  if(editing&&(prior===next||(!next&&id!=="sipProject"&&prior&&!/^\d{4}-\d{2}-\d{2}$/.test(prior))))continue;
  cell.value=next||null;
 }
 ws.getCell("G1").value=validatedRate();
}
function readHeader(ws){const fields={sipProject:"B1",sipFrom:"B3",sipTo:"B4",sipExchange:"G1"};for(const [id,ref] of Object.entries(fields)){const v=value(ws.getCell(ref));el(id).value=v instanceof Date?v.toISOString().slice(0,10):v==null?"":String(v)}if(!el("sipExchange").value)el("sipExchange").value="1.14"}
function costInput(item,defaultCost,price,qty,key){
 const manual=item.manualCost;
 const amount=manual??defaultCost;
 const fixed=item.fixedMargin!=null;
 if(fixed)price=amount/(1-item.fixedMargin);
 const margin=fixed?(item.fixedMargin*100).toFixed(2)+"%":profitText(amount,price,qty,true);
 const label=Number.isFinite(defaultCost)?defaultCost.toFixed(2):"—";
 return '<td style="min-width:148px"><input type="number" step="any" min="0" aria-label="Coût débarqué (€) · '+key+'" data-cost="'+key+'" data-base="'+defaultCost+'" data-price="'+price+'" data-count="'+qty+'" style="width:100px;min-width:84px" placeholder="'+label+'" value="'+(manual??'')+'"> <button type="button" data-cost-reset title="恢复原成本" aria-label="恢复原成本">↺</button></td><td data-profit>'+profitText(amount,price,qty,false)+'</td><td data-margin>'+margin+'</td><td data-sale>'+(Number.isFinite(price)?money(price):"—")+'</td><td>'+(fixed?"固定 Margin":"固定售价")+'</td>';
}
function profitText(cost,price,qty,percent){
 if(!Number.isFinite(cost)||!Number.isFinite(price)||price<0||percent&&price===0)return '—';
 return percent?((price-cost)*100/price).toFixed(2)+'%':money((price-cost)*qty);
}
function bindCosts(body,lookup){
 function change(field){
  const item=lookup(field.dataset.cost);if(!item)return;
  const value=field.value===""?null:field.valueAsNumber;
  item.manualCost=field.validity.badInput||value<0?NaN:value;
  field.setCustomValidity(Number.isNaN(item.manualCost)?"请输入不小于零的成本":"");
  const row=field.closest("tr");
  const amount=item.manualCost??Number(field.dataset.base),fixed=item.fixedMargin!=null;
  const price=fixed?amount/(1-item.fixedMargin):Number(field.dataset.price);
  row.querySelector("[data-sale]").textContent=Number.isFinite(price)?money(price):"—";
  row.querySelector("[data-profit]").textContent=profitText(amount,price,Number(field.dataset.count),false);
  row.querySelector("[data-margin]").textContent=fixed?(item.fixedMargin*100).toFixed(2)+"%":profitText(amount,price,1,true);
  const discount=row.querySelector("[data-discount]");
  if(discount&&Number(field.dataset.price)>0)discount.textContent=((1-price/Number(field.dataset.price))*100).toFixed(2)+"%";
 }
 body.addEventListener("input",e=>{if(e.target.dataset.cost!==undefined)change(e.target)});
 body.addEventListener("click",e=>{if(e.target.closest("[data-cost-reset]")){const field=e.target.closest("tr").querySelector("[data-cost]");field.value="";change(field)}});
}
function checkedCost(item){
 const v=item.manualCost;
 if(v!=null&&(!Number.isFinite(v)||v<0))throw new Error("Coût débarqué 必须是不小于零的数字。");
 return v;
}
const overrideTitle="Coût saisi (€)",profitTitle="Marge totale (€)";
function originalCost(formula,ref){
 const prefix="IF(ISNUMBER("+ref+"),"+ref+",";
 return formula?.startsWith(prefix)&&formula.endsWith(")")?formula.slice(prefix.length,-1):formula;
}
function costFormula(base,ref,amount){
 return amount==null?base:"IF(ISNUMBER("+ref+"),"+ref+","+base+")";
}
function serviceExtras(sheet,header,row,amount,formula,result){
 const start=13;
 for(const [i,title] of [overrideTitle,profitTitle].entries()){
  const h=sheet.getRow(header).getCell(start+i);
  if(h.value!=null&&h.value!==title)throw new Error("成本或毛利列已有其他内容，请检查模板。");
  h.value=title;h.style=JSON.parse(JSON.stringify(sheet.getRow(header).getCell(start-1).style));
  sheet.getColumn(start+i).width=21;
  const c=row.getCell(start+i);c.style=JSON.parse(JSON.stringify(row.getCell(start-1).style));
  c.value=i?{formula,result}:amount??null;
 }
}

function sipCostCells(p,x,i,editing){
 const price=Number(x.reseller)/rate();
 return costInput(p,(Number(x.fob)-number(x.support))/rate(),price,p.qty,i);
}
bindCosts(el("sipServiceRows"),key=>state.products[+key]);
bindCosts(el("sipEditServices"),key=>state.editServices[+key]);
function render(){
 if(!el("sipProductRows"))return;
 const term=Number(el("sipTerm").value),r=rate();
 el("sipProductRows").innerHTML=state.products.map((p,i)=>{const q=quoteProduct(p,r);return '<tr><td><button data-remove-product="'+i+'">删除</button></td><td>'+safe(p.sku)+'</td><td>'+safe(p.pn)+'</td><td><input data-product-qty="'+i+'" type="number" min="1" value="'+p.qty+'"></td><td>'+money(p.fob)+'</td><td>'+money(p.smrp)+'</td><td>'+money(q.supportPct*100)+'%</td><td><input data-support="'+i+'" type="number" step="0.01" value="'+p.support+'"></td><td>'+money(q.special)+'</td><td>'+money(q.landing)+'</td><td><input data-margin="'+i+'" type="number" min="0" max="99" step="0.1" value="'+(p.margin*100)+'"></td><td>'+money(q.discount*100)+'%</td><td>'+money(q.reseller)+'</td></tr>'}).join("");
 el("sipServiceRows").innerHTML=state.products.map((p,i)=>{const x=p.noService?null:serviceFor(p,p.term||term);return p.noService?'<tr><td><button data-restore-service="'+i+'">恢复</button></td><td colspan="11">'+safe(p.sku)+' 的 AMS 已移除</td></tr>':x?'<tr><td><button data-remove-service="'+i+'">删除</button></td><td>'+safe(x.sku)+'</td><td>'+safe(x.pn)+'</td><td><select data-service-term="'+i+'">'+[1,2,3].map(t=>'<option value="'+t+'"'+(t===x.term?' selected':'')+'>'+t+' 年</option>').join("")+'</select></td><td>'+p.qty+'</td>'+sipCostCells(p,x,i,false)+'<td>'+money(x.fob)+'</td><td>'+money(number(x.reseller)/r)+'</td></tr>':'<tr><td>—</td><td colspan="11">'+safe(p.sku)+' 未找到 '+(p.term||term)+' 年 AMS，请核对或在编辑模式手动添加</td></tr>'}).join("");
}
function dateName(){const p=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Shanghai",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const v=t=>p.find(x=>x.type===t).value;return v("year")+v("month")+v("day")}
function download(buffer,name){const blob=new Blob([buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function styleCopy(src,dst){dst.height=src.height;for(let c=1;c<=12;c++)dst.getCell(c).style=JSON.parse(JSON.stringify(src.getCell(c).style||{}))}
function fillProduct(row,p,exchange){
 if(!(p.fob>0&&p.smrp>0)||!Number.isSafeInteger(Number(p.qty))||p.qty<1)throw new Error(p.sku+" 的数量或价格无效");
 const q=quoteProduct(p,exchange),n=row.number;row.getCell(1).value=p.sku;row.getCell(2).value=p.pn;row.getCell(3).value=Number(p.qty);
 row.getCell(4).value=number(p.fob);row.getCell(5).value=number(p.smrp);
 row.getCell(6).value={formula:"IFERROR(G"+n+"/D"+n+",0)",result:q.supportPct};
 row.getCell(7).value=number(p.support);row.getCell(8).value={formula:"D"+n+"-G"+n,result:q.special};
 row.getCell(9).value={formula:"H"+n+"*1.02/$G$1",result:q.landing};
 row.getCell(10).value=number(p.margin);row.getCell(11).value={formula:"IFERROR((E"+n+"-L"+n+")/E"+n+",0)",result:q.discount};
 row.getCell(12).value={formula:"IFERROR(I"+n+"/(1-J"+n+"),0)",result:q.reseller}
}
function fillService(row,x,qty,exchange,header=9){
 if(!(x.fob>0&&x.reseller>0)||!Number.isSafeInteger(Number(qty))||qty<1)throw new Error(x.sku+" 的数量或服务价格无效");
 const n=row.number,landed=checkedCost(x)??(number(x.fob)-number(x.support))/exchange,reseller=x.fixedMargin!=null?landed/(1-x.fixedMargin):number(x.reseller)/exchange,list=reseller;
 row.getCell(1).value=x.sku;row.getCell(2).value=x.pn;row.getCell(3).value=Number(qty);
 row.getCell(4).value=number(x.fob);row.getCell(5).value={formula:"L"+n,result:list};row.getCell(6).value={formula:"IFERROR(G"+n+"/D"+n+",0)",result:number(x.support)/x.fob};row.getCell(7).value=number(x.support);
 row.getCell(8).value={formula:"D"+n+"-G"+n,result:number(x.fob)-number(x.support)};
 row.getCell(9).value={formula:costFormula("H"+n+"/$G$1","M"+n,x.manualCost),result:landed};
 row.getCell(10).value={formula:"IFERROR((L"+n+"-I"+n+")/L"+n+",0)",result:reseller?(reseller-landed)/reseller:0};
 row.getCell(11).value={formula:"IFERROR((E"+n+"-L"+n+")/E"+n+",0)",result:list?(list-reseller)/list:0};
 row.getCell(12).value={formula:number(x.reseller)+"/$G$1",result:reseller};
 if(x.fixedMargin!=null){
  row.getCell(10).value=x.fixedMargin;
  row.getCell(12).value={formula:"I"+n+"/(1-J"+n+")",result:reseller};
 }
 serviceExtras(row.worksheet,header,row,x.manualCost,"(L"+n+"-I"+n+")*C"+n,(reseller-landed)*qty);
}
async function templateBook(){
 await script("exceljs");const response=await fetch("./sip-template.base64");if(!response.ok)throw new Error("SIP 模板加载失败");
 const binary=atob((await response.text()).trim()),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
 const w=new ExcelJS.Workbook();await w.xlsx.load(bytes);return w
}
function trimQuote(ws,start){
 for(let i=start;i<=ws.rowCount;i++){
  const row=ws.getRow(i);
  if(row.cellCount>12&&row.values.slice(13).some(v=>v!=null))continue;
  row.values=[];row.height=undefined;row.style={};
 }
}
async function exportQuote(){
 if(!state.products.length)throw new Error("请先添加产品");
 const w=await templateBook(),ws=w.getWorksheet("cotation");if(!ws)throw new Error("模板缺少 cotation");
 const source=ws.getRow(10),styles=[];for(let c=1;c<=12;c++)styles[c]=JSON.parse(JSON.stringify(source.getCell(c).style||{}));
 const height=source.height;for(let r=10;r<=Math.max(ws.rowCount,9+state.products.length*2);r++){const row=ws.getRow(r);for(let c=1;c<=12;c++)row.getCell(c).value=null}
 const exchange=validatedRate();applyHeader(ws);let n=10;
 for(const p of state.products){let row=ws.getRow(n++);row.height=height;for(let c=1;c<=12;c++)row.getCell(c).style=JSON.parse(JSON.stringify(styles[c]));fillProduct(row,p,exchange)}
 const missing=[];for(const p of state.products){if(p.noService)continue;const x=serviceFor(p,p.term||el("sipTerm").value);if(!x){missing.push(p.sku);continue}let row=ws.getRow(n++);row.height=height;for(let c=1;c<=12;c++)row.getCell(c).style=JSON.parse(JSON.stringify(styles[c]));fillService(row,{...x,manualCost:p.manualCost},p.qty,exchange)}
 if(missing.length)throw new Error("这些产品没有所选年限的 AMS："+missing.join("、"));
 trimQuote(ws,n);
 for(const sheet of [...w.worksheets])if(sheet.name!=="cotation")w.removeWorksheet(sheet.id);
 w.calcProperties.fullCalcOnLoad=true;download(await w.xlsx.writeBuffer(),"SIP_Devis_"+dateName()+".xlsx")
}
function parseExisting(ws){
 const products=[],services=[];let header=0;
 for(let r=1;r<=Math.min(ws.rowCount,30);r++)if(norm(value(ws.getRow(r).getCell(1)))==="MODELNAME"){header=r;break}
 if(!header)throw new Error("cotation 中找不到 Model Name 表头");
 for(let r=header+1;r<=ws.rowCount;r++){const row=ws.getRow(r),sku=String(value(row.getCell(1))||"").trim();if(!sku)continue;
 const snapshot=[];for(let c=1;c<=12;c++)snapshot[c]=row.getCell(c).value;
 const item={sku,pn:String(value(row.getCell(2))||""),qty:Math.max(1,number(value(row.getCell(3)))||1),sourceRow:r,snapshot,support:number(value(row.getCell(7))),margin:number(value(row.getCell(10)))};
 if(/^AMS-/i.test(sku)){
  const sale=String(row.getCell(12).formula||"").replace(/[\s$]/g,"").toUpperCase();
  if(new RegExp("(^|[^A-Z])J"+r+"(?![0-9])").test(sale)){
   if(value(row.getCell(10))==null||item.margin>=1)throw new Error("请检查第 "+r+" 行的 Margin");
   item.fixedMargin=item.margin;
  }
  item.fob=number(value(row.getCell(4)));item.reseller=(number(value(row.getCell(12)))||number(value(row.getCell(5))))*(number(value(ws.getCell("G1")))||1.14);
  if(value(ws.getRow(header).getCell(13))===overrideTitle&&value(row.getCell(13))!=null)item.manualCost=Number(value(row.getCell(13)));
  services.push(item);
 }else products.push(item)
 }return {products,services,header}
}
function renderEdit(){
 const filterProduct=norm(el("sipEditProductSearch").value),filterService=norm(el("sipEditServiceSearch").value);
 el("sipEditProducts").innerHTML=state.editProducts.map((p,i)=>({p,i})).filter(({p})=>!filterProduct||norm(p.sku+" "+p.pn).includes(filterProduct)).map(({p,i})=>'<tr><td><button data-edit-remove-product="'+i+'">删除</button></td><td>'+safe(p.sku)+'</td><td>'+safe(p.pn)+'</td><td><input data-edit-product-qty="'+i+'" type="number" min="1" value="'+p.qty+'"></td><td><input data-edit-support="'+i+'" type="number" step="0.01" value="'+p.support+'"></td><td><input data-edit-margin="'+i+'" type="number" step="0.1" value="'+(p.margin*100)+'"></td></tr>').join("");
 el("sipEditServices").innerHTML=state.editServices.map((p,i)=>({p,i})).filter(({p})=>!filterService||norm(p.sku+" "+p.pn).includes(filterService)).map(({p,i})=>'<tr><td><button data-edit-remove-service="'+i+'">删除</button></td><td>'+safe(p.sku)+'</td><td>'+safe(p.pn)+'</td><td><input data-edit-service-qty="'+i+'" type="number" min="1" value="'+p.qty+'"></td>'+sipCostCells(p,p,i,true)+'</tr>').join("")
}
const valueFromSnapshot=v=>v?.result??v;
async function exportEdit(){
 if(!state.original)throw new Error("请先上传已有 Devis");
 await script("exceljs");const w=new ExcelJS.Workbook();await w.xlsx.load(state.original);const ws=w.getWorksheet("cotation");if(!ws)throw new Error("找不到 cotation");
 const parsed=parseExisting(ws);
 const managed=value(ws.getRow(parsed.header).getCell(13))===overrideTitle&&value(ws.getRow(parsed.header).getCell(14))===profitTitle;
 if(!managed&&state.editServices.length&&[13,14].some(k=>ws.getColumn(k).values.some(v=>v!=null&&v!=="")))throw new Error("M/N 列已有其他内容，无法安全写入成本和毛利。");
 const kept=state.editProducts.concat(state.editServices);
 if(!kept.length)throw new Error("请至少保留一条明细");
 const exchange=validatedRate(),previous=number(value(ws.getCell("G1")))||1.14;
 const start=parsed.header+1,source=parsed.products.concat(parsed.services);
 const snapshots=new Map();
 for(const p of source){
  const row=ws.getRow(p.sourceRow);
  snapshots.set(p.sourceRow,{formulas:Array.from({length:12},(_,i)=>row.getCell(i+1).formula),height:row.height,styles:Array.from({length:12},(_,i)=>JSON.parse(JSON.stringify(row.getCell(i+1).style||{}))),fob:number(value(row.getCell(4))),smrp:number(value(row.getCell(5))),reseller:number(value(row.getCell(12)))});
 }
 const last=Math.max(start-1,...snapshots.keys()),end=Math.max(last,start+kept.length-1);
 for(let i=start;i<=end;i++){
  const row=ws.getRow(i);
  if(!snapshots.has(i)&&row.actualCellCount)throw new Error("第 "+i+" 行含其他内容，无法安全覆盖");
 }
 let dest=start;
 for(const p of kept){
  const old=snapshots.get(p.sourceRow),style=old||snapshots.values().next().value;
  const row=ws.getRow(dest++);if(managed){row.getCell(13).value=null;row.getCell(14).value=null}
  if(style){row.height=style.height;style.styles.forEach((v,i)=>row.getCell(i+1).style=JSON.parse(JSON.stringify(v)))}
  const item=old?{...p,fob:old.fob,smrp:old.smrp,reseller:(old.reseller||old.smrp)*previous}:p;
  if(!(item.fob>0)||!(item.smrp>0))throw new Error(p.sku+" 缺少价格，请先在 Excel 中重新计算并保存");
  const service=/^AMS-/i.test(p.sku);
  if(service)fillService(row,item,p.qty,exchange,parsed.header);
  else fillProduct(row,item,exchange);
  if(old)old.formulas.forEach((formula,i)=>{
   const k=i+1;
   if(!formula||k===3||(!service&&((k===7&&number(valueFromSnapshot(p.snapshot[7]))!==p.support)||(k===10&&number(valueFromSnapshot(p.snapshot[10]))!==p.margin))))return;
   const target=row.getCell(k),cached=value(target);
   let moved=formula.replace(/"(?:[^"]|"")*"|'(?:[^']|'')*'|(?<![\w.])(\$?[A-Z]{1,3})(\d+)(?![\w.!(])/g,
    (token,col,r)=>col&&Number(r)===p.sourceRow?col+row.number:token);
   if(service&&k===9)moved=costFormula(originalCost(moved,"M"+row.number),"M"+row.number,item.manualCost);
   target.value={formula:moved,...(typeof cached==="number"?{result:cached}:{})};
  });
 }
 if(dest<=ws.rowCount&&dest<=last){
  if(managed)for(let j=dest;j<=last;j++){ws.getRow(j).getCell(13).value=null;ws.getRow(j).getCell(14).value=null}
  if(ws.rowCount===last||ws.getRows(last+1,ws.rowCount-last).every(row=>!row.actualCellCount))trimQuote(ws,dest);
  else for(let i=dest;i<=last;i++)for(let c=1;c<=12;c++)ws.getRow(i).getCell(c).value=null;
 }
 applyHeader(ws,true);w.calcProperties.fullCalcOnLoad=true;download(await w.xlsx.writeBuffer(),state.originalName)
}
function bind(){
 el("sipUploadBtn")?.addEventListener("click",async()=>{const f=el("sipPriceFile").files[0];if(!f){priceStatus("请选择 SIP 价格表",true);return}if(f.size>12*1024*1024){priceStatus("文件超过 12 MB",true);return}
 try{priceStatus("正在读取 SIP 产品及 AMS…");await script("exceljs");const w=new ExcelJS.Workbook();await w.xlsx.load(await f.arrayBuffer());
 const product=w.worksheets.find(x=>norm(value(x.getRow(2).getCell(3)))==="REFNUMBER"),ams=w.worksheets.find(x=>norm(value(x.getRow(3).getCell(1)))==="MODEL"&&/^AMS/i.test(x.name));
 if(!product||!ams)throw new Error("找不到 SIP 产品或 AMS 工作表");
 const products=parsePrice(product),services=parseAms(ams);if(!products.length||!services.length)throw new Error("未读取到 SIP 产品或 AMS 服务，请检查价格表");
 await request("sip","POST",{filename:f.name,rows:products.concat(services)});await refresh();priceStatus("已保存：产品 "+products.length+" 项、AMS "+services.length+" 项")
 }catch(e){priceStatus(e.message,true)}});
 el("sipDeleteBtn")?.addEventListener("click",async()=>{if(!confirm("删除 SIP 价格表？删除后才能重新上传。"))return;try{await request("sip","DELETE");await refresh();priceStatus("SIP 价格表已删除")}catch(e){priceStatus(e.message,true)}});
 if(!el("sipQuoteMode"))return;
 document.querySelectorAll("[data-sip-mode]").forEach(b=>b.addEventListener("click",()=>{const edit=b.dataset.sipMode==="edit";el("sipQuoteMode").hidden=edit;el("sipEditMode").hidden=!edit;document.querySelectorAll("[data-sip-mode]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))}));
 el("sipTerm").addEventListener("change",()=>{for(const p of state.products){if(p.term!==Number(el("sipTerm").value))p.manualCost=null;p.term=Number(el("sipTerm").value)}render()});el("sipExchange").addEventListener("input",()=>{render();renderEdit()});
 el("sipGlobalMargin").addEventListener("change",()=>{const v=Math.min(.99,Math.max(0,number(el("sipGlobalMargin").value))/100);state.products.forEach(p=>p.margin=v);state.editProducts.forEach(p=>p.margin=v);render();renderEdit()});
 el("sipAddProduct").addEventListener("click",()=>{const p=productFor(el("sipProductSearch").value);if(!p)return status("未找到产品，请从搜索结果选择",true);state.products.push({...p,qty:Math.max(1,Math.floor(number(el("sipQuantity").value)||1)),support:0,margin:Math.min(.99,Math.max(0,number(el("sipGlobalMargin").value))/100),term:Number(el("sipTerm").value)});el("sipProductSearch").value="";render();status("")});
 el("sipProductSearch").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();el("sipAddProduct").click()}});
 el("sipProductRows").addEventListener("change",e=>{const t=e.target.dataset;if(t.productQty!==undefined)state.products[+t.productQty].qty=Math.max(1,Math.floor(number(e.target.value)||1));if(t.support!==undefined)state.products[+t.support].support=number(e.target.value);if(t.margin!==undefined)state.products[+t.margin].margin=Math.min(.99,Math.max(0,number(e.target.value))/100);render()});
 el("sipProductRows").addEventListener("click",e=>{const t=e.target.dataset;if(t.removeProduct!==undefined){state.products.splice(+t.removeProduct,1);render()}});
 el("sipServiceRows").addEventListener("change",e=>{if(e.target.dataset.serviceTerm!==undefined){state.products[+e.target.dataset.serviceTerm].manualCost=null;state.products[+e.target.dataset.serviceTerm].term=number(e.target.value);render()}});
 el("sipServiceRows").addEventListener("click",e=>{if(e.target.dataset.removeService!==undefined){state.products[+e.target.dataset.removeService].noService=true;render()}if(e.target.dataset.restoreService!==undefined){state.products[+e.target.dataset.restoreService].noService=false;render()}});
 el("sipExport").addEventListener("click",()=>exportQuote().then(()=>{void usageEvent("export_quote");status("已导出 SIP 报价")}).catch(e=>status(e.message,true)));
 el("sipDevisFile").addEventListener("change",async()=>{try{const f=el("sipDevisFile").files[0];state.original=null;state.editProducts=[];state.editServices=[];renderEdit();if(!f)return;await script("exceljs");const buf=await f.arrayBuffer();const w=new ExcelJS.Workbook();await w.xlsx.load(buf);const sheet=w.getWorksheet("cotation");if(!sheet)throw new Error("找不到 cotation 工作表");const parsed=parseExisting(sheet);if(f!==el("sipDevisFile").files[0])return;state.original=buf;state.originalName=f.name;readHeader(sheet);state.editProducts=parsed.products;state.editServices=parsed.services;renderEdit();status("读取产品 "+parsed.products.length+" 项、服务 "+parsed.services.length+" 项",false,"sipEditStatus")}catch(e){status(e.message,true,"sipEditStatus")}});
 ["sipEditProductSearch","sipEditServiceSearch"].forEach(id=>el(id).addEventListener("input",renderEdit));
 el("sipEditAddProduct").addEventListener("click",()=>{const p=productFor(el("sipEditProductSku").value);if(!p)return status("未找到产品",true,"sipEditStatus");state.editProducts.push({...p,qty:Math.max(1,Math.floor(number(el("sipEditProductQty").value)||1)),support:0,margin:Math.min(.99,Math.max(0,number(el("sipGlobalMargin").value))/100)});renderEdit()});
 el("sipEditAddService").addEventListener("click",()=>{const p=serviceByText(el("sipEditServiceSku").value);if(!p)return status("未找到服务",true,"sipEditStatus");state.editServices.push({...p,fixedMargin:state.editServices.find(x=>x.sourceRow)?.fixedMargin??null,qty:Math.max(1,Math.floor(number(el("sipEditServiceQty").value)||1))});renderEdit()});
 el("sipEditProducts").addEventListener("change",e=>{const t=e.target.dataset,p=state.editProducts[+(t.editProductQty??t.editSupport??t.editMargin)];if(t.editProductQty!==undefined)p.qty=Math.max(1,Math.floor(number(e.target.value)||1));if(t.editSupport!==undefined)p.support=number(e.target.value);if(t.editMargin!==undefined)p.margin=Math.min(.99,Math.max(0,number(e.target.value))/100);renderEdit()});
 el("sipEditServices").addEventListener("change",e=>{if(e.target.dataset.editServiceQty!==undefined){state.editServices[+e.target.dataset.editServiceQty].qty=Math.max(1,Math.floor(number(e.target.value)||1));renderEdit()}});
 el("sipEditProducts").addEventListener("click",e=>{if(e.target.dataset.editRemoveProduct!==undefined){state.editProducts.splice(+e.target.dataset.editRemoveProduct,1);renderEdit()}});
 el("sipEditServices").addEventListener("click",e=>{if(e.target.dataset.editRemoveService!==undefined){state.editServices.splice(+e.target.dataset.editRemoveService,1);renderEdit()}});
 el("sipEditExport").addEventListener("click",()=>exportEdit().then(()=>{void usageEvent("export_edit");status("已导出新 Devis",false,"sipEditStatus")}).catch(e=>status(e.message,true,"sipEditStatus")));
 el("sipLogout")?.addEventListener("click",()=>{localStorage.removeItem("france-si-session");location.replace("../")})
}
async function start(){bind();try{await refresh();const session=JSON.parse(localStorage.getItem("france-si-session")||"null");if(session?.access_token){const access=await fetch(API+"/functions/v1/access-admin/resolve",{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+session.access_token}}).catch(()=>null);if(access?.ok){const info=await access.json();el("devisLogLink").hidden=!info.isOwner}}if(el("sipQuoteMode"))document.querySelector("main").hidden=false}catch(e){if(el("sipAccessError")){el("sipAccessError").textContent=e.message;el("sipAccessError").hidden=false}else priceStatus(e.message,true)}}
start();
})();