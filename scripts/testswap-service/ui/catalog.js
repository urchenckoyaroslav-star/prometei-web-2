const storeIcons={games:'<rect x="3" y="7" width="18" height="11" rx="5"/><path d="M7 10v5m-2.5-2.5h5m6-1h.1m3 3h.1"/>',tools:'<path d="M14 6a5 5 0 0 0-6 6L3 17l4 4 5-5a5 5 0 0 0 6-6l-3 3-3-3 2-4Z"/>',communication:'<path d="M20 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 14-4Z"/><path d="M9 10h6m-6 3h4"/>',education:'<path d="m3 9 9-5 9 5-9 5-9-5Zm4 3v5l5 3 5-3v-5"/>',other:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'};


// Static artwork only. Names, descriptions and other app data are always inserted with textContent.
const illustrations = {
  night: '<rect width="56" height="56" fill="#5d4ba8"/><circle cx="39" cy="17" r="11" fill="#ffda77"/><circle cx="44" cy="12" r="10" fill="#5d4ba8"/><path fill="#fff" d="m10 8 1 4 4 1-4 1-1 4-1-4-4-1 4-1zM25 10l2 3-2 2-2-2zM45 28l2 3-2 2-2-2z"/><path fill="#ffead4" d="M5 56q-3-17 9-22c-12-24 5-22 8-3l5-1C22 8 40 15 34 33q16 7 13 23z"/><path d="M14 42q3 5 6 0m7 0q3 5 6 0" stroke="#4b3167" stroke-width="2.5"/><path fill="#fd8d9d" d="m21 46 5 0-2.5 3z"/>',
  orbit: '<rect width="56" height="56" fill="#161342"/><circle cx="28" cy="28" r="19" stroke="#7561f0" stroke-width="1.5"/><path fill="#64fbff" d="m9 40 15-27 2 16 14-5-23 19 3-9z"/><path fill="#ff69cc" d="m47 15-15 28-2-16-14 5 23-20-3 10z"/><path fill="#fff" d="m16 43 8-13-5 1 20-18-8 13 5-1z"/>',
  map: '<rect width="56" height="56" fill="#2588ee"/><path fill="#68e6bf" d="m0 10 28 16 28-17v47H0"/><path stroke="#fff" stroke-width="4" d="m-1 14 58 35M-2 49 58 8"/><path fill="#1a3370" d="M28 45C24 40 10 28 12 19 15 0 41 1 44 19 46 28 32 41 28 45"/><circle cx="28" cy="21" r="7" fill="white"/>',
  flame: '<rect width="56" height="56" fill="#211e32"/><path fill="#ff6946" d="M27 51C9 49 6 30 17 21c0 5 1 6 3 7 8-8 8-17 5-24 11 4 15 14 13 23l5-5C51 38 39 51 27 51"/><path fill="#ffcf5f" d="M27 51c-9-3-10-12-2-19v6q7-7 5-15 14 19-3 28"/>'
};
const copyIcon=icon('<path d="m9 15 6-6M7 11l-2 2a4 4 0 1 0 6 6l2-2M17 13l2-2a4 4 0 1 0-6-6l-2 2"/>');
const activeMine=()=>myApps.filter(a=>a.active);
const matches=new Map();
let limit=0, visible=12, timer;
const filterIds=['search','filter-kind','filter-category','filter-lang'];

function identity(box,a) {
  box.dataset.release=a.kind;
  add(box,'span',tr(a.kind==='closed'?'Closed testing':'Production')).className='badge';
  const top=group(box,'identity');
  const tile=group(top,'swap-avatar','span');
  tile.setAttribute('aria-hidden','true');
  const category=Object.hasOwn(storeIcons,a.category)?a.category:'other';
  const art=[[/^poko nap\b/i,'night'],[/^neon rift\b/i,'orbit'],[/^phantom gps\b/i,'map'],
    [/^prometei messenger\b/i,'flame']].find(([test])=>test.test(a.name))?.[1];
  if (art) tile.innerHTML='<svg viewBox="0 0 56 56" class="art">'+illustrations[art]+'</svg>';
  else {
    tile.style.setProperty('--tile',({games:'#7450d9',communication:'#1775be',education:'#bc4d26',tools:'#11776b',other:'#494779'})[category]);
    tile.innerHTML='<svg viewBox="0 0 24 24">'+storeIcons[category]+'</svg>';
  }
  const text=add(top,'div','');
  const name=add(text,'h3',a.name);
  add(text,'small',tr(category)+' · '+String(a.lang).toUpperCase());
  return name;
}
function lengthLabel(a) {
  const d=daysOf(a);
  const unit=lang==='ru' && d>=2 && d<=4?'дня':tr(d===1?'day':'days');
  return d+' '+unit;
}
function meter(box,a) {
  const container=group(box,'meter'), stats=group(container,'stats');
  const n=Number(a.assigned_count || 0);
  add(stats,'span',tr('Testers')+' '+n+' / '+a.target);
  add(stats,'span',lengthLabel(a));
  const bar=add(container,'progress','');
  bar.max=Number(a.target);
  bar.value=Math.min(n,bar.max);
  bar.setAttribute('aria-label',tr('Tester goal'));
}
function card(root,a,own=false) {
  const row=group(root,'card','article');
  identity(row,a);
  if(a.instant_volunteers)add(row,'strong',instantLabel()).className='instant';
  add(row,'p',a.tasks||a.description).className='desc';
  meter(row,a);
  if(own){
    const legs=liveTests.filter(t=>t.app_id===a.id&&t.proof_state&&!t.left_at);
    if(legs.length){
     const waiting=legs.filter(t=>t.proof_state==='pending');
     add(row,'small',localText('Confirmed installs','Установки подтверждены','Instalaciones confirmadas')+' · '+legs.filter(t=>t.proof_state==='approved').length+' / '+legs.length);
     if(waiting.length)button(row,localText('Review','Проверить','Revisar')+' · '+waiting.length,()=>focusProof(waiting[0].id));
    }
  }
  const actions=group(row,'cardfoot');
  const busy=matches.has(a.id);
  if(!own&&busy){
    const accepted=liveRequests.find(r=>exchangeOpen(r,liveTests)&&(r.sender===me.id?r.target_app:r.own_app)===a.id);
    if(accepted)addSwapButton(actions,accepted.id);
  }
  const label=own?'Manage':busy?'Invitation':spots(a)?'View test':'Goal reached';
  const main=button(actions,label,()=>openApp(a,own));
  main.setAttribute('aria-label',tr(label)+' · '+a.name);
  if (own && a.active) {
    const share=button(actions,'',()=>copyInvite(a,row));
    share.innerHTML=copyIcon;
    share.className='invite';
    add(share,'span',tr('Invite'));
    share.title=tr('Copy invite link');
    share.setAttribute('aria-label',share.title+' · '+a.name);
  } else if (!own && !busy && spots(a)) {
    main.className='match';
    main.append(' →');
  }
}

function renderMine() {
  const root=el('my-apps'), archive=el('archived');
  root.replaceChildren();
  archive.replaceChildren();
  if (!activeMine().length) empty(root,'No published apps yet.','Add app',()=>editApp());
  for (const app of myApps) card(app.active?root:archive,app,true);
  el('archive').hidden=!archive.childElementCount;
}
function inviteURL(app) {
  const url=new URL('/pilot',location.origin);
  url.searchParams.set('app',app.id);
  return url.href;
}
function copyInvite(app,row) {
  return copyText(inviteURL(app),'Invite link copied',row);
}
async function sendOffer(app,ownId) {
  const payload={target_app:app.id};
  if (ownId) payload.own_app=ownId;
  if(!ownId&&app.instant_volunteers){
    if(!confirm(me.prometei_contact?tr('Join immediately and share your PROMETEI contact with the developer?'):localText('Join and use TestSwap chat?','Начать тест с чатом TestSwap?','¿Participar con el chat de TestSwap?')))return;
    payload.instant=true;
  }
  const result=await api('/api/requests','POST',payload);
  closeModal();
  await refresh();
  if(result.status==='accepted'){
    const t=liveTests.find(t=>t.request_id===result.id&&t.tester===me.id);
    if(t)openTest(t.id);else showScreen('tests');
    return;
  }
  openInbox('outgoing');
  status('Request sent.');
}
function partnerActions(box,app) {
  if (app.display_name) add(box,'p',tr('Developer: ')+app.display_name);
  if (validContact(app.owner_contact)) {
    const contact=group(box,'','details');
    add(contact,'summary',tr(app.owner_contact_verified?'Verified messenger contact':'Developer contact in PROMETEI'));
    contactBlock(contact,app.owner_contact,'Messaging address in PROMETEI');
  }
  const request=matches.get(app.id);
  if (request) {
    const incoming=request.recipient===me.id;
    const mode=request.status==='accepted'?'accepted':incoming?'incoming':'outgoing';
    button(box,mode==='accepted'?'Accepted · open testing links':incoming?'Incoming request · respond':'Request sent · waiting for reply',
      ()=>openInbox(mode)).className='primary';
    return;
  }
  add(box,'small',localText('One install screenshot via TestSwap chat or PROMETEI. The app owner reviews it.','Один скриншот установки через чат TestSwap или PROMETEI. Проверяет владелец приложения.','Una captura de instalación por el chat de TestSwap o PROMETEI. La revisa el propietario.'));
  if (!spots(app)) {add(box,'strong',tr('Goal reached'));return;}
  add(box,'p',tr('Places available: ')+spots(app)+' · '+tr('The links become available after an invitation is accepted.'));
  const mine=activeMine().filter(spots);
  if (mine.length) {
    const label=add(box,'label',tr('Offer your app in return'));
    const select=add(label,'select','');
    select.setAttribute('aria-label',tr('Choose your app'));
    add(select,'option',tr('Choose your app')).value='';
    for (const a of mine) add(select,'option',a.name+' · '+lengthLabel(a)).value=a.id;
    if (mine.length===1) select.value=mine[0].id;
    button(box,'Send mutual testing request',async()=>{
      if (!select.value) {status('Select your app for mutual testing.');select.focus();return;}
      await sendOffer(app,select.value);
    }).className='primary';
  } else {
    add(box,'p',tr(activeMine().length
      ?'None of your apps has an open tester spot. You can still volunteer.'
      :'No app to offer? Volunteer to test, or add your app to request a swap.'
    )).className='swap-muted';
    button(box,'Add app',()=>editApp());
  }
  button(box,app.instant_volunteers?'Start as a volunteer':'Volunteer to test',()=>sendOffer(app,null)).className=mine.length?'':'primary';
}
function openApp(app,own,selected) {
  el('detail-status').textContent='';
  const box=el('details');
  box.replaceChildren();
  identity(box,app).id='detail-name';
  add(box,'p',app.description);
  appDetails(box,app);
  meter(box,app);
  if (own && app.active) {
    button(box,'Copy invite link',()=>copyInvite(app,box)).className='primary';
    const about=group(box,'invite-note');
    add(about,'small',tr('Only the card link is copied. Testing links stay private.'));
    const preview=add(about,'a',tr('Open invitation')+' ↗');
    preview.href=inviteURL(app);
    preview.target='_blank';
    preview.rel='noopener noreferrer';
    const links=group(box,'','details');
    add(links,'summary',tr('Your testing links'));
    testingLinks(links,app,false,true);
    const contact=group(box,'','details');
    add(contact,'summary',tr('PROMETEI contact'));
    contactBlock(contact,me.prometei_contact,'Messaging address in PROMETEI',true);
    const toggleLabel=app.catalog_public?localText('Hide from guests','Скрыть от гостей','Ocultar a visitantes'):growthText('consent');
    button(box,toggleLabel,async()=>{
      if(!confirm(app.catalog_public?toggleLabel+'?':growthText('consentDetail')+'\n\n'+toggleLabel+'?'))return;
      await api('/api/apps/'+app.id+'/visibility','PATCH',{catalog_public:!app.catalog_public});
      closeModal();
      await refresh();
      status('App updated.');
    });
    const controls=group(box,'actions');
    button(controls,'Edit',()=>editApp(app));
    button(controls,'Archive',async()=>{
      if(!confirm(tr('Archive this app?'))) return;
      await api('/api/apps/'+encodeURIComponent(app.id),'DELETE');
      closeModal();
      await refresh();
    }).className='danger';
  } else if (own) add(box,'p',tr('Archived'));
  else {
    partnerActions(box,app);
    if (selected && box.querySelector('select')) box.querySelector('select').value=selected;
  }
  const cardURL=new URL(location.href);
  cardURL.searchParams.set('app',app.id);
  history.replaceState(null,'',cardURL);
  modal.showModal();
  modal.scrollTop=0;
}
function closeModal() { if (modal.open) modal.close(); }
el('close').onclick=closeModal;
modal.onclick=e=>{
  if (e.target!==modal) return;
  const rect=modal.getBoundingClientRect();
  if (e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) closeModal();
};
modal.addEventListener('close',()=>{
  el('details').replaceChildren();
  if (new URLSearchParams(location.search).has('app')) {
    const url=new URL(location.href);
    url.searchParams.delete('app');
    history.replaceState(null,'',url);
  }
});

function filters() {
  return {text:el('search').value,kind:el('filter-kind').value,category:el('filter-category').value,
    lang:el('filter-lang').value,open:el('only-open').checked,locale:lang,limit};
}
function renderCatalog() {
  clearTimeout(timer);
  const f=filters(), root=el('apps'), shelf=el('shelf'), preview=el('own-preview');
  const extras=[f.kind,f.category,f.lang,f.open].filter(Boolean).length;
  const filtered=!!(limit||extras||f.text.trim());
  el('filter-count').textContent=extras||'';
  root.replaceChildren();
  preview.replaceChildren();
  const list=selectApps(cachedApps,f,matches,tr);
  el('quick-match').disabled=!list.some(a=>spots(a)&&!matches.has(a.id));
  el('reset').hidden=!filtered || !list.length;
  const mine=selectApps(activeMine(),f,new Map(),tr);
  el('catalog-count').textContent=tr('Partner apps')+' · '+list.length;
  for(const app of list.slice(0,visible)) card(root,app);
  el('more').hidden=list.length<=visible;
  if (!list.length) {
    if (filtered) {
      if (!mine.length) el('catalog-count').textContent=tr('No matching apps');
      empty(root,'No open match for these filters.','Reset filters',resetFilters);
    } else if (!mine.length) empty(root,'No partner apps yet. Publish yours and share the link.','Add app',()=>editApp());
  }
  shelf.hidden=!mine.length;
  shelf.classList.toggle('solo',!list.length);
  if (!mine.length) return;
  if (!list.length) el('catalog-count').textContent=tr('My apps')+' · '+mine.length;
  el('shelf-hint').textContent=tr(!cachedApps.length?'No partner apps yet. Invite a tester with your card link.':
    !list.length?'No partner matches':'Only you see these management controls.');
  for(const a of mine.slice(0,4)) card(preview,a,true);
  if (mine.length>4) button(preview,'My apps',()=>showScreen('mine'));
}
function updatePlan() {
  for (const b of el('durations').children) b.setAttribute('aria-pressed',String(+b.dataset.days===limit));
  el('forecast').textContent=limit?tr('Finish by')+' '+
    new Intl.DateTimeFormat(lang,{day:'numeric',month:'long'}).format(Date.now()+limit*DAY):'';
}
function updateResults() {
  visible=12;
  if (me) renderCatalog();
  else renderGuestCatalog();
}
function resetFilters() {
  for (const id of filterIds) el(id).value='';
  el('only-open').checked=false;
  limit=0;
  updatePlan();
  updateResults();
  el('search').focus();
}
el('filter-toggle').onclick=()=>{
  const panel=el('filters');
  panel.hidden=!panel.hidden;
  el('filter-toggle').setAttribute('aria-expanded',String(!panel.hidden));
};
for (const b of el('durations').children) b.onclick=()=>{
  limit=+b.dataset.days;
  updatePlan();
  updateResults();
  const art=document.querySelector('.duo');
  art.classList.add('pulse');
  art.onanimationend=()=>art.classList.remove('pulse');
};
el('search').oninput=()=>{
  clearTimeout(timer);
  timer=setTimeout(updateResults,90);
};
el('search').onkeydown=e=>{if(e.key==='Enter') updateResults();};
for(const id of [...filterIds.slice(1),'only-open']) el(id).onchange=updateResults;
el('reset').onclick=resetFilters;
el('more').onclick=()=>{
  const from=visible;
  visible+=12;
  renderCatalog();
  el('apps').children[from]?.querySelector('button')?.focus({preventScroll:true});
};
