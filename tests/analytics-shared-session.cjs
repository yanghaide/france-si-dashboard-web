const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const file=process.argv[2]||path.join(__dirname,"../website-analytics.js");
const source=fs.readFileSync(file,"utf8").split("function showDashboard")[0];
function fixture(origin,expired=false){
 const db=new Map(),writes=[],locks=[],calls=[];
 const active={access_token:"existing-si-token",refresh_token:"existing-refresh",expires_at:Date.now()/1000+(expired?-10:3600),user:{email:"owner@example.test"}};
 db.set("france-si-session",JSON.stringify(active));
 const ctx={location:{origin},document:{getElementById(){return {textContent:""};}},navigator:{locks:{request:async(k,fn)=>{locks.push(k);return fn();}}},localStorage:{getItem:k=>db.get(k)||null,setItem(k,v){writes.push(k);db.set(k,v);}},sessionStorage:{setItem(){throw Error("SI token copied into independent storage");},getItem(){return null;}},fetch:async(url,args)=>{calls.push({url,args});return {ok:true,json:async()=>({access_token:"fresh-token",refresh_token:"fresh-refresh",expires_in:3600,user:active.user})};},Date,JSON,URLSearchParams};
 vm.runInNewContext(source+"\nthis.api={token,useSiSession,setSession,session:()=>session};",ctx);
 return {ctx,db,writes,locks,calls};
}
(async()=>{
 let f=fixture("https://yanghai-si.pages.dev");assert.equal(await f.ctx.api.token(),"existing-si-token");assert.equal(f.calls.length,0);assert.deepEqual(f.locks,["france-si-session"]);assert.equal(f.writes.length,0);
 f=fixture("https://yanghai-si.pages.dev",true);assert.equal(await f.ctx.api.token(),"fresh-token");assert.equal(f.calls.length,1);assert.equal(JSON.parse(f.calls[0].args.body).refresh_token,"existing-refresh");assert.deepEqual(f.writes,["france-si-session"]);assert.equal(JSON.parse(f.db.get("france-si-session")).access_token,"fresh-token");
 f=fixture("https://yanghai-si.pages.dev");f.db.clear();await assert.rejects(()=>f.ctx.api.token(),/看板登录已过期/);
 console.log("Shared session tests passed: existing login reused, no cross-origin copy, shared refresh lock, expired login rejected.");
})().catch(e=>{console.error(e);process.exitCode=1;});