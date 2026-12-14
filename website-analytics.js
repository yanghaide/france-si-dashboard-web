"use strict";
const BASE="https://vaqkfjkgyzuvamkfwdzn.supabase.co",KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhcWtmamtneXp1dmFta2Z3ZHpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzODgyMjQsImV4cCI6MjExMDk2NDIyNH0.B2hjFEfzreHz9FTw3rk_T-aFT9gDcgkV1yi6Yhc2Wog",ENDPOINT=BASE+"/functions/v1/portal-analytics",SESSION="yealink.portal.analytics.session";
const $=id=>document.getElementById(id),fmt=n=>Number(n||0).toLocaleString("zh-CN");
const names={"/":"首页","/vc":"VC","/casque":"Casque","/esg":"ESG","/security":"Sécurité","/annonces":"Annonces","/search":"搜索页","/casque-comparatif":"耳机交互对比","/casque-guide-brand":"耳机品牌介绍","/casque-guide-solution-fr":"耳机方案指南","/casque-guide":"耳机选型指南","/vc-guide-selection":"VC 选型指南"};
const kinds={link:"页面 / 链接",pdf:"PDF 下载",ppt:"PPT",guide:"指南",tool:"官方工具",feedback:"反馈",interaction:"操作"};
const SI_MODE=location.origin==="https://yanghai-si.pages.dev",SI_KEY="france-si-session";
let session=null,report=null,otpMode=false,generation=0;
function siSession(){try{return JSON.parse(localStorage.getItem(SI_KEY)||"null");}catch{return null;}}
function useSiSession(data){session=data?.access_token?{access_token:data.access_token,expires_at:Number(data.expires_at)*1000,email:data.user?.email||""}:null;}
function remember(){if(SI_MODE)return;try{if(session)sessionStorage.setItem(SESSION,JSON.stringify(session));else sessionStorage.removeItem(SESSION);}catch{}}
function message(s){$("login-message").textContent=s;}
function status(s,error=false){$("status").textContent=s;$("status").classList.toggle("error",error);}
async function auth(path,body){const r=await fetch(BASE+"/auth/v1/"+path,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify(body)});const data=await r.json();if(!r.ok)throw Error(data.msg||data.error_description||data.error||"登录失败");return data;}
function setSession(data){if(SI_MODE){const active={...data,expires_at:Date.now()/1000+Number(data.expires_in)};localStorage.setItem(SI_KEY,JSON.stringify(active));useSiSession(active);return;}session={access_token:data.access_token,refresh_token:data.refresh_token,expires_at:Date.now()+data.expires_in*1000,email:data.user?.email||""};remember();}
async function token(){
 if(SI_MODE){
  const current=async()=>{const active=siSession();if(!active?.access_token||!active?.refresh_token)throw Error("看板登录已过期，请先返回 SI 看板登录");
   if(Number(active.expires_at)>Date.now()/1000+60){useSiSession(active);return active.access_token;}
   const fresh=await auth("token?grant_type=refresh_token",{refresh_token:active.refresh_token});setSession(fresh);return session.access_token;};
  return navigator.locks?navigator.locks.request(SI_KEY,current):current();
 }
 if(!session)throw Error("请先登录");if(Date.now()>session.expires_at-60000){const data=await auth("token?grant_type=refresh_token",{refresh_token:session.refresh_token});setSession(data);}return session.access_token;
}
function showDashboard(){$("login").hidden=true;$("dashboard").hidden=false;$("user").textContent=session.email;load();}
function blank(){for(const k of ["views","clicks","pdf","ppt"])$(k).textContent="—";for(const k of ["content","pages","sources","devices","trend"])$(k).replaceChildren();report=null;$("export").disabled=true;}
function td(tr,text,tag="td"){const el=document.createElement(tag);el.textContent=text;tr.append(el);return el;}
function rows(id,data,fn,colspan){const body=$(id);body.replaceChildren();if(!data.length){const tr=document.createElement("tr"),cell=td(tr,"暂无数据");cell.colSpan=colspan;cell.className="empty";body.append(tr);return;}for(const row of data){const tr=document.createElement("tr");fn(tr,row);body.append(tr);}}
function drawTrend(data,days){
 const svg=$("trend");svg.replaceChildren();$("trend-empty").hidden=data.length>0;
 const points=[];const now=new Date(Date.now()+8*3600000);for(let i=days-1;i>=0;i--){const date=new Date(now);date.setUTCDate(date.getUTCDate()-i);const day=date.toISOString().slice(0,10);const row=data.find(x=>x.day===day);points.push({day,views:Number(row?.views||0),clicks:Number(row?.clicks||0)});}
 const max=Math.max(1,...points.flatMap(p=>[p.views,p.clicks]));const NS="http://www.w3.org/2000/svg";
 const el=(tag,attrs,text)=>{const n=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;svg.append(n);return n;};
 for(let i=0;i<=4;i++){const y=15+i*42;el("line",{x1:46,x2:985,y1:y,y2:y,stroke:"#e6ede8"});el("text",{x:38,y:y+4,"text-anchor":"end",fill:"#7b8981","font-size":11},Math.round(max*(1-i/4)));}
 const width=939/points.length;points.forEach((p,i)=>{const x=46+i*width;for(const [j,key,color]of [[0,"views","#078855"],[1,"clicks","#68a9d4"]]){const height=p[key]/max*168;const rect=el("rect",{x:x+width*.13+j*width*.36,y:183-height,width:Math.max(1,width*.30),height,fill:color,rx:1});const title=document.createElementNS(NS,"title");title.textContent=p.day+" "+(key==="views"?"浏览":"点击")+": "+p[key];rect.append(title);}if(i===0||i===points.length-1||points.length<=7||i%Math.ceil(points.length/6)===0)el("text",{x:x+width/2,y:210,"text-anchor":"middle",fill:"#7b8981","font-size":11},p.day.slice(5));});
}
function render(data){report=data;for(const k of ["views","clicks","pdf","ppt"])$(k).textContent=fmt(data.totals[k]);drawTrend(data.daily,Number($("days").value));
 rows("content",data.content,(tr,r)=>{const cell=td(tr,""),strong=document.createElement("strong");strong.textContent=r.label||r.target||"未命名内容";cell.append(strong);if(r.target){const small=document.createElement("small");small.textContent=r.target;cell.append(small);}const type=td(tr,""),badge=document.createElement("span");badge.className="type";badge.textContent=kinds[r.kind]||r.kind;type.append(badge);td(tr,names[r.page]||r.page);td(tr,fmt(r.hits));},4);
 rows("pages",data.pages,(tr,r)=>{td(tr,names[r.page]||r.page);td(tr,fmt(r.views));td(tr,fmt(r.clicks));},3);
 rows("sources",data.sources,(tr,r)=>{td(tr,r.referrer||"直接访问 / 站内跳转 / 来源未提供");td(tr,fmt(r.hits));},2);
 rows("devices",data.devices,(tr,r)=>{td(tr,({desktop:"电脑",mobile:"手机",tablet:"平板"})[r.device]||r.device);td(tr,fmt(r.hits));},2);
 $("export").disabled=!data.content.length;
 const date=new Date(data.generated_at).toLocaleString("zh-CN",{timeZone:"Asia/Shanghai",hour12:false});status("已更新："+date+"（北京时间）"+(data.totals.views===0&&data.totals.clicks===0?" · 所选时段暂无数据":""));
}
async function load(){const run=++generation;$("refresh").disabled=true;blank();status("正在获取真实统计数据…");
 try{const t=await token(),params=new URLSearchParams({days:$("days").value,page:$("page").value});const r=await fetch(ENDPOINT+"?"+params,{headers:{apikey:KEY,Authorization:"Bearer "+t},cache:"no-store"});if(run!==generation)return;
 if(r.status===401){session=null;remember();$("login").hidden=false;$("dashboard").hidden=true;throw Error("登录已过期，请重新登录");}
 if(r.status===403)throw Error("当前账号无权查看；仅网站负责人可访问");
 if(!r.ok)throw Error("统计服务暂时不可用，请稍后重试");const data=await r.json();if(run!==generation)return;render(data);
 }catch(e){if(run===generation){status(e.message,true);message(e.message);}}finally{if(run===generation)$("refresh").disabled=false;}}
