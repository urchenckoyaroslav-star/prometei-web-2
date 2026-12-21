const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q)),node=(tag,c='',txt='')=>{let e=document.createElement(tag);e.className=c;e.textContent=txt;return e}
const icons={
 chat:'M5 18a9 9 0 1 1 5 3l-7 1z M8 10h8m-8 4h5',bookmark:'M5 4Q5 2 7 2h10q2 0 2 2v18l-7-5-7 5Z',
 swap:'M3 8h18l-5-5m5 13H3l5 5',shield:'M12 2 3 5v6q0 7 9 11 9-4 9-11V5Z M8 12l3 3 5-6',
 logout:'M10 3H4v18h6m-1-9h12m-5-5 5 5-5 5',back:'M21 12H3l7-7M3 12l7 7',right:'M3 12h18l-7-7m7 7-7 7',
 scan:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M3 12h18',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6',
 phone:'M6 4Q6 2 8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2ZM11 18h2',pin:'M15 3l6 6-3 1-5 5-1 5-8-8 5-1 5-5ZM8 16l-6 6',
 face:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 10h.2m7.8 0h-.2M8 15q4 4 8 0',send:'M3 3l19 9-19 9 3-9z M6 12h15'}
for(let e of all('[data-ico]')){let title=e.title||e.textContent;if(title)e.setAttribute('aria-label',title);e.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[e.dataset.ico]+'"/></svg>')}
const state=$('#state'),input=$('textarea'),thread=$('#thread'),pal=$('#palette'),welcome=$('#welcome'),desk=$('#desk'),video=$('video')
let link=null,demo=false,stream=null,epoch=0,selected='',rooms=[],messages=[],filter='all',name='',limit=60,loading=false,toastTimer,activeAt=0,permitted='',sending=false
const pinned=new Set(),drafts=new Map(),sample=new Map()
const types={PRIVATE:'Личный чат',GROUP:'Группа',COMMUNITY:'Сообщество',SAVED:'Личные заметки'}
function toast(t){$('#toast').textContent=t;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,4000)}
function info(h,t){$('dialog h2').textContent=h;$('dialog p').textContent=t;$('dialog').showModal()}
$('#ok').onclick=()=>$('dialog').close()
function drop(){location.reload()}
function lost(){drop()}
function avatar(title){
 const a=node('div','avatar',title.trim().split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]||'').join('').toUpperCase())
 a.style.setProperty('--h',String(Array.from(title).reduce((h,c)=>h*13%359+c.codePointAt(0),7)%360));return a
}
function identity(title,caption){
 const m=node('div','meta');m.append(node('b','',title),node('small','',caption));return [avatar(title),m]
}
function label(r){return r.id==='SAVED'?'Избранное':r.title||types[r.type]||'Чат'}
const clock=t=>new Date(t).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})
function list(){
 const q=$('#query').value.trim().toLowerCase()
 const items=rooms.filter(r=>label(r).toLowerCase().includes(q)&&(filter==='all'||filter==='new'&&r.count||filter==='group'&&r.type==='GROUP'||filter==='channel'&&r.type==='COMMUNITY'))
 items.sort((a,b)=>Number(pinned.has(b.id))-Number(pinned.has(a.id))||b.time-a.time)
 const box=$('#rooms');box.replaceChildren()
 for(const r of items){
  const row=node('button',selected===r.id?'chosen':''),s=node('div','side')
  s.append(node('time','',clock(r.time)))
  if(r.count)s.append(node('span','count',r.count))
  else if(pinned.has(r.id))s.append(node('small','','◆'))
  row.append(...identity(label(r),r.live|| (drafts.get(r.id)?'Черновик':types[r.id==='SAVED'?'SAVED':r.type]||'PROMETEI')),s)
  row.onclick=()=>select(r.id);box.append(row)
 }
 if(!items.length)box.append(node('p','','Здесь пока нет диалогов.'))
 for(const b of all('[data-f]'))b.classList.toggle('active',b.dataset.f===filter)
}
$('#query').oninput=list
for(const b of all('[data-f]'))b.onclick=()=>{filter=b.dataset.f;list()}
function enter(data){
 name=data.name;rooms=data.chats;welcome.hidden=true;desk.hidden=false;activeAt=Date.now()
 for(const r of rooms)if(r.pin)pinned.add(r.id)
 $('#account').replaceChildren(...identity(name||'PROMETEI',demo?'Локальный просмотр':'Связано с Android'))
 $('#status').textContent=demo?'ДЕМО':'X-WING'
 select(rooms[0]?.id||'');desk.classList.remove('reading')
}
function showLive(r){
 if(!r||demo)return
 const ai=$('#ai')
 ai.classList.toggle('live',!!r.live)
 ai.title=r.live?'LIVE активен на телефоне. Остановить можно в чате на Android.':'ИИ на телефоне'
 $('#contact').replaceChildren(...identity(label(r),r.live?r.live+' · '+(r.id==='SAVED'?'вопросы получит ИИ':'автоответы на телефоне'):types[r.id==='SAVED'?'SAVED':r.type]+' · через Android'))
}
function select(id){
 if(selected)drafts.set(selected,input.value)
 selected=id;limit=60;messages=[];pal.hidden=$('#quote').hidden=$('#inchat').hidden=true;$('#inchat').value=''
 const r=rooms.find(x=>x.id===id)
 $('#contact').replaceChildren();$('#composer').hidden=!r
 $('#ai').disabled=$('#pin').disabled=$('#phone').disabled=$('#search').disabled=!r
 $('#pin').classList.toggle('active',pinned.has(id))
 input.value=drafts.get(id)||'';resize();list();thread.replaceChildren()
 if(!r){thread.append(node('div','hint','Откройте диалог на телефоне или выберите чат из списка.'));return}
 $('#contact').append(...identity(label(r),demo?'Пример · сообщения остаются на этой вкладке':types[id==='SAVED'?'SAVED':r.type]+' · через Android'))
 showLive(r);desk.classList.add('reading')
 if(demo){messages=sample.get(id)||[];render(true)}else read(true)
}
const colors=['#6af5d0','#4cdeff','#ffc96b','#cd9aff','#ff8bae','#65a3ff','#ff4545','#ff9438','#ffdf42','#57e679','#52cbff','#7196ff','#b781fc','#ff1493','#ff32f5','#b86bff','#19ffff','#39ff14','#c0ff12','#ffff00','#ff5323']
const marks='mcavrbABCDEFGHIJKLMNO'
function formatted(text,box){
 const tokens=/(§[a-zA-Z0-2]§|\*\*|~~|__|\*|`)([^\n]{1,3500}?)\1/g
 let i=0
 for(const m of text.matchAll(tokens)){
   box.append(text.slice(i,m.index))
   const tag={'**':'strong','*':'em','~~':'s','__':'u','`':'code','§h§':'mark'}[m[1]]||'span'
   const span=node(tag,'',m[2]),k=marks.indexOf(m[1][1])
   if(k>=0&&m[1].startsWith('§'))span.style.color=colors[k]
   if(m[1]==='§x§'){span.textContent='•••••';span.onclick=e=>{e.stopPropagation();span.textContent=m[2]}}
   if(m[1]==='§t§')span.style.fontSize='22px'
   box.append(span);i=m.index+m[0].length
 }
 box.append(text.slice(i))
}
function render(scroll=false){
 const q=$('#inchat').value.toLowerCase(),old=thread.scrollTop
 thread.replaceChildren();let day=''
 if(!demo&&limit<180){const more=node('button','more','Показать более ранние');more.onclick=()=>{limit+=60;read(false)};thread.append(more)}
 for(const m of messages.filter(m=>m.text.toLowerCase().includes(q))){
   const d=new Date(m.time).toLocaleDateString('ru',{day:'numeric',month:'long'})
   if(d!==day){thread.append(node('div','day',d));day=d}
   const bubble=node('div','bubble'+(m.mine?' mine':''))
   if(!m.mine&&m.sender)bubble.append(node('b','author',m.sender))
   formatted(m.text,bubble)
   bubble.append(node('time','',clock(m.time)+(m.mine?'  '+(m.status==='READ'||m.status==='DELIVERED'?'✓✓':m.status==='SAVED'?'◆':m.status==='SENT'?'✓':'·') :'')))
   bubble.title='Действия с сообщением'
   bubble.onclick=()=>{
    const bar=$('#quote');bar.hidden=false;bar.replaceChildren()
    const action=(s,fn)=>{const b=node('button','',s);b.onclick=()=>{bar.hidden=true;fn()};bar.append(b)}
    if(!demo){action('Перевод ↗',()=>handoff('translate',{packet:m.id}));action('Ответ ИИ ↗',()=>handoff('reply',{packet:m.id}));if(m.mine)action('Правка ↗',()=>handoff('edit',{packet:m.id}))}
    action('Цитировать',()=>insert('> '+m.text.slice(0,200)+'\n'))
    action('Копировать',async()=>{try{await navigator.clipboard.writeText(m.text);toast('Скопировано')}catch{toast('Выделите текст для копирования')}})
    if(m.mine)action('В черновик',()=>insert(m.text))
    action('×',()=>{})
   }
   thread.append(bubble)
 }
 if(!day)thread.append(node('div','hint',q?'Совпадений нет':'Нет обычных текстовых сообщений'))
 thread.scrollTop=scroll?thread.scrollHeight:old
}
async function read(scroll){
 if(!link||!selected)return
 const id=selected,session=epoch
 try{
  const data=await link.call({op:'read',id,limit})
  if(id!==selected||session!==epoch)return
  activeAt=Date.now()
  if(!data.messages){rooms=rooms.filter(r=>r.id!==id);select('');toast('Чат недоступен');return}
  if(scroll||JSON.stringify(data.messages)!==JSON.stringify(messages)){
    const end=thread.scrollHeight-thread.scrollTop-thread.clientHeight<64
    messages=data.messages;render(scroll||end)
  }
 }catch{if(session===epoch)lost()}
}
function resize(){input.style.height='auto';input.style.height=Math.min(input.scrollHeight+2,160)+'px'}
function insert(text){if(input.value.length+text.length>3500)return toast('До 3500 символов');input.setRangeText(text,input.selectionStart,input.selectionEnd,'end');input.focus();resize()}
input.oninput=resize
function format(mark){
 let a=input.selectionStart,b=input.selectionEnd
 if(a===b){a=0;b=input.value.length}
 if(!b)return toast('Сначала напишите текст')
 const content=input.value.slice(a,b)
 if(input.value.length+2*mark.length>3500)return
 input.setRangeText(mark+content+mark,a,b);input.setSelectionRange(a+mark.length,b+mark.length);input.focus();resize()
}
function palette(mode){
 if(!pal.hidden&&pal.dataset.mode===mode){pal.hidden=true;return}
 pal.replaceChildren();pal.hidden=false;pal.dataset.mode=mode
 function tool(text,click){const b=node('button','',text);b.onclick=click;pal.append(b);return b}
 if(mode==='faces')for(const f of ['😀','😊','😂','😍','😎','🥹','💪','👍','🤝','🙏','🚀','🔥','💎','❤️','✨','🎉','💯'])tool(f,()=>insert(f))
 else{
  for(const [s,m] of [['Ж','**'],['К','*'],['S','~~'],['Заголовок','§t§'],['Маркер','§h§'],['Скрыть','§x§']])tool(s,()=>format(m))
  colors.forEach((c,i)=>{let b=tool('',()=>format('§'+marks[i]+'§'));b.style.background=c;b.className='sw';b.title='Цвет '+c})
 }
}
$('#studio').onclick=()=>palette('style');$('#faces').onclick=()=>palette('faces')
async function send(){
 const text=input.value.trim(),id=selected,session=epoch
 if(!id||!text||sending)return
 sending=true;$('#send').disabled=true;pal.hidden=true
 const orig=input.value
 try{
  if(demo){messages.push({time:Date.now(),mine:true,text,status:'SAVED'});sample.set(id,messages);render(true)}
  else{
   const liveConsent=id==='SAVED'&&!!rooms.find(r=>r.id===id)?.live
   if(liveConsent&&!confirm('В Избранном включён LIVE. Передать текст подключённому ИИ через телефон? Возможна оплата провайдеру.'))return
   const r=await link.call({op:'send',id,text,liveConsent})
   if(epoch!==session)return
   if(!r.ok)return toast('Телефон не подтвердил отправку. Проверьте чат на Android.')
  }
  if(id===selected&&input.value===orig){input.value='';resize()}
  if(drafts.get(id)===orig)drafts.delete(id)
  if(!demo&&selected===id)await read(true)
 }catch{if(epoch===session)lost()}finally{sending=false;$('#send').disabled=false}
}
$('#send').onclick=send
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}}
$('#search').onclick=()=>{const f=$('#inchat');f.hidden=!f.hidden;f.value='';render(true);if(!f.hidden)f.focus()}
$('#inchat').oninput=()=>render(true)
$('#pin').onclick=()=>{if(pinned.has(selected))pinned.delete(selected);else pinned.add(selected);$('#pin').classList.toggle('active',pinned.has(selected));list()}
$('#phone').onclick=async()=>{if(demo)return toast('Доступно после привязки Android');try{toast((await link.call({op:'open',id:selected})).ok?'Открыто на телефоне':'Чат недоступен')}catch{lost()}}
$('#swap').onclick=()=>window.open('https://android-app-testers.is-pro.dev/pilot?lang=ru&screen=inbox#prometei-chat','_blank','noopener,noreferrer')
$('#all').onclick=$('#back').onclick=()=>{filter='all';$('#query').value='';desk.classList.remove('reading');list()}
$('#saved').onclick=()=>rooms.some(r=>r.id==='SAVED')?select('SAVED'):toast('Откройте Избранное на телефоне')
$('#secure').onclick=()=>info('Устройства',demo?'Демонстрация без подключения. Данные примера исчезнут после выхода.':'Браузер ↔ Android\nX-Wing (ML-KEM-768 + X25519), HKDF-SHA-256 и AES-256-GCM. Ключи сеанса остаются в памяти.\n\nСоединение до 30 минут. Закройте сеанс кнопкой выхода или сверните приложение.\n\nЛабораторная версия, без независимого аудита. TestSwap открывается отдельно.')
$('#quit').onclick=async()=>{const old=link;try{if(old)await Promise.race([old.call({op:'bye'}),new Promise(r=>setTimeout(r,600))])}catch{}drop()}
window.addEventListener('pagehide',drop)
let cycles=0
setInterval(async()=>{
 if(!link||loading)return
 if(Date.now()-activeAt>42000)return lost()
 const session=epoch;loading=true
 try{
  if(!selected||++cycles%5===0||document.hidden){
    const data=await link.call({op:'list'})
    if(session!==epoch)return
    if(!data.chats)throw Error()
    activeAt=Date.now();rooms=data.chats;list();showLive(rooms.find(r=>r.id===selected))
    if(selected&&!rooms.some(r=>r.id===selected))select('')
  }
  if(!document.hidden)await read(false)
 }catch{if(session===epoch)lost()}finally{loading=false}
},3200)
$('#preview').onclick=()=>{
 demo=true
 const now=Date.now(),chats=[['lab','Команда PROMETEI','GROUP'],['SAVED','Избранное','SAVED'],['anna','Аня Ветрова','PRIVATE'],['hike','Поход в Карпаты','GROUP'],['news','Дневник проекта','COMMUNITY'],['leo','Лев Марченко','PRIVATE']].map(([id,title,type],i)=>({id,title,type,time:now-600000*i,count:i===2?2:0}))
 sample.set('lab',[['Аня','Как насчёт проверить новый интерфейс на большом экране?'],['','Я уже здесь. Открыл **Studio**, пробую цвета.'],['Лев','Выдели главное и нажми Aa слева от поля ввода.'],['','§m§Получилось!§m§ Давайте покажем команде.'],['Аня','Класс! И ещё можно искать сообщения прямо в чате.']].map(([sender,text],i)=>({time:now-(6-i)*61000,sender,mine:!sender,text,status:'READ'})))
 enter({chats,name:'Демо-профиль'})
}
const menu=node('dialog');menu.id='toolsMenu';document.body.append(menu)
function menuStart(title){
 const x=node('button','exit','×');x.onclick=()=>menu.close()
 menu.replaceChildren(x,node('h2','',title))
 if(!menu.open)menu.showModal()
}
function cmd(label,fn){
 const b=node('button','',label);b.onclick=fn;menu.append(b)
}
async function handoff(op,extra={}){
 if(demo||!link)return toast('Для этой функции подключите Android')
 const run=epoch;menu.close()
 try{
  const result=await link.call({op,id:selected,...extra})
  if(epoch===run)toast(result.ok?'Продолжите на телефоне':'Недоступно для этого чата')
 }catch{if(run===epoch)lost()}
}
$('#ai').onclick=()=>handoff('assistant')
$('#tools').onclick=()=>{
 menuStart('Продолжить на телефоне')
 menu.append(node('p','','Выберите раздел. Подтверждение действий остаётся в Android.'))
 for(const [key,text] of [['contacts','Контакты'],['arena','Арена'],['radar','Radar AI']])cmd(text,()=>handoff('tools',{tool:key}))
 const r=rooms.find(r=>r.id===selected)
 if(r&&['GROUP','COMMUNITY'].includes(r.type))cmd('Управление чатом',()=>handoff('admin'))
}
$('#market').onclick=()=>{
 menuStart('Радар · Объявления')
 const search=node('input'),result=node('div');search.type='search';search.placeholder='Например, велосипед'
 menu.append(search)
 async function find(){
   if(!link||demo){result.textContent='Поиск по объявлениям доступен с телефоном.';return}
   const q=search.value,run=epoch;result.textContent='Ищем…'
   try{
    const data=await link.call({op:'radar',query:q})
    if(epoch!==run||!menu.open||search.value!==q)return
    result.replaceChildren()
    if(!data.cards?.length)result.textContent='По вашему запросу объявлений нет.'
    for(const c of data.cards||[]){
     const card=node('article')
     card.append(node('small','',[c.category,c.price].filter(Boolean).join(' · ')),node('b','',c.title),node('p','',c.description));result.append(card)
    }
   }catch{if(epoch===run)lost()}
 }
 cmd('Найти',find);cmd('✦ Radar AI на телефоне',()=>handoff('tools',{tool:'radar',text:search.value}));menu.append(result)
 search.onkeydown=e=>{if(e.key==='Enter')find()};find()
}
