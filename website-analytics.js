"use strict";
const BASE="https://vaqkfjkgyzuvamkfwdzn.supabase.co",KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhcWtmamtneXp1dmFta2Z3ZHpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzODgyMjQsImV4cCI6MjExMDk2NDIyNH0.B2hjFEfzreHz9FTw3rk_T-aFT9gDcgkV1yi6Yhc2Wog",ENDPOINT=BASE+"/functions/v1/portal-analytics";
const $=id=>document.getElementById(id),fmt=n=>Number(n||0).toLocaleString("zh-CN");
const names={"/":"首页","/vc":"VC","/casque":"Casque","/esg":"ESG","/security":"Sécurité","/annonces":"Annonces","/search":"搜索页","/casque-comparatif":"耳机交互对比","/casque-guide-brand":"耳机品牌介绍","/casque-guide-solution-fr":"耳机方案指南","/casque-guide":"耳机选型指南","/vc-guide-selection":"VC 选型指南","/vc-cases":"VC 客户案例","/vc-bonduelle":"Bonduelle","/vc-bls":"BLS","/vc-rts":"RTS","/vc-siemens-energy":"Siemens Energy","/vc-autotrader":"Autotrader","/vc-harrow-council":"Harrow Council","/vc-exeter":"University of Exeter Students’ Guild","/vc-sofigate":"Sofigate","/vc-mekonomen":"Mekonomen","/vc-melbourne-polytechnic":"Melbourne Polytechnic","/vc-st-john-victoria":"St John Ambulance Victoria"};
const kinds={link:"页面 / 链接",pdf:"PDF 下载",ppt:"PPT",guide:"指南",tool:"官方工具",feedback:"反馈",interaction:"操作"};

