const el = id => document.getElementById(id);
const form = el('publish');
const modal = el('detail');
let me = null, cachedApps = [], myApps = [], liveTests = [], liveRequests = [];
let currentView = 'browse', inboxMode = 'incoming', pendingOffer = null, pendingResponse = false;
let editing = null, signingOut = false, generation = 0;
let timeout;
function status(message) {
  clearTimeout(timeout);
  const node = modal.open ? el('detail-status') : el('status');
  node.textContent = tr(message);
  if (message) timeout = setTimeout(() => { node.textContent=''; }, 6500);
}
const errors = {
  reverse_request_exists:'There is already an invitation or exchange for these apps. Check Invitations.',
  invalid_play_link:'Use a Google Play store link with the app package ID.',
  invalid_test_link:'The opt-in link must match the app in the Google Play store link.',
  invalid_group_link:'Use a valid Google Groups link.',
  duplicate_app:'You already have an active card for this app.',
  invalid_leave_reason:'Choose a reason from the list.',
  test_already_ended:'This diary is read-only after you leave.',
  prometei_contact_required: 'Save your PROMETEI contact first.',
  partner_contact_required: 'Your partner needs to save their PROMETEI contact.',
  duplicate_request: 'An invitation already exists.',
  invalid_app: 'Check the app details and Google Play links.',
  app_inactive: 'An app in this invitation is no longer available.',
  request_limit: 'You have reached today’s invitation limit.',invalid_prometei_contact:'Invalid contact code. Use 0x followed by 64 hexadecimal characters.',app_limit:'You have reached the app limit.',not_found:'This action is not available.',cannot_join:'This action is not available.',cannot_leave:'This action is not available.',not_joined:'Confirm actual participation first.',confirmation_required:'Confirm actual participation first.',future_day:'The note is for a future day.',verified_contact_readonly:'A verified contact cannot be replaced manually. Sign in with PROMETEI or remove it first.',tester_goal_reached:'Tester goal reached.',tester_already_assigned:'Tester already assigned.'
};
async function api(path, method = 'GET', body) {
  const options = {method};
  if (method==='GET' && typeof AbortSignal!=='undefined' && typeof AbortSignal.timeout==='function') options.signal=AbortSignal.timeout(30000);
  if (body !== undefined) {
    options.headers = {'Content-Type': 'application/json'};
    options.body = JSON.stringify(body);
  }
  let response;try{response=await fetch(path, options)}catch{throw new Error('No connection. Try again.')}
  if (response.status===401) throw Object.assign(new Error('Sign in'),{status:401});
  const result = await response.json().catch(() => {throw new Error('Request failed. Try again.')});
  if (!response.ok) throw Object.assign(new Error(errors[result.error] || 'Request failed. Try again.'), {status: response.status});
  return result;
}
function action(control, handler) {
  return async event => {
    event.preventDefault();
    control.disabled = true;
    try { await handler(); }
    catch (error) {
      if (error.status === 401) return showSignIn();
      status(error.message);
    }
    finally { control.disabled = false; }
  };
}
function add(parent, tag, text) {
  const child = document.createElement(tag);
  child.textContent = text;
  parent.append(child);
  return child;
}
function button(parent, label, handler) {
  const control = add(parent, 'button', tr(label));
  control.type = 'button';
  control.onclick = action(control, handler);
  return control;
}

