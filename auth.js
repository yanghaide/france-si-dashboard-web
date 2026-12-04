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

function showLogin() {
  document.getElementById('login-screen').hidden = false;
  document.getElementById('dashboard').hidden = true;
}
function showDashboard() {
  document.getElementById('login-screen').hidden = true;
  document.getElementById('dashboard').hidden = false;
}

export async function ready() {
  let finishLogin;
  const loginCompleted = new Promise(resolve => { finishLogin = resolve; });
  const passwordForm = document.getElementById('password-form');
  const passwordError = document.getElementById('password-error');
  const emailForm = document.getElementById('login-form');
  const emailError = document.getElementById('login-error');
  const email = document.getElementById('login-email');
  const fragment = new URLSearchParams(location.hash.slice(1));
  if (fragment.has('access_token') && fragment.has('refresh_token')) {
    storeSession({
      access_token: fragment.get('access_token'),
      refresh_token: fragment.get('refresh_token'),
      expires_at: Date.now() / 1000 + Number(fragment.get('expires_in') || 3600),
    });
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (fragment.has('error_description')) {
    emailError.textContent = fragment.get('error_description');
    history.replaceState(null, '', location.pathname + location.search);
  }

  const enter = async active => {
    const response = await regionalFetch(config.url + '/functions/v1/access-admin/resolve', {
      method: 'POST', headers: { apikey: config.key, Authorization: 'Bearer ' + active.access_token },
    }, true);
    if (!response.ok) throw Error('该账号未获授权。');
    const permission = await response.json();
    accessScope = permission.scope;
    canDeleteRecords = permission.isOwner === true;
    if (accessScope === 'devis') {
      location.replace('./service-devis/');
      await new Promise(() => {});
    }
    if (accessScope === 'upsell') {
      for (const id of ['tab-si', 'tab-projects', 'tab-consultations', 'tab-kpi'])
        document.getElementById(id).hidden = true;
      document.getElementById('title').textContent = 'Upsell 跟进看板';
      document.querySelector('.intro p').textContent = '耳机、VC 设备与服务 Upsell 跟进。';
      document.querySelector('.private').textContent = 'Upsell 专用账号';
      location.hash = 'upsell-board';
    }
    document.getElementById('devis-link')?.toggleAttribute('hidden', !(permission.roles || []).some(role => role === 'full' || role === 'devis'));
    document.getElementById('access-link')?.toggleAttribute('hidden', !canDeleteRecords);
    showDashboard();
  };

  passwordForm.addEventListener('submit', async event => {
    event.preventDefault();
    const button = document.getElementById('password-login');
    button.disabled = true;
    passwordError.textContent = '';
    try {
      const username = document.getElementById('login-username').value.trim().toLowerCase();
      const loginEmail = username === 'yealink'
        ? 'yealink@users.yanghai-si.invalid' : username;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail)) throw Error('请输入账号或完整邮箱。');
      const password = document.getElementById('login-password').value;
      if (!password) {
        if (username === 'yealink') throw Error('请输入密码。');
        email.value = loginEmail;
        document.querySelector('.email-login').open = true;
        emailForm.hidden = true;
        setForm.hidden = false;
        document.getElementById('new-password').focus();
        return;
      }
      const fresh = await authCall('token?grant_type=password', {
        email: loginEmail, password,
      });
      fresh.expires_at = Date.now() / 1000 + fresh.expires_in;
      storeSession(fresh);
      await enter(fresh);
      finishLogin();
    } catch (error) {
      passwordError.textContent = ['该账号未获授权。', '请输入账号或完整邮箱。', '请输入密码。'].includes(error.message) ? error.message : '账号或密码错误，或登录暂时不可用，请重试。';
      showLogin();
    } finally { button.disabled = false; }
  });

  const setForm = document.getElementById('set-password-form');
  const emailPassword = document.getElementById('email-password');
  const loginWithEmailPassword = async password => {
    const fresh = await authCall('token?grant_type=password', {
      email: email.value.trim().toLowerCase(), password,
    });
    fresh.expires_at = Date.now() / 1000 + fresh.expires_in;
    storeSession(fresh);
    await enter(fresh);
    finishLogin();
  };
  emailForm.addEventListener('submit', async event => {
    event.preventDefault();
    emailError.textContent = '';
    if (!email.reportValidity()) return;
    if (!emailPassword.value) {
      emailForm.hidden = true;
      setForm.hidden = false;
      document.getElementById('new-password').focus();
      return;
    }
    const button = document.getElementById('email-password-login');
    button.disabled = true;
    try { await loginWithEmailPassword(emailPassword.value); }
    catch (error) {
      emailError.textContent = error.message === '该账号未获授权。'
        ? error.message : '邮箱或密码错误，请重试。首次登录可将密码留空。';
      showLogin();
    } finally { button.disabled = false; }
  });
  document.getElementById('back-login').addEventListener('click', () => {
    setForm.hidden = true;
    emailForm.hidden = false;
  });
  setForm.addEventListener('submit', async event => {
    event.preventDefault();
    const message = document.getElementById('set-password-error');
    const next = document.getElementById('new-password').value;
    message.textContent = '';
    if (next !== document.getElementById('confirm-password').value) {
      message.textContent = '两次密码不一致。';
      return;
    }
    const button = event.submitter;
    button.disabled = true;
    try {
      const response = await fetch(config.url + '/functions/v1/access-admin/claim', {
        method: 'POST',
        headers: { apikey: config.key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.value.trim().toLowerCase(), password: next }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw Error(data.error || '设置密码失败。');
      await loginWithEmailPassword(next);
    } catch (error) { message.textContent = error.message; }
    finally { button.disabled = false; }
  });
  document.getElementById('send-link').addEventListener('click', async () => {
    emailError.textContent = '';
    if (!email.reportValidity()) return;
    const button = document.getElementById('send-link');
    button.disabled = true;
    try {
      await authCall('otp?redirect_to=' + encodeURIComponent(config.siteUrl), {
        email: email.value.trim(), create_user: true,
      });
      document.getElementById('login-hint').textContent =
        '登录链接已发送，请查看邮箱和垃圾邮件，并在这台电脑上打开邮件中的链接。';
    } catch (error) { emailError.textContent = error.message; }
    finally { button.disabled = false; }
  });

  const logout = async () => {
    const current = readSession();
    localStorage.removeItem(storageKey);
    try {
      if (current?.user?.id)
        for (const key of Object.keys(sessionStorage))
          if (key.startsWith('france-si-board-cache:' + current.user.id + ':')) sessionStorage.removeItem(key);
    } catch {}
    if (current?.access_token) await fetch(config.url + '/auth/v1/logout?scope=local', {
      method: 'POST', headers: { apikey: config.key, Authorization: 'Bearer ' + current.access_token },
    }).catch(() => {});
    location.replace(config.siteUrl || '/');
  };
  document.getElementById('logout').addEventListener('click', logout);
  addEventListener('storage', event => {
    if (event.key === storageKey && !event.newValue) location.reload();
  });

  try {
    const active = await session();
    if (active) { await enter(active); return; }
  } catch (error) {
    passwordError.textContent = error.message === '该账号未获授权。' ? error.message : '登录连接暂时失败，请重试。';
  }
  showLogin();
  await loginCompleted;
}
