const localText=(en,ru,es)=>({en,ru,es})[lang];
const instantLabel=()=>localText('Instant volunteer access','Сразу для добровольцев','Acceso voluntario inmediato');
for(const preset of el('task-presets').children)preset.onclick=()=>{
 const field=form.elements.tasks;
 const lines=field.value.split('\n').filter(Boolean);
 if(!lines.includes(preset.textContent))lines.push(preset.textContent);
 if(lines.join('\n').length<=field.maxLength)field.value=lines.join('\n');
 field.focus();
};
const taskFields=['tasks','feedback','issues'];
function syncFast(){
 for(const a of document.querySelectorAll('[data-agent]')){
  a.href='/guides/ai-agents?lang='+lang;
  a.textContent=localText('AI agents ↗','ИИ-агентам ↗','Agentes IA ↗');
 }
 if(el('google-sign-in')){
  el('google-sign-in').textContent=localText('Sign in with Google','Войти через Google','Entrar con Google');
  el('google-sign-in').onclick=rememberPlan;
 }
 document.querySelector('.agent-foot a').textContent=localText('Support TestSwap','Поддержать TestSwap','Apoyar TestSwap');
 el('jump').textContent=localText('Browse tests ↓','Выбрать тест ↓','Ver pruebas ↓');
 el('guest-search').placeholder=growthText('search');
 el('enter').textContent=localText('Sign in','Войти','Entrar')+' · PROMETEI';
 for(const b of el('durations').children){
  if(+b.dataset.days)b.textContent=localText(b.dataset.days+'d',b.dataset.days+' дн.',b.dataset.days+' d');
  b.setAttribute('aria-label',+b.dataset.days?lengthLabel({duration_days:+b.dataset.days}):tr('Any length'));
 }
 el('quick-match').textContent=localText('Find a match','Подобрать тест','Buscar prueba');
}
function planToday(root){
 proofQueue(root);
 const active=liveTests.filter(t=>t.tester===me.id&&testIsOpen(t));
 if(!active.length)return;
 const due=active.filter(t=>{const d=testDay(t);return d&&!t.notes?.some(n=>Number(n.day)===d)});
 const waiting=active.filter(t=>!t.joined_at);
 const done=active.length-due.length-waiting.length;
 const box=group(root,'today-panel','section');
 add(box,'h2',tr('Today')+' · '+done+' / '+active.length);
 const bar=add(box,'progress','');bar.max=active.length;bar.value=done;bar.setAttribute('aria-label',tr('Today'));
 for(const t of [...waiting,...due]){
  const task=t.joined_at?localText('Add report','Записать результат','Registrar resultado'):localText('Start setup','К установке','Instalar');
  button(box,t.name+' · '+task+' →',()=>openTest(t.id));
 }
 if(done===active.length)add(box,'p',localText('All reports saved for today.','Все отчёты за сегодня сохранены.','Informes de hoy guardados.'));
}
function reportHints(journal,field){
 const hints=group(journal,'report-hints');
 const options=[
 [localText('Report a bug','Ошибка','Error'),localText('Device / Android / build\nSteps\nExpected\nObserved','Устройство / Android / сборка\nШаги\nОжидалось\nПолучилось','Dispositivo / Android / versión\nPasos\nEsperado\nObservado')],
 [localText('Check a feature','Проверка функции','Probar función'),localText('What you tested and what happened','Что проверили и что получилось','Qué probaste y qué ocurrió')]
 ];
 for(const [label,hint] of options)button(hints,label,()=>{field.placeholder=hint;field.rows=5;field.focus()});
}
function appDetails(box,app){
 for(const field of taskFields){
  if(!app[field])continue;
  add(box,'h3',form.elements[field].labels[0].querySelector('span').textContent);
  add(box,'p',app[field]).className='instructions';
 }
 if(app.completed_with_notes>0)add(box,'small',localText('Completed tests with reports','Завершённые тесты с отчётами','Pruebas terminadas con informes')+' · '+app.completed_with_notes);
}
el('quick-match').onclick=()=>{
 const available=selectApps(cachedApps,{...filters(),open:true},matches,tr);
 const score=a=>Number(a.instant_volunteers)*8+(a.kind==='closed'?4:0)+(a.lang===lang?2:0)+(a.completed_with_notes>0?1:0);
 const best=available.sort((a,b)=>score(b)-score(a))[0];
 if(best)openApp(best,false);
 else status('No open match for these filters.');
};