function group(parent, className, tag='div') {
  const node = add(parent,tag,'');
  node.className = className;
  return node;
}
function icon(path) {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>';
}
function empty(root, label, actionText, handler) {
  const box=group(root,'empty');
  add(box,'p',tr(label));
  if (handler) button(box,actionText,handler).className='primary';
}
async function copyText(value, label, container) {
  try {
    await navigator.clipboard.writeText(value);
    status(label);
  } catch {
    const fallback = container.querySelector('.manual-copy') || group(container,'manual-copy','code');
    fallback.textContent=value;
    const range=document.createRange();
    range.selectNodeContents(fallback);
    const selection=getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status('Select and copy this address manually.');
  }
}
function validContact(value) {
  return typeof value==='string' && /^0x[0-9a-fA-F]{64}$/.test(value);
}
function contactBlock(parent,code,title,own=false) {
  const box=group(parent,'contact-block');
  add(box,'h4',tr(title));
  if (validContact(code)) {
    add(box,'code',code);
    if (own && me.contact_verified) add(box,'small',tr('Verified messenger contact'));
    if (!own) add(box,'p',tr('Open PROMETEI, add the copied public address to your contacts, then send a message.'));
    button(box,'Copy PROMETEI address',()=>copyText(code,'Address copied.',box));
  } else add(box,'p',tr(own?'Address not saved':'Contact available after acceptance'));
  if (own) {
    if (validContact(code)) add(box,'p',tr(me.contact_catalog_visible?'Published on your active app cards':'Visible only to accepted partners'));
    button(box,'Set up contact',()=>showScreen('contact'));
  }
}
function renderProfile(reset=false) {
  const value = me.prometei_contact;
  if (reset) {
    el('code').value=value || '';
    el('contact-visible').checked=!!me.contact_catalog_visible;
  }
  el('code').readOnly=!!me.contact_verified && validContact(value);
  el('remove').disabled=el('copy-me').disabled=!validContact(value);
  el('visibility').textContent=(me.contact_verified ? tr('Verified messenger contact') + ' · ' : '') +
    tr(!value?'Address not saved':me.contact_catalog_visible?'Published on your active app cards':'Visible only to accepted partners');
  const id=/^[a-f0-9]{64}$/.test(me.prometei_id) ? me.prometei_id : null;
  el('session-id').textContent=id || nt('accountNoId');
  el('session-copy').disabled=!id;
}
el('session-copy').onclick=()=>copyText(me.prometei_id,'ID copied',el('session-panel'));
el('copy-me').onclick=()=>copyText(me.prometei_contact,'Address copied.',el('contact'));
// Only the last copied destination can be in the clipboard.
let activeSupportCopy;
function bindSupportCopy(method, message) {
  const code=el(method+'-address'), feedback=el(method+'-feedback');
  let timer;
  el(method+'-copy').onclick=async()=>{
    const attempt=Symbol();
    activeSupportCopy=attempt;
    clearTimeout(timer);
    for (const node of document.querySelectorAll('#support [role=status]')) node.textContent='';
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      if (attempt!==activeSupportCopy) return;
      feedback.textContent='✓ '+tr(message);
    } catch {
      if (attempt!==activeSupportCopy) return;
      const range=document.createRange();
      range.selectNodeContents(code);
      const selection=getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent=tr('Select and copy this address manually.');
    }
    timer=setTimeout(()=>{feedback.textContent='';},5500);
  };
}
bindSupportCopy('paypal','PayPal email copied.');
bindSupportCopy('donation','Address copied.');
el('contact').onsubmit=action(el('contact').querySelector('button'),async()=>{
  const result=await api('/api/me/prometei-contact','PUT',{
    code:el('code').value.trim(),catalog_visible:el('contact-visible').checked
  });
  Object.assign(me,result);
  renderProfile(true);
  status('Contact saved to your account.');
  if (pendingResponse) {pendingResponse=false;openInbox('incoming');return;}
  if (pendingOffer) {
    const {app,ownId}=pendingOffer;
    pendingOffer=null;
    showScreen('browse');
    openApp(app,false,ownId);
    status('Resume request');
  }
});
el('remove').onclick=action(el('remove'),async()=>{
  if (!confirm(tr('Remove this contact?'))) return;
  await api('/api/me/prometei-contact','DELETE');
  Object.assign(me,{prometei_contact:null,contact_verified:false,contact_catalog_visible:false});
  renderProfile(true);
  status('Contact removed.');
});

async function leaveSession(switchAccount) {
  if (signingOut) return;
  signingOut=true;
  try {
    await api('/api/logout','POST',{}).catch(e=>{if(e.status!==401) throw e;});
    showSignIn();
    location.replace(switchAccount?'/auth/prometei?start=1&lang='+lang:'/pilot?lang='+lang);
  } catch {status(nt('accountSignoutFailed'));}
  finally {signingOut=false;}
}
el('session-switch').onclick=()=>leaveSession(true);
el('logout').onclick=()=>leaveSession(false);

