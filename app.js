'use strict';
const STORE_KEY='finance-pwa-v1';
const ASSET_CATS=["现金","银行卡","基金","股票","加密货币","房产","其他"];
const LIAB_CATS=["信用卡","房贷","车贷","消费贷","其他负债"];
const INC_CATS=["工资","副业","投资收益","其他收入"];
const EXP_CATS=["餐饮","交通","房租","购物","通讯","医疗","学习","娱乐","其他支出"];
const SEC_CATS=["支付","银行","邮箱","社交","投资","其他"];
const ALLOC_COLORS=["#4778E8","#7FA3EF","#A9C2F5","#C9CDD4","#878E99","#5C636E","#DEE1E7"];
// Category visual system (v34): one hue + SF Symbols-style line icon per
// category, shared by add-form chips, transaction badges, home recent list
// and stats ranking. Icons drawn on a 24x24 grid, single 1.8 stroke, round
// caps/joins, consistent optical box (~3.5-20.5), minimal geometry.
// c = light-mode hue, d = dark-mode hue, i = inner SVG paths.
const CAT_VISUAL={
  '餐饮':{c:'#E86A2D',d:'#F59A52',i:'<path d="M5.4 3.2v5a2.2 2.2 0 0 0 4.4 0v-5"/><path d="M7.6 3.2v5.2"/><path d="M7.6 10.4v10.4"/><path d="M18.3 3.2v17.6"/><path d="M18.3 3.2c-2.6.4-4.3 3.3-4.3 6.8 0 2 .9 3.2 2.2 3.7v7.1h2.1"/>'},
  '交通':{c:'#4A7FD4',d:'#7AA7E8',i:'<rect x="4.5" y="3.2" width="15" height="14.6" rx="3.6"/><path d="M9.8 5.4h4.4"/><rect x="7" y="7.1" width="10" height="4.7" rx="1.4"/><circle cx="7.9" cy="15.1" r="1.25" fill="currentColor" stroke="none"/><circle cx="16.1" cy="15.1" r="1.25" fill="currentColor" stroke="none"/><path d="M4.5 7.8H3M19.5 7.8H21"/><path d="M7.4 20.9v-3.1M16.6 20.9v-3.1"/>'},
  '房租':{c:'#6C6BD9',d:'#9796E8',i:'<path d="M3.6 11.2 12 3.6l8.4 7.6"/><path d="M5.9 9.6V20.4h12.2V9.6"/><path d="M9.9 20.4v-4.6a2.1 2.1 0 0 1 4.2 0v4.6"/>'},
  '购物':{c:'#D6578B',d:'#E87FA9',i:'<path d="M5.4 8.2h13.2l-1.05 12.2H6.45L5.4 8.2Z"/><path d="M9.1 10.8V6.9a2.9 2.9 0 0 1 5.8 0v3.9"/>'},
  '通讯':{c:'#11998E',d:'#3EC6B8',i:'<rect x="6.7" y="3.2" width="10.6" height="17.6" rx="3"/><path d="M10.7 17.9h2.6"/>'},
  '医疗':{c:'#E05252',d:'#F07B7B',i:'<path d="M12 20.6S3.7 15.7 3.7 10.4A4.65 4.65 0 0 1 12 7.3a4.65 4.65 0 0 1 8.3 3.1c0 5.3-8.3 10.2-8.3 10.2Z"/><path d="M6.4 12.1h2.7l1.5-2.9 2.9 5.2 1.5-2.3h2.6"/>'},
  '学习':{c:'#8A5FD6',d:'#AC86E8',i:'<path d="M12 6.6C10.1 4.9 7.2 4.3 4.2 4.9v13.9c3-.6 5.9 0 7.8 1.7 1.9-1.7 4.8-2.3 7.8-1.7V4.9c-3-.6-5.9 0-7.8 1.7Z"/><path d="M12 6.6v13.9"/>'},
  '娱乐':{c:'#C98A12',d:'#E8B33C',i:'<path d="M7.2 7h9.6a5 5 0 0 1 4.9 6.2l-.8 3.6a2.6 2.6 0 0 1-4.6 1.2L14.6 16H9.4l-1.7 2a2.6 2.6 0 0 1-4.6-1.2l-.8-3.6A5 5 0 0 1 7.2 7Z"/><path d="M8 9.8v3.6M6.2 11.6h3.6"/><circle cx="16" cy="11.4" r="1.5"/>'},
  '其他支出':{c:'#8A919C',d:'#A6ADB8',i:'<rect x="4.1" y="4.1" width="6.8" height="6.8" rx="2"/><rect x="13.1" y="4.1" width="6.8" height="6.8" rx="2"/><rect x="4.1" y="13.1" width="6.8" height="6.8" rx="2"/><rect x="13.1" y="13.1" width="6.8" height="6.8" rx="2"/>'},
  '工资':{c:'#24965A',d:'#4CC07A',i:'<rect x="3.6" y="8" width="16.8" height="11.6" rx="2.6"/><path d="M9.1 8V6.5A2.5 2.5 0 0 1 11.6 4h.8a2.5 2.5 0 0 1 2.5 2.5V8"/><path d="M3.6 13.1h16.8"/><path d="M10.6 13.1v1.7h2.8v-1.7"/>'},
  '副业':{c:'#7CB342',d:'#9CCC65',i:'<path d="m12 3.7 8.6 4.7L12 13.1 3.4 8.4 12 3.7Z"/><path d="m4.7 13.3 7.3 4 7.3-4"/><path d="m4.7 16.9 7.3 4 7.3-4"/>'},
  '投资收益':{c:'#0E9F7A',d:'#35C4A0',i:'<path d="M4.2 3.8v15.4a1 1 0 0 0 1 1h14.6"/><path d="m7.2 15.8 3.8-3.9 3 3 5-5.6"/><path d="M15.4 9.1h3.8v3.8"/>'},
  '其他收入':{c:'#5FA89A',d:'#82C4B6',i:'<circle cx="12" cy="12" r="8.6"/><path d="M12 8.7v6.6M8.7 12h6.6"/>'},
  '内部转账':{c:'#8A919C',d:'#A6ADB8',i:'<path d="M4.2 8.6h12.9M14.1 5.6l3 3-3 3"/><path d="M19.8 15.4H6.9M9.9 12.4l-3 3 3 3"/>'},
  '转账':{c:'#8A919C',d:'#A6ADB8',i:'<path d="M4.2 8.6h12.9M14.1 5.6l3 3-3 3"/><path d="M19.8 15.4H6.9M9.9 12.4l-3 3 3 3"/>'},
  '居住':{c:'#6C6BD9',d:'#9796E8',i:'<path d="M3.6 11.2 12 3.6l8.4 7.6"/><path d="M5.9 9.6V20.4h12.2V9.6"/><path d="M9.9 20.4v-4.6a2.1 2.1 0 0 1 4.2 0v4.6"/>'},
  '地推收入':{c:'#4C9A6C',d:'#6FB98C',i:'<path d="M12 20.8S5.7 15.5 5.7 10.5a6.3 6.3 0 0 1 12.6 0c0 5-6.3 10.3-6.3 10.3Z"/><circle cx="12" cy="10.5" r="2.4"/>'}
};
function catVisual(cat,type){
  return CAT_VISUAL[cat]||(type==='transfer'?CAT_VISUAL['内部转账']:type==='income'?CAT_VISUAL['其他收入']:CAT_VISUAL['其他支出']);
}
function catIconSVG(cat,type){
  const v=catVisual(cat,type);
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v.i}</svg>`;
}
function catVars(cat,type){
  const v=catVisual(cat,type);
  return `--cat:var(--text);--cat-d:var(--text)`;
}
const emptyState=()=>({assets:[],transactions:[],settings:{monthlyBudgetCents:0,emergencyMonths:6,netMode:'with',selectedMonth:'',hideAmounts:false,lastExportAt:'',backupReminderDismissedAt:'',budgetCardDismissed:false,guideDismissed:false,lastAccountId:'',lastCategory:''},budgets:[],alerts:[],security:[],recurring:[]});
function validDateStr(d){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(d||'')))return false;const[y,m,dd]=d.split('-').map(Number);const dt=new Date(y,m-1,dd);return dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===dd;}
function isRefundTx(t){return t&&t.type==='income'&&!!t.refund;}
function todayStr(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function monthNow(){return todayStr().slice(0,7);}
function monthShift(m,d){const [y,mo]=m.split('-').map(Number);const dt=new Date(y,mo-1+d,1);return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}`;}
function ymLabel(ym){const [y,m]=ym.split('-');return `${y} 年 ${Number(m)} 月`;}
function normalizeState(v,report){
  const base=emptyState();
  if(!v||typeof v!=='object')return base;
  const s={...base,...v};
  s.settings={...base.settings,...(v.settings||{})};
  if(s.settings.netMode==='inclusive')s.settings.netMode='with';
  if(s.settings.netMode==='available')s.settings.netMode='without';
  if(s.settings.netMode!=='with'&&s.settings.netMode!=='without')s.settings.netMode='with';
  if(v.settings&&v.settings.emergencyTargetMonths!=null&&v.settings.emergencyMonths==null)s.settings.emergencyMonths=Number(v.settings.emergencyTargetMonths)||6;
  s.settings.emergencyMonths=Number(s.settings.emergencyMonths)||6;
  s.settings.hideAmounts=!!s.settings.hideAmounts;
  const seenAssetIds=new Set();
  s.assets=(Array.isArray(v.assets)?v.assets:[]).filter(a=>{
    if(!a||typeof a!=='object'||!String(a.name||'').trim()){if(report)report.skippedAssets=(report.skippedAssets||0)+1;return false;}
    return true;
  }).map(a=>{
    if(a.id==null||a.id===''||seenAssetIds.has(String(a.id)))a={...a,id:newId()};
    seenAssetIds.add(String(a.id));
    // Fund NAV sync basis (additive, only meaningful for 基金 assets).
    // Migration: parse the original space's note format
    // "同步基准：YYYY-MM-DD 净值 X" when no explicit basis is stored.
    let lastNav=a.lastNav!=null&&a.lastNav!==''?Number(a.lastNav):null;
    let lastNavDate=a.lastNavDate||'';
    if((!lastNav||!lastNavDate)&&a.category==='基金'&&typeof a.note==='string'){
      const m=a.note.match(/同步基准[：:]\s*(\d{4}-\d{2}-\d{2})\s*净值\s*([\d.]+)/);
      if(m){if(!lastNav)lastNav=Number(m[2]);if(!lastNavDate)lastNavDate=m[1];}
    }
    return {id:a.id,name:String(a.name).trim(),kind:a.kind==='liability'?'liability':'asset',category:a.category||'',liquidity:a.liquidity==='illiquid'?'illiquid':'liquid',amountCents:isFinite(Number(a.amountCents))?Math.round(Number(a.amountCents)):0,institution:a.institution||'',note:a.note||'',updatedAt:Number(a.updatedAt)||0,
      fundCode:(a.fundCode||'').toString().trim(),lastNav:lastNav!=null&&isFinite(lastNav)?lastNav:null,lastNavDate};
  });
  const seenTxIds=new Set();
  s.transactions=(Array.isArray(v.transactions)?v.transactions:[]).filter(t=>{
    const ok=t&&typeof t==='object'&&['income','expense','transfer'].includes(t.type)&&isFinite(Number(t.amountCents))&&Number(t.amountCents)>0&&validDateStr(t.date);
    if(!ok&&report)report.skippedTx=(report.skippedTx||0)+1;
    return ok;
  }).map(t=>{
    let id=t.id;
    if(id==null||id===''||seenTxIds.has(String(id)))id=newId();
    seenTxIds.add(String(id));
    return {id,type:t.type,amountCents:Math.round(Number(t.amountCents)),category:t.category||(t.type==='transfer'?'内部转账':t.type==='income'?'其他收入':'其他支出'),date:t.date,note:t.note||'',account:t.account||'',accountId:t.accountId!=null?String(t.accountId):(t.assetId!=null?String(t.assetId):''),toAccountId:t.toAccountId!=null?String(t.toAccountId):(t.toAssetId!=null?String(t.toAssetId):''),seq:t.seq!=null&&isFinite(Number(t.seq))?Number(t.seq):null,refund:t.type==='income'&&!!t.refund?1:0};
  });
  {let maxSeq=0;for(const t of s.transactions)if(t.seq!=null)maxSeq=Math.max(maxSeq,t.seq);for(const t of s.transactions)if(t.seq==null)t.seq=++maxSeq;}
  s.budgets=(Array.isArray(v.budgets)?v.budgets:[]).filter(b=>b&&b.category&&Number(b.amountCents)>0).map(b=>({id:b.id==null||b.id===''?newId():b.id,category:b.category,amountCents:Math.round(Number(b.amountCents))}));
  s.recurring=(Array.isArray(v.recurring)?v.recurring:[]).filter(r=>r&&String(r.name||'').trim()).map(r=>({id:r.id==null||r.id===''?newId():r.id,name:String(r.name).trim().slice(0,40),day:Math.max(1,Math.min(31,parseInt(r.day,10)||1)),amountCents:isFinite(Number(r.amountCents))?Math.max(0,Math.round(Number(r.amountCents))):0,category:EXP_CATS.includes(r.category)?r.category:'',lastDoneMonth:/^\d{4}-\d{2}$/.test(r.lastDoneMonth||'')?r.lastDoneMonth:''}));
  s.alerts=(Array.isArray(v.alerts)?v.alerts:[]).map(a=>{
    if('done' in a&&!('status' in a))return {id:a.id==null||a.id===''?newId():a.id,title:a.title||'',level:'medium',detail:'',status:a.done?'resolved':'open',createdAt:todayStr(),updatedAt:Number(a.updatedAt)||0};
    return {id:a.id==null||a.id===''?newId():a.id,title:a.title||'',level:a.level||'medium',detail:a.detail||'',status:a.status||'open',createdAt:a.createdAt||todayStr(),updatedAt:Number(a.updatedAt)||0};
  });
  s.security=(Array.isArray(v.security)?v.security:[]).map(x=>{
    if('title' in x&&!('name' in x))return {id:x.id==null||x.id===''?newId():x.id,name:x.title||'',category:'其他',status:x.done?'safe':'warning',twoFactor:false,lastChecked:'',lastCheckedAt:'',note:'',updatedAt:Number(x.updatedAt)||0};
    return {id:x.id==null||x.id===''?newId():x.id,name:x.name||'',category:x.category||'其他',status:x.status||'safe',twoFactor:!!x.twoFactor,lastChecked:x.lastChecked||String(x.lastCheckedAt||'').slice(0,10),lastCheckedAt:x.lastCheckedAt||(x.lastChecked?String(x.lastChecked).slice(0,10):''),note:x.note||'',updatedAt:Number(x.updatedAt)||0};
  });
  return s;
}
function loadState(){try{const raw=localStorage.getItem(STORE_KEY);if(raw){const v=JSON.parse(raw);if(v&&typeof v==='object')return normalizeState(v);}}catch(e){}return emptyState();}
let state=loadState();
let ui={tab:'home',txDraft:null,assetDraft:null,flowMonth:state.settings.selectedMonth||monthNow(),flowFilter:'all',flowKeyword:'',flowCat:'',flowAcct:'',txEditing:null,assetEditing:null,showAssetForm:false,showTxForm:false,txType:'expense',txCategory:'餐饮',riskMsg:'',settingsInit:false,settingsDraft:null,assetNotice:'',txNotice:'',fundMsg:null,fundSyncing:null};
let stampCounter=Date.now();
function nextStamp(){const n=Date.now();stampCounter=Math.max(n,stampCounter+1);return stampCounter;}
function nextTxSeq(){let m=0;for(const t of state.transactions)m=Math.max(m,Number(t.seq)||0);return m+1;}
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yuan=c=>{const v=(Number(c)||0)/100;return `¥${v.toLocaleString('zh-CN',{minimumFractionDigits:v%1===0?0:2,maximumFractionDigits:2})}`;};
const yuanShort=c=>{if(Math.abs(Number(c)||0)>=1000000)return `¥${((Number(c)||0)/1000000).toFixed(1)}万`;return yuan(c);};
// Amount privacy (brief: dashboard hide/show): when settings.hideAmounts
// is on, every persistent amount display renders as ••••. Raw yuan()
// stays for the transient quick-entry receipt and data export.
const amt=c=>state.settings.hideAmounts?'••••':yuan(c);
const amtShort=c=>state.settings.hideAmounts?'••••':yuanShort(c);
// Display-only amount: ¥ and decimals step back so the integer part carries
// the hierarchy. Text contexts (toast/confirm/options) keep plain amt().
const amtHTML=c=>{if(state.settings.hideAmounts)return '••••';const v=(Number(c)||0)/100;const a=Math.abs(v);const s=a.toLocaleString('zh-CN',{minimumFractionDigits:a%1===0?0:2,maximumFractionDigits:2});const p=s.split('.');return `${v<0?'<span class="sign">−</span>':''}<span class="cur">¥</span>${p[0]}${p[1]?`<span class="dec">.${p[1]}</span>`:''}`;};
// v40 NumberFlow-style digit roll for the hero net-worth number only:
// each digit is a 0-9 strip that rolls from the previous value's digit
// (aligned from the right) to the new one. First render and unchanged
// values stay static; hidden amounts never animate.
let heroPrevCents=null;
const rollDigitsOf=c=>{const a=Math.abs((Number(c)||0)/100);return a.toLocaleString('zh-CN',{minimumFractionDigits:a%1===0?0:2,maximumFractionDigits:2}).replace(/[^0-9]/g,'');};
function heroAmtHTML(c){
  if(state.settings.hideAmounts){heroPrevCents=Number(c)||0;return '••••';}
  const cents=Number(c)||0,v=cents/100,a=Math.abs(v);
  const s=a.toLocaleString('zh-CN',{minimumFractionDigits:a%1===0?0:2,maximumFractionDigits:2});
  const p=s.split('.');
  const prev=heroPrevCents===null||heroPrevCents===cents?null:rollDigitsOf(heroPrevCents);
  const next=rollDigitsOf(cents);
  let di=0;
  const digitHTML=ch=>{
    const from=prev===null?ch:(prev[prev.length-next.length+di]||'0');di++;
    const strip='0123456789'.split('').map(d=>`<span>${d}</span>`).join('');
    return `<span class="roll-d" aria-hidden="true"><span class="roll-s" style="transform:translateY(-${from}em)" data-to="${ch}">${strip}</span></span>`;
  };
  const intHTML=p[0].split('').map(ch=>/\d/.test(ch)?digitHTML(ch):`<span class="roll-sep" aria-hidden="true">${ch}</span>`).join('');
  const decHTML=p[1]?`<span class="dec"><span aria-hidden="true">.</span>${p[1].split('').map(digitHTML).join('')}</span>`:'';
  heroPrevCents=cents;
  return `${v<0?'<span class="sign" aria-hidden="true">−</span>':''}<span class="cur" aria-hidden="true">¥</span>${intHTML}${decHTML}`;
}
function animateHeroRoll(){
  const strips=$$('#hero .roll-s[data-to]');
  if(!strips.length)return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    strips.forEach(el=>{el.style.transform=`translateY(-${el.dataset.to}em)`;});
  }));
}
const yuanToCents=v=>Math.round((Number(v)||0)*100);
const newId=()=>crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}`;
function persist(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}render();}
function account(idv){if(idv==null||idv==='')return undefined;return state.assets.find(x=>String(x.id)===String(idv));}
function assetLabel(a,all){const withInst=x=>(x.institution&&!x.name.includes(x.institution))?`${x.name}（${x.institution}）`:x.name;const label=withInst(a);return all.some(x=>String(x.id)!==String(a.id)&&withInst(x)===label)?`${label} · ${a.category}`:label;}
function shortAssetLabel(a){const label=(a.institution&&!a.name.includes(a.institution))?`${a.name}（${a.institution}）`:a.name;return label;}
function txAccountLabel(t){if(t.type==='transfer'){const f=account(t.accountId),to=account(t.toAccountId);
  // Keep the row label short enough to read on a phone: same name on both
  // sides -> show the institutions (the part that differs); different names
  // -> plain names. Full names stay visible on the asset page (M2).
  if(f&&to){if(f.name===to.name)return `${f.institution||f.name} → ${to.institution||to.name}`;return `${f.name} → ${to.name}`;}
  return `${f?shortAssetLabel(f):''} → ${to?shortAssetLabel(to):''}`;}const a=account(t.accountId);if(a)return assetLabel(a,state.assets);return t.account||'';}
function effectOn(asset,tx,role){const amt=Number(tx.amountCents)||0;const isLiab=asset.kind==='liability';if(tx.type==='transfer'){return role==='dest'?(isLiab?-amt:amt):(isLiab?amt:-amt);}if(tx.type==='income')return isLiab?-amt:amt;return isLiab?amt:-amt;}
function applyTx(t,dir){const a=account(t.accountId);if(a)a.amountCents+=effectOn(a,t,'main')*dir;if(t.type==='transfer'){const b=account(t.toAccountId);if(b)b.amountCents+=effectOn(b,t,'dest')*dir;}}
// Fund NAV sync (ratio method, same as the original space's daily sync):
// new balance = old balance x new NAV / last NAV. No transaction is
// created: floating P&L is not income/expense. No share count is needed.
// The NAV comes from Eastmoney's public pingzhongdata script, which the
// page loads as a <script> (a plain fetch would hit CORS on a static
// page). The script defines Data_netWorthTrend; its last element is the
// latest NAV. Only the fund code travels in the request URL; no personal
// data leaves the device.
function fundCodeOf(a){return (a&&a.fundCode||'').trim()||'008163';}
function fmtNav(n){return Number(n).toFixed(4);}
let fundNavInFlight=false;
function fetchFundNav(code){
  return new Promise((resolve,reject)=>{
    let done=false;
    const script=document.createElement('script');
    const cleanup=()=>{if(script.parentNode)script.parentNode.removeChild(script);};
    const finish=(fn,arg)=>{if(done)return;done=true;clearTimeout(timer);cleanup();fn(arg);};
    const timer=setTimeout(()=>finish(reject,new Error('nav fetch timeout')),10000);
    script.onerror=()=>finish(reject,new Error('nav fetch failed'));
    script.onload=()=>{
      try{
        const trend=window.Data_netWorthTrend;
        const last=Array.isArray(trend)&&trend.length?trend[trend.length-1]:null;
        const nav=last?parseFloat(last.y):NaN;
        const ms=last?Number(last.x):NaN;
        if(!isFinite(nav)||nav<=0||!isFinite(ms))throw new Error('bad nav payload');
        const jzrq=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(ms));
        finish(resolve,{dwjz:String(nav),jzrq});
      }catch(e){finish(reject,e);}
    };
    script.src=`https://fund.eastmoney.com/pingzhongdata/${encodeURIComponent(code)}.js?v=${Date.now()}`;
    (document.head||document.documentElement).appendChild(script);
  });
}
async function syncFundNav(assetId){
  const a=account(assetId);
  if(!a||fundNavInFlight)return;
  fundNavInFlight=true;ui.fundSyncing=a.id;ui.fundMsg=null;renderAssets();
  const code=fundCodeOf(a);
  try{
    const data=await fetchFundNav(code);
    const nav=parseFloat(data&&data.dwjz);
    const date=(data&&data.jzrq)||'';
    if(!isFinite(nav)||nav<=0||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw new Error('bad nav payload');
    const oldCents=Number(a.amountCents)||0;
    if(a.lastNav!=null&&date===a.lastNavDate){
      ui.fundMsg={assetId:a.id,error:false,text:`已是最新净值（${date}，代码 ${code}），无需同步。`};
    }else if(a.lastNav!=null&&a.lastNavDate&&date<a.lastNavDate){
      ui.fundMsg={assetId:a.id,error:true,text:`获取到的净值日期 ${date} 早于已记录的基准 ${a.lastNavDate}（代码 ${code}），未同步。`};
    }else if(a.lastNav==null){
      a.lastNav=nav;a.lastNavDate=date;a.updatedAt=nextStamp();
      ui.fundMsg={assetId:a.id,error:false,text:`已记录基准净值 ${fmtNav(nav)}（${date}，代码 ${code}），余额不变；下个交易日净值更新后再点同步，就会按比例调整。`};
    }else{
      const newCents=Math.round(oldCents*nav/a.lastNav);
      const diff=newCents-oldCents;
      a.amountCents=newCents;a.lastNav=nav;a.lastNavDate=date;a.updatedAt=nextStamp();
      ui.fundMsg={assetId:a.id,error:false,text:`已同步：净值 ${fmtNav(nav)}（${date}，代码 ${code}），余额 ${amt(oldCents)} → ${amt(newCents)}，浮盈 ${diff>=0?'+':''}${amt(diff)}。`};
    }
  }catch(e){
    ui.fundMsg={assetId:a.id,error:true,text:'同步失败：没拿到净值，请检查网络后重试。余额未变。'};
  }
  fundNavInFlight=false;ui.fundSyncing=null;persist();
}
function monthStats(month){const rows=state.transactions.filter(t=>t.date&&t.date.slice(0,7)===month);const income=rows.filter(t=>t.type==='income'&&!t.refund).reduce((s,t)=>s+Number(t.amountCents||0),0);const gross=rows.filter(t=>t.type==='expense').reduce((s,t)=>s+Number(t.amountCents||0),0);const refund=rows.filter(t=>isRefundTx(t)).reduce((s,t)=>s+Number(t.amountCents||0),0);const expense=gross-refund;return {income,expense,balance:income-expense,refund};}
function catSpentNet(month,cat){return state.transactions.filter(x=>x.date&&x.date.slice(0,7)===month&&x.category===cat&&(x.type==='expense'||isRefundTx(x))).reduce((s,x)=>s+(x.type==='expense'?Number(x.amountCents||0):-Number(x.amountCents||0)),0);}
function computeTotals(){
  let totalAssets=0,totalLiab=0,available=0,illiquid=0;
  for(const a of state.assets){if(a.kind==='liability')totalLiab+=Number(a.amountCents)||0;else{totalAssets+=Number(a.amountCents)||0;if(a.liquidity==='illiquid')illiquid+=Number(a.amountCents)||0;else available+=Number(a.amountCents)||0;}}
  const cur=monthNow(),curStats=monthStats(cur);
  const last3=[cur,monthShift(cur,-1),monthShift(cur,-2)].map(m=>monthStats(m).expense).filter(v=>v>0);
  const avg=last3.length?Math.round(last3.reduce((s,v)=>s+v,0)/last3.length):0;
  const target=avg*Number(state.settings.emergencyMonths||0);
  return {totalAssets,totalLiab,available,illiquid,liquid:available,net:totalAssets-totalLiab,availableNet:available-totalLiab,
    monthIncome:curStats.income,monthExpense:curStats.expense,monthNet:curStats.income-curStats.expense,
    savingsRate:curStats.income>0?Math.round(((curStats.income-curStats.expense)/curStats.income)*1000)/10:0,
    emergencyTarget:target,emergencyGap:Math.max(0,target-available),avgMonthlyExpense:avg};
}
function trendPoints(){
  const cur=monthNow(),t=computeTotals();
  // Estimate only: continuous months from the earliest transaction month
  // (clamped to <= current month) through the current month, so months
  // with no transactions repeat the previous value and future-dated
  // transactions cannot pollute the current month's estimate.
  let start=cur;
  for(const tx of state.transactions)if(tx.date){const m=tx.date.slice(0,7);if(m<=cur&&m<start)start=m;}
  const months=[];let m=start;
  while(m<=cur){months.push(m);m=monthShift(m,1);}
  const sorted=months.slice(-12);
  const balances=sorted.map(mm=>monthStats(mm).balance);
  return sorted.map((mm,i)=>({month:mm,netWorthCents:t.net-balances.slice(i+1).reduce((s,v)=>s+v,0)}));
}
function computeRisk(t){
  const debtRatio=t.totalAssets>0?Math.round((t.totalLiab/t.totalAssets)*100):0;
  const monthlyExp=t.monthExpense>0?t.monthExpense:1;
  const emergencyMonths=t.monthExpense>0?Math.round((t.liquid/monthlyExp)*10)/10:0;
  let maxShare=0;
  if(t.totalAssets>0){for(const a of state.assets.filter(x=>x.kind==='asset'))maxShare=Math.max(maxShare,(Number(a.amountCents)||0)/t.totalAssets);}
  const openAlerts=state.alerts.filter(a=>a.status==='open').length;
  const dangerSecs=state.security.filter(s=>s.status==='danger').length;
  const warnSecs=state.security.filter(s=>s.status==='warning').length;
  const no2fa=state.security.filter(s=>!s.twoFactor).length;
  // Deduction formula (unchanged): base 100, each component deducts.
  // 负债率 max -25, 应急金 max -20, 集中度 max -15,
  // 账号安全/预警: openAlerts*5 + danger*10 + warning*4 + no2FA*2 (uncapped),
  // final score floored at 5. 储蓄率 is displayed only, not scored.
  const debtDeduct=debtRatio>50?25:debtRatio>30?15:debtRatio>10?5:0;
  const emergencyDeduct=(Number(state.settings.emergencyMonths)>0&&emergencyMonths<1)?20:emergencyMonths<3?10:0;
  const concentrationDeduct=maxShare>0.8?15:maxShare>0.6?8:0;
  const securityDeduct=openAlerts*5+dangerSecs*10+warnSecs*4+no2fa*2;
  let score=100-debtDeduct-emergencyDeduct-concentrationDeduct-securityDeduct;
  score=Math.max(5,Math.min(100,score));
  const level=score>=80?'稳健':score>=60?'需留意':score>=40?'偏高风险':'高风险';
  return {debtRatio,emergencyMonths,maxShare:Math.round(maxShare*100),openAlerts,dangerSecs,warnSecs,no2fa,score,level,
    breakdown:{debtDeduct,emergencyDeduct,concentrationDeduct,securityDeduct}};
}
function isColdStart(){return state.assets.length===0&&state.transactions.length===0;}
// Emergency coverage needs a valid expense base (近3个月平均月支出 > 0).
// Without it there is no target, so never claim 已达标.
function emergencyState(t){
  const base=t.avgMonthlyExpense>0?t.avgMonthlyExpense:0;
  if(!base||!(t.emergencyTarget>0))return {valid:false,coverageMonths:null,reached:false};
  return {valid:true,coverageMonths:Math.round((t.liquid/base)*10)/10,reached:t.liquid>=t.emergencyTarget};
}
function recurringCategory(r){
  if(r&&EXP_CATS.includes(r.category))return r.category;
  const n=(r&&r.name)||'';
  if(/房租|租金|物业|水电/.test(n))return '房租';
  if(/话费|宽带|网费|流量|通讯/.test(n))return '通讯';
  if(/会员|视频|音乐|游戏|娱乐/.test(n))return '娱乐';
  if(/保险|医疗|药/.test(n))return '医疗';
  if(/课程|学习|书/.test(n))return '学习';
  if(/交通|停车|加油|地铁|公交/.test(n))return '交通';
  if(/餐|饭|外卖/.test(n))return '餐饮';
  return '其他支出';
}
function computeAutoAlerts(t){
  const out=[];
  const budget=Number(state.settings.monthlyBudgetCents)||0;
  if(budget>0&&t.monthExpense>0){
    const pct=Math.round((t.monthExpense/budget)*100);
    if(t.monthExpense>budget)out.push({key:'budget-over',title:'本月支出已超总预算',level:'high',detail:`已花 ${amt(t.monthExpense)}，超出预算 ${amt(t.monthExpense-budget)}`});
    else if(pct>=80)out.push({key:'budget-near',title:'本月预算快用完',level:'medium',detail:`已用 ${pct}%，还剩 ${amt(budget-t.monthExpense)}`});
  }
  const curYm=monthNow();
  for(const b of state.budgets){
    const spent=Math.max(0,catSpentNet(curYm,b.category));
    if(b.amountCents>0&&spent>b.amountCents)out.push({key:`cat-over-${b.id}`,title:`「${b.category}」已超分类预算`,level:'high',detail:`本月已花 ${amt(spent)}，预算 ${amt(b.amountCents)}，超了 ${amt(spent-b.amountCents)}`});
    else if(b.amountCents>0&&spent>0&&spent>=b.amountCents*0.9)out.push({key:`cat-near-${b.id}`,title:`「${b.category}」接近分类预算上限`,level:'medium',detail:`本月已花 ${amt(spent)} / 预算 ${amt(b.amountCents)}`});
  }
  if(t.emergencyTarget>0&&t.emergencyGap>0)out.push({key:'emergency-gap',title:'应急金还没攒够',level:'medium',detail:`目标 ${amt(t.emergencyTarget)}（${state.settings.emergencyMonths} 个月平均支出），可用资产 ${amt(t.liquid)}，还差 ${amt(t.emergencyGap)}`});
  const debtRatio=t.totalAssets>0?Math.round((t.totalLiab/t.totalAssets)*100):0;
  if(debtRatio>50)out.push({key:'debt-high',title:'负债率偏高',level:'high',detail:`负债率 ${debtRatio}%，建议优先偿还高息负债`});
  for(const d of state.security.filter(x=>x.status==='danger'))out.push({key:`sec-danger-${d.id}`,title:`账号「${d.name}」处于危险状态`,level:'high',detail:d.note||'请尽快检查该账号的安全设置'});
  const no2fa=state.security.filter(x=>!x.twoFactor);
  if(no2fa.length>0&&state.security.length>0)out.push({key:'sec-2fa',title:`${no2fa.length} 个账号未开双重验证`,level:'low',detail:no2fa.map(x=>x.name).slice(0,4).join('、')});
  return out.slice(0,8);
}
// QUICK-PARSE-START
function cnNumber(str){const d={'零':0,'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};const parts=str.split('点');let total=0,cur=0,lastUnit=0,seen=false;for(const ch of parts[0]){if(ch in d){cur=d[ch];seen=true;}else if(ch==='十'){cur=(cur||1)*10;total+=cur;cur=0;lastUnit=10;seen=true;}else if(ch==='百'){cur=(cur||1)*100;total+=cur;cur=0;lastUnit=100;seen=true;}else if(ch==='千'){cur=(cur||1)*1000;total+=cur;cur=0;lastUnit=1000;seen=true;}else if(ch==='万'){total=(total+cur)*10000;cur=0;lastUnit=10000;seen=true;}}if(cur>0){total+=lastUnit>=100?cur*(lastUnit/10):cur;}if(!seen)return null;let val=total;if(parts[1]){const dec=[...parts[1]].map(c=>d[c]);if(dec.some(v=>v===undefined))return null;val+=Number('0.'+dec.join(''));}return val;}
function localISODate(offsetDays){const t=new Date();t.setDate(t.getDate()+offsetDays);return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;}
function accountAliases(a){const base=a.name.replace(/（.*?）/g,'').replace(/\(.*?\)/g,'').trim();const list=[{text:a.name,fromName:true},{text:base,fromName:true}];if(a.institution)list.push({text:a.institution,fromName:false});if(base.endsWith('储蓄卡'))list.push({text:base.replace('储蓄卡',''),fromName:true});if(a.name.includes('花呗'))list.push({text:'花呗',fromName:true});if(a.name.includes('余额宝'))list.push({text:'余额宝',fromName:true});if(a.name.includes('微信'))list.push({text:'微信',fromName:true});if(a.name.includes('支付宝'))list.push({text:'支付宝',fromName:true});if(a.name.includes('基金'))list.push({text:'基金',fromName:true});const seen=new Set(),out=[];for(const item of list){if(item.text&&!seen.has(item.text)){seen.add(item.text);out.push(item);}}return out.sort((x,y)=>y.text.length-x.text.length);}
function findAccounts(text,assets){const mentions=[];for(const a of assets){let best=null;for(const alias of accountAliases(a)){const idx=text.indexOf(alias.text);if(idx>=0&&(best===null||idx<best.index||(idx===best.index&&(alias.fromName&&!best.fromName)||(idx===best.index&&alias.fromName===best.fromName&&alias.text.length>best.alias.length))))best={index:idx,alias:alias.text,fromName:alias.fromName,asset:a};}if(best)mentions.push(best);}const catPriority=a=>({'现金':0,'银行卡':1,'基金':2,'股票':2,'其他资产':3,'其他负债':3}[a.category]??3);mentions.sort((x,y)=>x.index-y.index||(y.fromName?1:0)-(x.fromName?1:0)||y.alias.length-x.alias.length||catPriority(x.asset)-catPriority(y.asset)||Number(y.asset.amountCents||0)-Number(x.asset.amountCents||0));const out=[];for(const m of mentions){if(!out.some(o=>o.index===m.index&&o.alias===m.alias))out.push(m);}return out;}
function parseQuickSentence(rawText,assets){const text=String(rawText||'').replace(/[　\s]+/g,'').replace(/[０-９]/g,c=>String('０１２３４５６７８９'.indexOf(c))).replace(/，/g,',').replace(/。/g,'');if(!text)return null;let date=localISODate(0),dateRaw='';const datePatterns=[[/(\d{4})年(\d{1,2})月(\d{1,2})[日号]?/,m=>`${m[1]}-${String(+m[2]).padStart(2,'0')}-${String(+m[3]).padStart(2,'0')}`],[/(\d{1,2})月(\d{1,2})[日号]/,m=>`${new Date().getFullYear()}-${String(+m[1]).padStart(2,'0')}-${String(+m[2]).padStart(2,'0')}`],[/(\d{1,2})[-/](\d{1,2})/,m=>`${new Date().getFullYear()}-${String(+m[1]).padStart(2,'0')}-${String(+m[2]).padStart(2,'0')}`]];for(const [re,fn] of datePatterns){const m=text.match(re);if(m){date=fn(m);dateRaw=m[0];break;}}if(!dateRaw){if(text.includes('大前天')){date=localISODate(-3);dateRaw='大前天';}else if(text.includes('前天')){date=localISODate(-2);dateRaw='前天';}else if(text.includes('昨天')){date=localISODate(-1);dateRaw='昨天';}else if(text.includes('今天')){date='';dateRaw='今天';date=localISODate(0);}}
let amount=null,amountRaw='';const arabicUnit=text.match(/(\d+(?:\.\d+)?)\s*(?:元钱|块钱|元|块)(?:\s*(\d)\s*[角毛]?)?/);if(arabicUnit){amount=Number(arabicUnit[1])+(arabicUnit[2]?Number(arabicUnit[2])/10:0);amountRaw=arabicUnit[0];}else{const cnUnit=text.match(/([零一二三四五六七八九十百千万两]+(?:点[零一二三四五六七八九]+)?)\s*(?:元钱|块钱|元|块)(?:\s*([零一二三四五六七八九])\s*[角毛]?)?/);if(cnUnit){const v=cnNumber(cnUnit[1]);if(v!==null){amount=v+(cnUnit[2]?cnNumber(cnUnit[2])/10:0);amountRaw=cnUnit[0];}}}if(amount===null){const jiao=text.match(/(\d+(?:\.\d+)?)\s*[角毛]/);if(jiao){amount=Number(jiao[1])/10;amountRaw=jiao[0];}}if(amount===null){const bare=[...text.matchAll(/(\d+(?:\.\d+)?)/g)].filter(m=>!dateRaw.includes(m[0]));if(bare.length===1){amount=Number(bare[0][1]);amountRaw=bare[0][0];}}if(amount===null||!(amount>0))return {date,type:'expense',amountCents:0,category:'其他支出',accountId:'',toAccountId:'',note:text,error:'没找到金额，请写上金额，例如：花呗买烟17元'};const mentions=findAccounts(text,assets);const transferWords=['转账','转到','转入','转出','提现','还款','还花呗','还钱'];const isTransfer=transferWords.some(w=>text.includes(w))&&mentions.length>=2;const incomeWords=['收到','工资','报销','入账','到账','发工资','退款'];const type=isTransfer?'transfer':(incomeWords.some(w=>text.includes(w))?'income':'expense');let accountId='',toAccountId='';if(mentions.length){if(type==='transfer'){accountId=mentions[0].asset.id;toAccountId=mentions[1].asset.id;if(accountId===toAccountId){accountId='';toAccountId='';}}else{accountId=mentions[0].asset.id;if(mentions.length>1&&mentions[0].asset.name.includes('花呗')){/* keep first */}}}
const catRules=[['交通',['地铁','公交','高铁','火车','打车','出租车','单车','哈啰','加油','停车','机票']],['餐饮',['买烟','馍','午饭','晚饭','早饭','早餐','吃饭','外卖','奶茶','咖啡','零食','水果','饮料','矿泉水','买水','烟']],['购物',['衣服','裤子','鞋','淘宝','拼多多','京东','日用品','抽纸','修鞋']],['居住',['房租','水电','物业','民宿','酒店']]];let category=type==='income'?(text.includes('工资')?'工资':'其他收入'):'其他支出';for(const [cat,words] of catRules){if(words.some(w=>text.includes(w))){category=cat;break;}}if(type==='transfer')category='转账';let note=text;if(dateRaw)note=note.replace(dateRaw,'');if(amountRaw)note=note.replace(amountRaw,'');for(const m of mentions)note=note.replace(m.alias,'');note=note.replace(/^(收到|收|花了|付了|付|给了|给)/,'').replace(/^[,，、]+/,'').replace(/[,，、]+$/,'');if(!note)note=type==='transfer'?'内部转账':category;return {date,type,amountCents:Math.round(amount*100),category,accountId,toAccountId,note:note.slice(0,120),error:''};}
// QUICK-PARSE-END

// Same as the original space: switching tabs only changes which tab is
// shown. No scrolling at all — the browser keeps the current scroll
// position (clamped to the new tab's height). The tab buttons and the
// hero/flow entry buttons all call setTab only, like the original.
function setTab(name){ui.tab=name;render();}
function moveTabIndicator(animate=true){
  const nav=$('#tabNav'),ind=$('#tabInd'),active=$(`#tabNav button[data-tab="${ui.tab}"]`);
  if(!nav||!ind||!active)return;
  if(!animate)ind.style.transition='none';
  ind.style.width=active.offsetWidth+'px';
  ind.style.height=active.offsetHeight+'px';
  ind.style.transform=`translate(${active.offsetLeft}px,${active.offsetTop}px)`;
  if(!animate)requestAnimationFrame(()=>{ind.style.transition='';});
}
function renderTabs(){
  // v40: build the tab bar once and keep it, so the selected pill can
  // slide between tabs (Motion layoutId equivalent) instead of the
  // whole bar being rebuilt on every render.
  const nav=$('#tabNav');
  if(nav.dataset.built){
    $$('#tabNav button[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===ui.tab)));
    $$('.page').forEach(p=>p.classList.toggle('active',p.dataset.page===ui.tab));
    moveTabIndicator();
    return;
  }
  // Brief section 5 navigation: 首页 / 交易 / 记一笔 (centre) / 统计 / 我的.
  const icon={
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 9.8V20h11V9.8"/></svg>',
    tx:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 6h12M8.5 12h12M8.5 18h12"/><circle cx="4.5" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.1" fill="currentColor" stroke="none"/></svg>',
    stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M5.5 20v-9M12 20V4.5M18.5 20v-6.5"/></svg>',
    mine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.2 3.8-4.8 7-4.8s5.8 1.6 7 4.8"/></svg>'
  };
  const tabBtn=([k,label])=>`<button data-tab="${k}" aria-pressed="${ui.tab===k}" aria-label="切换到${label}"><span class="tab-ic">${icon[k]}</span><span class="tab-lb">${label}</span></button>`;
  $('#tabNav').innerHTML=`<span class="tab-ind" id="tabInd" aria-hidden="true"></span>
    ${tabBtn(['home','首页'])}${tabBtn(['tx','交易'])}
    <button id="quickFab" data-tab="add" aria-pressed="${ui.tab==='add'}" aria-label="记一笔"><span class="tab-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><span class="tab-lb">记一笔</span></button>
    ${tabBtn(['stats','统计'])}${tabBtn(['mine','我的'])}`;
  $$('#tabNav button[data-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
  $('#quickFab').addEventListener('click',()=>{
    window.scrollTo({top:0,behavior:'smooth'});
    setTimeout(()=>{const i=$('#quickInput');if(i)i.focus({preventScroll:true});},350);
  });
  $$('.page').forEach(p=>p.classList.toggle('active',p.dataset.page===ui.tab));
  nav.dataset.built='1';
  requestAnimationFrame(()=>moveTabIndicator(false));
}
window.addEventListener('resize',()=>moveTabIndicator(false));
function eyeIcon(hidden){
  return hidden
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.9A9.8 9.8 0 0 1 12 5.8c5 0 8.7 3.9 10 6.2a13.6 13.6 0 0 1-2.7 3.4M6.6 6.9A13.4 13.4 0 0 0 2 12c1.3 2.3 5 6.2 10 6.2 1.5 0 2.9-.3 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c1.3-2.3 5-6.2 10-6.2S20.7 9.7 22 12c-1.3 2.3-5 6.2-10 6.2S3.3 14.3 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
}
function heroNumClass(cents){const n=String(Math.abs(Math.round((Number(cents)||0)/100))).length;return n>=9?' xlong':n>=7?' long':'';}
function renderHero(){
  const t=computeTotals(),risk=computeRisk(t),trend=trendPoints();
  const heroEl=$('#hero');
  // Brief: the full net-worth hero lives on 首页. 交易/统计/我的 get a
  // one-line strip; 记一笔 hides it so the entry form owns the screen.
  if(ui.tab==='add'||ui.tab==='tx'){heroEl.style.display='none';return;}
  heroEl.style.display='';
  if(ui.tab!=='home'){
    const withModeSlim=state.settings.netMode==='with';
    heroEl.classList.add('hero-slim');
    heroEl.innerHTML=`
    <button class="hero-slim-row" id="heroSlimBtn" aria-label="查看净资产总览">
      <span class="hero-slim-lbl">${withModeSlim?'净资产（含不动）':'可用净资产（不含不动）'}</span>
      <span class="font-ledger hero-slim-val">${amtHTML(withModeSlim?t.net:t.availableNet)}</span>
      <span class="dim" aria-hidden="true">›</span>
    </button>`;
    $('#heroSlimBtn').addEventListener('click',()=>setTab('home'));
    return;
  }
  heroEl.classList.remove('hero-slim');
  const trendDelta=trend.length>=2?trend[trend.length-1].netWorthCents-trend[trend.length-2].netWorthCents:0;
  const withMode=state.settings.netMode==='with';
  const availPct=t.totalAssets>0?Math.round((t.available/t.totalAssets)*100):0;
  const illiqPct=t.totalAssets>0?100-availPct:0;
  $('#hero').innerHTML=`
    <div class="hero-top">
      <div class="hero-eyebrow-row"><p class="hero-eyebrow">${withMode?'净资产':'可用净资产'}</p><button type="button" class="help-btn" id="netModeHelp" aria-label="含不动与不含不动的区别">?</button><button class="eye-btn" id="eyeToggle" aria-label="${state.settings.hideAmounts?'显示金额':'隐藏金额'}" aria-pressed="${state.settings.hideAmounts}">${eyeIcon(state.settings.hideAmounts)}</button></div>
      <div class="seg" role="group" aria-label="净资产口径切换">
        <button data-nw="with" aria-pressed="${withMode}" aria-label="净资产口径：含不动资产">含不动</button>
        <button data-nw="without" aria-pressed="${!withMode}" aria-label="净资产口径：不含不动资产">不含不动</button>
      </div>
    </div>
    <div>
      <p class="font-ledger hero-num${heroNumClass(withMode?t.net:t.availableNet)}" aria-label="${esc(amt(withMode?t.net:t.availableNet))}">${heroAmtHTML(withMode?t.net:t.availableNet)}</p>
      <p class="hero-sub">${state.assets.length===0&&state.transactions.length===0?'去「我的」添加资产，或点底部「记一笔」开始':`${withMode?`总资产 ${amt(t.totalAssets)} − 总负债 ${amt(t.totalLiab)}`:`可用资产 ${amt(t.available)} − 总负债 ${amt(t.totalLiab)}`}${withMode&&trend.length>=2?` · 较上月 ${trendDelta>=0?'+':'−'}${amt(Math.abs(trendDelta))}`:''}`}</p>
    </div>
    <div class="hero-grid">
      <div class="hero-split">
        <div class="split-row"><span class="lbl">总资产</span><span class="font-ledger val">${amtHTML(t.totalAssets)}</span></div>
        <div class="split-bar" role="img" aria-label="总资产构成：可用资产占 ${availPct}%，不动资产占 ${illiqPct}%"><i style="width:${availPct}%;background:var(--accent)"></i><i style="width:${illiqPct}%;background:var(--accent2)"></i></div>
        <div class="split-cols">
          <div><p class="lbl"><span class="dot" style="background:var(--accent)"></span>可用资产 <button type="button" class="help-btn sm" data-liquidity-help aria-label="可用资产与不动资产怎么分">?</button></p><p class="font-ledger val">${amtHTML(t.available)} <span class="pct">${availPct}%</span></p></div>
          <div><p class="lbl"><span class="dot" style="background:var(--accent2)"></span>不动资产</p><p class="font-ledger val">${amtHTML(t.illiquid)} <span class="pct">${illiqPct}%</span></p></div>
        </div>
      </div>
      <div class="hero-minis">
        <div class="mini"><p class="lbl">本月收入</p><p class="font-ledger val">${amtHTML(t.monthIncome)}</p></div>
        <div class="mini"><p class="lbl">本月支出</p><p class="font-ledger val">${amtHTML(t.monthExpense)}</p></div>
        <div class="mini"><p class="lbl">本月结余</p><p class="font-ledger val ${t.monthNet<0?'danger-text':''}">${amtHTML(t.monthNet)}</p></div>
      </div>
    </div>
    <button class="risk-btn" id="heroRiskBtn" aria-label="查看风控详情">
      ${isColdStart()?`<span class="lbl">风控健康度 · 暂无评分</span><span class="font-ledger val" style="font-size:14px">待录入数据 <span class="dim">›</span></span>`
      :`<span class="lbl">风控健康度 · ${risk.level}</span><span class="font-ledger val">${risk.score} 分 ${risk.openAlerts>0?`· ${risk.openAlerts} 条预警待处理`:''} <span class="dim">›</span></span>`}
    </button>`;
  $$('#hero [data-nw]').forEach(b=>b.addEventListener('click',()=>{state.settings.netMode=b.dataset.nw;persist();}));
  const eye=$('#eyeToggle');
  if(eye)eye.addEventListener('click',()=>{state.settings.hideAmounts=!state.settings.hideAmounts;persist();});
  $('#heroRiskBtn').addEventListener('click',()=>{if(isColdStart()){setTab('mine');}else openRiskBreakdown();});
  const nmh=$('#netModeHelp');if(nmh)nmh.addEventListener('click',()=>openExplain('netMode'));
  $$('#hero [data-liquidity-help]').forEach(b=>b.addEventListener('click',()=>openExplain('liquidity')));
  animateHeroRoll();
}
function budgetBarHTML(pct){
  const bg=pct>=90?'var(--danger)':pct>=70?'var(--warn)':'var(--accent)';
  return `<div class="bar"><i style="width:${pct}%;background:${bg}"></i></div>`;
}
function recurringDue(){
  const now=new Date(),ym=monthNow(),today=now.getDate();
  const lastDay=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
  return (state.recurring||[]).filter(r=>r.lastDoneMonth!==ym).map(r=>{
    const dueDay=Math.min(r.day,lastDay);
    return {...r,dueDay,overdue:today>dueDay,daysLeft:dueDay-today};
  }).filter(r=>r.daysLeft<=3).sort((a,b)=>a.dueDay-b.dueDay);
}
function backupReminderDue(){
  if(state.assets.length===0&&state.transactions.length===0)return false;
  const last=state.settings.lastExportAt||'';
  const dismissed=state.settings.backupReminderDismissedAt||'';
  const daysSince=d=>d?Math.floor((Date.now()-new Date(d).getTime())/86400000):Infinity;
  if(last&&daysSince(last)<=30)return false;
  if(dismissed&&daysSince(dismissed)<=30)return false;
  return true;
}
function reminderCardsHTML(){
  const due=recurringDue();
  let html='';
  if(due.length){
    html+=`<section class="card span7 reminder-card"><div class="row-between"><h2>周期账单提醒</h2><span class="dim">只提醒，不自动记账</span></div>`+
    due.map(r=>`<div class="reminder-row"><div class="main"><p class="title">${esc(r.name)}${r.amountCents>0?` · ${amt(r.amountCents)}`:''}</p><p class="sub">${r.overdue?`本月 ${r.dueDay} 日已到期，还没标记处理`:r.daysLeft===0?`今天（${r.dueDay} 日）到期`:`${r.dueDay} 日到期，还有 ${r.daysLeft} 天`}</p></div><button type="button" class="btn-tinted sm" data-recurring-pay="${r.id}">已支付，记一笔</button><button type="button" class="btn-ghost sm" data-recurring-done="${r.id}">已处理</button></div>`).join('')+`</section>`;
  }
  if(backupReminderDue()){
    html+=`<section class="card span7 reminder-card"><div class="row-between"><h2>该备份了</h2><button type="button" class="dismiss-btn" id="backupRemindDismiss" aria-label="30 天内不再提醒备份">×</button></div><p class="muted-text">${state.settings.lastExportAt?`上次导出备份是 ${esc(String(state.settings.lastExportAt).slice(0,10))}，`:'还没导出过备份，'}数据只存在这台手机里，换机或清缓存会丢。</p><button type="button" class="btn-tinted full" id="backupRemindGo" style="margin-top:10px">去导出备份</button></section>`;
  }
  return html;
}
function bindReminderCards(root){
  $$('[data-recurring-pay]',root).forEach(b=>b.addEventListener('click',()=>{
    const r=(state.recurring||[]).find(x=>String(x.id)===String(b.dataset.recurringPay));
    if(!r)return;
    ui.pendingRecurringId=r.id;ui.txEditing=null;ui.txType='expense';
    ui.txCategory=recurringCategory(r);
    ui.txDraft={type:'expense',amount:r.amountCents>0?(r.amountCents/100).toFixed(2):'',date:todayStr(),note:r.name,category:recurringCategory(r),refund:false,assetId:(state.settings.lastAccountId&&account(state.settings.lastAccountId))?state.settings.lastAccountId:'',toAccountId:''};
    ui.txNotice=`已按周期账单「${r.name}」预填，确认金额和账户后保存，保存后本月自动标记已处理。`;
    setTab('add');
  }));
  $$('[data-recurring-done]',root).forEach(b=>b.addEventListener('click',()=>{
    const r=(state.recurring||[]).find(x=>String(x.id)===String(b.dataset.recurringDone));
    if(r){r.lastDoneMonth=monthNow();persist();showToast('已标记本月处理');}
  }));
  const go=$('#backupRemindGo',root);if(go)go.addEventListener('click',()=>setTab('mine'));
  const dis=$('#backupRemindDismiss',root);if(dis)dis.addEventListener('click',()=>{state.settings.backupReminderDismissedAt=new Date().toISOString();persist();});
}
function renderHome(){
  const t=computeTotals(),trend=trendPoints();
  const trendDelta=trend.length>=2?trend[trend.length-1].netWorthCents-trend[trend.length-2].netWorthCents:0;
  const budget=Number(state.settings.monthlyBudgetCents)||0;
  const budgetPct=budget>0?Math.min(100,Math.round((t.monthExpense/budget)*100)):0;
  const trendMax=Math.max(1,...trend.map(p=>p.netWorthCents)),trendMin=Math.min(0,...trend.map(p=>p.netWorthCents));
  const recent=[...state.transactions].sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(Number(b.seq)||0)-(Number(a.seq)||0)).slice(0,5);
  const guideSteps=[
    {key:'account',label:'添加账户',done:state.assets.length>0},
    {key:'budget',label:'设置预算',done:budget>0},
    {key:'tx',label:'记第一笔',done:state.transactions.length>0}];
  const guideDone=guideSteps.every(x=>x.done);
  const showGuide=!state.settings.guideDismissed&&!guideDone;
  $('#page-home').innerHTML=`
  <div class="grid">
    ${showGuide?`<section class="card span7 guide-card" id="guideCard">
      <div class="row-between"><h2>三步开始</h2><button type="button" class="dismiss-btn" id="guideDismiss" aria-label="关闭新手引导">×</button></div>
      <div class="guide-steps">${guideSteps.map((st,i)=>`<button type="button" class="guide-step ${st.done?'done':''}" data-guide-step="${st.key}" aria-label="${st.label}${st.done?'，已完成':''}"><span class="guide-check">${st.done?'✓':i+1}</span><span>${st.label}</span></button>`).join('')}</div>
    </section>`:''}
    ${reminderCardsHTML()}
    ${budget>0||!state.settings.budgetCardDismissed?`<section class="card span7 tappable-card" id="homeBudgetCard" role="button" tabindex="0" aria-label="${budget>0?'修改月度总预算':'设置月度总预算'}">
      <div class="row-between"><h2>本月预算</h2><span class="dim">${budget>0?`已用 ${budgetPct}%`:'未设置 · 点这里设置'}</span>${budget>0?'':`<button type="button" class="dismiss-btn" id="budgetCardDismiss" aria-label="关闭预算引导">×</button>`}</div>
      ${budget>0?`${budgetBarHTML(budgetPct)}<p class="muted-text">已花 ${amt(t.monthExpense)} / 预算 ${amt(budget)}，还剩 ${amt(Math.max(0,budget-t.monthExpense))}。点卡片可修改。</p>`:`<p class="muted-text">点这张卡设置月度总预算，超支会更直观。</p>`}
    </section>`:''}
    <section class="card span7">
      <div class="row-between"><h2>净资产趋势</h2><span class="dim">含不动 · 估算</span></div>
      ${trend.length===0?'<p class="muted-text">暂无趋势数据。</p>':trend.length===1?`<p class="muted-text">${ymLabel(trend[0].month)}净资产 ${amt(trend[0].netWorthCents)}。从这个月起每月自动记录，往后就能看到曲线了。</p>`:`
      <div class="trend" role="img" aria-label="近 ${trend.length} 个月净资产走势，最新 ${amt(trend[trend.length-1].netWorthCents)}">
        ${trend.map((p,i)=>{const h=Math.max(6,Math.round(((p.netWorthCents-trendMin)/Math.max(1,trendMax-trendMin))*100));const isLast=i===trend.length-1;const showVal=isLast||i===0||p.netWorthCents===trendMax;return `<div class="trend-col"><span class="tval">${showVal?amtShort(p.netWorthCents):''}</span><div class="tbar ${isLast?'last':''}" style="height:${h*0.72}px;background:${isLast?'var(--accent)':'var(--accent2)'}"></div><span class="tmon">${Number(p.month.slice(5))}月</span></div>`;}).join('')}
      </div>`}
    </section>
    <section class="span7">
      <div class="sec-head"><h2>最近交易</h2><button id="gotoTx">全部 ›</button></div>
      <div class="list-card" style="margin-top:8px">${recent.length===0?'<p class="empty">暂无交易，点底部「记一笔」记第一笔。</p>':recent.map(tx=>txRowHTML(tx,true)).join('')}</div>
    </section>
  </div>`;
  $('#gotoTx').addEventListener('click',()=>setTab('tx'));
  const bcd=$('#budgetCardDismiss');if(bcd)bcd.addEventListener('click',e=>{e.stopPropagation();state.settings.budgetCardDismissed=true;persist();});
  const hbc=$('#homeBudgetCard');if(hbc){hbc.addEventListener('click',()=>openBudgetModal());hbc.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openBudgetModal();}});}
  const gd=$('#guideDismiss');if(gd)gd.addEventListener('click',()=>{state.settings.guideDismissed=true;persist();});
  $$('#page-home [data-guide-step]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.guideStep==='account'){setTab('mine');ui.showAssetForm=true;ui.assetEditing=null;renderAssets();const f=$('#assetForm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});}
    else if(b.dataset.guideStep==='budget')openBudgetModal();
    else setTab('add');
  }));
  bindReminderCards($('#page-home'));
  bindTxRowActions($('#page-home'));
}
function renderStats(){
  const t=computeTotals();
  const cur=monthNow();
  const viewMonth=ui.flowMonth,viewStats=monthStats(viewMonth);
  const budget=Number(state.settings.monthlyBudgetCents)||0;
  const budgetPct=budget>0?Math.min(100,Math.round((t.monthExpense/budget)*100)):0;
  const emgPct=t.emergencyTarget>0?Math.min(100,Math.round((t.liquid/t.emergencyTarget)*100)):0;
  const alloc=ASSET_CATS.map(c=>({cat:c,sum:state.assets.filter(a=>a.kind==='asset'&&a.category===c).reduce((s,a)=>s+Number(a.amountCents||0),0)})).filter(x=>x.sum>0).sort((a,b)=>b.sum-a.sum);
  // Monthly income vs expense, last 6 months; tap a month for its detail.
  const cmp=[5,4,3,2,1,0].map(i=>monthShift(cur,-i)).map(m=>({m,...monthStats(m)}));
  const cmpMax=Math.max(1,...cmp.flatMap(x=>[x.income,x.expense]));
  // Yearly view from the same transaction data.
  const year=cur.slice(0,4);
  const yearMonths=Array.from({length:12},(_,i)=>`${year}-${String(i+1).padStart(2,'0')}`);
  const yStats=yearMonths.map(m=>({m,...monthStats(m)}));
  const yInc=yStats.reduce((s,x)=>s+x.income,0),yExp=yStats.reduce((s,x)=>s+x.expense,0);
  const yMax=Math.max(1,...yStats.map(x=>x.expense));
  // Category spending ranking for the viewed month.
  const monthTxs=state.transactions.filter(tx=>tx.date&&tx.date.slice(0,7)===viewMonth);
  const expByCat=new Map();
  for(const tx of monthTxs){
    if(tx.type==='expense')expByCat.set(tx.category,(expByCat.get(tx.category)||0)+Number(tx.amountCents||0));
    else if(isRefundTx(tx))expByCat.set(tx.category,(expByCat.get(tx.category)||0)-Number(tx.amountCents||0));
  }
  const expEntries=[...expByCat.entries()].filter(([,v])=>v!==0).sort((a,b)=>b[1]-a[1]);
  const maxExp=Math.max(1,...expEntries.map(([,v])=>v));
  const budgetByCat=new Map(state.budgets.map(b=>[b.category,b]));
  const budgetRows=state.budgets.map(b=>{
    const spent=Math.max(0,catSpentNet(viewMonth,b.category));
    const pct=b.amountCents>0?Math.min(100,Math.round((spent/b.amountCents)*100)):0;
    const over=spent>b.amountCents;
    return `<div class="cat-budget"><div class="top"><span class="cat cat-name" style="${catVars(b.category,'expense')}"><span class="rank-ic">${catIconSVG(b.category,'expense')}</span>${esc(b.category)}</span><span class="vals ${over?'over':''}">${amt(spent)} / ${amt(b.amountCents)}${over?` · 超了 ${amt(spent-b.amountCents)}`:''}</span><span class="spacer"></span><button data-budget-edit="${b.id}" aria-label="修改 ${esc(b.category)} 预算">改</button><button class="x" data-budget-del="${b.id}" aria-label="删除 ${esc(b.category)} 预算">×</button></div><div class="bar thin"><i style="width:${pct}%;background:${over?'var(--danger)':pct>=80?'var(--warn)':'var(--accent)'}"></i></div></div>`;
  }).join('');
  const nextDisabled=viewMonth>=cur;
  $('#page-stats').innerHTML=`
  <div class="stack">
    <section class="card card-sm">
      <div class="row-between"><h2>收支对比</h2><span class="dim">近 6 个月 · 点月份看明细</span></div>
      <div class="cmp" role="group" aria-label="近 6 个月收入支出对比">
        ${cmp.map(x=>`<button type="button" class="cmp-col ${x.m===cur?'cur':''}" data-cmp-month="${x.m}" aria-label="查看 ${ymLabel(x.m)} 交易，收入 ${amt(x.income)}，支出 ${amt(x.expense)}">
          <span class="cmp-val">${x.m===cur?amtShort(Math.max(x.income,x.expense)):''}</span>
          <span class="cmp-bars"><span class="cmp-bar inc" style="height:${Math.max(2,Math.round((x.income/cmpMax)*88))}px"></span><span class="cmp-bar exp" style="height:${Math.max(2,Math.round((x.expense/cmpMax)*88))}px"></span></span>
          <span class="cmp-mon">${Number(x.m.slice(5))}月</span>
        </button>`).join('')}
      </div>
      <div class="chart-legend"><span><span class="dot" style="background:var(--ok)"></span>收入</span><span><span class="dot" style="background:var(--danger)"></span>支出</span></div>
    </section>
    <section class="card card-sm">
      <div class="row-between"><h2>${year} 年统计</h2><span class="dim">点月份看明细</span></div>
      <div class="month-stats">
        <div><p class="font-ledger v inc">${amtHTML(yInc)}</p><p class="l">今年收入</p></div>
        <div><p class="font-ledger v">${amtHTML(yExp)}</p><p class="l">今年支出</p></div>
        <div><p class="font-ledger v ${yInc-yExp<0?'neg':''}">${amtHTML(yInc-yExp)}</p><p class="l">今年结余</p></div>
      </div>
      <div class="year-bars" role="group" aria-label="${year} 年每月支出">
        ${yStats.map(x=>`<button type="button" class="year-col ${x.m===cur?'cur':''}" data-year-month="${x.m}" ${x.m>cur?'disabled':''} aria-label="查看 ${ymLabel(x.m)} 交易，支出 ${amt(x.expense)}">
          <span class="year-bar" style="height:${Math.max(2,Math.round((x.expense/yMax)*56))}px"></span>
          <span class="year-mon">${Number(x.m.slice(5))}</span>
        </button>`).join('')}
      </div>
    </section>
    <section class="card card-sm">
      <div class="month-switch">
        <button id="statsMonthPrev" aria-label="上一个月">‹ 上月</button>
        <h2 class="font-ledger ym">${ymLabel(viewMonth)}</h2>
        <button id="statsMonthNext" ${nextDisabled?'disabled':''} aria-label="下一个月">下月 ›</button>
      </div>
      <div class="month-stats">
        <div><p class="font-ledger v inc">${amtHTML(viewStats.income)}</p><p class="l">收入</p></div>
        <div><p class="font-ledger v">${amtHTML(viewStats.expense)}</p><p class="l">支出</p></div>
        <div><p class="font-ledger v ${viewStats.balance<0?'neg':''}">${amtHTML(viewStats.balance)}</p><p class="l">结余</p></div>
      </div>
    </section>
    <section class="card card-sm" id="catBudgetCard">
      <div class="row-between"><h3>${ymLabel(viewMonth)}分类消费排行</h3>${budget>0?`<span class="dim">总预算已用 ${budgetPct}%</span>`:`<button type="button" class="text-btn" id="statsBudgetSet">未设置总预算 · 点这里设置</button>`}</div>
      ${budget>0?`${budgetBarHTML(budgetPct)}<p class="muted-text">本月已花 ${amt(t.monthExpense)} / 预算 ${amt(budget)}，还剩 ${amt(Math.max(0,budget-t.monthExpense))}。<button type="button" class="text-btn" id="statsBudgetSet">修改总预算</button></p>`:`<p class="muted-text">还没设月度总预算，点上方「未设置总预算」即可设置。</p>`}
      ${expEntries.length===0?'<p class="muted-text">这个月还没有支出记录。</p>':expEntries.map(([c,v])=>{const b=budgetByCat.get(c);const over=b?v>b.amountCents:false;return `<div class="expbar-row"><div class="top"><span class="cat-name" style="${catVars(c,'expense')}"><span class="rank-ic">${catIconSVG(c,'expense')}</span>${esc(c)}${b?` <span class="dim">· 预算 ${amt(b.amountCents)}</span>`:''}</span><span class="${over?'over':''}" style="font-weight:500">${amt(v)} <span class="dim">${viewStats.expense>0?Math.round((v/viewStats.expense)*100):0}%</span>${over?' · 已超支':''}</span></div><div class="bar thinner"><i style="width:${Math.max(0,(v/maxExp)*100)}%;background:${over?'var(--danger)':'var(--accent)'}"></i></div></div>`;}).join('')}
    </section>
      <div class="divider">
        <div class="row-between"><h3>分类预算</h3><span class="dim">${ymLabel(viewMonth)}支出</span></div>
        ${state.budgets.length===0?'<p class="muted-text">还没设分类预算，下面选分类填金额即可。</p>':''}
        ${budgetRows}
        <form class="budget-form" id="catBudgetForm" style="scroll-margin-top:96px">
          <select name="category" aria-label="预算分类">${EXP_CATS.map(c=>`<option>${c}</option>`).join('')}</select>
          <input name="amount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="每月预算（元）" aria-label="分类预算金额">
          <button type="submit" aria-label="保存分类预算">设定</button>
        </form>
        <p class="err hidden" id="catBudgetErr"></p>
      </div>
    </section>
    <section class="card card-sm">
      <h2>资产配置</h2>
      ${alloc.length===0?'<p class="muted-text">还没有资产记录。去「我的」页添加你的银行卡、现金、基金等。</p>':`
      <div class="alloc-bar">${alloc.map((a,i)=>`<i style="width:${(a.sum/Math.max(1,t.totalAssets))*100}%;background:${ALLOC_COLORS[i%ALLOC_COLORS.length]}"></i>`).join('')}</div>
      ${alloc.map((a,i)=>`<div class="alloc-row"><span class="dot" style="background:${ALLOC_COLORS[i%ALLOC_COLORS.length]}"></span><span class="grow">${esc(a.cat)}</span><span class="pct">${t.totalAssets>0?Math.round((a.sum/t.totalAssets)*100):0}%</span><span class="amt">${amtHTML(a.sum)}</span></div>`).join('')}`}
    </section>
  </div>`;
  const sbs=$('#statsBudgetSet');if(sbs)sbs.addEventListener('click',()=>openBudgetModal());
  const gotoMonth=m=>{ui.flowMonth=m;state.settings.selectedMonth=m;persist();setTab('tx');};
  $$('#page-stats [data-cmp-month]').forEach(b=>b.addEventListener('click',()=>gotoMonth(b.dataset.cmpMonth)));
  $$('#page-stats [data-year-month]').forEach(b=>b.addEventListener('click',()=>gotoMonth(b.dataset.yearMonth)));
  $('#statsMonthPrev').addEventListener('click',()=>{ui.flowMonth=monthShift(ui.flowMonth,-1);state.settings.selectedMonth=ui.flowMonth;persist();});
  $('#statsMonthNext').addEventListener('click',()=>{if(ui.flowMonth<monthNow()){ui.flowMonth=monthShift(ui.flowMonth,1);state.settings.selectedMonth=ui.flowMonth;persist();}});
  const cbForm=$('#catBudgetForm');
  cbForm.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(cbForm),amtV=parseFloat(d.get('amount'));
    const errEl=$('#catBudgetErr');
    if(!amtV||amtV<=0){errEl.textContent='请填写预算金额';errEl.classList.remove('hidden');return;}
    const cents=Math.round(amtV*100),cat=d.get('category');
    const old=state.budgets.find(b=>b.category===cat);
    if(old)old.amountCents=cents;else state.budgets.push({id:newId(),category:cat,amountCents:cents});
    persist();
  });
  $$('#page-stats [data-budget-del]').forEach(b=>b.addEventListener('click',()=>{state.budgets=state.budgets.filter(x=>String(x.id)!==String(b.dataset.budgetDel));persist();}));
  $$('#page-stats [data-budget-edit]').forEach(b=>b.addEventListener('click',()=>{
    const item=state.budgets.find(x=>String(x.id)===String(b.dataset.budgetEdit));if(!item)return;
    cbForm.elements.category.value=item.category;cbForm.elements.amount.value=(item.amountCents/100).toFixed(2);
    cbForm.scrollIntoView({behavior:'smooth',block:'center'});
  }));
}
function txRowHTML(tx,actions,opts){
  const isTransfer=tx.type==='transfer';
  const title=isTransfer?(tx.note||'内部转账'):(tx.note||tx.category);
  const label=txAccountLabel(tx);
  const cls=isTransfer?'tr':tx.type==='income'?'in':'out';
  const orphan=(tx.accountId&&!account(tx.accountId))||(isTransfer&&tx.toAccountId&&!account(tx.toAccountId))||(!tx.accountId&&!!tx.account&&!isTransfer);
  return `<div class="txrow${actions?' tappable':''}"${actions?` data-tx-edit="${tx.id}" role="button" tabindex="0" aria-label="编辑流水 ${esc(tx.note||tx.category)}"`:''}>
    <span class="circle cat-ic ${cls}" style="${catVars(tx.category,tx.type)}">${catIconSVG(tx.category,tx.type)}</span>
    <div class="main"><p class="title"><span class="tname">${esc(title)}</span></p>
    <p class="sub">${opts&&opts.hideDate?'':`${esc(tx.date)} · `}${esc(tx.category)}${isRefundTx(tx)?' · 退款':''}${label?` · ${esc(label)}`:''}${orphan?' · 未联动':''}</p></div>
    <span class="amt ${tx.type==='income'?'inc':isTransfer?'tr':''}">${isTransfer?'':tx.type==='income'?'+':'−'}${amtHTML(tx.amountCents)}</span>${actions?'<span class="row-chev" aria-hidden="true">›</span>':''}
  </div>`;
}

