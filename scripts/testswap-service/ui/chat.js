(function swapPanel(){
 if(!document.querySelector('#nav')||!document.querySelector('#enter'))return;
 if(globalThis.chrome?.runtime?.id)chrome.runtime.onMessage.addListener(m=>{if(m.open)document.dispatchEvent(new Event('prometei-open'))});
 if(document.getElementById('prometei-web'))return;
 const host=document.createElement('div');host.id='prometei-web';(document.querySelector('.utilities')||document.body).append(host);
 const dom=host.attachShadow({mode:'open'});
 const $=s=>dom.querySelector(s),el=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text||'';return e};
 const tr=(ru,en,es)=>({ru,es}[document.documentElement.lang]||en);
 dom.innerHTML=`<style>:host{all:initial;color-scheme:dark;font:14px/1.45 system-ui,sans-serif;color:#edf5ff;--mint:#69efd4;--line:#273551;--base:#0d1629}*{box-sizing:border-box}button,input,textarea{font:inherit;color:inherit;border:0;border-radius:13px;background:#1b2943;padding:9px 13px}button{cursor:pointer;font-weight:620}button:hover{filter:brightness(1.23)}button:disabled{opacity:.45}button:focus-visible,input:focus,textarea:focus{outline:2px solid var(--mint)}[hidden]{display:none!important}#launch,section{position:fixed;right:20px;bottom:22px;z-index:2147483645;box-shadow:0 14px 55px #030a2050}#launch,.primary,#send{display:flex;align-items:center;justify-content:center;gap:10px;background:var(--mint);color:#092535}#launch{padding:13px 19px;border-radius:26px;font-size:13px;letter-spacing:1px;background:#101c36;color:var(--mint);border:1px solid #397678}section{display:flex;flex-direction:column;width:min(410px,96vw);height:min(700px,94dvh);background:var(--base);border:1px solid #354565;border-radius:26px;overflow:hidden}header,.row,.person,.entry,#tools{display:flex;align-items:center;gap:10px}header{padding:16px;background:linear-gradient(115deg,#1e3353,#16233d 50%,#1c2140);letter-spacing:1.3px}header button{font-size:21px;padding:3px 9px;background:#ffffff0d}#logo,.avatar,.orb{display:grid;place-items:center;background:linear-gradient(135deg,#78fadd,#5bc2f5);border-radius:14px;width:40px;height:40px;font:bold 22px system-ui;color:#0b2232}#logo{border-bottom-left-radius:4px;font-style:italic}.grow{flex:1;min-width:0}.grow,strong,small{overflow-wrap:anywhere}small{font-size:12px;color:#afbfdb;display:block;letter-spacing:0;margin-top:3px}i,.dot{font:600 11px system-ui;color:var(--mint)}h2{font-size:23px;margin:0 0 12px;letter-spacing:-.6px}#top{padding:16px 18px;background:#121e34;border-bottom:1px solid var(--line)}#top:empty,#notice:empty{display:none}input,textarea,.person,progress{width:100%}input{background:#0a1327}main{flex:1;overflow:auto;padding:12px;overscroll-behavior:contain;background:radial-gradient(ellipse at 95% 0%,#1b2945,transparent 68%)}.person{margin:0 0 9px;text-align:left;padding:15px;gap:13px;border:1px solid #2a3954;background:#16233a}.avatar{border-radius:50%;font-size:18px}.person:nth-child(even) .avatar{background:linear-gradient(135deg,#d3b6ff,#85aafa)}.arrow{font-size:21px;color:#a2b6d4}.empty{text-align:center;padding:36px 18px}.orb{margin:0 auto 28px;border-radius:50%;width:72px;height:72px;font-size:36px;box-shadow:0 0 0 10px #64ecd411,0 0 0 23px #64ecd408}.primary{margin:24px auto}p{color:#b0c1dc}.row{font-size:13px;margin-bottom:5px}.row strong{font-size:17px}.row button,#tools button,.more{font-size:12px;color:#b8e5ff;padding:7px 11px}.more{display:block;margin:auto}progress{display:block;height:5px;accent-color:var(--mint);margin:5px 0 9px}.thread{padding:18px}.msg{white-space:pre-wrap;width:fit-content;max-width:86%;overflow-wrap:anywhere;background:#24334d;padding:11px 15px;margin:0 0 10px;border-radius:18px 18px 18px 5px}.self{margin-left:auto;background:#13595a;border-radius:18px 18px 5px 18px}.msg small{font-size:10px;text-align:right;color:#c2d7e6}footer{padding:12px 14px;border-top:1px solid var(--line)}.entry{margin:10px 0}textarea{resize:none;font-size:15px}#send{font-size:20px;width:45px;height:45px}#terms{font-size:11px}#notice{padding:8px 14px;color:#ffdc9d}#tools{gap:6px;flex-wrap:wrap}@media(max-width:520px){#launch{bottom:85px;right:12px;font-size:10px;padding:10px}section{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0;padding-bottom:env(safe-area-inset-bottom)}textarea{font-size:16px}}section{width:min(454px,96vw);height:min(760px,94dvh);background:linear-gradient(160deg,#142641,#0a1121 44%);border-color:#3b5377}header{background:linear-gradient(120deg,#163950,#191e3b)}#tools{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;padding:3px 0 7px}#tools button{white-space:nowrap;flex:none;border:1px solid #334867;border-radius:18px}#launch{box-shadow:0 9px 34px #08172955}#launch b{background:#742d55;color:white;padding:2px 7px;border-radius:20px}.quote{background:transparent;padding:2px 6px;color:#bcf5ff;font-size:14px}.msg small{display:flex;align-items:center;justify-content:end;gap:7px}.person{transition:background .15s}.person:hover{background:#213650}.person .dot{color:#7dfbe6}.entry textarea{line-height:1.45;max-height:14dvh}main{min-height:50px}#top{max-height:24dvh;overflow:auto}button:focus-visible{outline:2px solid #62efcf}@media(max-width:540px){section{width:100vw;height:100dvh;right:0;bottom:0}footer{padding:8px}#top{max-height:21dvh}}@media(max-height:520px){#top{max-height:15dvh}header,footer{padding:4px 10px}}
 @media(max-width:960px){#launch{position:relative;inset:auto;width:39px;height:39px;padding:7px;font-size:0;letter-spacing:0;gap:0;box-shadow:none}#launch b{position:absolute;top:-6px;right:-5px;font-size:10px}}
 .shot{max-width:100%;max-height:300px;border-radius:10px}#tools button{max-width:220px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
 </style>
 <button id="launch" aria-label="PROMETEI Chat"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 17a9 9 0 1 0-14 0L4 22l6-2a9 9 0 0 0 9-3Z"/><path d="M8 10h8m-8 4h5"/></svg> PROMETEI <b hidden></b></button>
 <section hidden aria-label="PROMETEI Web" role="dialog">
 <header><button id="back" hidden>‹</button><div id="logo">P</div><div class="grow"><strong>PROMETEI <i>WEB</i></strong><small>TestSwap</small></div><button id="refresh">↻</button><button id="chatClose">×</button></header>
 <div id="top"></div><main></main><div id="notice" role="status"></div>
 <footer hidden><div id="tools"></div><div class="entry"><textarea rows="2" maxlength="1800"></textarea><button id="send">➤</button></div><small id="terms"></small></footer>
 </section>`;
 const panel=$('section'),main=$('main'),top=$('#top'),note=$('#notice'),field=$('textarea'),launch=$('#launch');
 const btn=(label,fn,cls='')=>{const b=el('button',cls,label);b.onclick=fn;return b};
 let user='',rooms=[],id='',generation=0,busy=false,view='',filter='',pending=false,earliest=0;
 const drafts=new Map(),seen=new Map(),attempts=new Map();
 const current=()=>rooms.find(r=>r.id===id);
 const join=r=>[r.title,r.other].filter(Boolean).join('  ⇄  ');
 const base='/api/swap-chat';
 async function api(url,payload){
   const response=await fetch(url,{cache:'no-store',credentials:'same-origin',redirect:'error',signal:AbortSignal.timeout(14000),
     ...(payload?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,user})}:{})});
   if(!response.ok)throw response.status;return response.json()
 }
 function reset(){
   generation++;rooms=[];user=id=filter=view='';drafts.clear();seen.clear();attempts.clear();field.value='';top.replaceChildren();main.replaceChildren();note.textContent='';$('footer').hidden=$('#back').hidden=true;badge()
 }
 function badge(){
   const n=rooms.filter(r=>r.latest&&seen.get(r.id)!==r.latest).length;
   $('b').hidden=!n;$('b').textContent=n
 }
 function move(next){
   if(id)drafts.set(id,field.value);
   generation++;id=next||'';view='';earliest=0;field.value=drafts.get(id)||'';main.replaceChildren();top.replaceChildren();note.textContent='';
   $('#back').hidden=!id;$('footer').hidden=true;main.className=id?'thread':'';
   if(!panel.hidden)sync()
 }
 function empty(title,detail,cta,fn){
   const box=el('div','empty');box.append(el('div','orb','✦'),el('h2','',title),el('p','',detail),btn(cta,fn,'primary'));main.replaceChildren(box)
 }
 function drawList(){
   const fresh=r=>Number(!!r.latest&&seen.get(r.id)!==r.latest);
   const rows=rooms.slice().sort((a,b)=>fresh(b)-fresh(a)).filter(r=>(join(r)+' '+r.partner).toLowerCase().includes(filter.toLowerCase()));
   main.replaceChildren();
   if(!rooms.length)return empty(tr('Найдите напарника','Find a partner','Busca un compañero'),tr('Примите приглашение в TestSwap. У каждого активного обмена появится свой чат.','Accept an invitation in TestSwap. Each active swap gets its own conversation.','Acepta una invitación en TestSwap. Cada intercambio activo tiene su chat.'),tr('Приглашения','Invitations','Invitaciones'),()=>{close();document.querySelector('#nav')?.querySelectorAll('button')[3]?.click()});
   if(!rows.length)main.append(el('p','',tr('Нет совпадений','No matches','Sin resultados')));
   for(const r of rows){
     const row=btn('',()=>move(r.id),'person'),info=el('div','grow');
     const unread=r.latest&&seen.get(r.id)!==r.latest;
     info.append(el('strong','',r.partner),el('small','',join(r)));
     row.append(el('span','avatar',r.partner.slice(0,1).toUpperCase()),info,el('span',unread?'dot':'arrow',r.paused?'Ⅱ':unread?'●':'›'));main.append(row)
   }
 }
 function list(){
   if(view!=='list'){
     view='list';const find=el('input','');find.type='search';find.value=filter;find.placeholder=tr('Найти партнёра или приложение','Find a partner or app','Buscar persona o app');find.oninput=()=>{filter=find.value;drawList()};
     top.replaceChildren(el('h2','',tr('Диалоги','Chats','Conversaciones')),find)
   }
   drawList()
 }
 function error(e){
   if(e===401){reset();if(!panel.hidden)empty(tr('Войти в TestSwap','Sign in to TestSwap','Accede a TestSwap'),tr('Подтвердите вход через PROMETEI на телефоне.','Confirm sign-in with PROMETEI on your phone.','Confirma el acceso con PROMETEI en el teléfono.'),tr('Войти','Sign in','Acceder'),()=>{close();document.querySelector('#enter').click()});return}
   if(e===403){reset();return}
   note.textContent=e===429?tr('Чат недоступен или слишком много сообщений. Попробуйте позже.','Chat unavailable or sending too fast. Try later.','Chat no disponible o demasiados mensajes.'):tr('Не удалось подключиться. Повторите ↻','Unable to connect. Retry ↻','Error de conexión. Reintenta ↻')
 }
 async function pause(){
   const r=current(),g=generation;
   if(!r||(!r.mine&&!confirm(tr('Приостановить этот чат для обоих участников?','Pause this chat for both participants?','¿Pausar este chat para ambos?'))))return;
   try{await api(base+'/'+r.id,{paused:!r.mine});if(g===generation)move(id)}catch(e){if(g===generation)error(e)}
 }
 function details(r){
   const key=JSON.stringify([r.id,r.tests,r.paused,r.mine,r.partner]);
   if(key===view)return;
   view=key;
   const head=el('div','row');head.append(el('strong','grow',r.partner),btn(r.mine?tr('Возобновить','Resume','Reanudar'):tr('Пауза','Pause','Pausa'),pause));
   top.replaceChildren(head);
   for(const test of r.tests||[]){
     const line=el('div','row');line.append(el('span','grow',test.name),el('i','',test.day?tr('День ','Day ','Día ')+test.day+' / '+test.total:tr('Ожидание','Waiting','En espera')));
     const bar=el('progress','');bar.max=test.total;bar.value=test.day;top.append(line,bar)
   }
   $('footer').hidden=r.paused;
   if(r.paused){main.replaceChildren(el('p','',tr('Чат на паузе','Chat paused','Chat en pausa')));return}
   const tools=$('#tools');tools.replaceChildren();
   const roomId=r.id, account=user;
   const fileButton=btn(tr('＋ Скриншот','＋ Screenshot','＋ Captura'),()=>{
    const nonce=crypto.randomUUID();
    screenshotDialog(join(r),tr('Для переписки. Для первой установки выберите «Установка» в чате. Хранится до 30 дней.','Chat photo only. Use Installation for proof. Kept up to 30 days.','Solo para el chat. Usa Instalación para verificar. Se guarda 30 días.'),async blob=>{
     if(roomId!==id||account!==user||panel.hidden)throw Error(tr('Чат изменился','Chat changed','Chat cambiado'));
     const response=await fetch(base+'/'+roomId+'/photo',{method:'POST',body:blob,redirect:'error',headers:{'X-Message-ID':nonce,'X-TestSwap-User':account}});
     if(!response.ok)throw Error(tr('Не отправлено. Проверьте чат и лимит 10 снимков в сутки.','Check chat access and the daily limit of 10 photos.','Comprueba el acceso y el límite diario de 10 fotos.'));
     if(id===roomId)await sync();
    });
   });

   for(const t of liveTests.filter(t=>t.request_id===roomId&&t.proof_state&&!t.left_at)){
    tools.append(btn(proofTitle()+' · '+t.name,()=>{close();focusProof(t.id)}));
   }
   tools.append(fileButton);
   function template(label,text){tools.append(btn(label,()=>insertDraft(text)))}
   template(tr('Привет','Hello','Hola'),tr('Привет! Давай сверим, что мы тестируем и на каких устройствах.','Hi! Shall we confirm the apps and devices we’re testing?','¡Hola! ¿Confirmamos las aplicaciones y dispositivos que vamos a probar?'));
   template(tr('Доступ','Access','Acceso'),tr('Не получается войти в тест. Можешь проверить ссылку и доступ к группе?','I can’t join the test. Could you check the link and group access?','No puedo unirme a la prueba. ¿Puedes revisar el enlace y el acceso al grupo?'));
   template(tr('Ошибка','Bug','Error'),tr('Устройство: \\nШаги: \\nОжидалось: \\nПолучилось: ','Device: \\nSteps: \\nExpected: \\nActual: ','Dispositivo: \\nPasos: \\nEsperado: \\nResultado: '));
   template(tr('Проверка','Retest','Verificar'),tr('Сможешь проверить ещё раз? Версия ','Could you retest version ','¿Puedes volver a probar la versión '));
   template(tr('Отзыв','Feedback','Opinión'),tr('Версия приложения — \nЧто понравилось — \nЧто можно улучшить — ','App version — \nWhat worked well — \nSuggested improvement — ','Versión — \nLo mejor — \nSugerencia — '));
   template('👍','👍 ');template('🙏','🙏 ');
   tools.append(btn(tr('Контакт','Contact','Contacto'),async()=>{
     const g=generation;
     try{const p=await api('/api/requests/'+r.id+'/contact');if(g!==generation)return;
       if(!/^0x[a-f0-9]{64}$/i.test(p.prometei_contact))throw 0;
       await navigator.clipboard.writeText(p.prometei_contact);
       if(g===generation)note.textContent=tr('Адрес скопирован для PROMETEI','PROMETEI address copied','Dirección de PROMETEI copiada')
     }catch{if(g===generation)note.textContent=tr('Откройте контакт в приглашении','Open contact in Invitations','Abre el contacto en Invitaciones')}
   }))
 }
 function insertDraft(text){
   const a=field.selectionStart,b=field.selectionEnd;
   if(field.value.length-b+a+text.length>1800){note.textContent=tr('До 1800 символов','1800 characters maximum','Máximo 1800 caracteres');return}
   field.setRangeText(text,a,b,'end');field.focus();field.dispatchEvent(new Event('input'))
 }
 field.oninput=()=>{field.style.height='auto';field.style.height=Math.min(120,field.scrollHeight+3)+'px'};
 function drawMessages(items,older=false){
   const bottom=main.scrollHeight-main.clientHeight-main.scrollTop<65,prev=main.scrollHeight;
   if(!older&&main.lastElementChild?.dataset.seq===String(items.at(-1)?.seq)&&items.length)return;
   if(!items.length&&!older){main.replaceChildren(el('p','hint',tr('Начните с вопроса о тесте.','Start with a question about the test.','Empieza con una pregunta sobre la prueba.')));return}
   const nodes=items.map(m=>{
     const bubble=el('div',m.self?'msg self':'msg',m.body);bubble.dataset.seq=m.seq;
     if(m.proof_test){
       bubble.replaceChildren(btn(proofTitle()+' · '+m.body+' →',()=>{close();focusProof(m.proof_test)}));
     }
     if(m.has_photo){
       const pic=el('img','shot','');pic.alt=tr('Скриншот','Screenshot','Captura');
       pic.loading='lazy';pic.src=base+'/'+id+'/photo/'+m.seq;
       const full=el('a','','');full.href=pic.src;full.target='_blank';full.rel='noopener noreferrer';full.append(pic);
       bubble.replaceChildren(full);
     }
     bubble.append(el('small','',new Date(m.sent).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})));
     const reply=btn('↩',()=>insertDraft('> '+m.body.replace(/\s+/g,' ').slice(0,130)+(m.body.length>130?'…':'')+'\n'),'quote');
     reply.title=tr('Ответить с цитатой','Quote reply','Citar mensaje');reply.setAttribute('aria-label',reply.title);
     bubble.lastChild.append(reply);return bubble
   });
   if(!older)main.replaceChildren();else main.querySelector('.more')?.remove();
   main.prepend(...nodes);earliest=items[0]?.seq;
   if(items.length===80)main.prepend(btn(tr('Ранее','Earlier','Anteriores'),()=>sync(true),'more'));
   if(older)main.scrollTop+=main.scrollHeight-prev;else if(bottom||!prev)main.scrollTop=main.scrollHeight
 }
 async function sync(older=false){
   if(panel.hidden||busy)return;
   busy=true;const g=generation;
   try{
     const data=await api(base);
     if(g!==generation)return;
     if(user&&user!==data.user){reset();return}
     user=data.user;rooms=data.rooms;badge();
     if(!id)return list();
     const r=current();if(!r)return move('');
     details(r);if(r.paused)return;
     const result=await api(base+'/'+id+(older&&earliest?'?before='+earliest:''));
     if(g!==generation)return;
     if(result.user!==user)return reset();
     drawMessages(result.messages,older);
     if(!older&&!document.hidden){seen.set(id,r.latest);badge()}
   }catch(e){if(g===generation){if(e===404&&id)move('');else error(e)}}
   finally{busy=false;if(g!==generation&&!panel.hidden)void sync()}
 }
 async function send(){
   const body=field.value.trim();if(!id||pending||!body||body.length>1800||current()?.paused)return;
   const g=generation,room=id;
   const prior=attempts.get(room),nonce=prior?.body===body?prior.nonce:crypto.randomUUID();
   attempts.set(room,{body,nonce});pending=true;$('#send').disabled=true;note.textContent='';
   try{
     await api(base+'/'+room,{body,nonce});
     attempts.delete(room);
     if(user&&id===room&&field.value.trim()===body){field.value='';drafts.delete(room);main.scrollTop=main.scrollHeight;await sync()}
     else if(drafts.get(room)?.trim()===body)drafts.delete(room)
   }catch(e){if(g===generation)error(e)}
   finally{pending=false;$('#send').disabled=false}
 }
 let lastBadge=0;
 async function refreshBadge(){
   if(!panel.hidden||busy||nav.hidden||document.hidden||Date.now()-lastBadge<20000)return;
   lastBadge=Date.now();const g=generation;
   try{
    const next=await api(base);
    if(g!==generation||!panel.hidden||nav.hidden)return;
    if(user&&next.user!==user){reset();badge();return}
    user=next.user;rooms=next.rooms;badge()
   }catch(e){if(g===generation&&e===401){reset();badge()}}
 }
 function close(){panel.hidden=true;launch.hidden=false;generation++;launch.focus()}
 function open(room=''){panel.hidden=false;launch.hidden=true;move(room);$('#chatClose').focus()}
 document.addEventListener('prometei-open',()=>open(id));
 launch.onclick=()=>open(id);$('#chatClose').onclick=close;$('#back').onclick=()=>move('');
 $('#refresh').onclick=()=>{note.textContent='';sync()};$('#send').onclick=send;
 field.placeholder=tr('Сообщение партнёру…','Message your partner…','Mensaje al compañero…');
 $('#terms').textContent=tr('Только TestSwap · сервер до 30 дней · без сквозного шифрования','TestSwap only · server history 30 days · no end-to-end encryption','Solo TestSwap · servidor 30 días · sin cifrado de extremo a extremo');
 for(const [k,l] of Object.entries({back:tr('Назад','Back','Volver'),chatClose:tr('Закрыть','Close','Cerrar'),refresh:tr('Обновить','Refresh','Actualizar'),send:tr('Отправить','Send','Enviar')}))$('#'+k).setAttribute('aria-label',l);
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}};
 panel.onkeydown=e=>{if(e.key==='Escape')close()};
 const nav=document.querySelector('#nav');
 const visible=()=>{if(nav.hidden){reset();if(!panel.hidden)close()}launch.hidden=nav.hidden&&location.hash!=='#prometei-chat'||!panel.hidden};
 new MutationObserver(()=>{visible();if(nav.hidden){lastBadge=0;badge()}else refreshBadge()}).observe(nav,{attributeFilter:['hidden']});visible();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
 window.addEventListener('pagehide',()=>{reset();close()});
 setInterval(()=>{if(!document.hidden&&!panel.hidden)sync()},6000);
 if(location.hash==='#prometei-chat')open();else refreshBadge();
 setInterval(refreshBadge,25000);
 document.addEventListener('visibilitychange',refreshBadge);
 window.addEventListener('hashchange',()=>{if(location.hash==='#prometei-chat'&&panel.hidden)open(id)});

 document.addEventListener('prometei-room',e=>{const key=e.target.getAttribute('data-room');if(/^[a-f0-9-]{36}$/i.test(key))open(key)})
})();