let autoOpt='';
function updateReleaseType() {
  const closed=el('kind').value==='closed';
  el('testing-url').hidden=el('group-url').hidden=!closed;
  form.elements.opt.disabled=form.elements.group.disabled=!closed;
  form.elements.opt.required=closed;
  if (closed && (!form.elements.opt.value || form.elements.opt.value===autoOpt)) {
    autoOpt=deriveTestingLink(form.elements.play.value);
    form.elements.opt.value=autoOpt;
  }
}
form.elements.play.oninput=el('kind').onchange=updateReleaseType;
function editApp(app=null) {
  form.reset();
  editing=app?.id || null;
  if (app) {
    const data={name:app.name,description:app.description,kind:app.kind,category:app.category,
      lang:app.lang,play:app.play_url,opt:app.opt_url || '',group:app.group_url || '',
      target:Math.min(50,app.target),duration_days:daysOf(app)};
    for(const [key,value] of Object.entries(data)) form.elements[key].value=value;
    form.elements.catalog_public.checked=app.catalog_public===true;
  } else form.elements.lang.value=lang;
  autoOpt=deriveTestingLink(form.elements.play.value);
  updateReleaseType();
  showScreen('editor');
  form.elements[editing?'name':'play'].focus({preventScroll:true});
}
document.querySelectorAll('.new').forEach(b=>b.onclick=()=>editApp());
el('cancel-edit').onclick=()=>showScreen('mine');
form.onsubmit=action(el('publish-submit'),async()=>{
  const updating=!!editing;
  await api(updating?'/api/apps/'+encodeURIComponent(editing):'/api/apps',
    updating?'PATCH':'POST',{...Object.fromEntries(new FormData(form)),catalog_public:form.elements.catalog_public.checked});
  editing=null;
  form.reset();
  showScreen('mine');
  await refresh();
  status(updating?'App updated.':'App published.');
});