$("login-form").addEventListener("submit",async e=>{e.preventDefault();$("signin").disabled=true;message("正在登录…");try{let data;if(otpMode)data=await auth("verify",{email:$("email").value.trim(),token:$("otp").value.trim(),type:"email"});else data=await auth("token?grant_type=password",{email:$("email").value.trim(),password:$("password").value});setSession(data);$("password").value="";$("otp").value="";message("");showDashboard();}catch(e){message(e.message);}finally{$("signin").disabled=false;}});
$("send-otp").addEventListener("click",async()=>{const email=$("email").value.trim();if(!$("email").reportValidity())return;$("send-otp").disabled=true;message("正在请求验证码…");try{await auth("otp",{email,create_user:false});otpMode=true;$("otp-row").hidden=false;$("password-row").hidden=true;$("use-password").hidden=false;$("send-otp").textContent="重新发送验证码";message("如果该邮箱已注册，验证邮件将发到你的邮箱。请填写验证码。");}catch(e){message(e.message);}finally{$("send-otp").disabled=false;}});
$("use-password").addEventListener("click",()=>{otpMode=false;$("otp-row").hidden=true;$("password-row").hidden=false;$("use-password").hidden=true;$("send-otp").textContent="改用邮箱验证码";message("");});
$("signout").addEventListener("click",async()=>{if(SI_MODE){location.assign("./");return;}const old=session;session=null;generation++;remember();blank();$("dashboard").hidden=true;$("login").hidden=false;message("已退出登录");if(old)fetch(BASE+"/auth/v1/logout",{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+old.access_token}}).catch(()=>{});});
$("refresh").addEventListener("click",load);$("days").addEventListener("change",load);$("page").addEventListener("change",load);
try{$("exclude").checked=localStorage.getItem("yealink.analytics.exclude")==="1";}catch{}
$("exclude").addEventListener("change",()=>{try{localStorage.setItem("yealink.analytics.exclude",$("exclude").checked?"1":"0");status("已"+($("exclude").checked?"排除":"恢复")+"当前浏览器在资源中心的后续统计。");}catch{status("浏览器禁止保存此设置",true);}});
$("export").addEventListener("click",()=>{if(!report)return;const esc=v=>{let s=String(v??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};const rows=[["内容","类型","来源页面","目标","点击次数"],...report.content.map(r=>[r.label,kinds[r.kind]||r.kind,names[r.page]||r.page,r.target,r.hits])];const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.map(r=>r.map(esc).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));a.download="yealink-content-clicks-"+new Date().toISOString().slice(0,10)+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
if(SI_MODE){
 useSiSession(siSession());
 $("signout").textContent="返回 SI 看板";
 window.addEventListener("storage",event=>{if(event.key!==SI_KEY)return;useSiSession(siSession());if(!session){generation++;blank();$("dashboard").hidden=true;$("login").hidden=false;message("SI 看板已退出，请重新登录。");}});
}else{try{session=JSON.parse(sessionStorage.getItem(SESSION)||"null");if(!session?.access_token)session=null;}catch{}}
if(session)showDashboard();
