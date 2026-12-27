const root=document.documentElement;
const deviceTheme=window.matchMedia('(prefers-color-scheme: dark)');
const compact=window.matchMedia('(max-width: 720px)');
let preference;
try {preference=localStorage.getItem('testswap.theme');} catch {}
function paintTheme() {
  const dark=preference?preference==='dark':deviceTheme.matches;
  root.dataset.theme=dark?'dark':'light';
  document.querySelector('meta[name="theme-color"]').content=dark?'#111323':'#f7f8fc';
  el('theme').setAttribute('aria-pressed',String(dark));
}
el('theme').onclick=()=>{
  preference=root.dataset.theme==='dark'?'light':'dark';
  try {localStorage.setItem('testswap.theme',preference);} catch {}
  paintTheme();
};
deviceTheme.addEventListener?.('change',paintTheme);
paintTheme();

const views={browse:'discovery',mine:'mine',tests:'tests-screen',inbox:'inbox',contact:'contact-screen',editor:'editor'};
const navigation=[
  ['browse','Catalog','<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'],
  ['mine','My apps','<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'],
  ['tests','My tests','<path d="M8 5H5v16h14V5h-3"/><rect x="8" y="3" width="8" height="4" rx="1"/><path d="m9 14 2 2 4-5"/>'],
  ['inbox','Invitations','<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m3 6 9 7 9-7"/>']
];
const params=new URLSearchParams(location.search);
let reviewTarget=proofTarget();
let invite=validAppId(params.get('app'))?params.get('app'):null;
const returnKey='testswap.return';
if (params.get('welcome')==='1') {
  try {
    const saved=JSON.parse(sessionStorage.getItem(returnKey));
    sessionStorage.removeItem(returnKey);
    if (saved && saved.expires>Date.now()) {
      if (validAppId(saved.review)) reviewTarget=saved.review;
      if (validAppId(saved.card)) invite=saved.card;
      if ([7,14,15,20].includes(saved.days)) limit=saved.days;
    }
  } catch { /* Storage may be disabled. Sign-in still works. */ }
}
function rememberPlan() {
  try {sessionStorage.setItem(returnKey,JSON.stringify({days:limit,card:invite,review:proofTarget(),expires:Date.now()+30*60000}));}
  catch { /* Optional state only. */ }
}
el('enter').onclick=el('guide-start').onclick=rememberPlan;
const navButtons=new Map();
for(const [key,label,path] of navigation) {
  const node=add(el('nav'),'button','');
  node.innerHTML=icon(path);
  add(node,'span',tr(label));
  navButtons.set(key,node);
  node.onclick=()=>{
    if (key==='inbox') return openInbox(incomingCount()?'incoming':inboxMode);
    showScreen(key);
  };
}
navButtons.set('contact',el('profile'));
el('profile').onclick=()=>showScreen('contact');
const count=add(navButtons.get('inbox'),'b','');
const incomingCount=()=>liveRequests.filter(r=>r.recipient===me?.id && r.status==='pending').length;
let readUpdates=new Set(), version=null, dirty=false, draftDay=new Map();
const readKey=()=> 'testswap.read-updates.'+me.id;
const draftKey=()=> 'testswap.drafts.'+me.id;
function loadLocalActivity() {
  readUpdates=new Set();
  try {readUpdates=new Set(JSON.parse(localStorage.getItem(readKey())) || []);} catch {}
  try {
    for(const [k,v] of JSON.parse(sessionStorage.getItem(draftKey())||'[]')) {
      if(typeof k==='string' && typeof v==='string' && v.length<=1500) drafts.set(k,v);
    }
  } catch {}
}
function persistDrafts() {
  try { if(me) sessionStorage.setItem(draftKey(),JSON.stringify([...drafts].slice(-30))); } catch {}
}
const unreadUpdates=()=>me?partnerUpdates(liveRequests,liveTests,me.id).filter(e=>!readUpdates.has(e.id)):[];
function markUpdateRead(id) {
  readUpdates.add(id);
  try {localStorage.setItem(readKey(),JSON.stringify([...readUpdates].slice(-250)));} catch {}
  renderBadge();
  renderUpdates();
}
function renderBadge() {
  const reviews=liveTests.filter(proofDue).length;
  const testsButton=navButtons.get('tests');
  let badge=testsButton.querySelector('b');
  if(!badge)badge=add(testsButton,'b','');
  badge.hidden=!reviews;badge.textContent=reviews||'';
  const total=incomingCount()+unreadUpdates().length;
  if(count.textContent!==String(total)) count.textContent=String(total);
  count.hidden=!total;
}

