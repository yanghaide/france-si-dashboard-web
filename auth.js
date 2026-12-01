import { config } from './config.js';

const storageKey = 'france-si-session';
const boardRegion='eu-west-3';
async function regionalFetch(url, options, retry=false) {
  const target=new URL(url);
  target.searchParams.set('forceFunctionRegion',boardRegion);
  try{
    const response=await fetch(target,options);
    if(!retry||![502,503,504].includes(response.status))return response;
  }catch(error){if(!retry)throw error;}
  return fetch(url,options);
}

const readSession = () => { try { return JSON.parse(localStorage.getItem(storageKey) || 'null'); } catch { return null; } };
const storeSession = session => localStorage.setItem(storageKey, JSON.stringify(session));
let activeRefresh;
export let accessScope='full';
export let canDeleteRecords=false;

async function authCall(path, body) {
  const response = await fetch(config.url + '/auth/v1/' + path, {
    method: 'POST', headers: { apikey: config.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.msg || data.error_description || data.message || '登录暂时失败，请稍后重试。');
  return data;
}

async function session() {
  const refresh = async () => {
    const current = readSession();
    if (!current?.refresh_token) return null;
    if (current.expires_at > Date.now() / 1000 + 60) return current;
    const fresh = await authCall('token?grant_type=refresh_token', { refresh_token: current.refresh_token });
    fresh.expires_at = Date.now() / 1000 + fresh.expires_in;
    storeSession(fresh);
    return fresh;
  };
  // Share token refreshes across requests and browser tabs.
  activeRefresh ||= (navigator.locks ? navigator.locks.request(storageKey, refresh) : refresh()).finally(() => { activeRefresh = null; });
  return activeRefresh;
}

export async function authorizedFetch(path, args = {}) {
  let current;
  try { current = await session(); } catch { throw new Error('登录连接暂时失败，请重试。'); }
  if (!current?.access_token) { showLogin(); throw new Error('请先登录看板。'); }
  const headers = new Headers(args.headers);
  headers.set('Authorization', 'Bearer ' + current.access_token);
  headers.set('apikey', config.key);
  const response = await fetch(config.url + '/functions/v1/board' + path, { ...args, headers });
  if (response.status === 401) {
    localStorage.removeItem(storageKey);
    showLogin();
  }
  return response;
}

function showLogin() { document.getElementById('login-screen').hidden = false; document.getElementById('dashboard').hidden = true; document.getElementById('login-logout').hidden = !readSession(); }
function showDashboard() { document.getElementById('login-screen').hidden = true; document.getElementById('dashboard').hidden = false; }

export async function ready() {
  let finishLogin;
  const loginCompleted=new Promise(resolve=>{finishLogin=resolve;});
  const form = document.getElementById('login-form');
  const error = document.getElementById('login-error');
  const email = document.getElementById('login-email');
  const password=document.getElementById('login-password');
  const setForm=document.getElementById('set-password-form');
  const progress=document.getElementById('login-progress');
  const enter=async active=>{
      const permit=await regionalFetch(config.url+'/functions/v1/access-admin/resolve',{method:'POST',headers:{apikey:config.key,Authorization:'Bearer '+active.access_token}},true);
      if(!permit.ok)throw Error('该账号未获授权。');
      const permission=await permit.json();
      if(permission.scope==='devis'){location.replace('./service-devis/');await new Promise(()=>{});}
      accessScope=permission.scope;canDeleteRecords=permission.isOwner===true;
      if(accessScope==='devis'){ location.replace('./service-devis/'); await new Promise(() => {}); }
      if(accessScope==='upsell'){
        for(const id of ['tab-si','tab-projects','tab-consultations','tab-kpi'])document.getElementById(id).hidden=true;
        document.getElementById('title').textContent='Upsell 跟进看板';
        document.querySelector('.intro p').textContent='耳机、VC 设备与服务 Upsell 跟进。';
        document.querySelector('.private').textContent='Upsell 专用账号';
        location.hash='upsell-board';
      }
      document.getElementById('devis-link').hidden=!(permission.roles||[]).some(role=>role==='full'||role==='devis');
      document.getElementById('access-link').hidden=!canDeleteRecords;
      progress.hidden=true;showDashboard(); return;
  };
  const loginWithPassword=async value=>{
    const fresh=await authCall('token?grant_type=password',{email:email.value.trim().toLowerCase(),password:value});
    fresh.expires_at=Date.now()/1000+fresh.expires_in;storeSession(fresh);form.hidden=true;setForm.hidden=true;progress.hidden=false;await enter(fresh);finishLogin();
  };
  form.addEventListener('submit',async event=>{
    event.preventDefault();error.textContent='';
    if(!email.reportValidity())return;
    if(!password.value){form.hidden=true;setForm.hidden=false;document.getElementById('new-password').focus();return;}
    const button=document.getElementById('password-login');button.disabled=true;
    try{await loginWithPassword(password.value)}
    catch(e){progress.hidden=true;form.hidden=false;error.textContent=e.message==='该账号未获授权。'||e.message==='该账号没有看板访问权限。'?e.message:'邮箱或密码错误，请重试。首次登录请将密码留空。';}
    finally{button.disabled=false}
  });
  document.getElementById('back-login').addEventListener('click',()=>{setForm.hidden=true;form.hidden=false});
  setForm.addEventListener('submit',async event=>{
    event.preventDefault();const message=document.getElementById('set-password-error'),next=document.getElementById('new-password').value;
    message.textContent='';
    if(next!==document.getElementById('confirm-password').value){message.textContent='两次密码不一致。';return}
    const button=event.submitter;button.disabled=true;
    try{
      const response=await fetch(config.url+'/functions/v1/access-admin/claim',{method:'POST',headers:{apikey:config.key,'Content-Type':'application/json'},body:JSON.stringify({email:email.value.trim().toLowerCase(),password:next})});
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw Error(data.error||'设置密码失败。');
      await loginWithPassword(next);
    }catch(e){progress.hidden=true;setForm.hidden=false;message.textContent=e.message}
    finally{button.disabled=false}
  });
  const logout=async()=>{
    const current=readSession();
    localStorage.removeItem(storageKey);
    try{if(current?.user?.id)for(const key of Object.keys(sessionStorage))if(key.startsWith('france-si-board-cache:'+current.user.id+':'))sessionStorage.removeItem(key);}catch{}
    if(current?.access_token) await fetch(config.url+'/auth/v1/logout?scope=local',{
      method:'POST',headers:{apikey:config.key,Authorization:'Bearer '+current.access_token},
    }).catch(()=>{});
    location.replace(config.siteUrl||'/');
  };
  document.getElementById('logout').addEventListener('click',logout);
  document.getElementById('login-logout').addEventListener('click',logout);
  addEventListener('storage', event => { if (event.key === storageKey && !event.newValue) location.reload(); });
  if(readSession()){form.hidden=true;progress.hidden=false;}
  try {
    const active=await session();
    if(active){await enter(active);return;}
  } catch { /* Expired sessions can be recovered by signing in again. */ }
  progress.hidden=true;showLogin();form.hidden=false;
  await loginCompleted;
}