function renderAssets(){
  const ed=ui.assetEditing?account(ui.assetEditing):null;
  const show=ui.showAssetForm;
  const kind=ed?ed.kind:(ui.assetKind||'asset');
  const liq=ed?ed.liquidity:(ui.assetLiquidity||'liquid');
  const cats=kind==='asset'?ASSET_CATS:LIAB_CATS;
  const ad=ui.assetDraft||{};
  const catVal=ad.category??(ed?ed.category:(ui.assetCategory||(kind==='asset'?'银行卡':'信用卡')));
  const isFundForm=kind==='asset'&&catVal==='基金';
  const assetNotice=ui.assetNotice;ui.assetNotice='';
  const fundMsg=ui.fundMsg;ui.fundMsg=null;
  const groups=[['asset','我的资产'],['liability','我的负债']].map(([k,label])=>{
    const list=[...state.assets.filter(a=>a.kind===k)].sort((a,b)=>(Number(b.updatedAt)||0)-(Number(a.updatedAt)||0));
    const sum=list.reduce((s,a)=>s+Number(a.amountCents||0),0);
    const availSum=list.filter(a=>a.liquidity!=='illiquid').reduce((s,a)=>s+Number(a.amountCents||0),0);
    const illSum=sum-availSum;
    return `<section>
      <div class="sec-head"><h3>${label}</h3><span class="dim">${k==='asset'?`可用 ${amt(availSum)} · 不动 ${amt(illSum)} · 共 ${amt(sum)}`:amt(sum)}</span></div>
      <div class="list-card" style="margin-top:8px">
        ${list.length===0?'<p class="empty">暂无记录</p>':list.map(a=>{
          const isFund=k==='asset'&&a.category==='基金';
          const fundLine=isFund?(a.lastNav!=null?` · 净值 ${fmtNav(a.lastNav)}`:' · 未记录基准净值'):'';
          const msg=fundMsg&&String(fundMsg.assetId)===String(a.id)?`<p class="fund-msg${fundMsg.error?' err':''}">${esc(fundMsg.text)}</p>`:'';
          return `<div class="asset-row tappable" data-asset-edit="${a.id}" role="button" tabindex="0" aria-label="编辑 ${esc(a.name)}">
          <span class="circle">${esc(String(a.name||a.category).slice(0,1))}</span>
          <div class="main"><p class="name">${esc(a.name)}</p><p class="sub">${esc(a.category)}${k==='asset'?` · ${a.liquidity==='illiquid'?'不动':'可用'}`:''}${a.institution&&!isFund?` · ${esc(a.institution)}`:''}${fundLine}${a.note&&!isFund?` · ${esc(a.note)}`:''}</p></div>
          <span class="amt ${k==='liability'?'liab':''}">${amtHTML(a.amountCents)}</span>
          ${isFund?`<button class="link-btn fund-sync-btn" data-fund-sync="${a.id}" ${ui.fundSyncing===a.id?'disabled':''} aria-label="同步 ${esc(a.name)} 基金净值">${ui.fundSyncing===a.id?'同步中…':'同步净值'}</button>`:''}
        </div>${msg}`;
        }).join('')}
      </div>
    </section>`;
  }).join('');
  $('#mineAssets').innerHTML=`
  <div class="stack">
    <p class="note-text">余额与流水联动，点账户可改余额对账。</p>
    ${assetNotice?`<p class="accent-text" style="font-size:13px;padding:0 4px">${esc(assetNotice)}</p>`:''}
    <button class="btn-tinted full" id="assetAddBtn" aria-label="添加资产或负债">＋ 添加资产 / 负债</button>
    ${show?`<form class="card scroll-mt" id="assetForm">
      ${ed?`<div class="edit-banner"><span>正在编辑「${esc(ed.name)}」，改完点保存修改即可</span><button type="button" id="assetCancelEdit">取消</button></div>`:''}
      <div class="stack-sm" style="margin-top:${ed?'12px':'0'}">
        <div class="pills" id="assetKindPills">
          <button type="button" data-kind="asset" aria-pressed="${kind==='asset'}" aria-label="类型资产">资产</button>
          <button type="button" data-kind="liability" aria-pressed="${kind==='liability'}" aria-label="类型负债">负债</button>
        </div>
        <input type="hidden" name="kind" value="${kind}">
        ${kind==='asset'?`<div><p style="font-size:13px;color:var(--dim)">归类（决定算进可用还是不动）</p>
          <div class="pills" id="assetLiqPills" style="margin-top:4px">
            <button type="button" data-liq="liquid" aria-pressed="${liq==='liquid'}" aria-label="归类为可用资产">可用 · 能直接花</button>
            <button type="button" data-liq="illiquid" aria-pressed="${liq==='illiquid'}" aria-label="归类为不动资产">不动 · 不能直接花</button>
          </div><input type="hidden" name="liquidity" value="${liq}"></div>`:`<input type="hidden" name="liquidity" value="liquid">`}
        <div class="field"><label>名称 *<input name="name" value="${esc(ad.name??(ed?ed.name:''))}" placeholder="如：招行储蓄卡 / 花呗" maxlength="60" required></label></div>
        <div class="form-grid">
          <div class="field"><label>分类<select name="category" aria-label="资产分类">${cats.map(c=>`<option ${c===catVal?'selected':''}>${c}</option>`).join('')}</select></label></div>
          <div class="field"><label>金额（元）*<input name="amount" type="number" inputmode="decimal" min="0" step="0.01" value="${ad.amount??(ed?(ed.amountCents/100).toFixed(2):'')}" placeholder="0.00"></label></div>
          <div class="field"><label>机构<input name="institution" value="${esc(ad.institution??(ed?ed.institution:''))}" placeholder="如：招商银行" maxlength="40"></label></div>
          <div class="field"><label>备注<input name="note" value="${esc(ad.note??(ed?ed.note:''))}" placeholder="可选" maxlength="120"></label></div>
        </div>
        ${isFundForm?`<div class="form-grid">
          <div class="field"><label>基金代码<input name="fundCode" value="${esc(ad.fundCode??(ed?ed.fundCode:''))}" placeholder="008163（留空即 008163）" maxlength="10" inputmode="numeric"></label></div>
          <div class="field"><label>基准净值<input name="lastNav" type="number" inputmode="decimal" min="0" step="0.0001" value="${ad.lastNav??(ed&&ed.lastNav!=null?fmtNav(ed.lastNav):'')}" placeholder="上次同步的单位净值"></label></div>
        </div>
        <p class="dim" style="font-size:12px">同步净值按“新净值 ÷ 基准净值”按比例调余额，不记流水。基准净值留空时，第一次同步只记录基准、余额不变。</p>`:''}
        <p class="err hidden" id="assetErr"></p>
        <button type="submit" class="btn-accent full" aria-label="保存资产">${ed?'保存修改':'添加'}</button>
        ${ed?`<button type="button" class="btn-delete-row" id="assetDeleteBtn" aria-label="删除 ${esc(ed.name)}">删除这个账户</button>`:''}
      </div>
    </form>`:''}
    ${groups}
  </div>`;
  $('#assetAddBtn').addEventListener('click',()=>{
    ui.showAssetForm=!ui.showAssetForm;ui.assetEditing=null;ui.assetDraft=null;ui.assetNotice='';ui.assetLiquidity='liquid';ui.assetKind='asset';ui.assetCategory='银行卡';
    renderAssets();
    if(ui.showAssetForm){const f=$('#assetForm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});}
  });
  if(show){
    const form=$('#assetForm');
    const saveAssetDraft=()=>{const f=$('#assetForm');if(f)ui.assetDraft={name:f.elements.name.value,amount:f.elements.amount.value,institution:f.elements.institution.value,note:f.elements.note.value,category:f.elements.category?f.elements.category.value:undefined,fundCode:f.elements.fundCode?f.elements.fundCode.value:undefined,lastNav:f.elements.lastNav?f.elements.lastNav.value:undefined};};
    const catSel=form.elements.category;
    if(catSel)catSel.addEventListener('change',()=>{saveAssetDraft();ui.assetCategory=catSel.value;renderAssets();const f2=$('#assetForm');if(f2)f2.scrollIntoView({behavior:'smooth',block:'start'});});
  $$('#assetKindPills button').forEach(b=>b.addEventListener('click',()=>{
      if(form.elements.kind&&form.elements.kind.value===b.dataset.kind)return;
      saveAssetDraft();ui.assetKind=b.dataset.kind;ui.assetCategory=b.dataset.kind==='asset'?'银行卡':'信用卡';
      if(ui.assetDraft)ui.assetDraft.category=ui.assetCategory;
      if(ui.assetEditing){/* editing keeps values; kind switch re-renders with saved draft category reset like original */ }
      renderAssets();
    }));
    $$('#assetLiqPills button').forEach(b=>b.addEventListener('click',()=>{saveAssetDraft();ui.assetLiquidity=b.dataset.liq;renderAssets();}));
    const cancelBtn=$('#assetCancelEdit');
    if(cancelBtn)cancelBtn.addEventListener('click',()=>{ui.assetEditing=null;ui.showAssetForm=false;ui.assetDraft=null;renderAssets();});
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const d=new FormData(form),name=(d.get('name')||'').toString().trim(),amt=d.get('amount');
      const errEl=$('#assetErr');
      if(!name){errEl.textContent='请填写名称';errEl.classList.remove('hidden');return;}
      if(amt===''||Number(amt)<0){errEl.textContent='请填写正确金额';errEl.classList.remove('hidden');return;}
      const cents=Math.round(parseFloat(amt||'0')*100);
      // Fund fields only exist in the form while category is 基金；otherwise
      // keep whatever basis the record already had.
      const fundCode=form.elements.fundCode?form.elements.fundCode.value.trim():(ed?ed.fundCode||'':'');
      const lastNavRaw=form.elements.lastNav?form.elements.lastNav.value:'';
      const lastNav=lastNavRaw!==''&&isFinite(Number(lastNavRaw))?Number(lastNavRaw):(form.elements.lastNav?null:(ed?ed.lastNav??null:null));
      const row={name,category:d.get('category'),kind:d.get('kind'),liquidity:d.get('kind')==='asset'?d.get('liquidity'):'liquid',amountCents:cents,institution:(d.get('institution')||'').toString().trim(),note:(d.get('note')||'').toString().trim(),
        fundCode,lastNav,lastNavDate:ed?ed.lastNavDate||'':''};
      if(ed){Object.assign(ed,row);ed.updatedAt=nextStamp();}
      else state.assets.push({id:newId(),...row,updatedAt:nextStamp()});
      ui.showAssetForm=false;ui.assetEditing=null;ui.assetDraft=null;
      persist();
      showToast(ed?'已保存修改':'已添加');
    });
  }
  $$('#mineAssets [data-asset-edit]').forEach(b=>b.addEventListener('click',()=>{
    ui.assetEditing=b.dataset.assetEdit;ui.showAssetForm=true;ui.assetDraft=null;ui.assetNotice='';renderAssets();
    const f=$('#assetForm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});
  }));
  const assetDelBtn=$('#assetDeleteBtn');
  if(assetDelBtn)assetDelBtn.addEventListener('click',async()=>{
    const aid=ui.assetEditing;
    const a=account(aid);if(!a)return;
    const ok=await showConfirm({title:`删除「${a.name}」？`,body:`当前${a.kind==='liability'?'负债':'余额'} ${amt(a.amountCents)}。删除后，关联它的流水会变成未联动记录，历史流水本身保留。`,confirmText:'删除'});
    if(!ok)return;
    if(ui.assetEditing&&String(ui.assetEditing)===String(aid)){ui.assetNotice='已删除正在编辑的记录，编辑已取消。';ui.assetEditing=null;ui.showAssetForm=false;ui.assetDraft=null;}
    state.assets=state.assets.filter(x=>String(x.id)!==String(aid));
    persist();
    showToast('已删除');
  });
  $$('#mineAssets [data-fund-sync]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();syncFundNav(b.dataset.fundSync);}));
}
function flowMonthStats(){const m=ui.flowMonth;const v=monthStats(m),p=monthStats(monthShift(m,-1));return {view:v,prev:p};}
function diffLineHTML(cur,prev,label,invert){
  if(prev===0&&cur===0)return '';
  const d=cur-prev;
  if(d===0)return `<span>${label}和上月一样</span>`;
  const good=invert?d<0:d>0;
  return `<span>${label}比上月${d>0?'多':'少'} <b class="${good?'good':'bad'}">${amt(Math.abs(d))}</b></span>`;
}
function filteredFlowList(){
  const monthTxs=state.transactions.filter(tx=>tx.date&&tx.date.slice(0,7)===ui.flowMonth);
  const kw=ui.flowKeyword.trim();
  // Keyword search spans all months (finding an old bill is exactly when
  // you don't know its month); clearing the keyword returns to the month.
  const base=kw?state.transactions:monthTxs;
  const acctMatch=tx=>{
    if(!ui.flowAcct)return true;
    if(ui.flowAcct.startsWith('orphan:')){const lbl=ui.flowAcct.slice(7);return (!account(tx.accountId)&&tx.account===lbl);}
    return String(tx.accountId)===ui.flowAcct||String(tx.toAccountId)===ui.flowAcct;
  };
  const list=base.filter(tx=>
    (ui.flowFilter==='all'||tx.type===ui.flowFilter)&&
    (!ui.flowCat||tx.category===ui.flowCat)&&
    acctMatch(tx)&&
    (!kw||(tx.note||'').includes(kw)||tx.category.includes(kw)||txAccountLabel(tx).includes(kw))
  ).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(Number(b.seq)||0)-(Number(a.seq)||0));
  return {monthTxs,list,searching:!!kw};
}
function dateGroupLabel(dateStr){
  if(dateStr===todayStr())return '今天';
  if(dateStr.slice(0,4)!==String(new Date().getFullYear()))return `${dateStr.slice(0,4)}年${Number(dateStr.slice(5,7))}月${Number(dateStr.slice(8,10))}日`;
  const y=new Date();y.setDate(y.getDate()-1);
  const yStr=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;
  if(dateStr===yStr)return '昨天';
  const d=new Date(dateStr+'T00:00:00');
  if(isNaN(d.getTime()))return dateStr;
  return `${d.getMonth()+1}月${d.getDate()}日 周${'日一二三四五六'[d.getDay()]}`;
}
function renderFlowList(){
  const {monthTxs,list,searching}=filteredFlowList();
  const el=$('#flowListWrap');
  if(!el)return;
  if(list.length===0){
    el.innerHTML=`<div class="list-card"><p class="empty">${monthTxs.length===0?'这个月还没有交易':'没有符合条件的交易，换个关键词试试'}</p></div>
    <p class="dim" style="font-size:12px;text-align:right;margin-top:8px">0 笔</p>`;
    return;
  }
  // Group by date (list is already date-desc, seq-desc): each header shows
  // 今天/昨天/MM月DD日 周X plus that day's income/expense subtotal.
  const groups=[];
  for(const tx of list){
    const g=groups[groups.length-1];
    if(g&&g.date===tx.date)g.rows.push(tx);else groups.push({date:tx.date,rows:[tx]});
  }
  el.innerHTML=groups.map(g=>{
    const inc=g.rows.filter(t=>t.type==='income'&&!t.refund).reduce((s,t)=>s+Number(t.amountCents||0),0);
    const exp=g.rows.filter(t=>t.type==='expense').reduce((s,t)=>s+Number(t.amountCents||0),0)-g.rows.filter(t=>isRefundTx(t)).reduce((s,t)=>s+Number(t.amountCents||0),0);
    const sub=[inc>0?`收 +${amt(inc)}`:'',exp!==0?`支 ${exp>0?'−':'+'}${amt(Math.abs(exp))}`:''].filter(Boolean).join(' · ');
    return `<div class="date-head"><span>${esc(dateGroupLabel(g.date))}</span><span class="date-sub">${sub}</span></div>
    <div class="list-card">${g.rows.map(tx=>txRowHTML(tx,true,{hideDate:true})).join('')}</div>`;
  }).join('')+`<p class="dim" style="font-size:12px;text-align:right;margin-top:8px">${searching?'全部月份搜索 · ':''}${list.length} 笔</p>`;
  bindTxRowActions(el);
}
function bindTxRowActions(root){
  if(!root)return;
  $$('[data-tx-edit]',root).forEach(b=>b.addEventListener('click',()=>startEditTx(b.dataset.txEdit)));
}
async function deleteTxById(idv){
  const t=state.transactions.find(x=>String(x.id)===String(idv));
  if(!t)return;
  const ok=await showConfirm({title:'删除这笔交易？',body:`${t.date} · ${t.category} · ${amt(t.amountCents)}${t.note?` · ${t.note}`:''}。删除后关联账户余额会自动回滚。`,confirmText:'删除'});
  if(!ok)return;
  applyTx(t,-1);
  if(ui.txEditing&&String(ui.txEditing)===String(idv)){ui.txEditing=null;ui.txDraft=null;}
  state.transactions=state.transactions.filter(x=>String(x.id)!==String(idv));
  persist();
  showToast('已删除');
  setTab('tx');
}
function txFormHTML(){
  const ed=ui.txEditing?state.transactions.find(x=>String(x.id)===String(ui.txEditing)):null;
  // ui.txType is the authoritative form type: startEditTx sets it to the
  // record's type, and the type buttons update it before rebuilding, so
  // switching type works in edit mode too (M3).
  const type=ui.txType;
  const cats=type==='income'?INC_CATS:EXP_CATS;
  const td=ui.txDraft||{};
  const useDraft=td.type===type;
  const allCats=type==='income'?[...INC_CATS,...EXP_CATS]:EXP_CATS;
  const isRefundForm=type==='income'&&((useDraft&&td.refund)||(ed&&type===ed.type&&isRefundTx(ed)));
  const cat=useDraft&&td.category&&allCats.includes(td.category)?td.category:(ed&&type===ed.type?(ed.category==='内部转账'?'餐饮':ed.category):(ui.txCategory&&allCats.includes(ui.txCategory)?ui.txCategory:(state.settings.lastCategory&&allCats.includes(state.settings.lastCategory)?state.settings.lastCategory:cats[0])));
  const amount=useDraft&&td.amount!==undefined?td.amount:(ed?(ed.amountCents/100).toFixed(2):(td.amount??''));
  const date=useDraft&&td.date!==undefined?td.date:(ed?ed.date:(td.date??(ui.flowMonth===monthNow()?todayStr():`${ui.flowMonth}-01`)));
  const note=useDraft&&td.note!==undefined?td.note:(ed?ed.note:(td.note??''));
  // Draft (captured from the live form, incl. quick-parse results) wins over
  // the edited record when it was captured for this type, so a type switch
  // keeps the account/category the user already picked (S6).
  const assetId=useDraft&&'assetId' in td?td.assetId:(ed&&type===ed.type?ed.accountId:(type!=='transfer'&&state.settings.lastAccountId&&account(state.settings.lastAccountId)?state.settings.lastAccountId:''));
  const toId=useDraft&&'toAccountId' in td?td.toAccountId:(ed&&type===ed.type?ed.toAccountId:'');
  const opts=(withBalance,liabMark)=>state.assets.map(a=>`<option value="${a.id}" ${String(a.id)===String(withBalance)?'selected':''}>${esc(assetLabel(a,state.assets))}${a.kind==='liability'?liabMark:''} · ${amt(a.amountCents)}</option>`).join('');
  const assetOpts=state.assets.filter(a=>a.kind==='asset').map(a=>`<option value="${a.id}" ${String(a.id)===String(assetId)?'selected':''}>${esc(assetLabel(a,state.assets))} · ${amt(a.amountCents)}</option>`).join('')
    +state.assets.filter(a=>a.kind==='liability').map(a=>`<option value="${a.id}" ${String(a.id)===String(assetId)?'selected':''}>${esc(assetLabel(a,state.assets))}（负债）· ${amt(a.amountCents)}</option>`).join('');
  return `<form class="card scroll-mt" id="txForm">
    ${ed?`<div class="edit-banner"><span>正在编辑这笔流水，改完保存即可，余额会按差额自动调整</span><button type="button" id="txCancelEdit">取消</button></div>`:''}
    <div class="stack-sm" style="margin-top:${ed?'12px':'0'}">
      <div class="pills" id="txTypePills">
        <button type="button" data-ttype="expense" aria-pressed="${type==='expense'}" aria-label="记支出">支出</button>
        <button type="button" data-ttype="income" aria-pressed="${type==='income'}" aria-label="记收入">收入</button>
        <button type="button" data-ttype="transfer" aria-pressed="${type==='transfer'}" aria-label="记转账">转账</button>
      </div>
      <input type="hidden" name="type" value="${type}">
      <div class="amount-hero">
        <span class="amount-sym" aria-hidden="true">¥</span>
        <input name="amount" type="number" inputmode="decimal" min="0" step="0.01" value="${amount}" placeholder="0.00" aria-label="金额（元）">
      </div>
      <div id="txCatWrap" class="${type==='transfer'?'hidden':''}">
        <div class="chips" id="txCatChips" role="group" aria-label="流水分类">${cats.map(c=>`<button type="button" data-cat="${c}" aria-pressed="${c===cat&&!isRefundForm}" aria-label="分类 ${c}" style="${catVars(c,type)}"><span class="chip-ic">${catIconSVG(c,type)}</span>${c}</button>`).join('')}</div>
        ${type==='income'?`<p class="dim" style="font-size:12px;margin:10px 0 6px">退款冲抵（冲减该分类支出，不计入收入）</p><div class="chips" id="txRefundChips" role="group" aria-label="退款冲抵分类">${EXP_CATS.map(c=>`<button type="button" data-refund-cat="${c}" aria-pressed="${isRefundForm&&c===cat}" aria-label="退款冲抵 ${c}" style="${catVars(c,'expense')}"><span class="chip-ic">${catIconSVG(c,'expense')}</span>${c}退款</button>`).join('')}</div>`:''}
        <input type="hidden" name="category" value="${cat}">
        <input type="hidden" name="refund" value="${isRefundForm?'1':''}">
      </div>
      <div class="field"><label>日期<span class="date-wrap"><input name="date" type="date" value="${date}" aria-label="日期"><span class="date-display" id="txDateDisplay" aria-hidden="true">${esc(date)}</span></span></label></div>
      <div id="txTransferWrap" class="${type==='transfer'?'':'hidden'}">
        <div class="stack-sm">
          <div class="field"><label>转出账户 *<select name="account" aria-label="转出账户"><option value="">请选择</option>${opts(assetId,'（负债）')}</select></label></div>
          <div class="field"><label>转入账户 *<select name="toAccount" aria-label="转入账户"><option value="">请选择</option>${opts(toId,'（负债）')}</select></label></div>
          ${state.assets.length<2?'<p class="dim" style="font-size:12px">转账需要至少两个账户。</p><button type="button" class="btn-tinted full" id="quickAddAccountBtn2">＋ 快捷添加账户</button>':''}
        </div>
      </div>
      <div id="txAccountWrap" class="${type==='transfer'?'hidden':''}">
        <div class="field"><label>关联账户（选了自动加减余额）<select name="accountSingle" aria-label="关联资产账户"><option value="">不关联资产（只记流水）</option>${assetOpts}</select></label></div>
        ${state.assets.length===0?'<p class="dim" style="font-size:12px;margin-top:4px">还没有账户，先快捷添加一个，记账就能自动加减余额。</p><button type="button" class="btn-tinted full" id="quickAddAccountBtn" style="margin-top:8px">＋ 快捷添加账户</button>':''}
      </div>
      <p class="accent-text hidden" id="txPreview" style="font-size:12px"></p>
      <p class="dim hidden" id="txRollbackNote" style="font-size:12px">删掉这笔流水时，余额会自动回滚。</p>
      <div class="field"><label>备注<input name="note" value="${esc(note)}" placeholder="${type==='transfer'?'如：工资卡转到微信零钱':'如：午饭'}" maxlength="80"></label></div>
      <p class="err hidden" id="txErr"></p>
      <button type="submit" class="btn-accent full" aria-label="保存流水">${ed?'保存修改':type==='transfer'?'记一笔转账':'记一笔'}</button>
      ${ed?`<button type="button" class="btn-ghost full" id="txCopyBtn" aria-label="复制一笔到今天">复制一笔（记到今天）</button><button type="button" class="btn-delete-row" id="txDeleteBtn" aria-label="删除这笔交易">删除这笔交易</button>`:''}
    </div>
  </form>`;
}
function syncTxForm(){
  const f=$('#txForm');if(!f)return;
  const preview=$('#txPreview'),rollback=$('#txRollbackNote');
  const showPreview=()=>{
    // Read type/amount live on every call: the form stays mounted while
    // the user types, so values captured at bind time go stale and the
    // preview never appears for a freshly opened form.
    const type=f.elements.type.value;
    const cents=Math.round((parseFloat(f.elements.amount.value)||0)*100);
    if(type==='transfer'){
      const from=account(f.elements.account.value),to=account(f.elements.toAccount.value);
      if(from&&to&&cents>0){preview.textContent=`${assetLabel(from,state.assets)}：${amt(from.amountCents)} → ${amt(from.amountCents+effectOn(from,{type:'transfer',amountCents:cents},'main'))}；${assetLabel(to,state.assets)}：${amt(to.amountCents)} → ${amt(to.amountCents+effectOn(to,{type:'transfer',amountCents:cents},'dest'))}。转账不算收入也不算支出。`;preview.classList.remove('hidden');}
      else preview.classList.add('hidden');
      rollback.classList.add('hidden');
    }else{
      const a=account(f.elements.accountSingle.value);
      if(a&&cents>0){
        const after=a.amountCents+effectOn(a,{type,amountCents:cents},'main');
        const verb=type==='income'?(a.kind==='liability'?'收入冲减负债':'收入到账'):(a.kind==='liability'?'支出增加负债':'支出扣减');
        preview.textContent=`${assetLabel(a,state.assets)}：${amt(a.amountCents)} → ${amt(after)}（${verb}）`;preview.classList.remove('hidden');
        rollback.classList.remove('hidden');
      }else{preview.classList.add('hidden');rollback.classList.toggle('hidden',!a);}
    }
  };
  showPreview();
  return showPreview;
}
function bindTxForm(){
  const f=$('#txForm');if(!f)return;
  const showPreview=syncTxForm();
  const syncDraft=()=>{
    const cur=$('#txForm');if(!cur)return;
    const curType=cur.elements.type.value;
    ui.txDraft={type:curType,amount:cur.elements.amount.value,date:cur.elements.date.value,note:cur.elements.note.value,
      category:curType==='transfer'?'内部转账':(cur.elements.category?cur.elements.category.value:''),
      refund:cur.elements.refund?cur.elements.refund.value==='1':false,
      assetId:curType==='transfer'?(cur.elements.account?cur.elements.account.value:''):(cur.elements.accountSingle?cur.elements.accountSingle.value:''),
      toAccountId:curType==='transfer'?(cur.elements.toAccount?cur.elements.toAccount.value:''):''};
  };
  $$('#txTypePills button').forEach(b=>b.addEventListener('click',()=>{
    const t=b.dataset.ttype;
    const curType=f.elements.type.value;
    const capturedCat=curType==='transfer'?null:(f.elements.category?f.elements.category.value:'');
    const capturedAsset=curType==='transfer'?(f.elements.account?f.elements.account.value:''):(f.elements.accountSingle?f.elements.accountSingle.value:'');
    const capturedTo=curType==='transfer'?(f.elements.toAccount?f.elements.toAccount.value:''):'';
    ui.txType=t;
    // Keep the picked account(s) across the switch; keep the category only
    // if it belongs to the new type, otherwise fall back to the default.
    if(t!=='transfer'){
      const newCats=t==='income'?INC_CATS:EXP_CATS;
      ui.txCategory=capturedCat&&newCats.includes(capturedCat)?capturedCat:(t==='income'?'工资':'餐饮');
    }
    ui.txDraft={type:t,amount:f.elements.amount.value,date:f.elements.date.value,note:f.elements.note.value,
      category:t==='transfer'?'内部转账':ui.txCategory,refund:false,assetId:capturedAsset,toAccountId:capturedTo};
    renderAdd(); // rebuild form for the new type, preserving amount/date/note/account/category above
    const nf=$('#txForm');if(nf)nf.scrollIntoView({behavior:'smooth',block:'start'});
  }));
  $$('#txCatChips button').forEach(b=>b.addEventListener('click',()=>{
    f.elements.category.value=b.dataset.cat;if(f.elements.refund)f.elements.refund.value='';ui.txCategory=b.dataset.cat;syncDraft();
    $$('#txCatChips button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    $$('#txRefundChips button').forEach(x=>x.setAttribute('aria-pressed','false'));
  }));
  $$('#txRefundChips button').forEach(b=>b.addEventListener('click',()=>{
    f.elements.category.value=b.dataset.refundCat;if(f.elements.refund)f.elements.refund.value='1';ui.txCategory=b.dataset.refundCat;syncDraft();
    $$('#txRefundChips button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    $$('#txCatChips button').forEach(x=>x.setAttribute('aria-pressed','false'));
  }));
  const dateInput=f.elements.date,dateDisp=$('#txDateDisplay');
  const syncDateDisp=()=>{if(dateDisp)dateDisp.textContent=dateInput.value||'';};
  if(dateInput){dateInput.addEventListener('input',syncDateDisp);dateInput.addEventListener('change',syncDateDisp);syncDateDisp();}
  ['quickAddAccountBtn','quickAddAccountBtn2'].forEach(id=>{const b=document.getElementById(id);if(b)b.addEventListener('click',()=>{syncDraft();openQuickAccountModal();});});
  const copyBtn=$('#txCopyBtn');
  if(copyBtn)copyBtn.addEventListener('click',()=>{
    const src=state.transactions.find(x=>String(x.id)===String(ui.txEditing));if(!src)return;
    const row={...src,id:newId(),date:todayStr(),seq:nextTxSeq()};
    state.transactions.push(row);applyTx(row,1);
    persist();showToast('已复制一笔到今天');setTab('tx');
  });
  ['amount','date'].forEach(n=>{if(f.elements[n])f.elements[n].addEventListener('input',()=>{syncDraft();showPreview();});});
  if(f.elements.note)f.elements.note.addEventListener('input',syncDraft);
  if(f.elements.account)f.elements.account.addEventListener('change',()=>{syncDraft();showPreview();});
  if(f.elements.toAccount)f.elements.toAccount.addEventListener('change',()=>{syncDraft();showPreview();});
  if(f.elements.accountSingle)f.elements.accountSingle.addEventListener('change',()=>{syncDraft();showPreview();});
  const delBtn=$('#txDeleteBtn');
  if(delBtn)delBtn.addEventListener('click',()=>deleteTxById(ui.txEditing));
  const cancel=$('#txCancelEdit');
  if(cancel)cancel.addEventListener('click',()=>{ui.txEditing=null;ui.txDraft=null;ui.txNotice='';renderAdd();});
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(f),errEl=$('#txErr');
    const amt=d.get('amount');
    if(!amt||parseFloat(amt)<=0){errEl.textContent='请填写金额';errEl.classList.remove('hidden');return;}
    if(parseFloat(amt)>10000000){errEl.textContent='金额超过上限 ¥10,000,000，请检查是不是多打了 0';errEl.classList.remove('hidden');return;}
    const type=d.get('type');
    const assetId=type==='transfer'?d.get('account'):d.get('accountSingle');
    const toId=type==='transfer'?d.get('toAccount'):'';
    if(type==='transfer'){
      if(!assetId||!toId){errEl.textContent='转账要选转出和转入账户';errEl.classList.remove('hidden');return;}
      if(String(assetId)===String(toId)){errEl.textContent='转出和转入账户不能相同';errEl.classList.remove('hidden');return;}
    }
    const cents=Math.round(parseFloat(amt)*100);
    const old=ui.txEditing?state.transactions.find(x=>String(x.id)===String(ui.txEditing)):null;
    if(old)applyTx(old,-1);
    const labelAcc=()=>{
      if(type==='transfer'){const fr=account(assetId),to=account(toId);return `${fr?assetLabel(fr,state.assets):''} → ${to?assetLabel(to,state.assets):''}`;}
      const a=account(assetId);return a?assetLabel(a,state.assets):(d.get('account')||'');
    };
    const row={id:old?old.id:newId(),type,amountCents:cents,category:type==='transfer'?'内部转账':d.get('category'),date:d.get('date'),note:(d.get('note')||'').toString().trim(),account:labelAcc(),accountId:assetId?String(assetId):'',toAccountId:toId?String(toId):'',seq:old?old.seq:nextTxSeq(),refund:type==='income'&&d.get('refund')==='1'?1:0};
    if(old)Object.assign(old,row);else state.transactions.push(row);
    applyTx(row,1);
    if(type!=='transfer'){if(assetId)state.settings.lastAccountId=String(assetId);if(row.category)state.settings.lastCategory=row.category;}
    ui.txEditing=null;ui.txDraft=null;ui.txNotice='';
    if(!old&&ui.pendingRecurringId){
      const r=(state.recurring||[]).find(x=>String(x.id)===String(ui.pendingRecurringId));
      if(r)r.lastDoneMonth=monthNow();
      ui.pendingRecurringId=null;
    }
    persist();
    showToast(old?'已保存修改':'已记一笔');
    if(old)setTab('tx');
    const qi=$('#quickInput');if(qi)qi.value='';
    const qr=$('#quickResult');if(qr)qr.textContent='';
  });
}
function startEditTx(idv){
  const tx=state.transactions.find(x=>String(x.id)===String(idv));if(!tx)return;
  ui.txEditing=tx.id;ui.txType=tx.type;ui.txCategory=tx.category;ui.txDraft=null;ui.txNotice='';
  setTab('add');
  const f=$('#txForm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});
}
function renderTx(){
  const {view,prev}=flowMonthStats();
  const acctOpts=[];const seenAcct=new Set();
  for(const t of state.transactions){
    for(const idv of [t.accountId,t.toAccountId]){
      const a=idv?account(idv):null;
      if(a&&!seenAcct.has(String(a.id))){seenAcct.add(String(a.id));acctOpts.push({v:String(a.id),label:assetLabel(a,state.assets)});}
    }
    if(!account(t.accountId)&&t.account&&!seenAcct.has('orphan:'+t.account)){seenAcct.add('orphan:'+t.account);acctOpts.push({v:'orphan:'+t.account,label:t.account});}
  }
  const allCats=[...new Set(state.transactions.map(t=>t.category))];
  const nextDisabled=ui.flowMonth>=monthNow();
  $('#page-tx').innerHTML=`
  <div class="stack">
    <section class="card card-sm">
      <div class="month-switch">
        <button id="monthPrev" aria-label="上一个月">‹ 上月</button>
        <h2 class="font-ledger ym">${ymLabel(ui.flowMonth)}</h2>
        <button id="monthNext" ${nextDisabled?'disabled':''} aria-label="下一个月">下月 ›</button>
      </div>
      <div class="month-stats">
        <div><p class="font-ledger v inc">${amtHTML(view.income)}</p><p class="l">收入</p></div>
        <div><p class="font-ledger v">${amtHTML(view.expense)}</p><p class="l">支出</p></div>
        <div><p class="font-ledger v ${view.balance<0?'neg':''}">${amtHTML(view.balance)}</p><p class="l">结余</p></div>
      </div>
      <div class="diff-line">
        ${diffLineHTML(view.expense,prev.expense,'支出',true)}
        ${diffLineHTML(view.income,prev.income,'收入',false)}
        ${prev.income===0&&prev.expense===0?'<span>上月没有记录可对比</span>':''}
      </div>
    </section>
    <div class="search-row">
      <input id="flowKeyword" value="${esc(ui.flowKeyword)}" placeholder="搜全部月份的备注 / 分类 / 账户" aria-label="搜索交易">
      <div class="two">
        <select id="flowCatFilter" aria-label="按分类筛选"><option value="">全部分类</option>${allCats.map(c=>`<option ${c===ui.flowCat?'selected':''}>${c}</option>`).join('')}</select>
        <select id="flowAcctFilter" aria-label="按账户筛选"><option value="">全部账户</option>${acctOpts.map(o=>`<option value="${esc(o.v)}" ${o.v===ui.flowAcct?'selected':''}>${esc(o.label)}</option>`).join('')}</select>
      </div>
      <div class="filter-row" role="group" aria-label="交易筛选">
        ${[['all','全部'],['income','收入'],['expense','支出'],['transfer','转账']].map(([k,l])=>`<button type="button" class="pill-btn" data-ffilter="${k}" aria-pressed="${ui.flowFilter===k}" aria-label="筛选${l}">${l}</button>`).join('')}
        <span class="count" id="flowCount"></span>
      </div>
    </div>
    <div id="flowListWrap"></div>
  </div>`;
  $('#monthPrev').addEventListener('click',()=>{ui.flowMonth=monthShift(ui.flowMonth,-1);state.settings.selectedMonth=ui.flowMonth;persist();});
  $('#monthNext').addEventListener('click',()=>{if(ui.flowMonth<monthNow()){ui.flowMonth=monthShift(ui.flowMonth,1);state.settings.selectedMonth=ui.flowMonth;persist();}});
  $('#flowKeyword').addEventListener('input',e=>{ui.flowKeyword=e.target.value;renderFlowList();updateFlowCount();});
  $('#flowCatFilter').addEventListener('change',e=>{ui.flowCat=e.target.value;renderFlowList();updateFlowCount();});
  $('#flowAcctFilter').addEventListener('change',e=>{ui.flowAcct=e.target.value;renderFlowList();updateFlowCount();});
  $$('#page-tx [data-ffilter]').forEach(b=>{
    b.addEventListener('click',()=>{ui.flowFilter=b.dataset.ffilter;$$('#page-tx [data-ffilter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderFlowList();updateFlowCount();});
  });
  renderFlowList();updateFlowCount();
}
function renderAdd(){
  const txNotice=ui.txNotice;ui.txNotice='';
  $('#page-add').innerHTML=`
  <div class="stack">
    ${txNotice?`<p class="accent-text" style="font-size:13px;padding:0 4px">${esc(txNotice)}</p>`:''}
    ${txFormHTML()}
    <p class="note-text">一句话和截图识别在上方；这里手动记。</p>
  </div>`;
  bindTxForm();
}
function updateFlowCount(){const {list}=filteredFlowList();const el=$('#flowCount');if(el)el.textContent=`${list.length} 笔`;}
function downloadCsv(rows,filename){
  const escCsv=v=>`"${String(v).replace(/"/g,'""')}"`;
  const typeLabel=t=>isRefundTx(t)?'退款':t.type==='income'?'收入':t.type==='expense'?'支出':'转账';
  const lines=[['日期','类型','分类','金额(元)','账户','备注'].join(',')];
  for(const tx of rows)lines.push([tx.date,typeLabel(tx),escCsv(tx.category),(tx.amountCents/100).toFixed(2),escCsv(txAccountLabel(tx)),escCsv(tx.note)].join(','));
  const blob=new Blob(['\ufeff'+lines.join('\n')],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');
  a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
}
function exportAllCsv(){
  const rows=[...state.transactions].sort((a,b)=>(a.date||'').localeCompare(b.date||'')||(Number(a.seq)||0)-(Number(b.seq)||0));
  if(rows.length===0){showToast('还没有流水可导出');return;}
  downloadCsv(rows,'流水-全部.csv');
  showToast(`已导出全部 ${rows.length} 笔流水`);
}
function exportFlowCsv(){
  const {list}=filteredFlowList();
  if(list.length===0){showToast(`${ymLabel(ui.flowMonth)}没有交易可导出`);return;}
  downloadCsv(list,`流水-${ui.flowMonth}.csv`);
}

function renderMine(){
  $('#page-mine').innerHTML=`
  <div class="stack" style="gap:22px">
    <section class="mine-group">
      <div class="sec-head"><h2>资产账户</h2></div>
      <div id="mineAssets" style="margin-top:10px"></div>
    </section>
    <section class="mine-group">
      <div class="sec-head"><h2>风控与安全</h2></div>
      <div id="mineRisk" style="margin-top:10px"></div>
    </section>
    <section class="mine-group">
      <div class="sec-head"><h2>参数与 AI 设置</h2></div>
      <div id="mineSettings" style="margin-top:10px"></div>
    </section>
    <section class="mine-group">
      <div class="sec-head"><h2>周期账单提醒</h2></div>
      <div id="mineRecurring" style="margin-top:10px"></div>
    </section>
    <section class="mine-group">
      <div class="sec-head"><h2>数据管理</h2></div>
      <div class="card card-sm" style="margin-top:10px">
      <p class="muted-text">数据只存在这台手机里。换手机时导出备份再导入。${state.settings.lastExportAt?`上次导出：${esc(String(state.settings.lastExportAt).slice(0,10))}。`:''}</p>
      <p class="muted-text" style="margin-top:6px">推荐导出加密备份。明文备份含全部账目，请妥善保管、不要随手转发；加密备份需要口令，忘记口令将无法恢复。</p>
      <div class="field" style="margin-top:12px"><label>加密口令（导出加密备份时用）<input id="backupPassword" type="password" autocomplete="new-password" placeholder="至少 6 位，自己记牢"></label></div>
      <div class="stack-sm" style="margin-top:12px">
        <button type="button" class="btn-accent full" id="mineExportEncBtn" aria-label="导出加密备份（推荐）">导出加密备份（推荐）</button>
        <button type="button" class="btn-ghost full" id="mineExportBtn" aria-label="导出 JSON 备份（明文）">导出 JSON 备份（明文）</button>
        <button type="button" class="btn-ghost full" id="mineImportBtn" aria-label="导入备份">导入备份</button>
        <button type="button" class="btn-ghost full" id="mineCsvBtn" aria-label="导出当月流水 CSV">导出 ${ymLabel(ui.flowMonth)}流水 CSV</button>
        <button type="button" class="btn-ghost full" id="mineCsvAllBtn" aria-label="导出全部流水 CSV">导出全部流水 CSV</button>
      </div>
      <p class="dim" id="mineBackupMsg" style="font-size:13px;margin-top:8px"></p>
      </div>
    </section>
  </div>`;
  $('#mineExportBtn').addEventListener('click',exportBackup);
  $('#mineExportEncBtn').addEventListener('click',exportEncryptedBackup);
  $('#mineImportBtn').addEventListener('click',()=>$('#backupDialog').showModal());
  $('#mineCsvBtn').addEventListener('click',exportFlowCsv);
  $('#mineCsvAllBtn').addEventListener('click',exportAllCsv);
  renderAssets();
  renderRisk();
  renderSettings();
  renderRecurring();
}
function renderRecurring(){
  const el=$('#mineRecurring');if(!el)return;
  const list=[...(state.recurring||[])].sort((a,b)=>a.day-b.day);
  const ym=monthNow();
  el.innerHTML=`<div class="stack">
    <p class="note-text">房租、花呗还款日这类每月固定支出，到期前 3 天在首页提醒。点「已支付，记一笔」会预填到记一笔页，你确认保存后本月自动标记已处理；不会自动记账。</p>
    ${list.length?`<div class="list-card">${list.map(r=>`<div class="reminder-row"><div class="main"><p class="title">${esc(r.name)}${r.amountCents>0?` · ${amt(r.amountCents)}`:''}</p><p class="sub">每月 ${r.day} 日${r.lastDoneMonth===ym?' · 本月已处理':''}</p></div>${r.lastDoneMonth===ym?'':`<button type="button" class="btn-tinted sm" data-recurring-pay="${r.id}">已支付，记一笔</button><button type="button" class="btn-ghost sm" data-recurring-done="${r.id}">本月已处理</button>`}<button type="button" class="x-btn" data-recurring-del="${r.id}" aria-label="删除提醒 ${esc(r.name)}">×</button></div>`).join('')}</div>`:''}
    <form class="card card-sm" id="recurringForm">
      <div class="form-grid">
        <div class="field"><label>名称<input name="name" placeholder="如：房租 / 花呗还款" maxlength="40"></label></div>
        <div class="field"><label>每月几号<input name="day" type="number" inputmode="numeric" min="1" max="31" step="1" placeholder="如：8"></label></div>
        <div class="field"><label>金额（元，可选）<input name="amount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="可选"></label></div>
        <div class="field"><label>记账分类<select name="category" aria-label="周期账单记账分类">${EXP_CATS.map(c=>`<option ${c==='其他支出'?'selected':''}>${c}</option>`).join('')}</select></label></div>
      </div>
      <p class="err hidden" id="recurringErr"></p>
      <button type="submit" class="btn-accent full" style="margin-top:12px" aria-label="添加周期提醒">添加提醒</button>
    </form>
  </div>`;
  bindReminderCards(el);
  $$('#mineRecurring [data-recurring-del]').forEach(b=>b.addEventListener('click',()=>{
    state.recurring=(state.recurring||[]).filter(x=>String(x.id)!==String(b.dataset.recurringDel));persist();
  }));
  $('#recurringForm').addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(e.currentTarget);
    const name=(d.get('name')||'').toString().trim();
    const day=parseInt(d.get('day'),10);
    const errEl=$('#recurringErr');
    if(!name||!(day>=1&&day<=31)){errEl.textContent='请填写名称和每月日期（1–31 号）';errEl.classList.remove('hidden');return;}
    const amtV=parseFloat(d.get('amount'));
    state.recurring=state.recurring||[];
    state.recurring.push({id:newId(),name,day,amountCents:isFinite(amtV)&&amtV>0?Math.round(amtV*100):0,category:EXP_CATS.includes(d.get('category'))?d.get('category'):'',lastDoneMonth:''});
    persist();showToast('已添加周期提醒');
  });
}
function securityStale(s){
  const d=String((s&&s.lastCheckedAt)||'').slice(0,10);
  if(!validDateStr(d))return false;
  return (Date.now()-new Date(d+'T00:00:00').getTime())>90*86400000;
}
function renderSettings(){
  const el=$('#mineSettings');if(!el)return;
  el.innerHTML=`
    <section class="card card-sm">
      <h3>预算、应急金与 AI</h3>
      <div class="form-grid" style="margin-top:12px">
        <div class="field"><label>月度预算（元）<input id="setBudget" type="number" inputmode="decimal" min="0" step="0.01"></label></div>
        <div class="field"><label>应急金目标（月）<input id="setEmg" type="number" min="1" max="24" step="1"></label></div>
        <div class="field"><label>DeepSeek API Key（只存本机）<input id="setDsKey" type="password" autocomplete="off" placeholder="未填写，在此粘贴 Key"></label></div>
        <div class="field"><label style="display:flex;align-items:center;gap:8px"><input id="setAiAssist" type="checkbox" style="width:auto;min-height:0;margin-top:0"> 本地规则没把握时，用 AI 辅助识别</label></div>
        <p class="dim" id="dsKeyStatus" style="font-size:12px;margin-top:4px"></p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><button type="button" class="btn-tinted sm" id="dsTestBtn">测试连接</button><button type="button" class="text-btn" id="dsClearKey">清除已保存的 Key</button></div>
        <p class="dim" id="dsTestMsg" style="font-size:12px;margin-top:4px"></p>
        <p class="dim" style="font-size:12px;margin-top:4px">数据说明：一句话记账先用本机规则识别；只有本地没把握、且你填了 Key 并打开 AI 辅助时，才会把这句话发给 DeepSeek。截图 OCR 在本机离线识别，截图不上传。Key 只存本机，不随备份导出。</p>
      </div>
      <p class="accent-text hidden" id="riskMsg" style="font-size:13px;margin-top:8px">${esc(ui.riskMsg)}</p>
      <button class="btn-accent full" id="saveSettingsBtn" aria-label="保存风控参数" style="margin-top:12px">保存参数</button>
    </section>
  `;
  // Unsaved typed values live in ui.settingsDraft and survive every
  // re-render; they are only seeded from saved settings on first render
  // (or after an import resets settingsInit) — S1.
  if(!ui.settingsInit||!ui.settingsDraft){
    ui.settingsDraft={budget:state.settings.monthlyBudgetCents?String(state.settings.monthlyBudgetCents/100):'',emg:String(state.settings.emergencyMonths)};
    ui.settingsInit=true;
  }
  $('#setBudget').value=ui.settingsDraft.budget;
  $('#setEmg').value=ui.settingsDraft.emg;
  $('#setBudget').addEventListener('input',e=>{ui.settingsDraft.budget=e.target.value;});
  $('#setEmg').addEventListener('input',e=>{ui.settingsDraft.emg=e.target.value;});
  // DeepSeek key: typed value lives only in memory until Save; the saved
  // key is never echoed back into the input, only its presence is shown.
  const dsInput=$('#setDsKey');
  if(dsInput){
    if(ui.aiDraftKey!=null)dsInput.value=ui.aiDraftKey;
    dsInput.addEventListener('input',e=>{ui.aiDraftKey=e.target.value;});
  }
  const aiBox=$('#setAiAssist');
  if(aiBox){aiBox.checked=state.settings.aiAssist!==false;aiBox.addEventListener('change',()=>{state.settings.aiAssist=aiBox.checked;persist();});}
  const dsStatus=$('#dsKeyStatus');
  if(dsStatus)dsStatus.textContent=dsKeyConfigured()?'Key 已填写，只存本机，不随备份导出。':'未填写 Key。填上后，本地没把握的句子会用 AI 辅助识别。';
  const dsClear=$('#dsClearKey');
  if(dsClear)dsClear.addEventListener('click',()=>{try{localStorage.removeItem(DS_KEY_STORAGE);}catch(e){} ui.aiDraftKey='';persist();});
  if(ui.riskMsg)$('#riskMsg').classList.remove('hidden');
  const dsTest=$('#dsTestBtn');
  if(dsTest)dsTest.addEventListener('click',async()=>{
    const msg=$('#dsTestMsg');
    const typed=($('#setDsKey')?$('#setDsKey').value:'').trim();
    const key=typed||getDsKey();
    if(!key){if(msg)msg.textContent='还没填 Key，先粘贴 Key 再测试。';return;}
    dsTest.disabled=true;if(msg)msg.textContent='测试中…';
    const ok=await testDeepSeekConnection(key);
    dsTest.disabled=false;
    if(msg)msg.textContent=ok?'连接成功，Key 可用。':'连接失败：请检查 Key 和网络。';
  });
  $('#saveSettingsBtn').addEventListener('click',()=>{
    const budgetYuan=parseFloat($('#setBudget').value||'0');
    const emg=parseInt($('#setEmg').value||'6',10);
    state.settings.monthlyBudgetCents=Math.round((budgetYuan||0)*100);
    state.settings.emergencyMonths=Math.max(1,Math.min(24,emg||6));
    const dsVal=($('#setDsKey')?$('#setDsKey').value:'').trim();
    if(dsVal){try{localStorage.setItem(DS_KEY_STORAGE,dsVal);}catch(e){} ui.aiDraftKey='';}
    ui.riskMsg=dsVal?'设置已保存，DeepSeek Key 已存到本机':'设置已保存';persist();
  });
}
async function testDeepSeekConnection(key){
  // Minimal request to verify the key; the key itself is never echoed.
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),15000);
  try{
    const res=await fetch(DS_API_URL,{method:'POST',signal:ctrl.signal,
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({model:'deepseek-flash',temperature:0,max_tokens:1,messages:[{role:'user',content:'ping'}]})});
    return !!res.ok;
  }catch(e){return false;}
  finally{clearTimeout(timer);}
}
function renderRisk(){
  const t=computeTotals(),risk=computeRisk(t),auto=computeAutoAlerts(t);
  const levelBadge=l=>l==='high'?'badge high':l==='medium'?'badge medium':'badge low';
  const levelText=l=>l==='high'?'高':l==='medium'?'中':'低';
  const statusLabel={safe:'安全',warning:'需关注',danger:'危险'};
  const emg=emergencyState(t);
  const indicators=[
    {label:'负债率',value:isColdStart()?'待录入数据':risk.debtRatio>999?'>999%':`${risk.debtRatio}%`,hint:isColdStart()?'先添加资产和负债':risk.debtRatio>50?'偏高，优先还高息负债':risk.debtRatio>30?'中等，留意还款节奏':'健康区间',bad:!isColdStart()&&risk.debtRatio>50},
    {label:'应急金覆盖',value:emg.valid?(emg.coverageMonths>99?'>99 个月':`${emg.coverageMonths} 个月`):'待录入数据',hint:emg.valid?(t.emergencyGap>0?`目标 ${state.settings.emergencyMonths} 个月，还差 ${amt(t.emergencyGap)}`:`目标 ${state.settings.emergencyMonths} 个月，已达标`):'有了支出记录后按近 3 个月平均月支出计算',bad:emg.valid&&emg.coverageMonths<3},
    {label:'资产集中度',value:`最大单项 ${risk.maxShare}%`,hint:risk.maxShare>80?'过于集中，分散一下更稳':'分散程度尚可',bad:risk.maxShare>80},
    {label:'储蓄率（本月）',value:t.monthIncome>0?(t.savingsRate<-999?'支出远超收入':`${t.savingsRate}%`):'暂无收入记录',hint:t.savingsRate>=20?'很好，继续保持':'目标 20% 以上',bad:t.monthIncome>0&&t.savingsRate<10},
  ];
  $('#mineRisk').innerHTML=`
  <div class="stack" style="gap:20px">
    <section class="card score-card tappable-card" id="riskScoreCard" role="button" tabindex="0" aria-label="查看风控健康度评分明细">
      <p class="eyebrow">风控健康度</p>
      ${isColdStart()?`<p class="font-ledger score" style="font-size:30px">暂无评分</p>
      <p class="level">待录入数据</p>
      <p class="hint">先添加账户、记几笔账，这里会按负债率、应急金、集中度与账号安全算出评分。点这里看评分怎么算。</p>`
      :`<p class="font-ledger score">${risk.score}<small> 分</small></p>
      <p class="level">${risk.level}</p>
      <p class="hint">综合负债率、应急金、集中度与账号安全 · 点这里看评分明细</p>`}
    </section>
    <section class="indicators">
      ${indicators.map(ind=>`<div class="indicator"><p class="l">${ind.label}</p><p class="font-ledger v ${ind.bad?'bad':''}">${ind.value}</p><p class="h">${ind.hint}</p></div>`).join('')}
    </section>
    <section class="card card-sm">
      <div class="row-between"><h3>应急金</h3><span class="dim" style="font-size:12px">目标 ${state.settings.emergencyMonths} 个月</span></div>
      ${emg.valid?`<div class="bar"><i style="width:${Math.min(100,Math.round((t.liquid/t.emergencyTarget)*100))}%;background:${t.emergencyGap>0?'var(--warn)':'var(--ok)'}"></i></div><p class="muted-text">目标 ${amt(t.emergencyTarget)}（近 3 个月平均月支出 ${amt(t.avgMonthlyExpense)} × ${state.settings.emergencyMonths} 个月），现有可用资产 ${amt(t.available)}，${t.emergencyGap>0?`还差 <b class="warn-text">${amt(t.emergencyGap)}</b>`:'<b class="ok-text">已达标 ✓</b>'}</p>`:'<p class="muted-text">待录入数据：还没有支出记录，有了月支出后这里会算出应急金目标和缺口。</p>'}
    </section>
    ${auto.length>0?`<section>
      <h3 style="padding:0 4px">自动提醒 <span class="dim" style="font-size:12px;font-weight:400">根据你的账本数据自动生成</span></h3>
      <div class="stack-sm" style="margin-top:8px">
        ${auto.map(a=>`<div class="alert-row"><span class="${levelBadge(a.level)}">${levelText(a.level)}</span><div class="main"><p class="title">${esc(a.title)}</p>${a.detail?`<p class="detail">${esc(a.detail)}</p>`:''}</div></div>`).join('')}
      </div>
    </section>`:''}
    <section>
      <h3 style="padding:0 4px">风险预警</h3>
      <form class="card card-sm" id="alertForm" style="margin-top:8px">
        <div class="stack-sm">
          <div class="field"><label>新增预警<input name="title" placeholder="如：信用卡账单日临近 / 收到可疑短信" maxlength="80"></label></div>
          <div class="pills" id="alertLevelPills">
            <button type="button" data-level="high" aria-pressed="false" aria-label="预警等级 高">高</button>
            <button type="button" data-level="medium" aria-pressed="true" aria-label="预警等级 中">中</button>
            <button type="button" data-level="low" aria-pressed="false" aria-label="预警等级 低">低</button>
          </div>
          <input type="hidden" name="level" value="medium">
          <div class="field"><label>详情<input name="detail" placeholder="可选" maxlength="200"></label></div>
          <button type="submit" class="btn-accent full" aria-label="添加预警">添加预警</button>
        </div>
      </form>
      <div class="stack-sm" style="margin-top:12px">
        ${state.alerts.length===0?'<p class="dim" style="font-size:13px;padding:0 4px">暂无预警记录。</p>':[...state.alerts].sort((a,b)=>(Number(b.updatedAt)||0)-(Number(a.updatedAt)||0)).map(a=>`<div class="alert-row ${a.status==='resolved'?'resolved':''}">
          <span class="${levelBadge(a.level)}">${levelText(a.level)}</span>
          <div class="main"><p class="title">${esc(a.title)}</p>${a.detail?`<p class="detail">${esc(a.detail)}</p>`:''}<p class="date">${esc((a.createdAt||'').slice(0,10))}</p></div>
          <button class="link-btn" data-alert-resolve="${a.id}" aria-label="${a.status==='open'?'处理':'重开'}预警 ${esc(a.title)}">${a.status==='open'?'标已处理':'重新打开'}</button>
          <button class="x-btn" data-alert-del="${a.id}" aria-label="删除预警 ${esc(a.title)}">×</button>
        </div>`).join('')}
      </div>
    </section>
    <section>
      <h3 style="padding:0 4px">账号安全清单</h3>
      <p class="dim" style="font-size:12px;padding:0 4px;margin-top:2px">登记重要账号，定期检查双重验证。</p>
      <form class="sec-form" id="secForm">
        <input name="name" placeholder="账号名称，如：支付宝" aria-label="账号名称" maxlength="60">
        <select name="category" aria-label="账号分类">${SEC_CATS.map(c=>`<option>${c}</option>`).join('')}</select>
        <button type="submit" aria-label="添加账号">添加</button>
      </form>
      <div class="stack-sm" style="margin-top:12px">
        ${state.security.length===0?'<p class="dim" style="font-size:13px">暂无账号记录，先添加你最常用的支付和银行账号。</p>':[...state.security].sort((a,b)=>(Number(b.updatedAt)||0)-(Number(a.updatedAt)||0)).map(s=>`<div class="sec-row">
          <div class="top"><p class="name">${esc(s.name)} <span class="dim">${esc(s.category)}</span></p><span class="badge ${s.status}">${statusLabel[s.status]||s.status}</span><button class="x-btn" data-sec-del="${s.id}" aria-label="删除账号 ${esc(s.name)}">×</button></div>
          <div class="pills small" style="flex-wrap:wrap">
            ${[['safe','安全'],['warning','需关注'],['danger','危险']].map(([st,lbl])=>`<button type="button" data-sec-status="${s.id}:${st}" aria-pressed="${s.status===st}" aria-label="将 ${esc(s.name)} 设为${lbl}">${lbl}</button>`).join('')}
            <button type="button" data-sec-2fa="${s.id}" aria-pressed="${s.twoFactor}" aria-label="切换 ${esc(s.name)} 双重验证">${s.twoFactor?'双重验证已开':'双重验证未开'}</button>
          </div>
          <p class="foot">上次检查：${s.lastCheckedAt?esc(String(s.lastCheckedAt).slice(0,10)):'尚未检查'}${securityStale(s)?' · <b class="warn-text">超过 90 天，建议复查</b>':''}</p>
          <button type="button" class="btn-tinted sm" data-sec-check="${s.id}" aria-label="标记 ${esc(s.name)} 已检查">标记已检查</button>
        </div>`).join('')}
      </div>
    </section>
  </div>`;
  $$('#alertLevelPills button').forEach(b=>b.addEventListener('click',()=>{
    $('#alertForm').elements.level.value=b.dataset.level;
    $$('#alertLevelPills button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  }));
  $('#alertForm').addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(e.currentTarget),title=(d.get('title')||'').toString().trim();
    if(!title){ui.riskMsg='请填写预警标题';renderRisk();return;}
    state.alerts.push({id:newId(),title,level:d.get('level')||'medium',detail:(d.get('detail')||'').toString().trim(),status:'open',createdAt:todayStr(),updatedAt:nextStamp()});
    ui.riskMsg='';persist();
  });
  $$('#mineRisk [data-alert-resolve]').forEach(b=>b.addEventListener('click',()=>{
    const a=state.alerts.find(x=>String(x.id)===String(b.dataset.alertResolve));if(!a)return;
    a.status=a.status==='open'?'resolved':'open';a.updatedAt=nextStamp();persist();
  }));
  $$('#mineRisk [data-alert-del]').forEach(b=>b.addEventListener('click',()=>{state.alerts=state.alerts.filter(x=>String(x.id)!==String(b.dataset.alertDel));persist();}));
  $('#secForm').addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(e.currentTarget),name=(d.get('name')||'').toString().trim();
    if(!name){ui.riskMsg='请填写账号名称';renderRisk();return;}
    state.security.push({id:newId(),name,category:d.get('category')||'其他',status:'safe',twoFactor:false,lastChecked:todayStr(),lastCheckedAt:todayStr(),note:'',updatedAt:nextStamp()});
    ui.riskMsg='';persist();
  });
  $$('#mineRisk [data-sec-del]').forEach(b=>b.addEventListener('click',()=>{state.security=state.security.filter(x=>String(x.id)!==String(b.dataset.secDel));persist();}));
  $$('#mineRisk [data-sec-check]').forEach(b=>b.addEventListener('click',()=>{
    const s=state.security.find(x=>String(x.id)===String(b.dataset.secCheck));if(!s)return;
    s.lastChecked=todayStr();s.lastCheckedAt=todayStr();s.updatedAt=nextStamp();persist();showToast('已标记检查');
  }));
  const rsc=$('#riskScoreCard');if(rsc){rsc.addEventListener('click',()=>openRiskBreakdown());rsc.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openRiskBreakdown();}});}
  $$('#mineRisk [data-sec-status]').forEach(b=>b.addEventListener('click',()=>{
    const [idv,st]=b.dataset.secStatus.split(':');
    const s=state.security.find(x=>String(x.id)===String(idv));if(!s)return;
    s.status=st;s.lastChecked=todayStr();s.lastCheckedAt=todayStr();s.updatedAt=nextStamp();persist();
  }));
  $$('#mineRisk [data-sec-2fa]').forEach(b=>b.addEventListener('click',()=>{
    // dataset key for data-sec-2fa is literally "sec-2fa" (the dash before
    // the digit is kept), so both dataset.sec2fa and dataset.sec2Fa are
    // undefined and the toggle was dead (M1). Read the attribute directly.
    const s=state.security.find(x=>String(x.id)===String(b.getAttribute('data-sec-2fa')));if(!s)return;
    s.twoFactor=!s.twoFactor;s.updatedAt=nextStamp();persist();
  }));
}
// Save a parsed quick entry straight away (no form confirmation), with the
// same balance linkage as the manual form. Returns the saved row, or 'dup'
// when the identical entry was just saved (double-tap guard).
let lastQuickSave=null;
// B-1: an alias like 支付宝 matches both 支付宝基金 (illiquid) and
// 支付宝余额 (liquid); the shared parser's category priority picks the
// fund. Unless the sentence explicitly names the fund/stock account,
// money in/out belongs in the liquid account sharing that alias.
function fixAccountChoice(parsed,sourceText){
  if(!parsed||parsed.type==='transfer'||!parsed.accountId)return parsed;
  const chosen=account(parsed.accountId);
  if(!chosen)return parsed;
  const isInvest=chosen.category==='基金'||chosen.category==='股票';
  if(!isInvest&&chosen.liquidity!=='illiquid')return parsed;
  const text=String(sourceText||'');
  if(text.includes(chosen.name)||(isInvest&&text.includes(chosen.category)))return parsed;
  const chosenAliases=new Set(accountAliases(chosen).map(x=>x.text));
  const candidates=state.assets.filter(a=>String(a.id)!==String(chosen.id)&&a.kind==='asset'&&a.liquidity!=='illiquid'&&a.category!=='基金'&&a.category!=='股票'
    &&(accountAliases(a).some(x=>chosenAliases.has(x.text))||(chosen.institution&&a.institution===chosen.institution)));
  if(!candidates.length)return parsed;
  candidates.sort((x,y)=>{
    const score=a=>(/余额|零钱|现金/.test(a.name)?0:1)+({现金:0,银行卡:1}[a.category]??2);
    return score(x)-score(y);
  });
  parsed.accountId=String(candidates[0].id);
  return parsed;
}
function normalizeRefund(parsed,sourceText){
  if(!parsed||parsed.type!=='income')return parsed;
  const text=String(sourceText||'');
  if(EXP_CATS.includes(parsed.category)){parsed.refund=1;return parsed;}
  if(/退款|退货|退回/.test(text)){
    const hit=EXP_CATS.find(c=>text.includes(c));
    if(hit){parsed.category=hit;parsed.refund=1;}
  }
  return parsed;
}
function saveParsedTx(parsed,opts){
  const now=Date.now();
  const key=[parsed.type,parsed.amountCents,parsed.date,parsed.note,parsed.accountId,parsed.toAccountId].join('|');
  if(!(opts&&opts.force)&&lastQuickSave&&lastQuickSave.key===key&&now-lastQuickSave.at<8000)return 'dup';
  const type=parsed.type;
  const a=account(parsed.accountId),b=parsed.toAccountId?account(parsed.toAccountId):null;
  const row={id:newId(),type,amountCents:parsed.amountCents,
    category:type==='transfer'?'内部转账':parsed.category,
    date:parsed.date,note:(parsed.note||'').toString().trim().slice(0,120),
    account:type==='transfer'?(a&&b?`${assetLabel(a,state.assets)} → ${assetLabel(b,state.assets)}`:''):(a?assetLabel(a,state.assets):''),
    accountId:parsed.accountId?String(parsed.accountId):'',
    toAccountId:parsed.toAccountId?String(parsed.toAccountId):'',seq:nextTxSeq(),
    refund:type==='income'&&(parsed.refund||EXP_CATS.includes(parsed.category))?1:0};
  state.transactions.push(row);applyTx(row,1);
  ui.txEditing=null;ui.txDraft=null;ui.txNotice='';
  persist();
  lastQuickSave={key,at:now};
  return row;
}
function quickReceiptText(row){
  const kind=isRefundTx(row)?'退款':row.type==='income'?'收入':row.type==='transfer'?'内部转账':'支出';
  const a=account(row.accountId);
  const accPart=a?`${assetLabel(a,state.assets)}（余额 ${yuan(a.amountCents)}）`:'未联动账户';
  const toPart=row.type==='transfer'&&account(row.toAccountId)?` → ${assetLabel(account(row.toAccountId),state.assets)}`:'';
  return `已记：${kind} ${yuan(row.amountCents)} · ${row.category} · ${accPart}${toPart} · ${row.date}${row.note?` · ${row.note}`:''}。记错了可在「交易」页点这条修改或删除。`;
}
// Fill the manual form with a parsed entry (used only when it cannot be
// auto-saved, e.g. a transfer missing one side). Same fill as before.
function fillTxForm(parsed){
  ui.txEditing=null;ui.txType=parsed.type;
  ui.txCategory=parsed.type==='transfer'?'内部转账':parsed.category;
  // Write the parsed values into the draft before switching tabs, so a
  // later form rebuild (e.g. a type-button press) keeps them (S6).
  ui.txDraft={type:parsed.type,amount:(parsed.amountCents/100).toFixed(2),date:parsed.date,note:parsed.note,
    category:parsed.type==='transfer'?'内部转账':parsed.category,assetId:parsed.accountId||'',toAccountId:parsed.toAccountId||''};
  setTab('add');
  const f=$('#txForm');if(!f)return;
  f.elements.type.value=parsed.type;
  f.elements.amount.value=(parsed.amountCents/100).toFixed(2);
  f.elements.date.value=parsed.date;
  if(parsed.type==='transfer'){
    f.elements.category.value='转账';
    f.elements.account.value=parsed.accountId;
    f.elements.toAccount.value=parsed.toAccountId||'';
  }else{
    f.elements.category.value=parsed.category;
    f.elements.accountSingle.value=parsed.accountId;
  }
  f.elements.note.value=parsed.note;
  syncTxForm();
  f.scrollIntoView({behavior:'smooth',block:'start'});
}
// ---- Offline screenshot OCR (Tesseract.js, runs fully on-device) ----
// Engine files are vendored under vendor/tesseract/ and loaded lazily on
// first use, so the first screenshot needs a network connection to fetch
// them; afterwards the browser cache serves them offline. Screenshots
// never leave the phone: recognition happens locally, nothing is uploaded.
let ocrWorkerPromise=null,ocrWarmed=false;
function loadTesseractScript(){
  if(window.Tesseract)return Promise.resolve();
  return new Promise((res,rej)=>{
    const s=document.createElement('script');
    s.src='vendor/tesseract/tesseract.min.js';
    s.onload=res;s.onerror=()=>rej(new Error('engine load failed'));
    document.head.appendChild(s);
  });
}
async function getOcrWorker(onStatus){
  if(!ocrWorkerPromise){
    ocrWorkerPromise=(async()=>{
      await loadTesseractScript();
      // Absolute URLs: inside the worker, relative paths resolve against
      // the worker script's own URL, so page-relative paths would break.
      const base=new URL('./',location.href).href;
      return window.Tesseract.createWorker('chi_sim',1,{
        workerPath:base+'vendor/tesseract/worker.min.js',
        corePath:base+'vendor/tesseract/tesseract-core.wasm.js',
        langPath:base+'vendor/tesseract/lang',
        gzip:true,
        logger:m=>{if(m.status&&onStatus)onStatus(m);},
      });
    })();
    ocrWorkerPromise.catch(()=>{ocrWorkerPromise=null;});
  }
  return ocrWorkerPromise;
}
function fileToOcrCanvas(file){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file);
    const img=new Image();
    img.onload=()=>{
      const scale=Math.min(1,1400/img.naturalWidth);
      const c=document.createElement('canvas');
      c.width=Math.max(1,Math.round(img.naturalWidth*scale));
      c.height=Math.max(1,Math.round(img.naturalHeight*scale));
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      URL.revokeObjectURL(url);res(c);
    };
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('image failed'));};
    img.src=url;
  });
}
// Parse OCR text from a payment/bill screenshot into a quick-parse result.
// OCR text is noisy (spaced-out characters, ¥ read as #, 花呗 read as 花吼),
// so matching works on space-stripped text with fuzzy account keywords.
function binarizeCanvas(src){
  // Bill-detail pages use a huge bold amount that Tesseract can skip entirely
  // on the colour original; a thresholded black-on-white copy recovers it
  // (verified on a real Alipay bill screenshot). Polarity flips for dark
  // screenshots so text stays black on white.
  const c=document.createElement('canvas');c.width=src.width;c.height=src.height;
  const ctx=c.getContext('2d');ctx.drawImage(src,0,0);
  const id=ctx.getImageData(0,0,c.width,c.height),d=id.data;
  const g=new Uint8Array(d.length/4);let sum=0;
  for(let i=0,j=0;i<d.length;i+=4,j++){const v=0.299*d[i]+0.587*d[i+1]+0.114*d[i+2];g[j]=v;sum+=v;}
  const darkBg=(sum/g.length)<128;
  for(let i=0,j=0;i<d.length;i+=4,j++){let v=g[j]<160?0:255;if(darkBg)v=255-v;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255;}
  ctx.putImageData(id,0,0);return c;
}
function parseOcrText(raw,assets){
  const norm=String(raw||'').replace(/手工[馏馋]/g,'手工馍');
  const lines=norm.split('\n').map(s=>s.trim()).filter(Boolean);
  const compact=norm.replace(/[　\s]+/g,'')
    .replace(/[０-９]/g,c=>String('０１２３４５６７８９'.indexOf(c)))
    .replace(/手工[馏馋]/g,'手工馍');
  let date=localISODate(0);
  const dm0=compact.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if(dm0)date=`${dm0[1]}-${String(+dm0[2]).padStart(2,'0')}-${String(+dm0[3]).padStart(2,'0')}`;
  const dm=!dm0&&compact.match(/(\d{4})年(\d{1,2})月(\d{1,2})[日号]?/);
  if(dm)date=`${dm[1]}-${String(+dm[2]).padStart(2,'0')}-${String(+dm[3]).padStart(2,'0')}`;
  else{const dm2=compact.match(/(\d{1,2})月(\d{1,2})[日号]/);if(dm2)date=`${new Date().getFullYear()}-${String(+dm2[1]).padStart(2,'0')}-${String(+dm2[2]).padStart(2,'0')}`;}
  let amount=null;
  // Prefer the amount next to 实付/合计/总计 (a 立减/优惠 line may carry
  // the first ¥ on the bill); otherwise the largest ¥ amount is the total.
  const kwAmt=compact.match(/(?:实付款|实付金额|实付|合计|总计|应付金额|应付|支付金额|付款金额|交易金额)[^0-9#¥￥]{0,8}[#¥￥]?\s*(-?[\d,]+(?:\.\d{1,2})?)/);
  if(kwAmt)amount=Math.abs(Number(kwAmt[1].replace(/,/g,'')));
  if(!(amount>0)){
    const syms=[...compact.matchAll(/[#¥￥]\s*(-?[\d,]+(?:\.\d{1,2})?)/g)].map(m=>Math.abs(Number(m[1].replace(/,/g,'')))).filter(n=>n>0);
    if(syms.length)amount=Math.max(...syms);
  }
  if(!(amount>0)){
    const stripped=compact.replace(/(\d{4})年(\d{1,2})月(\d{1,2})[日号]?/g,'').replace(/\d{4}[-/.]\d{1,2}[-/.]\d{1,2}/g,'').replace(/\d{1,2}:\d{2}(:\d{2})?/g,'');
    const decs=[...stripped.matchAll(/(\d+\.\d{1,2})/g)].map(m=>Number(m[1])).filter(n=>n>0);
    if(decs.length)amount=Math.max(...decs);
    if(!(amount>0)){
      // Integer amounts with no decimal point, e.g. 收款100元 on a receipt.
      const yuanInt=stripped.match(/(\d+)\s*(?:元|块)(?!\d)/);
      if(yuanInt)amount=Number(yuanInt[1]);
    }
  }
  if(!(amount>0))return {error:'截图里没认出金额，请换一张更清楚的截图再试。'};
  const grab=re=>{for(const ln of lines){const m=ln.replace(/\s+/g,'').match(re);if(m)return m[1];}return '';};
  const merchant=grab(/(?:收款方|收款人|商家|商户|对方|收款)[：:︰]?\s*(.+)/).replace(/^(全称|名称)/,'');
  const remarkRaw=grab(/(?:备注|附言|说明|摘要)[：:︰]?\s*(.+)/);
  const remark=/收钱码/.test(remarkRaw)?'':remarkRaw;
  // Bill-detail pages put the merchant name as a standalone title line under
  // the header (e.g. 山西手工馍）; prefer it as the note over generic text.
  const titleLine=lines.map(ln=>ln.replace(/\s+/g,'').replace(/手工[馏馋]/g,'手工馍')).find(ln=>ln.length>=2&&ln.length<=16&&!/账单|支付|交易|方式|说明|奖励|分类|标签|备注|管理|联系|查看|使用|计入|更多|全部|成功|时间|立减|实付|合计|总计|优惠|应付/.test(ln)&&/[\u4e00-\u9fa5]/.test(ln));
  const cleanNote=s=>String(s||'').replace(/[#¥￥\d.,，、*]/g,'').replace(/（个人）/g,'').replace(/[〉>]/g,'').trim().slice(0,40);
  const note=cleanNote(remark||titleLine||merchant);
  const isExpense=/支付成功|付款成功|已支付|支付方式|付款方式|交易成功|账单详情|账单分类|收钱码|支付时间|支出|扣款|消费/.test(compact);
  const isRefund=/退款成功|已退款|退款到账/.test(compact);
  const isReceiptVerb=/收款(?=\d)|收钱(?=\d)|收到款|收款到账/.test(compact);
  const isExpenseStrong=/支付成功|付款成功|已支付|支付方式|付款方式|支付时间|收钱码/.test(compact);
  const isIncome=isRefund||(isReceiptVerb&&!isExpenseStrong)||(!isExpense&&/到账|收到|入账|收款成功/.test(compact));
  const fuzzy=[[/花[呗贝吼]/,'花呗'],[/余额宝|余额室/,'余额宝'],[/微信|徽信/,'微信'],[/支付宝|支付室/,'支付宝'],[/储蓄卡/,'储蓄卡'],[/信用卡/,'信用卡'],[/现金/,'现金']];
  let acctWord='';
  for(const [re,word] of fuzzy){if(re.test(compact)){acctWord=word;break;}}
  let parsed;
  if(/转账|转入|转出|提现/.test(compact)){
    const mentions=findAccounts(compact,assets);
    if(mentions.length>=2){
      const names=mentions.slice(0,2).map(m=>m.asset.name.replace(/（.*?）/g,'').trim());
      parsed=parseQuickSentence(`转账${amount}元${names[0]}${names[1]}${note}`,assets);
    }
  }
  if(!parsed){
    const words=[isIncome?'收到':'',`${amount}元`,acctWord,note].filter(Boolean).join(' ');
    parsed=parseQuickSentence(words,assets);
  }
  if(!parsed||parsed.error||!(parsed.amountCents>0))return {error:'截图里没认出金额，请换一张更清楚的截图再试。'};
  const catRaw=grab(/账单分类[：:︰]?\s*(.+)/);
  const catHit=[[/餐饮|美食/,'餐饮'],[/交通|出行|打车|地铁|公交|高铁/,'交通'],[/购物|服饰|超市|日用|商场/,'购物'],[/房租|住房|租金/,'房租'],[/通讯|话费|宽带|网费|流量/,'通讯'],[/医疗|医药|医院|药房/,'医疗'],[/学习|教育|图书|课程/,'学习'],[/娱乐|电影|游戏/,'娱乐']].find(([re])=>re.test(catRaw));
  if(catHit&&parsed.type!=='transfer')parsed.category=catHit[1];
  parsed.date=date;
  parsed.note=(note||'截图识别').slice(0,120);
  if(parsed.type!=='transfer')parsed.type=isIncome?'income':'expense';
  if(isRefund)parsed.refund=1;
  parsed._srcText=compact;
  return parsed;
}
let ocrBusy=false;
async function processOcrFile(file){
  if(!file||ocrBusy)return;
  ocrBusy=true;
  const btn=$('#quickOcrBtn'),parseBtn=$('#quickParse'),result=$('#quickResult');
  const setBusy=b=>{if(btn)btn.disabled=b;if(parseBtn)parseBtn.disabled=b;};
  setBusy(true);
    try{
      result.textContent='正在识别截图…';result.classList.remove('err');
      const worker=await getOcrWorker(()=>{
        if(!ocrWarmed)result.textContent='首次加载离线识别引擎，稍等一下…';
      });
      const canvas=await fileToOcrCanvas(file);
      ocrWarmed=true;
      // OCR on this kind of screenshot is flaky pass-to-pass (the big bold
      // amount line sometimes vanishes entirely), so retry with different
      // segmentation modes and a binarized copy until a pass parses, then
      // fall back to parsing all passes joined. Pass 1 alone handles the
      // common payment-success screenshots; later passes only run when
      // the earlier ones found no amount.
      const recognizeWith=async(c,psm)=>{
        if(psm)await worker.setParameters({tessedit_pageseg_mode:psm});
        const {data:{text:t}}=await worker.recognize(c);
        return t;
      };
      const texts=[];
      let parsed=null;
      const passes=[
        ()=>recognizeWith(canvas,null),
        ()=>recognizeWith(canvas,'11'),
        ()=>recognizeWith(binarizeCanvas(canvas),'3'),
      ];
      for(let i=0;i<passes.length;i++){
        if(i>0)result.textContent=`第${i+1}遍识别…`;
        const t=await passes[i]();
        texts.push(t);
        const p=parseOcrText(t,state.assets);
        if(!p.error){parsed=p;break;}
      }
      if(!parsed)parsed=parseOcrText(texts.join('\n'),state.assets);
      try{await worker.setParameters({tessedit_pageseg_mode:'3'});}catch(e){}
      if(parsed.error){result.textContent=parsed.error;result.classList.add('err');return;}
      if(parsed.type==='transfer'&&(!parsed.accountId||!parsed.toAccountId||parsed.accountId===parsed.toAccountId)){
        fillTxForm(parsed);
        result.textContent='截图里转账信息不全，已填到下面表单里，补齐后点保存。';
        return;
      }
      normalizeRefund(parsed,parsed._srcText||'');fixAccountChoice(parsed,parsed._srcText||'');
      const saved=saveParsedTx(parsed);
      if(saved==='dup')showDupOverride(parsed,false);
      else if(saved)result.textContent=quickReceiptText(saved);
      else{result.textContent='没识别出来，请换一张更清楚的截图再试。';result.classList.add('err');}
    }catch(e){
      result.textContent='识别失败，首次使用需联网下载识别引擎，之后离线可用；请检查网络后重试。';result.classList.add('err');
    }finally{setBusy(false);ocrBusy=false;}
}
function bindOcr(){
  const btn=$('#quickOcrBtn'),fileEl=$('#quickOcrFile');
  if(!btn||!fileEl||btn.dataset.bound)return;
  btn.dataset.bound='1';
  btn.addEventListener('click',()=>fileEl.click());
  fileEl.addEventListener('change',async()=>{
    const file=fileEl.files&&fileEl.files[0];fileEl.value='';
    if(file)await processOcrFile(file);
  });
  // Paste a screenshot straight into the quick box: long-press the box and
  // tap 粘贴 with an image on the clipboard. Plain-text pastes keep their
  // normal behaviour; only image clipboard items go to OCR. Whether iOS
  // Safari delivers the image through the paste menu varies by version,
  // so the photo-picker button stays as the fallback.
  const input=$('#quickInput');
  if(input&&!input.dataset.pasteBound){
    input.dataset.pasteBound='1';
    input.addEventListener('paste',e=>{
      const items=e.clipboardData?[...e.clipboardData.items]:[];
      const img=items.find(it=>it.type&&it.type.startsWith('image/'));
      if(!img)return;
      e.preventDefault();
      const f=img.getAsFile();
      if(f)processOcrFile(f);
    });
  }
}
// ---- DeepSeek AI-assisted parsing (optional, opt-in) ----
// The API key is NEVER stored in the finance data, NEVER exported in a
// backup, and NEVER written into the code or the repo. It lives only in
// this browser under its own localStorage key, entered by the user in the
// risk tab. Sentences sent for AI parsing go to api.deepseek.com;
// everything else keeps working offline with the local rules.
const DS_KEY_STORAGE='finance-pwa-deepseek-key';
const DS_API_URL='https://api.deepseek.com/chat/completions';
function getDsKey(){try{return localStorage.getItem(DS_KEY_STORAGE)||'';}catch(e){return '';}}
function dsKeyConfigured(){return !!getDsKey();}
function aiAssistOn(){return state.settings.aiAssist!==false&&dsKeyConfigured();}
const DS_INCOME_WORDS=['收到','收款','收钱','收了','进账','回款','收入','工资','报销','退款','到账','入账','发工资'];
const DS_EXPENSE_WORDS=['付了','付款','支付','买','花了','支出','消费','交了','充值','缴费'];
const DS_TRANSFER_WORDS=['转账','转给','转到','转入','转出','互转'];
function stripAccountNames(text,assets){
  // Remove account/institution names (longest first) so a verb substring
  // inside a name — e.g. '支付' in '支付宝' — is not mistaken for a verb.
  let t=String(text||'').replace(/[　\s]+/g,'');
  // Include aliases （支付宝 for 支付宝基金）: the sentence usually uses
  // the short form, and its verb substring must not count either.
  const names=(assets||[]).flatMap(a=>[a.name,a.institution,...accountAliases(a).map(x=>x.text)]).filter(Boolean)
    .map(n=>String(n).replace(/[　\s()（）]+/g,'')).filter(Boolean)
    .sort((x,y)=>y.length-x.length);
  for(const n of names)t=t.split(n).join('');
  return t;
}
function sentenceHasDirectionSignal(text,assets){
  const t=stripAccountNames(text,assets);
  return [...DS_INCOME_WORDS,...DS_EXPENSE_WORDS,...DS_TRANSFER_WORDS].some(w=>t.includes(w));
}
function matchAccountByName(name,assets){
  if(!name)return '';
  const n=String(name).replace(/[　\s()（）]+/g,'');
  if(!n)return '';
  const labelled=assets.map(a=>({a,label:assetLabel(a,assets).replace(/[　\s()（）]+/g,'')}));
  let hit=labelled.find(x=>x.label===n);
  if(!hit){
    const hits=labelled.filter(x=>x.label.includes(n)||n.includes(x.label));
    hit=hits.find(x=>x.a.liquidity!=='illiquid'&&x.a.category!=='基金'&&x.a.category!=='股票')||hits[0];
  }
  if(!hit)hit=labelled.find(x=>x.a.name&&n.includes(String(x.a.name).replace(/[　\s]+/g,'')));
  return hit?String(hit.a.id):'';
}
function validateAiParsed(obj){
  if(!obj||typeof obj!=='object')return null;
  const type=obj.type;
  if(type!=='income'&&type!=='expense'&&type!=='transfer')return null;
  const amount=Number(obj.amountYuan);
  if(!isFinite(amount)||amount<=0||amount>10000000)return null;
  const cats=type==='income'?INC_CATS:EXP_CATS;
  const isRefund=type==='income'&&EXP_CATS.includes(obj.category);
  const category=(cats.includes(obj.category)||isRefund)?obj.category:(type==='income'?'其他收入':'其他支出');
  let date=String(obj.date||'');
  if(!validDateStr(date))date=localISODate(0);
  const accountId=matchAccountByName(obj.accountName,state.assets);
  const toAccountId=type==='transfer'?matchAccountByName(obj.toAccountName,state.assets):'';
  return {type,amountCents:Math.round(amount*100),date,category,
    note:String(obj.note||'').slice(0,16),accountId,toAccountId,refund:isRefund?1:0};
}
async function aiParseSentence(sentence){
  const key=getDsKey();if(!key)return null;
  const accounts=state.assets.map(a=>assetLabel(a,state.assets)).join('、')||'（无账户）';
  const sys=`你是一个记账助手。把用户的一句话解析成一笔账，只输出一个 JSON 对象，不要输出其他文字。字段：{"type":"income|expense|transfer","amountYuan":数字（元，没有金额填0）,"accountName":"账户名，必须从账户列表里选最接近的一个，选不出填空字符串","toAccountName":"仅转账时填，同样从账户列表里选，否则填空字符串","category":"分类","date":"YYYY-MM-DD","note":"2到16字的备注，取句子里的事项，不要带金额和账户名"}。今天是 ${localISODate(0)}，句子没说日期就用今天，昨天/前天/大前天按今天推算。账户列表：${accounts}。收入分类：${INC_CATS.join('、')}。支出分类：${EXP_CATS.join('、')}。判断规则：收款、收钱、进账、收到是收入；付款、支付、买、花了、充值是支出；转账、转给是转账；收款码付款、收钱码付款是支出，不是收入。`;
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),15000);
  try{
    const res=await fetch(DS_API_URL,{method:'POST',signal:ctrl.signal,
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({model:'deepseek-flash',temperature:0,max_tokens:300,response_format:{type:'json_object'},
        messages:[{role:'system',content:sys},{role:'user',content:sentence}]})});
    if(!res.ok)return null;
    const data=await res.json();
    const content=data&&data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content;
    if(!content)return null;
    let obj=null;try{obj=JSON.parse(content);}catch(e){return null;}
    return validateAiParsed(obj);
  }catch(e){return null;}
  finally{clearTimeout(timer);}
}
function showDupOverride(parsed,usedAI){
  const result=$('#quickResult');if(!result)return;
  result.classList.remove('err');
  result.textContent='刚才已记过一笔相同的，未重复记。';
  const btn=document.createElement('button');
  btn.type='button';btn.className='dup-btn';btn.textContent='这是另一笔，照样记';
  btn.addEventListener('click',()=>{
    const saved=saveParsedTx(parsed,{force:true});
    if(saved&&saved!=='dup'){const input=$('#quickInput');if(input)input.value='';result.textContent=quickReceiptText(saved)+(usedAI?'（AI 辅助识别）':'');}
  });
  result.appendChild(document.createTextNode(' '));
  result.appendChild(btn);
}
function bindQuickParse(){
  const input=$('#quickInput');if(!input)return;
  const run=async()=>{
    const result=$('#quickResult');
    // Thousand separators (1,000元) are a normal way to write big amounts;
    // strip commas between digits before parsing (outside the markers).
    let text=input.value.trim();
    text=text.replace(/(\d)[,，](?=\d)/g,'$1').replace(/(\d)[,，](?=\d)/g,'$1');
    if(!text){result.textContent='先写一句话，例如：花呗买烟17元';result.classList.add('err');return;}
    // 收款/收钱/收入/收了/进账/回款/收+数字 are income verbs that the
    // shared parser does not list; normalise them to 收到 before parsing.
    // Skipped when the sentence has an expense verb (付款/支付/买/花了…),
    // so e.g. 收款码付款 stays an expense. The parser itself lives
    // between the QUICK-PARSE markers and is never edited in place.
    const normalized=text.replace(/收款|收钱|收了|进账|回款|收入|收(?=\d)/g,'收到');
    // Judge the expense verb on the sentence with account names stripped:
    // '支付' inside '支付宝' is part of the account name, not a verb, so
    // '支付宝收款100' must still be normalised to an income sentence.
    const parseText=/(付了|付款|支付|买|花了|支出|消费)/.test(stripAccountNames(text,state.assets))?text:normalized;
    const ruleParsed=parseQuickSentence(parseText,state.assets);
    const ruleOk=ruleParsed&&!ruleParsed.error;
    // Rules first: when the sentence carries a clear direction word the
    // local parse is trusted and no network call is made. AI is only
    // consulted for sentences the rules cannot judge confidently; if the
    // AI call fails, the local result is used as before, never garbage.
    let parsed=ruleOk?ruleParsed:null,usedAI=false;
    // No amount anywhere in the sentence: AI cannot invent one, so fail
    // locally at once instead of waiting on a network call.
    const hasAmountHint=/\d/.test(text)||/[零一二三四五六七八九十百千万两]+\s*(元|块|角|毛)/.test(text);
    const uncertain=hasAmountHint&&(!ruleOk||!sentenceHasDirectionSignal(text,state.assets));
    if(uncertain&&aiAssistOn()){
      result.textContent='AI 识别中…';result.classList.remove('err');
      const parseBtn=$('#quickParse');if(parseBtn)parseBtn.disabled=true;
      const aiParsed=await aiParseSentence(text);
      if(parseBtn)parseBtn.disabled=false;
      if(aiParsed){parsed=aiParsed;usedAI=true;}
    }
    if(!parsed){result.textContent=ruleParsed&&ruleParsed.error?ruleParsed.error:'没识别出来，请换个说法再试一次。';result.classList.add('err');return;}
    if(parsed.type==='transfer'&&(!parsed.accountId||!parsed.toAccountId||parsed.accountId===parsed.toAccountId)){
      fillTxForm(parsed);
      result.textContent='转账信息不全，已填到下面表单里，补齐后点保存。'+(usedAI?'（AI 辅助识别）':'');result.classList.remove('err');
      return;
    }
    normalizeRefund(parsed,text);fixAccountChoice(parsed,text);
    const saved=saveParsedTx(parsed);
    if(saved==='dup'){showDupOverride(parsed,usedAI);return;}
    if(saved){input.value='';result.textContent=quickReceiptText(saved)+(usedAI?'（AI 辅助识别）':'');result.classList.remove('err');}
  };
  $('#quickParse').addEventListener('click',run);
  input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run();}});
  bindOcr();
}

// ---- v39 modals: budget / explanations / quick account / risk breakdown ----
function openBudgetModal(){
  const dlg=$('#budgetDialog');if(!dlg)return;
  const input=$('#budgetModalInput');
  const cur=Number(state.settings.monthlyBudgetCents)||0;
  if(input)input.value=cur?String(cur/100):'';
  const err=$('#budgetModalErr');if(err)err.classList.add('hidden');
  if(!dlg.open)dlg.showModal();
  if(input)setTimeout(()=>input.focus(),50);
}
function bindBudgetModal(){
  const dlg=$('#budgetDialog');if(!dlg||dlg.dataset.bound)return;dlg.dataset.bound='1';
  $('#budgetModalCancel').addEventListener('click',()=>dlg.close());
  $('#budgetModalSave').addEventListener('click',()=>{
    const v=parseFloat($('#budgetModalInput').value);
    const err=$('#budgetModalErr');
    if(!isFinite(v)||v<=0){err.textContent='请填写大于 0 的月度总预算（元）';err.classList.remove('hidden');return;}
    state.settings.monthlyBudgetCents=Math.round(v*100);
    if(ui.settingsDraft)ui.settingsDraft.budget=String(v);
    dlg.close();persist();showToast('月度总预算已设置');
  });
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
}
function openExplain(kind){
  const dlg=$('#explainDialog');if(!dlg)return;
  const title=$('#explainTitle'),body=$('#explainBody');
  if(kind==='netMode'){
    title.textContent='含不动 / 不含不动';
    body.innerHTML='「含不动」净资产 = 全部资产 − 全部负债，房产等不能直接花的也算进来，看的是总家底。<br><br>「不含不动」可用净资产 = 可用资产 − 全部负债，只看能直接花的钱还剩多少，日常更贴近手头宽裕程度。';
  }else{
    title.textContent='可用资产 / 不动资产';
    body.innerHTML='按添加账户时选的「归类」分，不按分类自动判断：<br><br>可用资产：归类选了「可用 · 能直接花」的资产账户，如现金、银行卡、余额宝等（基金/股票若选可用也算可用）。<br><br>不动资产：归类选了「不动 · 不能直接花」的资产账户，如房产。想改归类，点该账户编辑即可。<br><br>负债不算进可用/不动，单独从净资产里扣。';
  }
  if(!dlg.open)dlg.showModal();
}
function bindExplainDialog(){
  const dlg=$('#explainDialog');if(!dlg||dlg.dataset.bound)return;dlg.dataset.bound='1';
  $('#explainClose').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
}
function openQuickAccountModal(){
  const dlg=$('#quickAccountDialog');if(!dlg)return;
  const err=$('#qaErr');if(err)err.classList.add('hidden');
  if(!dlg.open)dlg.showModal();
  const name=$('#qaName');if(name)setTimeout(()=>name.focus(),50);
}
function bindQuickAccountModal(){
  const dlg=$('#quickAccountDialog');if(!dlg||dlg.dataset.bound)return;dlg.dataset.bound='1';
  $('#qaCancel').addEventListener('click',()=>dlg.close());
  $('#qaSave').addEventListener('click',()=>{
    const name=$('#qaName').value.trim();
    const amountRaw=$('#qaAmount').value;
    const err=$('#qaErr');
    if(!name){err.textContent='请填写账户名称';err.classList.remove('hidden');return;}
    if(amountRaw!==''&&(!isFinite(Number(amountRaw))||Number(amountRaw)<0)){err.textContent='初始余额请填 0 或正数';err.classList.remove('hidden');return;}
    const row={id:newId(),name,kind:'asset',category:$('#qaCategory').value,
      liquidity:$('#qaLiquidity').value==='illiquid'?'illiquid':'liquid',
      amountCents:Math.round((parseFloat(amountRaw)||0)*100),institution:'',note:'',updatedAt:nextStamp(),fundCode:'',lastNav:null,lastNavDate:''};
    state.assets.push(row);
    state.settings.lastAccountId=String(row.id);
    // Auto-select the new account in the 记一笔 form, keeping typed values.
    const td=ui.txDraft||{type:ui.txType};
    td.assetId=String(row.id);
    if(td.type==='transfer'&&!td.toAccountId&&state.assets.length>=2){
      const other=state.assets.find(a=>String(a.id)!==String(row.id));
      if(other)td.toAccountId=String(other.id);
    }
    ui.txDraft=td;
    dlg.close();
    try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}
    render();
    showToast('账户已添加，已自动选中');
  });
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
}
function openRiskBreakdown(){
  const dlg=$('#riskDialog');if(!dlg)return;
  const t=computeTotals(),risk=computeRisk(t),emg=emergencyState(t),b=risk.breakdown;
  const cold=isColdStart();
  const rows=[
    {label:'负债率',value:cold?'待录入数据':`${risk.debtRatio}%`,weight:'最多扣 25 分',deduct:b.debtDeduct,
     status:cold?'暂无数据':risk.debtRatio>50?'偏高':risk.debtRatio>30?'中等':risk.debtRatio>10?'略高':'健康',
     advice:'负债率 = 总负债 ÷ 总资产。>50% 扣 25，>30% 扣 15，>10% 扣 5。优先还高息负债。'},
    {label:'应急金覆盖',value:emg.valid?`${emg.coverageMonths} 个月`:'待录入数据',weight:'最多扣 20 分',deduct:b.emergencyDeduct,
     status:emg.valid?(emg.reached?'已达标':emg.coverageMonths<1?'不足 1 个月':emg.coverageMonths<3?'偏少':'接近目标'):'暂无支出数据',
     advice:`覆盖月数按近 3 个月平均月支出算；扣分按本月支出覆盖 ${risk.emergencyMonths} 个月算：<1 个月扣 20，<3 个月扣 10。目标 ${state.settings.emergencyMonths} 个月，先攒够 3 个月可用资产。`},
    {label:'资产集中度',value:cold?'待录入数据':`最大单项 ${risk.maxShare}%`,weight:'最多扣 15 分',deduct:b.concentrationDeduct,
     status:cold?'暂无数据':risk.maxShare>80?'过于集中':risk.maxShare>60?'偏集中':'分散尚可',
     advice:'单个资产占总资产 >80% 扣 15，>60% 扣 8。别把钱全压在一个账户/品种上。'},
    {label:'储蓄率（本月）',value:t.monthIncome>0?`${t.savingsRate}%`:'暂无收入记录',weight:'不计入评分',deduct:0,
     status:t.monthIncome>0?(t.savingsRate>=20?'很好':t.savingsRate>=10?'一般':'偏低'):'暂无数据',
     advice:'储蓄率只作参考、不扣分。目标 20% 以上：本月结余 ÷ 本月收入。'},
    {label:'账号安全与预警',value:`预警 ${risk.openAlerts} 条 · 危险 ${risk.dangerSecs} · 需关注 ${risk.warnSecs} · 未开双重验证 ${risk.no2fa}`,weight:'逐项扣分',deduct:b.securityDeduct,
     status:b.securityDeduct===0?'无扣分':'有扣分项',
     advice:'未处理预警每条扣 5，危险账号每个扣 10，需关注每个扣 4，未开双重验证每个扣 2。在下方清单里逐个处理。'},
  ];
  $('#riskDialogBody').innerHTML=`
    <p class="muted-text">${cold?'暂无评分 · 待录入数据。先添加账户、记几笔账再看评分。下面是评分规则：基础 100 分，逐项扣分，最低 5 分。':`当前 <b>${risk.score} 分 · ${risk.level}</b>。基础 100 分，逐项扣分，最低 5 分；80+ 稳健，60+ 需留意，40+ 偏高风险。`}</p>
    ${rows.map(r=>`<div class="breakdown-row">
      <div class="row-between"><b>${r.label}</b><span class="${r.deduct>0?'warn-text':'ok-text'}">${r.deduct>0?`−${r.deduct} 分`:'不扣分'}</span></div>
      <p class="muted-text">${esc(r.value)} · ${r.weight} · ${r.status}</p>
      <p class="dim" style="font-size:12px">${r.advice}</p>
    </div>`).join('')}`;
  if(!dlg.open)dlg.showModal();
}
function bindRiskDialog(){
  const dlg=$('#riskDialog');if(!dlg||dlg.dataset.bound)return;dlg.dataset.bound='1';
  $('#riskDialogClose').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
}

// ---- Toast, confirm dialog, offline + SW update notices ----
let toastTimer=null;
function showToast(msg){
  const el=$('#toast');if(!el)return;
  el.textContent=msg;el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),2200);
}
let confirmResolve=null;
function showConfirm({title,body,confirmText='确定'}){
  const dlg=$('#confirmDialog');
  if(!dlg||typeof dlg.showModal!=='function')return Promise.resolve(confirm(`${title}\n${body||''}`));
  $('#confirmTitle').textContent=title;
  $('#confirmBody').textContent=body||'';
  $('#confirmOk').textContent=confirmText;
  return new Promise(res=>{confirmResolve=res;dlg.showModal();});
}
function bindConfirmDialog(){
  const dlg=$('#confirmDialog');if(!dlg)return;
  const done=v=>{if(dlg.open)dlg.close();if(confirmResolve){confirmResolve(v);confirmResolve=null;}};
  $('#confirmOk').addEventListener('click',()=>done(true));
  $('#confirmCancel').addEventListener('click',()=>done(false));
  dlg.addEventListener('cancel',()=>done(false));
  dlg.addEventListener('click',e=>{if(e.target===dlg)done(false);});
}
window.addEventListener('offline',()=>showToast('已离线，记账照常可用，数据存在本机'));
window.addEventListener('online',()=>showToast('网络已恢复'));
function render(){
  renderHero();renderTabs();
  // One-sentence entry lives on 首页 and 记一笔; other tabs start with
  // their own content.
  const qb=$('#quickBar');if(qb)qb.style.display=(ui.tab==='home'||ui.tab==='add')?'':'none';
  renderHome();renderTx();renderAdd();renderStats();renderMine();
}
// Privacy veil: cover the screen with a blank layer the moment the app
// goes to the background, so the iOS app-switcher snapshot shows blank
// instead of balances and transactions. Uncovered the moment the app is
// foreground again. This is a timing trick, not a platform guarantee:
// iOS may occasionally snapshot before the veil is applied.
function setVeil(on){const v=$('#privacyVeil');if(!v)return;v.classList.toggle('on',!!on);void v.offsetWidth;/* force layout flush so the blank frame is committed before iOS snapshots */}
document.addEventListener('visibilitychange',()=>setVeil(document.hidden));
window.addEventListener('pagehide',()=>setVeil(true));
window.addEventListener('pageshow',()=>setVeil(false));
window.addEventListener('blur',()=>setVeil(true));
window.addEventListener('focus',()=>setVeil(false));
if(document.hidden)setVeil(true);
function downloadBlob(blob,filename){
  const url=URL.createObjectURL(blob);const a=document.createElement('a');
  a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function markExported(){
  state.settings.lastExportAt=new Date().toISOString();
  try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}
}
function backupMsg(text){
  const m=$('#backupMessage');if(m)m.textContent=text;
  const m2=$('#mineBackupMsg');if(m2)m2.textContent=text;
}
function exportBackup(){
  downloadBlob(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),'finance-pwa-backup.json');
  markExported();
  backupMsg('明文备份已导出。文件含全部账目，请妥善保管。');
  showToast('备份文件已导出');
  render();
}
// Optional password-encrypted backup: PBKDF2-SHA256 -> AES-GCM-256 via
// WebCrypto. The password never leaves the device and is not stored;
// forgetting it makes the file unrecoverable (stated in the UI).
const b64encode=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const b64decode=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0));
async function deriveBackupKey(password,salt,iterations){
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function exportEncryptedBackup(){
  const pwEl=$('#backupPassword');
  const password=pwEl?pwEl.value:'';
  if(!password||password.length<6){backupMsg('请先在上面填写至少 6 位的加密口令。');showToast('请填写至少 6 位加密口令');return;}
  try{
    const salt=crypto.getRandomValues(new Uint8Array(16));
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const iterations=150000;
    const key=await deriveBackupKey(password,salt,iterations);
    const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(state)));
    const payload={format:'finance-pwa-encrypted-backup',version:1,kdf:'PBKDF2-SHA256',iterations,salt:b64encode(salt),iv:b64encode(iv),data:b64encode(cipher)};
    downloadBlob(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),'finance-pwa-backup-encrypted.json');
    markExported();
    if(pwEl)pwEl.value='';
    backupMsg('加密备份已导出。口令忘记将无法恢复，请记牢。');
    showToast('加密备份已导出');
    render();
  }catch(e){backupMsg('加密导出失败，请重试。');}
}
async function decryptBackup(payload,password){
  const key=await deriveBackupKey(password,b64decode(payload.salt),Number(payload.iterations)||150000);
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64decode(payload.iv)},key,b64decode(payload.data));
  return JSON.parse(new TextDecoder().decode(plain));
}
function applyImport(v){
  // 覆盖导入: previous behaviour — imported state replaces current state.
  if(!v||!Array.isArray(v.assets)||!Array.isArray(v.transactions))throw new Error('bad format');
  const report={};
  const next=normalizeState(v,report);
  state=next;
  ui.flowMonth=state.settings.selectedMonth||monthNow();
  ui.settingsInit=false;ui.settingsDraft=null;ui.txEditing=null;ui.assetEditing=null;
  persist();
  const skipped=(report.skippedTx||0)+(report.skippedAssets||0);
  const msg=`备份已导入（覆盖）：${state.transactions.length} 笔流水、${state.assets.length} 个账户${skipped?`，跳过 ${skipped} 条异常记录`:''}。`;
  backupMsg(msg);showToast('备份已导入');
}
// 合并导入 semantics:
// - Assets dedupe by id. Id collision -> keep the EXISTING asset as-is
//   (imported balance/name ignored); imported transactions referencing
//   that id link to the existing asset.
// - New assets are imported with their stored balance, and transactions
//   referencing a NEW asset are NOT re-applied to it (its stored balance
//   already includes them) — no double counting.
// - Transactions dedupe by id: an id already present is skipped entirely
//   (no balance change). A merged-in NEW transaction applies its linkage
//   exactly once, per side: only sides pointing at pre-existing assets
//   move money; sides pointing at newly imported assets do not.
// - Budgets/recurring/security/alerts dedupe by id (budgets also by
//   category, existing wins). Settings keep current values.
function mergeImport(v){
  if(!v||!Array.isArray(v.assets)||!Array.isArray(v.transactions))throw new Error('bad format');
  const report={};
  const imported=normalizeState(v,report);
  const existingAssetIds=new Set(state.assets.map(a=>String(a.id)));
  const newAssets=imported.assets.filter(a=>!existingAssetIds.has(String(a.id)));
  const newAssetIds=new Set(newAssets.map(a=>String(a.id)));
  for(const a of newAssets)state.assets.push(a);
  const existingTxIds=new Set(state.transactions.map(t=>String(t.id)));
  let addedTx=0,skippedTx=0;
  for(const tx of imported.transactions){
    if(existingTxIds.has(String(tx.id))){skippedTx++;continue;}
    existingTxIds.add(String(tx.id));
    state.transactions.push(tx);addedTx++;
    const main=account(tx.accountId);
    if(main&&existingAssetIds.has(String(tx.accountId)))main.amountCents+=effectOn(main,tx,'main');
    if(tx.type==='transfer'){
      const dest=account(tx.toAccountId);
      if(dest&&existingAssetIds.has(String(tx.toAccountId)))dest.amountCents+=effectOn(dest,tx,'dest');
    }
    void newAssetIds;
  }
  const mergeById=(cur,inc)=>{const ids=new Set(cur.map(x=>String(x.id)));for(const x of inc)if(!ids.has(String(x.id)))cur.push(x);};
  const budgetCats=new Set(state.budgets.map(b=>b.category));
  const budgetIds=new Set(state.budgets.map(b=>String(b.id)));
  for(const b of imported.budgets)if(!budgetIds.has(String(b.id))&&!budgetCats.has(b.category))state.budgets.push(b);
  mergeById(state.recurring,imported.recurring);
  mergeById(state.security,imported.security);
  mergeById(state.alerts,imported.alerts);
  ui.settingsInit=false;ui.settingsDraft=null;ui.txEditing=null;ui.assetEditing=null;
  persist();
  const msg=`备份已合并：新增 ${newAssets.length} 个账户、${addedTx} 笔流水，跳过已存在的 ${skippedTx} 笔。现有共 ${state.assets.length} 个账户、${state.transactions.length} 笔流水。`;
  backupMsg(msg);showToast('备份已合并导入');
  return {addedAssets:newAssets.length,addedTx,skippedTx};
}
let pendingImport=null;
function showImportPreview(v){
  if(!v||!Array.isArray(v.assets)||!Array.isArray(v.transactions))throw new Error('bad format');
  pendingImport=v;
  const date=(v.settings&&v.settings.lastExportAt)?String(v.settings.lastExportAt).slice(0,10):'';
  $('#importPreviewBody').innerHTML=`
    <p class="muted-text">备份日期：${date?esc(date):'未知（备份里没有导出时间）'}</p>
    <p class="muted-text">账户 ${v.assets.length} 个 · 流水 ${v.transactions.length} 笔${Array.isArray(v.recurring)&&v.recurring.length?` · 周期账单 ${v.recurring.length} 条`:''}${Array.isArray(v.security)&&v.security.length?` · 账号安全 ${v.security.length} 条`:''}</p>
    <p class="muted-text">当前数据：账户 ${state.assets.length} 个 · 流水 ${state.transactions.length} 笔。</p>
    <p class="dim" style="font-size:12px">覆盖：用备份替换当前全部数据。合并：保留当前数据，只补进备份里没有的账户和流水（按 id 去重，余额不重复计算）。</p>`;
  const dlg=$('#importPreviewDialog');
  if(dlg&&!dlg.open)dlg.showModal();
}
function bindImportPreview(){
  const dlg=$('#importPreviewDialog');if(!dlg||dlg.dataset.bound)return;dlg.dataset.bound='1';
  const finish=mode=>{
    const v=pendingImport;pendingImport=null;
    if(dlg.open)dlg.close();
    const bd=$('#backupDialog');if(bd&&bd.open)bd.close();
    if(!v||!mode)return;
    try{ if(mode==='merge')mergeImport(v); else applyImport(v); }
    catch(e){backupMsg('无法导入：文件格式不正确，当前数据未受影响。');}
  };
  $('#importOverwriteBtn').addEventListener('click',()=>finish('overwrite'));
  $('#importMergeBtn').addEventListener('click',()=>finish('merge'));
  $('#importPreviewCancel').addEventListener('click',()=>finish(null));
  dlg.addEventListener('click',e=>{if(e.target===dlg)finish(null);});
}
$('#exportButton').addEventListener('click',exportBackup);
let pendingEncrypted=null;
$('#importFile').addEventListener('change',async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
    const v=JSON.parse(await file.text());
    if(v&&v.format==='finance-pwa-encrypted-backup'){
      pendingEncrypted=v;
      const row=$('#importPasswordRow');if(row)row.classList.remove('hidden');
      backupMsg('这是加密备份，请输入导出时设置的口令再点「确认导入」。');
      return;
    }
    showImportPreview(v);
  }catch(err){backupMsg('无法导入：文件格式不正确。');}
  finally{e.target.value='';}
});
const importConfirmBtn=$('#importConfirmBtn');
if(importConfirmBtn)importConfirmBtn.addEventListener('click',async()=>{
  if(!pendingEncrypted)return;
  const pwEl=$('#importPassword');
  const password=pwEl?pwEl.value:'';
  if(!password){backupMsg('请输入加密备份的口令。');return;}
  try{
    const v=await decryptBackup(pendingEncrypted,password);
    pendingEncrypted=null;
    showImportPreview(v);
    if(pwEl)pwEl.value='';
    const row=$('#importPasswordRow');if(row)row.classList.add('hidden');
  }catch(err){backupMsg('口令不对或文件已损坏，未导入，当前数据未受影响。');}
});
let swWaitingWorker=null,swReloading=false;
function showUpdateToast(worker){
  if(worker)swWaitingWorker=worker;
  try{if(sessionStorage.getItem('finance-pwa-update-dismissed')==='1')return;}catch(e){}
  const el=$('#updateToast');if(el)el.classList.add('show');
}
function bindUpdateToast(){
  const el=$('#updateToast');if(!el||el.dataset.bound)return;el.dataset.bound='1';
  $('#updateToastRefresh').addEventListener('click',()=>{
    if(swWaitingWorker){swReloading=true;swWaitingWorker.postMessage({type:'SKIP_WAITING'});}
    else location.reload();
  });
  $('#updateToastDismiss').addEventListener('click',()=>{
    el.classList.remove('show');
    try{sessionStorage.setItem('finance-pwa-update-dismissed','1');}catch(e){}
  });
}
// Test/simulation hook: lets headless checks drive the waiting-toast UI
// without a real second deploy.
window.__showUpdatePrompt=()=>showUpdateToast(null);
if('serviceWorker'in navigator&&location.protocol!=='file:'){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
      // Toast only when a new worker is actually waiting (never on first
      // install, when there is no controller and nothing is waiting).
      if(reg.waiting&&navigator.serviceWorker.controller)showUpdateToast(reg.waiting);
      reg.addEventListener('updatefound',()=>{
        const nw=reg.installing;if(!nw)return;
        nw.addEventListener('statechange',()=>{
          if(nw.state==='installed'&&navigator.serviceWorker.controller)showUpdateToast(nw);
        });
      });
      reg.update().catch(()=>{});
      document.addEventListener('visibilitychange',()=>{
        if(document.visibilityState==='visible')reg.update().catch(()=>{});
      });
    }).catch(()=>{});
  });
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(swReloading)location.reload();
  });
}
bindQuickParse();
bindConfirmDialog();
bindBudgetModal();
bindExplainDialog();
bindQuickAccountModal();
bindRiskDialog();
bindImportPreview();
bindUpdateToast();
// Month rollover: if the viewed month was "current" when last seen and the
// calendar has since moved on (e.g. Dec -> Jan), advance to the new month.
// A month the user deliberately navigated to in the past stays put.
let lastSeenDay=todayStr();
function rollMonthIfNeeded(){
  const cur=monthNow(),seen=state.settings.lastSeenMonth||'';
  if(seen&&seen<cur&&ui.flowMonth===seen){ui.flowMonth=cur;state.settings.selectedMonth=cur;}
  else if(!seen&&ui.flowMonth===monthShift(cur,-1)){ui.flowMonth=cur;state.settings.selectedMonth=cur;}
  if(seen!==cur){state.settings.lastSeenMonth=cur;try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}}
}
rollMonthIfNeeded();
// iOS standalone quirk: after the keyboard opens/closes, position:fixed
// bottom bars can end up below the visible viewport. Compensate with
// visualViewport so the tab bar always sits at the visible bottom.
if(window.visualViewport){
  const vv=window.visualViewport,navEl=$('#tabNav');
  const fixNav=()=>{if(!navEl)return;const gap=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);navEl.style.bottom=(gap>2?gap:0)+'px';};
  vv.addEventListener('resize',fixNav);vv.addEventListener('scroll',fixNav);fixNav();
}
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState!=='visible')return;
  const dayChanged=todayStr()!==lastSeenDay;lastSeenDay=todayStr();
  rollMonthIfNeeded();
  if(dayChanged)render();
});
render();
