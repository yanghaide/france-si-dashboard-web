import {personalTasks} from './auth.js?v=20261220-tasks';
export function setupAccueil(host, visit, detail, writeTodos){
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{display:block;color:#193552;font:16px/1.45 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
 :host([hidden]){display:none}
 *{box-sizing:border-box}button,a{font:inherit;text-decoration:none;color:inherit;border:none;cursor:pointer;background:none;padding:0;text-align:left}button:hover,a:hover{background:#edf6ff}a,button{border-radius:12px}
 aside{overflow:hidden;isolation:isolate;position:relative;border-radius:25px;padding:26px 4%;background:#deefff}
 aside>svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
 h1{font-size:clamp(27px,3.4vw,39px);letter-spacing:-1px;margin:6px 0 22px}small{color:#516880;font-size:14px}
 .row,header,.city,.entry,footer{display:flex;align-items:center;gap:12px}
 .city{gap:10px}.city+.city{border-left:1px solid #92adc4;padding-left:20px;margin-left:8px}
 time{font-size:23px;font-weight:600;font-variant-numeric:tabular-nums}
 .grid,.panels{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:20px}
 .panels{grid-template-columns:1fr 1fr}article,.metric,footer{background:white;border:1px solid #e3ebf5;box-shadow:0 4px 18px #22396005;border-radius:20px;min-width:0}
 .metric{display:grid;grid-template-columns:auto 1fr;gap:0 16px;align-items:center;padding:19px}
 i{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;grid-row:span 2;color:var(--c);background:color-mix(in srgb,currentColor 10%,white)}
 i svg{width:23px;height:23px}.metric strong{font-size:28px;line-height:1.2}
 article{padding:19px 22px}header{justify-content:space-between;margin-bottom:8px}h2{font-size:19px;margin:0}header button,footer a,footer button{color:#205bb3;font-size:14px;padding:10px}
 .entry{width:100%;min-height:68px;padding:10px 4px;border-radius:8px}
 .entry+.entry{border-top:1px solid #edf2f7}.entry div{flex:1;min-width:0}.entry span,.entry small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
 .entry small{font-size:13px;margin-top:4px}.entry em{font-weight:500;font-style:normal;font-size:13px;white-space:nowrap;color:#526a81}
 .entry em.late{color:#b44b32;background:#fff1e9;padding:4px 8px;border-radius:9px}
 footer{margin:18px 0;flex-wrap:wrap;padding:9px 18px;gap:5px}footer b{margin-right:12px;font-size:15px}
 dialog{color:inherit;width:min(520px,92vw);max-height:78vh;border:0;border-radius:20px;padding:20px}dialog::backdrop{background:#0b254455}p{color:#58738c;font-size:15px}
 @media(max-width:850px){.grid,.panels{gap:10px}.metric{padding:14px;gap:3px 10px}i{height:36px;width:36px;border-radius:12px}article{padding:14px}.metric strong{font-size:24px}}
 @media(max-width:700px){.grid{grid-template-columns:1fr 1fr}.panels{grid-template-columns:1fr}.city{display:block}.city small{display:block}time{font-size:20px}aside>svg{width:120%;left:-14%}aside{padding:20px 5%}footer{padding:10px}footer b{width:100%;padding-left:10px}}
 .taskTabs,.taskRow,.meta,.taskActions{display:flex;align-items:center;gap:6px}
 .taskTabs button,.taskActions button,.pencil,.remove{font-size:14px;padding:8px;color:#2463b8;min-height:40px}
 .taskTabs [aria-pressed=true]{background:#e9f2ff}.taskScroll{max-height:310px;overflow:auto}
 .taskRow{border-bottom:1px solid #eaf0f7;padding:9px 0}.taskRow>div{min-width:0;flex:1}
 .taskTitle{overflow-wrap:anywhere;width:100%;font-size:16px;min-height:30px}
 .taskRow:has(:checked) .taskTitle{text-decoration:line-through;color:#728195}
 .taskRow label{padding:10px 5px 10px 0;cursor:pointer}.taskRow input{margin:0;width:21px;height:21px;accent-color:#226ad4}
 .meta{flex-wrap:wrap}.meta button,.meta small{font-size:13px;color:#526b83;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .meta button:enabled{color:#215ca3}.meta button:disabled{cursor:default}
 .remove{color:#b64234}.taskActions{justify-content:flex-end}
 #taskAdd,#taskSubmit{background:#2264cd;color:white;padding:9px 13px}
 #taskForm label{display:block;margin:14px 0;font-size:14px}
 #taskForm input,#taskForm select{display:block;margin-top:6px;min-width:0;width:100%;background:#f7f9fc;border:1px solid #dce5ee;border-radius:12px;font:inherit;font-size:16px;padding:11px;color:inherit;min-height:46px}
 [role=status]{color:#a53b31;font-size:14px;margin:6px 0}
 @media(max-width:440px){.taskRow{gap:3px}.remove,.pencil{padding:6px}.taskActions{gap:1px}}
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
 <div class="grid"></div>
 <div class="panels"><article><header><h2>待办</h2><div class="taskActions"><button>查看全部</button><button id="taskAdd">＋ 新增</button></div></header><p role="status" id="taskError"></p><div id="todo"></div></article><article><header><h2>最近动态</h2><button>查看全部</button></header><div id="news"></div></article></div>
 <footer><b>常用工具</b><button>Upsell 跟进</button><button>KPI 看板</button><a href="./service-devis/">Devis 报价</a><a target="_blank" rel="noopener" href="https://yealinkfr.pages.dev/">法国资源中心</a><a target="_blank" rel="noopener" href="https://support.yealink.com/">技术支持</a></footer>
 <dialog><header><h2></h2><button>关闭</button></header><p id="listError" role="status"></p><div></div></dialog>
 <dialog id="taskEdit"><form id="taskForm"><h2 id="taskCaption"></h2>
 <label>待办内容<input id="taskText" maxlength="300" required placeholder="输入要做的事"></label>
 <label>截止日期（可选）<input type="date" id="taskDue"></label>
 <label>关联记录<select id="taskLink"></select></label>
 <p id="editError" role="status"></p><div class="taskActions"><button type="button" id="taskCancel">取消</button><button id="taskSubmit">保存</button></div></form></dialog>`;
 const q=s=>root.querySelector(s),dlg=q('dialog');
 const clock=()=>{let d=new Date();q('#today').textContent='YEALINK FRANCE    /    '+d.toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Shanghai'});root.querySelectorAll('time').forEach((e,i)=>e.textContent=d.toLocaleTimeString('en-GB',{timeZone:i?'Europe/Paris':'Asia/Shanghai',hour:'2-digit',minute:'2-digit'}))};clock();setInterval(clock,15000);
 let lists=[[],[]],day='',active=0;
 const headings=['待办','最近动态'];
 const draw=(box,i,all=false)=>{
 if(i===0)return showTasks(box,all);
 box.replaceChildren();let entries=lists[i];if(!entries.length){let empty=document.createElement('p');empty.textContent=day?(i?'暂无跟进记录':'暂无未完成待办'):'正在读取看板…';box.append(empty)}
 for(const {kind,row,item} of entries.slice(0,all?undefined:4)){
 let b=document.createElement('button');b.className='entry';b.innerHTML='<div><span></span><small></small></div><em></em>';
 b.querySelector('span').textContent=i?row.name:item.text;
 b.querySelector('small').textContent=i?item.text:row.name;
 let date=item.date||'',late=!i&&date&&date<day;
 b.lastChild.className=late?'late':'';
 b.lastChild.textContent=(late?'逾期 ':'')+(date===day?'今天':date?(date.slice(0,4)===day.slice(0,4)?date.slice(5):date):'未设日期');
 b.onclick=()=>{dlg.close();detail(kind,row,b)};box.append(b)
 }};
 function more(i){active=i;q('dialog h2').textContent=headings[i];draw(q('dialog div'),i,true);dlg.showModal();dlg.scrollTop=0}
 q('dialog button').onclick=()=>dlg.close();root.querySelectorAll('article header button:not(#taskAdd)').forEach((b,i)=>b.onclick=()=>more(i));
 root.querySelectorAll('footer button').forEach((b,i)=>b.onclick=()=>visit(i?'kpi':'upsell'));
 const icons=['M16 20v-2a6 5 0 0 0-12 0v2 M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q6 3 0 7m1 3q4 1 3 6','M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z M3 10h18','M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6Q3 4 4 4 M8 9h9m-9 4h5','M21 12a9 9 0 1 1-9-9h3 M8 11l4 4 9-11'];
 ['SI 客户','项目','方案咨询','未完成待办'].forEach((t,i)=>{let b=document.createElement('button');b.className='metric';b.innerHTML='<i style="--c:'+['#226ad4','#098675','#8650c2','#c06321'][i]+'"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+icons[i]+'"/></svg></i><small>'+t+'</small><strong>—</strong>';b.onclick=()=>i===3?(showDone=false,more(0)):visit(['si','project','consultation'][i]);q('.grid').append(b)});

 let source=null,personal=[],showDone=false,busy=false,seq=0;
 const edit=q('#taskEdit'),form=q('#taskForm'),title=q('#taskText'),due=q('#taskDue'),link=q('#taskLink');
 const labels={si:'SI',project:'项目',consultation:'咨询'};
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
  [false,true].forEach((done,i)=>{
    const b=document.createElement('button');b.textContent=(done?'已完成':'未完成')+' '+lists[0].filter(t=>!!t.item.done===done).length;
    b.setAttribute('aria-pressed',done===showDone);b.onclick=()=>{showDone=done;refresh()};tabs.append(b)
  });
  box.append(tabs);
  const list=document.createElement('div');list.className=all?'':'taskScroll';box.append(list);
  const rows=lists[0].filter(t=>!!t.item.done===showDone);
  if(!rows.length){const p=document.createElement('p');p.textContent=!day?'正在读取待办…':showDone?'暂无已完成事项':'暂无未完成事项';list.append(p)}
  rows.forEach(t=>{
   const {kind,row,item}=t,b=document.createElement('div');
   b.className='taskRow';
   b.innerHTML='<label><input type="checkbox"></label><div><button class="taskTitle"></button><div class="meta"><button></button><small></small></div></div><button class="pencil">编辑</button><button class="remove">删除</button>';
   const check=b.querySelector('input'),name=b.querySelector('.taskTitle'),src=b.querySelector('.meta button'),date=b.querySelector('small');
   name.textContent=item.text;check.checked=!!item.done;
   check.setAttribute('aria-label',(item.done?'重新打开 ':'完成 ')+item.text);
   check.onchange=()=>{check.checked=!!item.done;save(t,{done:!item.done})};
   name.onclick=b.querySelector('.pencil').onclick=()=>editor(t);
   src.textContent=kind?labels[kind]+' · '+row.name:'独立待办';
   if(kind)src.onclick=()=>{dlg.close();detail(kind,row,src)};else src.disabled=true;
   if(item.date){let late=!item.done&&item.date<day;date.textContent=(late?'逾期 ':'')+(item.date===day?'今天':item.date);if(late)date.style.color='#b84129'}
   b.querySelector('.remove').onclick=()=>{if(confirm('删除「'+item.text+'」？'+(kind?'原记录中的这条待办也会删除。':'')))save(t,null)};
   list.append(b)
  })
 }
 function editor(t){
  if(busy||!source)return;
  q('#taskCaption').textContent=t?'编辑待办':'新增待办';
  title.value=t?.item.text||'';due.value=t?.item.date||'';q('#editError').textContent='';
  link.replaceChildren(new Option('独立待办（仅自己可见）',''));
  const options=[];
  for(const kind of Object.keys(labels)){
   let group=document.createElement('optgroup');group.label=labels[kind];
   for(const row of source[kind].rows)if(!row.archived){
    options.push({kind,row});group.append(new Option(row.name,String(options.length)));
    if(t?.kind===kind&&t.row.id===row.id)group.lastChild.selected=true;
   }
   link.append(group);
  }
  link.disabled=!!t;
  form.onsubmit=e=>{e.preventDefault();let text=title.value.trim();if(!text){title.focus();return}
    save(t||options[Number(link.value)-1]||{}, {text,date:due.value},true)};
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
 counts.push(lists[0].filter(t=>!t.item.done).length);root.querySelectorAll('strong').forEach((e,i)=>e.textContent=counts[i]);draw(q('#todo'),0);draw(q('#news'),1);if(dlg.open)draw(q('dialog div'),active,true);
 };
}