let report=null,generation=0;
function status(s,error=false){$("status").textContent=s;$("status").classList.toggle("error",error);}
function blank(){resetTrend();for(const k of ["views","clicks","pdf","ppt"])$(k).textContent="—";for(const k of ["content","pages","sources","devices","trend"])$(k).replaceChildren();report=null;$("export").disabled=true;}
function td(tr,text,tag="td"){const el=document.createElement(tag);el.textContent=text;tr.append(el);return el;}
function rows(id,data,fn,colspan){const body=$(id);body.replaceChildren();if(!data.length){const tr=document.createElement("tr"),cell=td(tr,"暂无数据");cell.colSpan=colspan;cell.className="empty";body.append(tr);return;}for(const row of data){const tr=document.createElement("tr");fn(tr,row);body.append(tr);}}
const percent = new Intl.NumberFormat("zh-CN", {style: "percent", maximumFractionDigits: 1});
function breakdown(id, data, views, label) {
 const ranked = [...data].sort((a, b) => b.hits - a.hits);
 rows(id, ranked, (tr, row) => {
  td(tr, label(row));
  td(tr, fmt(row.hits));
  const share = views > 0 ? row.hits / views : 0;
  const cell = td(tr, views > 0 ? percent.format(share) : "—");
  if (views > 0) {
   const bar = document.createElement("progress");
   bar.className = "share-bar";
   bar.max = 1;
   bar.value = share;
   bar.setAttribute("aria-hidden", "true");
   cell.append(bar);
  }
 }, 3);
}
function resetTrend(){
 const svg=$('trend');
 $('trend-info').hidden=true;
 svg.onclick=svg.onpointermove=svg.onpointerleave=svg.onkeydown=null;
 svg.removeAttribute('tabindex');
 $('trend-prev').onclick=$('trend-next').onclick=null;
}
function drawTrend(data,days){
 resetTrend();
 const svg=$("trend");svg.replaceChildren();$("trend-empty").hidden=data.length>0;
 const points=[],now=new Date(Date.now()+8*3600000),today=now.toISOString().slice(0,10);
 const start=days?new Date(Date.parse(today)-(days-1)*86400000).toISOString().slice(0,10):data[0]?.day||today;
 const monthly=Date.parse(today)-Date.parse(start)>=120*86400000;
 const key=d=>monthly?d.slice(0,7):d.slice(0,10);
 const sums=new Map();
 for(const row of data){const day=key(row.day),p=sums.get(day)||{day,views:0,clicks:0};p.views+=Number(row.views||0);p.clicks+=Number(row.clicks||0);sums.set(day,p)}
 for(let d=new Date(monthly?start.slice(0,7)+'-01':start);d<=now;monthly?d.setUTCMonth(d.getUTCMonth()+1):d.setUTCDate(d.getUTCDate()+1)){
 const day=key(d.toISOString());points.push(sums.get(day)||{day,views:0,clicks:0})}
 svg.setAttribute('aria-label',monthly?'访问与点击按月趋势':'访问与点击按日趋势');
 const max=Math.max(1,...points.flatMap(p=>[p.views,p.clicks]));const NS="http://www.w3.org/2000/svg";
 const el=(tag,attrs,text)=>{const n=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;svg.append(n);return n;};
 for(let i=0;i<=4;i++){const y=15+i*42;el("line",{x1:46,x2:985,y1:y,y2:y,stroke:"#e6ede8"});el("text",{x:38,y:y+4,"text-anchor":"end",fill:"#7b8981","font-size":11},Math.round(max*(1-i/4)));}
 const xAt = i => points.length === 1 ? 515.5 : 46 + 939 * i / (points.length - 1);
 const yAt = value => 183 - value / max * 168;
 for (const [metric, color, label] of [["views", "#078855", "浏览"], ["clicks", "#68a9d4", "点击"]]) {
  el("polyline", {
   points: points.map((p, i) => xAt(i) + "," + yAt(p[metric])).join(" "),
   fill: "none", stroke: color, "stroke-width": 2.5, "stroke-linejoin": "round"
  });
  points.forEach((p, i) => {
   const dot = el("circle", {cx: xAt(i), cy: yAt(p[metric]), r: points.length > 30 ? 2 : 4, fill: color});
   dot.setAttribute("pointer-events","none");
  });
 }
 const tickCount = Math.min(points.length, svg.clientWidth < 480 ? 4 : 7);
 for (let tick = 0; tick < tickCount; tick++) {
  const i = tickCount === 1 ? 0 : Math.round(tick * (points.length - 1) / (tickCount - 1));
  const {day} = points[i];
  const anchor = tickCount === 1 ? "middle" : tick === 0 ? "start" : tick === tickCount - 1 ? "end" : "middle";
  el("text", {"data-index":i,x: xAt(i), y: 210, "text-anchor": anchor, fill: "#7b8981", "font-size": 11}, monthly ? day : day.slice(5));
 }
 if(!data.length||!points.length)return;
 const last=points.length-1,prev=$('trend-prev'),next=$('trend-next');
 const guide=el('line',{y1:9,y2:186,stroke:'#617f72','stroke-dasharray':'4 4','pointer-events':'none'});
 const marks=['#078855','#68a9d4'].map(fill=>el('circle',{r:6,fill,stroke:'white','stroke-width':2,'pointer-events':'none'}));
 let selected=last,visible=-1,pinned=false;
 function show(i){
  if(i===visible)return;
  visible=i;
  const point=points[i],x=xAt(i);
  guide.setAttribute('x1',x);guide.setAttribute('x2',x);
  marks.forEach((dot,j)=>{
   dot.setAttribute('cx',x);dot.setAttribute('cy',yAt(j?point.clicks:point.views));
   dot.setAttribute('r',!j&&point.views===point.clicks?10:6);
  });
  $('trend-date').textContent=point.day+(monthly?' 月汇总':'');
  $('trend-views').textContent=fmt(point.views);
  $('trend-clicks').textContent=fmt(point.clicks);
  prev.disabled=i===0;next.disabled=i===last;
 }
 function nearest(e){
  if(e.target.hasAttribute('data-index'))return Number(e.target.getAttribute('data-index'));
  const m=svg.getScreenCTM();
  if(!m)return selected;
  const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
  return Math.max(0,Math.min(last,Math.round((x-xAt(0))*last/939)));
 }
 function pick(i){pinned=true;selected=Math.max(0,Math.min(last,i));show(selected)}
 svg.onclick=e=>{const i=nearest(e);if(pinned&&selected===i)pinned=false;else pick(i)};
 svg.onpointermove=e=>{if(!pinned&&e.pointerType==='mouse')show(nearest(e))};
 svg.onpointerleave=()=>show(selected);
 svg.tabIndex=0;
 svg.setAttribute('aria-label',(monthly?'按月':'按日')+'浏览与点击趋势，点击选择或按左右方向键切换');
 svg.onkeydown=e=>{
  if(e.key==='Escape'){pinned=false;show(selected);return}
  const dest={ArrowLeft:visible-1,ArrowRight:visible+1,Home:0,End:last};
  if(Object.hasOwn(dest,e.key)){e.preventDefault();pick(dest[e.key])}
 };
 prev.onclick=()=>pick(selected-1);next.onclick=()=>pick(selected+1);
 prev.setAttribute('aria-label',monthly?'上个月':'上一天');next.setAttribute('aria-label',monthly?'下个月':'下一天');
 $('trend-info').hidden=false;show(last);
}
function render(data){report=data;for(const k of ["views","clicks","pdf","ppt"])$(k).textContent=fmt(data.totals[k]);drawTrend(data.daily,Number($("days").value));
 rows("content",data.content,(tr,r)=>{const cell=td(tr,""),strong=document.createElement("strong");strong.textContent=r.label||r.target||"未命名内容";cell.append(strong);if(r.target){const small=document.createElement("small");small.textContent=r.target;cell.append(small);}const type=td(tr,""),badge=document.createElement("span");badge.className="type";badge.textContent=kinds[r.kind]||r.kind;type.append(badge);td(tr,names[r.page]||r.page);td(tr,fmt(r.hits));},4);
 rows("pages",[...data.pages].sort((a,b)=>b.views-a.views||b.clicks-a.clicks),(tr,r)=>{td(tr,names[r.page]||r.page);td(tr,fmt(r.views));td(tr,fmt(r.clicks));},3);
 breakdown("sources", data.sources, data.totals.views, r => r.referrer || "直接访问 / 站内跳转 / 来源未提供");
 breakdown("devices", data.devices, data.totals.views, r => ({desktop: "电脑", mobile: "手机", tablet: "平板"})[r.device] || r.device);
 $("export").disabled=!data.content.length;
 const date=new Date(data.generated_at).toLocaleString("zh-CN",{timeZone:"Asia/Shanghai",hour12:false});status("已更新："+date+"（北京时间）"+(data.totals.views===0&&data.totals.clicks===0?" · 所选时段暂无数据":""));
}