function translateUI() {
  translatePage();
  translateGrowth();
  syncFast();
  syncBenefits();
  drawWallet();
  for(const node of document.querySelectorAll('[data-testing-help]'))node.textContent=publicTestingHelp[lang][node.dataset.testingHelp];
  el('testing-help-start').href='/auth/prometei?start=1&lang='+lang+'&next=browse';
  document.title=publicHero[lang].title;
  document.querySelector('meta[name="description"]').content=publicHero[lang].description;
  const canonical=document.querySelector('link[rel="canonical"]');
  canonical.href=document.querySelector('link[hreflang="'+lang+'"]').href;
  document.querySelector('meta[property="og:url"]').content=canonical.href;
  document.querySelector('meta[property="og:title"]').content=publicHero[lang].title;
  document.querySelector('meta[property="og:description"]').content=publicHero[lang].description;
  for (const [key,label] of navigation) navButtons.get(key).querySelector('span').textContent=tr(label);
  el('home').href='/pilot?lang='+lang;
  el('official').href='https://prometei-web-2.onrender.com/'+(lang==='en'?'':lang+'/')+'testswap/';
  el('guide-start').href=el('enter').href='/auth/prometei?start=1&lang='+lang+'&next=browse';
  adaptHeadings();
  updatePlan();
}
function adaptHeadings() {
  const small=compact.matches;
  el('catalog-heading').textContent=tr(small?'Catalog':'App catalog');
  const banner=publicHero[lang];
  const invitation=Boolean(invite&&!me);
  el('hero-badge').textContent=banner.badge;
  el('headline').textContent=invitation?tr('You’re invited to test'):banner.headline;
  el('lead').textContent=invitation?tr('Sign in to see the app and decide whether to test it.'):localText('Swap tests or volunteer without an app.','Обменяйтесь тестами или помогите без своего приложения.','Intercambia pruebas o participa sin tener una app.');
  el('hero-requirement').hidden=invitation;
  el('hero-question').textContent=banner.requirement;
  el('hero-rule').textContent=banner.rule;
  el('hero-source').textContent=banner.source;
}
compact.addEventListener?.('change',adaptHeadings);
el('language').onchange=()=>{
  lang=el('language').value;
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);
  history.replaceState(null,'',url);
  translateUI();
  if (me) renderView();
};
function renderView() {
  if (!me) return;
  renderBadge();
  switch(currentView) {
    case 'browse':el('today-overview').replaceChildren();planToday(el('today-overview'));renderFocus();renderCatalog();break;
    case 'mine':renderMine();break;
    case 'editor':
      el('editor-title').textContent=tr(editing?'Edit app':'Add app');
      el('publish-submit').textContent=tr(editing?'Save changes':'Publish');
      break;
    case 'inbox':renderInbox();break;
    case 'tests':renderTests();break;
    case 'contact':renderProfile();break;
  }
}
function showScreen(key,push=true) {
  if (!me) return;
  closeModal();
  const help=key==='how';
  if (help) key='contact';
  if (!Object.hasOwn(views,key) || (key==='editor' && !push)) key='browse';
  const before=currentView;
  currentView=key;
  for(const [view,id] of Object.entries(views)) el(id).hidden=view!==key;
  for(const [view,b] of navButtons) {
    if (view===(key==='editor'?'mine':key)) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  }
  const url=new URL(location.href);
  if (push) url.hash='';
  url.searchParams.delete('welcome');
  url.searchParams.delete('app');
  url.searchParams.set('screen',key==='editor'?'mine':key);
  if (push && before!==key && before!=='editor' && key!=='editor') history.pushState(null,'',url);
  else history.replaceState(null,'',url);
  renderView();
  if (help) el('help').open=true;
  if(location.hash==='#support') el('support').scrollIntoView();
  else if (help) el('help').scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('popstate',()=>{
  if (location.hash==='#support') return;
  const view=new URLSearchParams(location.search).get('screen');
  if(view!==currentView) showScreen(view,false);
});

function memberMode(enabled) {
  document.body.classList.toggle('member',enabled);
  el('discovery').classList.toggle('guest',!enabled);
  el('market').hidden=el('nav').hidden=el('profile').hidden=!enabled;
  el('guest').hidden=el('guest-actions').hidden=el('signin-hint').hidden=enabled;
  el('loading').hidden=el('retry').hidden=true;
  translateUI();
}
function showSignIn() {
  generation++;
  document.querySelector('dialog.photo-dialog')?.close();
  closeModal();
  if(me)try {sessionStorage.removeItem(draftKey());} catch {}
  me=null;
  version=null;dirty=false;readUpdates.clear();draftDay.clear();
  cachedApps=[];myApps=[];liveTests=[];liveRequests=[];
  editing=null;
  drafts.clear();matches.clear();
  for (const id of ['tests','requests','my-apps','archived','own-preview','apps','today-overview','focus-list','session-id','details','inbox-updates']) el(id).replaceChildren();
  form.reset();
  el('contact').reset();
  el('session-panel').open=false;
  for(const key of Object.keys(views)) el(views[key]).hidden=key!=='browse';
  if (document.body.className.includes('member')) resetFilters();
  memberMode(false);
  loadGuestCatalog();
  if(location.hash==='#support') el('support').scrollIntoView();
  status('');
}
async function refresh(redraw=true) {
  const serial=++generation;
  const {user,apps,requests,own,tests}=await api('/api/workspace'+(invite?'?app='+encodeURIComponent(invite):''));
  if (serial!==generation) return false;
  if (me && user.id!==me.id) {
    showSignIn();
    location.reload();
    return false;
  }
  me=user;
  cachedApps=apps;myApps=own;liveTests=tests;liveRequests=requests;
  matches.clear();
  for (const r of requests) {
    if (r.status!=='pending' && !exchangeOpen(r,tests)) continue;
    const id=r.sender===me.id?r.target_app:r.own_app;
    if (id && !matches.has(id)) matches.set(id,r);
  }
  if (redraw) renderView();
  return true;
}
for (const b of document.querySelectorAll('.refresh,#catalog-refresh')) b.onclick=action(b,()=>refresh());

let checking=false;
async function checkSession(force=false) {
  if (!me || checking || signingOut || document.hidden) return;
  checking=true;
  const serial=generation;
  try {
    const result=await api('/api/workspace/version');
    if (!me || serial!==generation) return;
    if (force || result.version!==version) {
      if (!await refresh(false) || !me) return;
      version=result.version;
      dirty=true;
      renderBadge();
    }
    if (!dirty || document.querySelector('#tests-screen:not([hidden]) .proof :is(details[open],img:not([hidden]),input:checked),dialog.photo-dialog') || modal.open || currentView==='editor' || currentView==='contact' ||
        document.activeElement?.matches('textarea,input,select')) return;
    dirty=false;
    if (currentView==='browse') updatePlan();
    renderView();
  } catch(e) {if(e.status===401 && serial===generation) showSignIn();}
  finally {checking=false;}
}
window.addEventListener('focus',()=>checkSession(true));
window.addEventListener('pageshow',e=>{if(e.persisted) checkSession(true);});
document.addEventListener('visibilitychange',()=>{if(!document.hidden) checkSession(true);});
setInterval(()=>checkSession(),3000);

async function start() {
  el('retry').hidden=true;
  el('loading').textContent=tr('Checking your session…');
  try {
    if(!await refresh(false))return;
    loadLocalActivity();
    memberMode(true);
    clearGuestCatalog();
    renderProfile(true);
    const requested=params.get('screen');
    inboxMode=incomingCount()?'incoming':liveRequests.some(r=>r.status==='pending')?'outgoing':
      liveRequests.some(r=>exchangeOpen(r,liveTests))?'accepted':unreadUpdates().length?'history':'incoming';
    showScreen(invite?'browse':requested,false);
    if(!invite&&reviewTarget){followReviewLink(reviewTarget);reviewTarget=null;}
    if (invite) {
      const own=activeMine().find(a=>a.id===invite);
      const app=own || cachedApps.find(a=>a.id===invite);
      if (app) openApp(app,!!own);
      else status('This app is no longer available.');
      invite=null;
    }
  } catch (e) {
    if (e.status===401) return showSignIn();
    me=null;
    el('loading').textContent=tr('No connection. Try again.');
    el('loading').hidden=el('retry').hidden=false;
    console.error('Could not load TestSwap',e);
  }
}
el('retry').onclick=start;
if (document.body.dataset.guest==='true') showSignIn();
else {translateUI();start();}