function openInbox(mode) {
  inboxMode=mode;
  showScreen('inbox');
  void checkSession(true);
}
function renderFocus() {
  const root=el('focus-list');
  root.replaceChildren();
  const incoming=liveRequests.filter(r=>r.recipient===me.id && r.status==='pending').length;
  if (incoming) button(root,'Reply to invitations',()=>openInbox('incoming')).append(' · '+incoming);
  const updates=unreadUpdates().length;
  if(updates) button(root,'Testing updates',()=>openInbox('history')).append(' · '+updates);
  for (const t of liveTests) {
    if (root.childElementCount>=3) break;
    if (t.tester!==me.id) continue;
    const {state,today:day}=testProgress(t);
    if (state!=='waiting' && (!day || t.notes?.some(n=>Number(n.day)===day))) continue;
    const label=t.joined_at?'Write today’s test note':'Confirm participation';
    button(root,label,()=>{
      showScreen('tests');
      const row=el('test-'+t.id);
      row?.scrollIntoView({block:'start'});
      row?.querySelector('textarea')?.focus({preventScroll:true});
    }).append(' · '+t.name);
  }
}
const drafts=new Map();
function addLeaveControl(row,t,state) {
  const box=group(row,'journal','details');
  add(box,'summary',tr(state==='waiting'?'Cancel participation':'Leave test'));
  add(box,'p',tr('Your partner will see your reason. Their own test is not cancelled.'));
  const select=add(box,'select','');
  select.setAttribute('aria-label',tr('Reason for leaving'));
  add(select,'option',tr('Choose a reason')).value='';
  for(const [key,label] of Object.entries(leaveLabels)) add(select,'option',tr(label)).value=key;
  button(box,'Confirm exit',async()=>{
    if(!select.value){status('Choose a reason from the list.');return;}
    await api('/api/tests/'+encodeURIComponent(t.id)+'/leave','POST',{reason:select.value});
    for(const key of drafts.keys()) if(key.startsWith(t.id+'/')) drafts.delete(key);
    persistDrafts();
    await refresh();
    status('Participation cancelled.');
  });
}
function openTest(id) {
  showScreen('tests');
  const card=el('test-'+id);
  if(card) {
    card.tabIndex=-1; card.focus({preventScroll:true});card.scrollIntoView({block:'start'});
  }
}
function renderUpdates() {
 const root=el('inbox-updates');
 root.replaceChildren();
 const updates=unreadUpdates();
 if(!updates.length)return;
 add(root,'h2',tr('Testing updates'));
 const dates=new Intl.DateTimeFormat(lang,{dateStyle:'medium'});
 for(const e of updates) {
  const row=group(root,'swap-inbox-card','article');
  const name=e.test?.name ?? e.request.target_name;
  add(row,'h3',name);
  add(row,'p',tr(e.title)+' · '+dates.format(new Date(e.time)));
  if(e.test) {
    add(row,'p',tr('Reason for leaving')+': '+tr(leaveLabels[e.test.leave_reason]||leaveLabels.unspecified));
    add(row,'p',e.other?tr('The other test continues')+': '+e.other.name:tr('No other test is still open in this exchange.'));
    button(row,'Open test calendar',()=>{markUpdateRead(e.id);openTest(e.test.id);});
  }
  button(row,'Mark as read',()=>markUpdateRead(e.id));
 }
}
function addSwapButton(row,room){
   const chatButton=button(row,lang==="ru"?"Открыть чат":lang==="es"?"Abrir chat":"Open chat",()=>chatButton.dispatchEvent(new Event("prometei-room",{bubbles:true})));chatButton.dataset.room=room;chatButton.className="primary";
}
function renderTests() {
  const root=el('tests');
  root.replaceChildren();
  if (!liveTests.length) empty(root,'No accepted testing requests yet.','Open catalog →',()=>showScreen('browse'));
  const dates=new Intl.DateTimeFormat(lang,{day:'numeric',month:'short',year:'numeric'});
  const short=new Intl.DateTimeFormat(lang,{day:'numeric',month:'short'});
  for (const t of liveTests) {
    const row=group(root,'test','article');
    row.id='test-'+t.id;
    add(row,'h2',t.name);
    if(testIsOpen(t))addSwapButton(row,t.request_id);
    const own=t.tester===me.id, duration=daysOf(t), notes=t.notes || [];
    const {state,today,start,left,elapsed}=testProgress(t);
    const started=Number.isFinite(start);
    const labels={waiting:'Waiting for participation',active:'Test in progress',complete:'Test period completed',left:'Participation ended early',cancelled:'Cancelled before starting'};
    add(row,'p',(own?tr('You are the tester'):tr('Tester: ')+t.tester_name)+' · '+tr(labels[state]));
    add(row,'p',elapsed+' / '+duration+' '+tr('elapsed days')+' · '+tr('Reports recorded: ')+notes.length);
    if (started) add(row,'small',tr('Test starts: ')+dates.format(start)+' · '+(state==='left'?tr('Left on: ')+dates.format(left):tr('Planned end: ')+dates.format(start+duration*DAY)));
    else if (state==='cancelled') add(row,'small',tr('Cancelled on: ')+dates.format(left));
    if((state==='cancelled'||state==='left')&&t.leave_reason) add(row,'p',tr('Reason for leaving')+': '+tr(leaveLabels[t.leave_reason]||leaveLabels.unspecified));
    if (started && own && state==='active') add(row,'small',tr('Each test day lasts 24 hours from the time you confirmed participation.'));
    const days=group(row,'days');
    for (let d=1; d<=duration; d++) {
      const cell=add(days,'span',String(d));
      const noted=notes.some(n=>Number(n.day)===d);
      cell.className=(noted?'noted':d<=elapsed?'elapsed':'')+(d===today?' today':'');
      const label=tr(noted?'Report recorded':d===today?'Today':d<=elapsed?'Day elapsed':state==='cancelled'?'Test was not started':state==='left'?'Test ended before this day':'Upcoming day');
      cell.title=label;
      if (noted) cell.append(' ✓');
      if (started) add(cell,'small',short.format(start+(d-1)*DAY));
      cell.setAttribute('aria-label',cell.textContent+' · '+label);
    }
    if (own && state!=='cancelled') {
      if (t.kind==='closed') add(row,'p',tr('1. Join the tester group if required. 2. Join the test via the opt-in link. 3. Install or update the app from Google Play.'));
      const links=group(row,'','details');
      links.open=state==='waiting';
      add(links,'summary',tr('Testing links'));
      testingLinks(links,t,false);
      if (state==='waiting') button(row,'Confirm real participation',async()=>{
        if (!confirm(tr('Confirm that you have joined the actual test?'))) return;
        await api('/api/tests/'+encodeURIComponent(t.id)+'/join','POST',{confirmed:true});
        await refresh();
      }).className='primary';
      if (state==='waiting') addLeaveControl(row,t,state);
      if (state==='active' || state==='complete') {
        const journal=group(row,'journal');
        const day=add(journal,'select','');
        day.setAttribute('aria-label',tr('Testing day'));
        for(let n=1;n<=Math.min(duration,elapsed+1);n++) add(day,'option',tr('Day ')+n).value=String(n);
        day.value=String(Math.min(duration,elapsed+1,draftDay.get(t.id)??Infinity));
        const field=add(journal,'textarea','');
        field.placeholder=tr('Describe what you actually tested (10–1500 characters)');
        field.setAttribute('aria-label',field.placeholder);
        field.maxLength=1500;
        const key=()=>t.id+'/'+day.value;
        day.onchange=()=>{draftDay.set(t.id,Number(day.value));field.value=drafts.get(key())??notes.find(n=>Number(n.day)===Number(day.value))?.body??'';};
        day.onchange();
        field.oninput=()=>{drafts.set(key(),field.value);persistDrafts();};
        button(journal,'Save note',async()=>{
          const note=field.value.trim(), index=key();
          if (note.length<10) {status('Please write at least 10 characters.');return;}
          await api('/api/tests/'+encodeURIComponent(t.id)+'/notes','PUT',{day:Number(day.value),body:note});
          if (drafts.get(index)?.trim()===note) drafts.delete(index);
          persistDrafts();
          await refresh();
          status('Note saved.');
        }).className='primary';
        if(state==='active') addLeaveControl(row,t,state);
      }
    }
    for (const n of notes) add(row,'p',tr('Day ')+n.day+' · '+n.body);
  }
}
function safeTestLink(value,host){try{const u=new URL(value);return u.protocol==='https:'&&u.hostname===host&&!u.username&&!u.password&&!u.port?u.href:null}catch{return null}}
function testingLinks(parent,t,showGo=true,ownApp=false){
 const box=add(parent,'div','');box.className='swap-links';add(box,'h4',tr(ownApp?"Your testing links":"Your partner's testing links"));const steps=t.kind==='closed'?[[t.group_url,'groups.google.com','Open Google group'],[t.opt_url,'play.google.com','Become a tester'],[t.play_url,'play.google.com','Install / update app']]:[[t.play_url,'play.google.com','Install / update app']];const copies=[];
 for(let i=0;i<steps.length;i++){const [raw,host,label]=steps[i],url=safeTestLink(raw,host);if(!url){if(host==='groups.google.com'){const note=add(box,'div','');note.className='swap-step';const num=add(note,'span',String(i+1));num.className='swap-step-num';add(note,'small',tr('No group link supplied · skip if not required'))}continue}const link=add(box,'a','');link.className='swap-step';link.href=url;link.target='_blank';link.rel='noopener noreferrer';const num=add(link,'span',String(i+1));num.className='swap-step-num';add(link,'span',tr(label)+' ↗');copies.push((i+1)+'. '+tr(label)+': '+url)}
 if(copies.length)button(box,'Copy testing links',async()=>{await copyText(copies.join('\n'),'Testing links copied.',box)}).className='swap-secondary';
 const note=add(box,'p',tr('App links are supplied by the developer. Check them before joining.'));note.className='swap-muted';if(showGo)button(box,'Open my tests',()=>showScreen('tests')).className='swap-primary';
}
function renderInbox(){
 renderUpdates();
 const tabs=el('inbox-tabs');tabs.replaceChildren();const modes=[['incoming','Incoming',r=>r.status==='pending'&&r.recipient===me.id],['outgoing','Outgoing',r=>r.status==='pending'&&r.sender===me.id],['accepted','Accepted',r=>exchangeOpen(r,liveTests)],['history','History',r=>['declined','withdrawn'].includes(r.status)||(r.status==='accepted'&&!exchangeOpen(r,liveTests))]];
 for(const [key,label,filter] of modes){const control=button(tabs,label,()=>{inboxMode=key;renderInbox()});control.textContent=tr(label)+' · '+liveRequests.filter(filter).length;control.setAttribute('aria-pressed',String(inboxMode===key))}
 const root=el('requests');root.replaceChildren();const requests=liveRequests.filter(modes.find(x=>x[0]===inboxMode)[2]);
 if(!requests.length){empty(root,'No invitations in this section.','Open catalog →',()=>showScreen('browse'));return}
 for(const request of requests){
  const outgoing=request.sender===me.id,mutual=!!request.own_app,row=add(root,'article','');row.className='swap-inbox-card';add(row,'h3',tr(mutual?'Mutual testing':'Volunteer testing'));add(row,'p',(outgoing?tr('Sent · '):tr('Received · '))+tr(request.status==='accepted'&&!exchangeOpen(request,liveTests)?'Exchange ended':request.status));
  if(closureLabels[request.closure_reason]) add(row,'p',tr(closureLabels[request.closure_reason]));
  const exchange=add(row,'div','');exchange.className='swap-exchange';const mine=add(exchange,'div','');add(mine,'small',tr('You test'));add(mine,'strong',(outgoing?request.target_name:request.own_name)||tr('No app to test in this direction.'));const partner=add(exchange,'div','');add(partner,'small',tr('Partner tests'));add(partner,'strong',(outgoing?request.own_name:request.target_name)||tr('No app to test in this direction.'));
  if(request.status==='pending'){const controls=add(row,'div','');controls.className='swap-response';const respond=async next=>{if(next==='accepted'&&!me.prometei_contact){pendingResponse=true;showScreen('contact');status('Save your PROMETEI contact first.');return}await api('/api/requests/'+encodeURIComponent(request.id)+'/respond','POST',{status:next});await refresh();openInbox(next==='accepted'?'accepted':'history');status(next==='accepted'?'Accepted. Your links are ready.':'Invitation updated.')};if(outgoing){add(row,'p',tr('Waiting for acceptance. Testing links stay private until then.'));button(controls,'Withdraw',()=>respond('withdrawn'))}else{button(controls,mutual?'Accept mutual testing':'Accept invitation',()=>respond('accepted')).className='swap-primary';button(controls,'Decline',()=>respond('declined'))}}
  if(request.status==='accepted'&&!exchangeOpen(request,liveTests)){
   const archivedTest=liveTests.find(t=>t.request_id===request.id&&t.tester===me.id)??liveTests.find(t=>t.request_id===request.id);
   if(archivedTest) button(row,'Open test calendar',()=>openTest(archivedTest.id));
  }
  if(exchangeOpen(request,liveTests)){
   addSwapButton(row,request.id);
   const mineTest=liveTests.find(t=>t.request_id===request.id&&t.tester===me.id);if(mineTest){const {state}=testProgress(mineTest);if(state==='cancelled'||state==='left')add(row,'p',tr(state==='cancelled'?'Cancelled before starting':'Participation ended early'));else testingLinks(row,mineTest)}else add(row,'p',tr('No app to test in this direction.'));
   const details=add(row,'div','');button(row,'Show partner contact',async()=>{const partner=await api('/api/requests/'+encodeURIComponent(request.id)+'/contact');details.replaceChildren();if(!partner.prometei_contact){details.textContent=tr('Your partner has no saved contact.');return}contactBlock(details,partner.prometei_contact,'Partner contact in PROMETEI')})
  }
 }
}