async function load(){
 const run=++generation;$("refresh").disabled=true;blank();status("正在获取统计数据…");
 try{
  const params=new URLSearchParams({days:$("days").value,page:$("page").value});
  const r=await fetch(ENDPOINT+"?"+params,{headers:{apikey:KEY,Authorization:"Bearer "+KEY},cache:"no-store"});
  if(run!==generation)return;
  if(!r.ok)throw Error("统计服务暂时不可用，请稍后重试");
  const data=await r.json();if(run!==generation)return;render(data);
 }catch(e){if(run===generation)status(e.message,true);}
 finally{if(run===generation)$("refresh").disabled=false;}
}
$("refresh").addEventListener("click",load);$("days").addEventListener("change",load);$("page").addEventListener("change",load);
$("signout").textContent=location.origin==="https://yanghai-si.pages.dev"?"返回 SI 看板":"返回资源中心";
$("signout").addEventListener("click",()=>location.assign(location.origin==="https://yanghai-si.pages.dev"?"./":"index.html"));
try{$("exclude").checked=localStorage.getItem("yealink.analytics.exclude")==="1";}catch{}
$("exclude").addEventListener("change",()=>{try{localStorage.setItem("yealink.analytics.exclude",$("exclude").checked?"1":"0");status("已"+($("exclude").checked?"排除":"恢复")+"当前浏览器在资源中心的后续统计。");}catch{status("浏览器禁止保存此设置",true);}});
$("export").addEventListener("click",()=>{if(!report)return;const esc=v=>{let s=String(v??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};const rows=[["内容","类型","来源页面","目标","点击次数"],...report.content.map(r=>[r.label,kinds[r.kind]||r.kind,names[r.page]||r.page,r.target,r.hits])];const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.map(r=>r.map(esc).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));a.download="yealink-content-clicks-"+new Date().toISOString().slice(0,10)+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
try{sessionStorage.removeItem("yealink.portal.analytics.session");}catch{}
$("dashboard").hidden=false;
load();
