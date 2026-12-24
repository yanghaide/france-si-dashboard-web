import {personalTasks} from './auth.js?v=20261220-tasks';
export function setupAccueil(host, visit, detail, writeTodos,insights){
 const root=host.attachShadow({mode:'open'});
 const activityKinds = { all: '全部', si: 'SI', project: '项目', consultation: '咨询' };
 root.innerHTML=`<style>
 :host{display:block;color:#193552;font:16px/1.45 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
 :host([hidden]){display:none}
 *{box-sizing:border-box}button,a{font:inherit;text-decoration:none;color:inherit;border:none;cursor:pointer;background:none;padding:0;text-align:left}button:hover,a:hover{background:#edf6ff}a,button{border-radius:12px}
 aside{overflow:hidden;isolation:isolate;position:relative;border-radius:22px;padding:22px 3.5%;background:#deefff}
 aside>svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
 h1{font-size:clamp(26px,3vw,36px);letter-spacing:-1px;margin:5px 0 14px}small{color:#516880;font-size:14px}
 .row,header,.city,footer{display:flex;align-items:center;gap:12px}
 .city{gap:10px}.city+.city{border-left:1px solid #92adc4;padding-left:20px;margin-left:8px}
 time{font-size:23px;font-weight:600;font-variant-numeric:tabular-nums}
 .grid,.panels{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:20px}
 .panels{grid-template-columns:minmax(0,3fr) minmax(0,2fr);align-items:start}article,.metric,footer{background:white;border:1px solid #e3ebf5;box-shadow:0 4px 18px #22396005;border-radius:20px;min-width:0}
 .metric{display:grid;grid-template-columns:auto 1fr;gap:0 16px;align-items:center;padding:19px}
 i{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;grid-row:span 2;color:var(--c);background:color-mix(in srgb,currentColor 10%,white)}
 i svg{width:23px;height:23px}.metric strong{font-size:28px;line-height:1.2}
 article{padding:19px 22px}header{justify-content:space-between;margin-bottom:8px}h2{font-size:19px;margin:0}header button,footer a,footer button{color:#205bb3;font-size:14px;padding:10px}
 .entry{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:4px 12px;width:100%;min-height:72px;padding:11px 8px;border-radius:8px}
 .entry+.entry{border-top:1px solid #edf2f7}
 .entryHeading{display:flex;align-items:baseline;gap:7px;min-width:0}
 .entryName{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .entryKind,.entryDate{padding:2px 6px;border-radius:5px;background:#eef4fb;color:#405c7b;font-size:12px;white-space:nowrap}
 .entryDate{background:#f0f4f8;font-variant-numeric:tabular-nums}
 .entrySummary{grid-column:1/-1;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;font-size:14px;color:#516880}
 footer{margin:18px 0;flex-wrap:wrap;padding:9px 18px;gap:5px}footer b{margin-right:12px;font-size:15px}
 dialog{color:inherit;width:min(560px,92vw);max-height:calc(100dvh - 32px);border:1px solid #dce7f5;border-radius:20px;padding:22px;box-shadow:0 22px 70px #142d5233}dialog::backdrop{background:#0b254466}p{color:#58738c;font-size:15px}
 @media(max-width:850px){.grid,.panels{gap:10px}.metric{padding:14px;gap:3px 10px}i{height:36px;width:36px;border-radius:12px}article{padding:14px}.metric strong{font-size:24px}}
 @media(max-width:700px){.grid{grid-template-columns:1fr 1fr}.panels{grid-template-columns:1fr}.city{display:block}.city small{display:block}time{font-size:20px}aside>svg{width:120%;left:-14%}aside{padding:20px 5%}footer{padding:10px}footer b{width:100%;padding-left:10px}}
 .panels header{flex-wrap:wrap;margin-bottom:14px;min-height:40px}
 .taskTabs,.meta,.taskActions{display:flex;align-items:center;gap:6px}
 .taskTabs{width:fit-content;padding:4px;background:#eff4fa;border-radius:12px;margin-bottom:12px}
 .taskTabs.activity-tabs { flex-wrap: wrap; }
 .taskTabs button,.taskActions button{font-size:14px;padding:8px 11px;color:#375679;min-height:40px}
 .taskTabs button{min-height:34px;border-radius:8px}
 .taskTabs [aria-pressed=true]{background:white;color:#194e9b;font-weight:650;box-shadow:0 1px 4px #1736541a}
 .taskTabs span{margin-left:6px;font-variant-numeric:tabular-nums}
 .panelScroll{max-height:374px;overflow:auto;scrollbar-width:thin;scrollbar-gutter:stable;padding-inline-end:6px}
 .taskRow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:start;gap:10px;padding:11px 4px}
 .taskRow+.taskRow{border-top:1px solid #eaf0f7}
 .taskTitle{overflow-wrap:anywhere;max-width:100%;font-weight:600;font-size:16px;min-height:27px;border-radius:5px}
 .taskTitle:hover{text-decoration:underline;text-underline-offset:3px}
 .taskRow:has(:checked) .taskTitle{text-decoration:line-through;color:#64768a}
 .taskCheck{display:grid;place-items:center;width:28px;height:32px;cursor:pointer}
 .taskRow input{margin:0;width:19px;height:19px;accent-color:#226ad4;cursor:pointer}
 .meta{flex-wrap:wrap;margin-top:4px}
 .meta button,.meta small{font-size:13px;color:#516880;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .meta button,.meta .private,.meta .deadline{padding:3px 8px;border-radius:6px;background:#f0f4f8}
 .meta button{background:#edf4ff;color:#215ca3}
 .meta button:hover{background:#dceaff}
 .meta .late{background:#fff0e9;color:#a23723}.meta .today{background:#fff5db;color:#82521a}
 .remove{min-height:36px;padding:6px 8px;color:#685c61;font-size:14px;border-radius:8px}
 .remove:hover{background:#fff0ed;color:#a03526}
 .taskActions{justify-content:flex-end}
 #taskAdd,#taskSubmit{background:#2264cd;color:white;font-weight:600;padding:9px 13px}
 #taskAdd:hover,#taskSubmit:hover{background:#194fa9}
 #taskSubmit:disabled{opacity:.65;cursor:wait}
 .taskEmpty{padding:24px 12px;margin:0;text-align:center;background:#f6f8fb;border:1px dashed #dce6f2;border-radius:12px}
 #taskForm label,.fieldTitle{display:block;margin:0 0 6px;font-size:14px;font-weight:600}
 .taskField{margin-top:14px}
 #taskForm input,.savedLink{display:block;min-width:0;width:100%;background:#f7f9fc;border:1px solid #d4dfeb;border-radius:10px;font:inherit;padding:10px 11px;color:inherit;min-height:44px}
 .savedLink{overflow-wrap:anywhere}
 .linkInput{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:center}
 .linkInput button{font-size:14px;padding:11px;color:#215ca3;white-space:nowrap}
 .linkHelp{display:block;margin-top:6px;font-size:13px}
 #linkOptions{margin:6px 0 0;padding:4px;max-height:188px;overflow:auto;list-style:none;border:1px solid #dce7f5;border-radius:10px}
 #linkOptions [role=option]{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:baseline;gap:9px;padding:8px;border-radius:6px;cursor:pointer;overflow-wrap:anywhere;font-size:14px}
 #linkOptions [aria-selected=true],#linkOptions [role=option]:hover{background:#e9f2ff}
 .linkKind{font-size:12px;padding:1px 5px;border-radius:4px;background:#eef4fb;color:#375679}
 .linkContext{display:block;color:#516880;font-size:13px;margin-top:2px}
 #linkEmpty{margin:6px 0 0}
 #taskForm .taskActions{margin-top:16px}
 [role=status]{color:#a53b31;font-size:14px;margin:6px 0}
 [role=status]:empty{display:none}
 :focus-visible{outline:2px solid #2264cd;outline-offset:2px}
 @media(max-width:440px){.taskRow{gap:6px}.remove{padding-inline:5px}.taskActions{gap:3px}dialog{padding:17px}}
 .desk{display:grid;grid-template-columns:1fr 1.15fr 1.2fr;gap:14px;margin-top:16px}.desk>div{min-width:0;padding:16px 18px;border:1px solid #dde8ee;border-radius:17px;background:white}.desk h2{font-size:16px;margin-bottom:8px}.desk small{display:block;font-size:12px;color:#527086;line-height:1.55}.desk button{display:block;width:100%;border-radius:7px;padding:6px 0;font-size:14px;overflow-wrap:anywhere}.desk button:hover{background:#edf8f5}.desk .step{display:grid;grid-template-columns:64px 1fr;align-items:center;gap:8px}.desk .bar{height:7px;border-radius:5px;background:#ebf1f5;overflow:hidden}.desk .bar span{display:block;background:#098675;height:100%;border-radius:5px}.desk b{font-size:14px}.desk .wide{border-top:1px solid #e2eaf0;margin-top:6px;color:#156955;font-weight:600}.desk .num{font-size:22px;color:#126857;font-variant-numeric:tabular-nums}@media(max-width:990px){.desk{grid-template-columns:1fr 1fr}.desk>div:last-child{grid-column:1/-1}}@media(max-width:620px){.desk{grid-template-columns:1fr;gap:9px}.desk>div{padding:14px}}
 .desk .sizeLine,.meetingTitle{display:flex;justify-content:space-between;align-items:center;gap:8px}.desk .sizeLine{padding:10px 8px;margin:5px 0;background:#f1f8f6;color:#146953}.desk .sizeLine:hover{background:#dff1eb}.desk .pending{background:none;color:#63758a;font-size:13px}.desk .meetingItem{display:block;padding:6px 0;width:100%;border-bottom:1px solid #ebeff2}.meetingTitle b,.meetingSummary{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.meetingTitle small{flex-shrink:0}.meetingList.expanded{max-height:410px;overflow:auto}.meetingList.expanded .meetingSummary{white-space:normal;overflow-wrap:anywhere}.meetingItem:hover b{color:#087755;text-decoration:underline}
 </style>
 <aside><svg viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8fc9ff"/><stop offset=".6" stop-color="#fff0d7"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#92d8f0"/><stop offset="1" stop-color="#438aca"/></linearGradient><linearGradient id="fade"><stop stop-color="#e7f4ff"/><stop offset=".26" stop-color="#e7f4ff" stop-opacity=".97"/><stop offset=".68" stop-color="#e7f4ff" stop-opacity="0"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0H1000V250H0Z"/><circle cx="735" cy="85" r="39" fill="#fff9de"/>
<path fill="#a9c9e2" d="M0 132L440 60 490 94 528 86 630 130 680 128 710 145 838 86 900 99 1000 33V188H0Z"/>
<path fill="#649ac7" d="M0 95L394 76 465 116 513 109 605 146 684 155 800 137 910 81 1000 71V192H0Z"/>
<path fill="url(#sea)" d="M0 151H1000V250H0Z"/>
<path fill="#3576a8" d="M1000 55L970 66 930 113 902 117 854 151 801 158 1000 163Z"/>
<path stroke="#fff9dc" opacity=".85" stroke-width="2" d="M691 155h80m-67 5h48m-73 7h70m-17 7h35m-80 8h49m13 7h39m-130 13h64m-145-31h48m-172 15h80m48 40h97m94-12h52"/>
<path fill="#174f7c" d="M1000 153L972 166 940 170 906 201 872 211 808 229 778 250H1000Z"/>
<path fill="#fff" d="M646 185V119L615 185ZM651 135V185H671Z"/><path fill="#203e60" d="M610 189H678L667 197H625Z"/><path stroke="#305679" stroke-width="2" fill="none" d="M545 53q9 0 13 6 5-8 14-8m32 29q6 0 9 4 4-5 10-6"/>
<path fill="url(#fade)" d="M0 0H1000V250H0Z"/></svg><small id="today"></small><h1>法国 SI 工作台</h1><div class="row"><div class="city"><small>北京</small><time></time></div><div class="city"><small>巴黎</small><time></time></div></div></aside>
 <div class="grid"></div><section class="desk" aria-label="工作重点"></section>
 <div class="panels"><article><header><h2>待办</h2><div class="taskActions"><button>查看全部</button><button id="taskAdd">＋ 新增待办</button></div></header><p role="status" id="taskError"></p><div id="todo"></div></article><article><header><h2 id="newsHeading">最近动态</h2><button>查看全部</button></header><div id="news-filters" class="taskTabs activity-tabs" role="group" aria-label="动态类型">${Object.entries(activityKinds).map(([kind, label]) => '<button type="button" data-kind="' + kind + '" aria-pressed="' + (kind === 'all') + '">' + label + '</button>').join('')}</div><div id="news" class="panelScroll" role="region" aria-labelledby="newsHeading"></div></article></div>
 <footer><b>常用工具</b><button>Upsell 跟进</button><button>KPI 看板</button><a href="./service-devis/">Devis 报价</a><a target="_blank" rel="noopener" href="https://yealinkfr.pages.dev/">法国资源中心</a><a target="_blank" rel="noopener" href="https://support.yealink.com/">技术支持</a></footer>
 <dialog aria-labelledby="listCaption"><header><h2 id="listCaption"></h2><button>关闭</button></header><p id="listError" role="status"></p><div></div></dialog>
 <dialog id="taskEdit" aria-labelledby="taskCaption"><form id="taskForm"><h2 id="taskCaption"></h2>
 <div class="taskField"><label for="taskText">待办内容</label><input id="taskText" maxlength="300" required placeholder="输入要做的事"></div>
 <div class="taskField"><label for="taskDue">截止日期（可选）</label><input type="date" id="taskDue"></div>
 <div class="taskField" id="linkPicker">
 <label for="taskLink">关联记录（可选）</label>
 <div class="linkInput"><input id="taskLink" type="text" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="linkOptions" aria-describedby="linkHelp" autocomplete="off" placeholder="搜索 SI、项目或方案咨询"><button id="linkClear" type="button" hidden>清除</button></div>
 <ul id="linkOptions" role="listbox" aria-label="关联记录" hidden></ul>
 <p id="linkEmpty" role="status" hidden>未找到匹配的记录</p>
 <small class="linkHelp" id="linkHelp">留空时保存为独立待办，仅自己可见。</small>
 </div>
 <div class="taskField" id="savedLink" hidden><span class="fieldTitle">关联记录</span><div class="savedLink"></div></div>
 <p id="editError" role="status"></p><div class="taskActions"><button type="button" id="taskCancel">取消</button><button id="taskSubmit">保存</button></div></form></dialog>`;
 const q=s=>root.querySelector(s),dlg=q('dialog');
 const clock=()=>{let d=new Date();q('#today').textContent='YEALINK FRANCE    /    '+d.toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Shanghai'});root.querySelectorAll('time').forEach((e,i)=>e.textContent=d.toLocaleTimeString('en-GB',{timeZone:i?'Europe/Paris':'Asia/Shanghai',hour:'2-digit',minute:'2-digit'}))};clock();setInterval(clock,15000);
 let lists=[[],[]],day='',active=0,activityKind='all';
 const headings=['待办','最近动态'];
 const draw=(box,i,all=false)=>{
 if(i===0)return showTasks(box,all);
 const previousScroll=box.scrollTop;
 const entries=activityKind==='all'?lists[1]:lists[1].filter(entry=>entry.kind===activityKind);
 if(!all)box.tabIndex=entries.length?0:-1;
 box.replaceChildren();
 if(!entries.length){
   const empty=document.createElement('p');empty.className='taskEmpty';
   empty.textContent=day?(activityKind==='all'?'暂无跟进记录':'暂无该类型的跟进记录'):'正在读取动态…';box.append(empty);
 }
 for(const {kind,row,item} of entries){
   const button=document.createElement('button');button.className='entry';
   button.innerHTML='<span class="entryHeading"><span class="entryKind"></span><span class="entryName"></span></span><span class="entryDate"></span><span class="entrySummary"></span>';
   button.querySelector('.entryKind').textContent=labels[kind];
   button.querySelector('.entryName').textContent=row.name;
   button.querySelector('.entrySummary').textContent=item.text;
   const date=button.querySelector('.entryDate');
   date.textContent=item.date===day?'今天':item.date.startsWith(day.slice(0,4)+'-')?item.date.slice(5):item.date;
   date.title=item.date;
   button.onclick=()=>{dlg.close();detail(kind,row,button)};
   box.append(button);
 }
 box.scrollTop=previousScroll;
 };
 function more(i){
   active=i;
   q('dialog h2').textContent=headings[i]+(i===1&&activityKind!=='all'?' · '+activityKinds[activityKind]:'');
   draw(q('dialog div'),i,true);
   dlg.showModal();
   dlg.scrollTop=0;
 }
 q('#news-filters').addEventListener('click',event=>{
   const button=event.target.closest('[data-kind]');
   if(!button)return;
   activityKind=button.dataset.kind;
   q('#news-filters').querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
   q('#news').scrollTop=0;
   draw(q('#news'),1);
 });
 q('dialog button').onclick=()=>dlg.close();root.querySelectorAll('article header button:not(#taskAdd)').forEach((b,i)=>b.onclick=()=>more(i));
 root.querySelectorAll('footer button').forEach((b,i)=>b.onclick=()=>visit(i?'kpi':'upsell'));
 const icons=['M16 20v-2a6 5 0 0 0-12 0v2 M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q6 3 0 7m1 3q4 1 3 6','M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z M3 10h18','M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6Q3 4 4 4 M8 9h9m-9 4h5','M21 12a9 9 0 1 1-9-9h3 M8 11l4 4 9-11'];
 ['SI 客户','项目','方案咨询','未完成待办'].forEach((t,i)=>{let b=document.createElement('button');b.className='metric';b.innerHTML='<i style="--c:'+['#226ad4','#098675','#8650c2','#c06321'][i]+'"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+icons[i]+'"/></svg></i><small>'+t+'</small><strong>—</strong>';b.onclick=()=>i===3?(showDone=false,more(0)):visit(['si','project','consultation'][i]);q('.grid').append(b)});

 let source=null,personal=[],showDone=false,busy=false,seq=0;
 const edit=q('#taskEdit'),form=q('#taskForm'),title=q('#taskText'),due=q('#taskDue'),link=q('#taskLink');
 const linkOptions=q('#linkOptions'),linkEmpty=q('#linkEmpty'),linkClear=q('#linkClear');
 const labels={si:'SI',project:'项目',consultation:'咨询'};
 const linkLabel=({kind,row})=>labels[kind]+' · '+row.name;
 const privateLabel='独立待办（仅自己可见）';
 let selectedLink=null,matches=[],highlighted=-1;
 const error=q('#taskError');
 async function sync(){
   if(busy)return;
   const id=++seq;
   try{const rows=await personalTasks();if(id!==seq)return;personal=rows;error.textContent='';refresh()}
   catch(e){if(id===seq)error.textContent='独立待办未同步，请刷新页面。'}
 }
 function refresh(){if(source)render(source,new Date(Date.now()+28800000).toISOString().slice(0,10))}
 function showTasks(box,all){
  box.replaceChildren();
  const tabs=document.createElement('div');tabs.className='taskTabs';
  [false,true].forEach(done=>{
    const b=document.createElement('button'),count=document.createElement('span');
    b.textContent=done?'已完成':'未完成';count.textContent=lists[0].filter(t=>!!t.item.done===done).length;
    b.append(count);b.setAttribute('aria-pressed',done===showDone);
    b.onclick=()=>{
      if(showDone===done)return;
      showDone=done;refresh();
      box.querySelector('.taskTabs [aria-pressed=true]').focus();
    };
    tabs.append(b)
  });
  box.append(tabs);
  const list=document.createElement('div');list.className=all?'':'panelScroll';box.append(list);
  const rows=lists[0].filter(t=>!!t.item.done===showDone);
  if(!rows.length){const p=document.createElement('p');p.className='taskEmpty';p.textContent=!day?'正在读取待办…':showDone?'暂无已完成事项':'未完成的待办会显示在这里';list.append(p)}
  rows.forEach(t=>{
   const {kind,row,item}=t,b=document.createElement('div');
   b.className='taskRow';
   b.innerHTML='<label class="taskCheck"><input type="checkbox"></label><div><button class="taskTitle"></button><div class="meta"></div></div><button class="remove">删除</button>';
   const check=b.querySelector('input'),name=b.querySelector('.taskTitle'),meta=b.querySelector('.meta'),remove=b.querySelector('.remove');
   name.textContent=item.text;check.checked=!!item.done;
   check.setAttribute('aria-label',(item.done?'重新打开 ':'完成 ')+item.text);
   check.onchange=()=>{check.checked=!!item.done;save(t,{done:!item.done})};
   name.setAttribute('aria-label','编辑待办 '+item.text);
   name.title='编辑待办';
   name.onclick=()=>editor(t);
   const src=document.createElement(kind?'button':'small');
   src.textContent=kind?linkLabel(t):'独立待办';
   src.title=kind?src.textContent:privateLabel;
   if(kind)src.onclick=()=>{dlg.close();detail(kind,row,src)};else src.className='private';
   meta.append(src);
   if(item.date){
     const date=document.createElement('small'),late=!item.done&&item.date<day,today=!item.done&&item.date===day;
     date.className=late?'deadline late':today?'deadline today':'deadline';
     date.textContent=(late?'逾期 · ':'')+(today?'今天':item.date);meta.append(date);
   }
   remove.setAttribute('aria-label','删除待办 '+item.text);
   remove.onclick=()=>{if(confirm('删除「'+item.text+'」？'+(kind?'原记录中的这条待办也会删除。':'')))save(t,null)};
   list.append(b)
  })
 }
 function closeLinkResults(){
   linkOptions.hidden=true;linkEmpty.hidden=true;highlighted=-1;
   link.setAttribute('aria-expanded','false');
   link.removeAttribute('aria-activedescendant');
 }
 function selectLink(option){
   selectedLink=option;
   link.value=option?linkLabel(option):'';
   link.setCustomValidity('');
   linkClear.hidden=!option;
   closeLinkResults();
 }
 const searchText=value=>String(value??'').normalize('NFKD').replace(/\p{Diacritic}/gu,'').toLowerCase();
 function showLinkResults(){
   const words=searchText(link.value.trim()).split(/\s+/).filter(Boolean);
   matches=Object.keys(labels).flatMap(kind=>source[kind].rows
     .filter(row=>!row.archived&&row.name)
     .map(row=>({kind,row,context:[kind==='si'?row.city:row.si||row.customer,row.sales].filter(Boolean).join(' · ')}))
     .filter(option=>{
       const search=searchText(linkLabel(option)+' '+option.context);
       return words.every(word=>search.includes(word));
     }));
   linkOptions.replaceChildren();
   matches.forEach((option,index)=>{
     const li=document.createElement('li'),badge=document.createElement('span'),name=document.createElement('span');
     li.id='task-option-'+index;
     li.setAttribute('role','option');
     li.setAttribute('aria-selected','false');
     badge.className='linkKind';badge.textContent=labels[option.kind];
     name.textContent=option.row.name;
     if(option.context){
       const context=document.createElement('small');
       context.className='linkContext';context.textContent=option.context;name.append(context);
     }
     li.append(badge,name);
     li.onmousedown=event=>event.preventDefault();
     li.onclick=()=>{selectLink(option);link.focus()};
     linkOptions.append(li);
   });
   highlighted=-1;link.removeAttribute('aria-activedescendant');
   linkOptions.scrollTop=0;
   linkOptions.hidden=!matches.length;linkEmpty.hidden=!!matches.length;
   link.setAttribute('aria-expanded',String(!!matches.length));
 }
 link.oninput=()=>{
   selectedLink=null;
   linkClear.hidden=!link.value;
   link.setCustomValidity('');
   q('#editError').textContent='';
   showLinkResults();
 };
 link.onblur=closeLinkResults;
 link.onkeydown=event=>{
   if(event.isComposing||event.keyCode===229)return;
   if(event.key==='Escape'&&(!linkOptions.hidden||!linkEmpty.hidden)){
     event.preventDefault();closeLinkResults();return;
   }
   if(event.key==='Enter'&&!linkOptions.hidden&&highlighted>=0){
     event.preventDefault();selectLink(matches[highlighted]);return;
   }
   if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return;
   event.preventDefault();
   if(selectedLink)return;
   if(linkOptions.hidden)showLinkResults();
   if(!matches.length)return;
   linkOptions.children[highlighted]?.setAttribute('aria-selected','false');
   const next=highlighted+(event.key==='ArrowDown'?1:-1);
   highlighted=next<0?matches.length-1:next%matches.length;
   const option=linkOptions.children[highlighted];
   option.setAttribute('aria-selected','true');
   link.setAttribute('aria-activedescendant',option.id);
   option.scrollIntoView({block:'nearest'});
 };
 linkClear.onclick=()=>{selectLink(null);q('#editError').textContent='';link.focus()};
 function editor(t){
  if(busy||!source)return;
  q('#taskCaption').textContent=t?'编辑待办':'新增待办';
  title.value=t?.item.text||'';due.value=t?.item.date||'';q('#editError').textContent='';
  selectLink(null);
  q('#linkPicker').hidden=!!t;
  q('#savedLink').hidden=!t;
  q('.savedLink').textContent=t?.kind?linkLabel(t):privateLabel;
  form.onsubmit=event=>{
    event.preventDefault();
    if(busy)return;
    const text=title.value.trim();
    if(!text){title.focus();return}
    if(!t&&!selectedLink&&link.value.trim()){
      link.focus();showLinkResults();link.setCustomValidity('请从搜索结果中选择关联记录，或清空输入。');link.reportValidity();return;
    }
    save(t||selectedLink||{}, {text,date:due.value},true);
  };
  edit.showModal();title.focus();
 }
 async function save(t,patch,inEditor=false){
   if(busy)return;busy=true;seq++;
   const {kind,row,index,item}=t;
   const msg=inEditor?q('#editError'):dlg.open?q('#listError'):error;
   msg.textContent='保存中…';q('#taskSubmit').disabled=true;
   try{
    if(kind){
     const todos=[...(row.todos||[])];
     if(!item)todos.push({...patch,done:false});
     else if(!patch)todos.splice(index,1);
     else todos[index]={...item,...patch};
     await writeTodos(kind,row,todos)
    }else{
     const body=patch?{...(patch.text!==undefined?{title:patch.text,due_on:patch.date||null}:{done:patch.done}),...(row?{revision:row.revision+1}:{})}:undefined;
     const [saved]=await personalTasks(!row?'POST':patch?'PATCH':'DELETE',row,body);
     personal=personal.filter(r=>r.id!==saved.id);if(patch)personal.unshift(saved);
    }
    if(inEditor){edit.close();if(!item)showDone=false}
    msg.textContent='';refresh()
   }catch(e){msg.textContent=e.message||'保存失败，请刷新重试。'}
   finally{busy=false;q('#taskSubmit').disabled=false}
 }
 q('#taskAdd').onclick=()=>editor(null);q('#taskCancel').onclick=()=>{if(!busy)edit.close()};
 edit.oncancel=e=>{if(busy)e.preventDefault()};
 window.addEventListener('focus',sync);setInterval(()=>{if(!document.hidden&&!host.hidden)sync()},60000);sync();
 draw(q('#todo'),0);draw(q('#news'),1);
 return render;
 function workbench(boards,today){
 if(!insights)return;
 const {pipeline,bands,meetings,jump}=insights(boards,today);
 const desk=q('.desk');desk.replaceChildren();
 const add=(box,tag,text,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;box.append(el);return el};
 const panel=title=>{const p=add(desk,'div');add(p,'h2',title);return p};
 const link=(p,text,fn,cls)=>{const b=add(p,'button',text,cls);b.type='button';b.onclick=()=>fn(b);return b};
 const left=panel('在跟项目规模');
 for(const band of bands){
 if(band.key==='unknown'&&!band.count)continue;
 const b=link(left,band.label,()=>jump('band:'+band.key),band.key==='unknown'?'sizeLine pending':'sizeLine');
 add(b,'b',band.count+' 个');
 }
 add(left,'small','按单项目 Video 需求台数分组');
 const mid=panel('在跟项目阶段');
 const max=Math.max(1,...pipeline.map(g=>g.count));
 for(const g of pipeline){
 const b=link(mid,g.stage+' · '+g.count,()=>jump('stage:'+g.stage),'step');
 const bar=add(b,'span',null,'bar');add(bar,'span').style.width=(100*g.count/max)+'%';

 }
 add(mid,'small','点击阶段查看项目，已排除终止、搁置和丢单。');
 const right=panel('会议记录');
 const box=add(right,'div',null,'meetingList');
 const drawMeetings=expanded=>{
 box.replaceChildren();
 for(const {row,m} of meetings.slice(0,expanded?meetings.length:3)){
 const url=/^https?:\/\//i.test(m.url||'')?m.url:'';
 const item=add(box,url?'a':'button',null,'meetingItem');
 if(url){item.href=url;item.target='_blank';item.rel='noopener noreferrer';}
 else{item.type='button';item.onclick=()=>detail('si',row,item);}
 const heading=add(item,'span',null,'meetingTitle');
 add(heading,'b',row.name);add(heading,'small',(m.date||'日期待补')+(url?' ↗':''));
 add(item,'small',m.text||'查看会议记录','meetingSummary');
 }
 box.classList.toggle('expanded',expanded);
 };
 drawMeetings(false);
 if(!meetings.length)add(right,'small','暂无会议记录');
 if(meetings.length>3)link(right,'查看全部会议 →',btn=>{
 const open=!box.classList.contains('expanded');drawMeetings(open);
 btn.textContent=open?'收起会议':'查看全部会议 →';btn.setAttribute('aria-expanded',String(open));box.scrollTop=0;
 },'wide');
 }
 function render(boards,today){
 source=boards;
 day=today;lists=[[],[]];let counts=[];
 for(let kind of ['si','project','consultation']){
 let rows=boards[kind].rows.filter(r=>!r.archived);counts.push(rows.length);
 for(let row of rows){
 for(const [index,item] of (row.todos||[]).entries())if(item.text)lists[0].push({kind,row,item,index});
 for(let item of (kind==='si'?row.updates:row.followups)||[])if(item.text&&item.date)lists[1].push({kind,row,item});
 }}
 for(const row of personal)lists[0].push({row,item:{text:row.title,date:row.due_on,done:row.done}});
 lists[0].sort((a,b)=>(a.item.date||'9999').localeCompare(b.item.date||'9999'));lists[1].sort((a,b)=>b.item.date.localeCompare(a.item.date));
 workbench(boards,today);
 counts.push(lists[0].filter(t=>!t.item.done).length);root.querySelectorAll('strong').forEach((e,i)=>e.textContent=counts[i]);draw(q('#todo'),0);draw(q('#news'),1);if(dlg.open)draw(q('dialog div'),active,true);
 };
}
