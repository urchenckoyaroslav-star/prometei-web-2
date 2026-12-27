// Installation review belongs to one test, including in two-way exchanges.
const proofTarget=()=>location.hash.match(/^#install-([a-f0-9-]{36})$/i)?.[1];
function followReviewLink(id){
 if(!validAppId(id)||!me)return;
 if(liveTests.some(t=>t.id===id&&t.proof_state&&!t.left_at))focusProof(id);
 else status(localText('Review unavailable for this account.','Проверка недоступна для этого аккаунта.','Revisión no disponible para esta cuenta.'));
}
window.addEventListener('hashchange',()=>followReviewLink(proofTarget()));
const proofPath=t=>'/api/tests/'+t.id+'/installation';
const proofDue=t=>!t.left_at&&(t.tester===me?.id?['retry','expired'].includes(t.proof_state):t.proof_state==='pending');
const proofTitle=()=>localText('Installation','Установка','Instalación');
const proofProblem=()=>localText('Choose a readable PNG, JPEG or WebP up to 12 MB.','Выберите чёткий PNG, JPEG или WebP до 12 МБ.','Elige un PNG, JPEG o WebP legible de hasta 12 MB.');
const proofPrivacy=()=>localText('Hide names, email and notifications before sending.','Перед отправкой скройте имена, почту и уведомления.','Oculta nombres, correo y notificaciones antes de enviar.');
const proofLabels=()=>({
 needed:localText('One screenshot after installation','Один скриншот после установки','Una captura al instalar'),
 pending:localText('Waiting for the app owner','На проверке у владельца','Pendiente de revisión'),
 approved:localText('✓ Confirmed by the owner','✓ Владелец подтвердил установку','✓ Instalación confirmada'),
 retry:localText('Replacement requested','Нужен другой скриншот','Se solicitó otra captura'),
 expired:localText('Review expired. Send again.','Срок проверки истёк. Отправьте повторно.','Plazo agotado. Vuelve a enviar.')
});
function proofQueue(root){
 const list=liveTests.filter(proofDue);
 if(!list.length)return;
 const queue=group(root,'proof-queue','section');
 add(queue,'h3',localText('Needs attention','Требует внимания','Requiere atención')+' · '+list.length);
 for(const t of list)button(queue,(t.tester===me.id?proofLabels()[t.proof_state]:localText('Review','Проверить','Revisar')+' · '+t.tester_name)+' · '+t.name+' →',()=>focusProof(t.id));
}
function focusProof(id){
 openTest(id);
 const item=el('proof-'+id);
 if(item){item.tabIndex=-1;item.focus({preventScroll:true});item.scrollIntoView({block:'center'})}
}
async function compressScreenshot(file){
 if(!file||file.size>12*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error(proofProblem());
 const bitmap=await createImageBitmap(file);
 try{
  const scale=Math.min(1,1440/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');
  canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
  if(Math.min(canvas.width,canvas.height)<160)throw Error(proofProblem());
  const context=canvas.getContext('2d');
  context.fillStyle='white';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(bitmap,0,0,canvas.width,canvas.height);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.83));
  if(!blob||blob.size>1048576)throw Error(proofProblem());
  return blob;
 }finally{bitmap.close()}
}
function screenshotDialog(title,description,send){
 if(document.querySelector('dialog.photo-dialog'))return;
 const dialog=group(document.body,'photo-dialog','dialog');
 const heading=add(dialog,'h2',title);heading.id='photo-heading';dialog.setAttribute('aria-labelledby',heading.id);
 add(dialog,'p',description);
 add(dialog,'small',proofPrivacy());
 const input=add(dialog,'input','');input.type='file';input.accept='image/jpeg,image/png,image/webp';
 input.setAttribute('aria-label',title);
 const preview=add(dialog,'img','');preview.alt=title;preview.hidden=true;
 const warning=add(dialog,'p','');warning.setAttribute('role','status');
 const actions=group(dialog,'actions');
 let blob,serial=0;
 const cancel=button(actions,'Cancel',()=>dialog.close());
 const submit=button(actions,localText('Send screenshot','Отправить скриншот','Enviar captura'),async()=>{
  if(!blob)return;
  input.disabled=cancel.disabled=true;
  try{await send(blob);dialog.close()}
  catch(e){warning.textContent=e.message||tr('Request failed. Try again.')}
  finally{input.disabled=cancel.disabled=false}
 });
 submit.className='primary';submit.disabled=true;
 input.onchange=async()=>{
  const n=++serial;blob=null;submit.disabled=true;preview.hidden=true;warning.textContent='';
  try{
   const result=await compressScreenshot(input.files[0]);if(n!==serial)return;
   const reader=new FileReader();
   reader.onload=()=>{if(n===serial){preview.src=reader.result;preview.hidden=false;blob=result;submit.disabled=false}};
   reader.readAsDataURL(result);
  }catch{warning.textContent=proofProblem()}
 };
 dialog.oncancel=e=>{if(input.disabled)e.preventDefault()};
 dialog.onclose=()=>{serial++;dialog.remove()};
 dialog.showModal();
}
async function partnerAddress(t,buttonNode){
 const p=await api('/api/requests/'+t.request_id+'/contact');
 if(!validContact(p.prometei_contact))throw Error(tr('Contact available after acceptance'));
 const box=buttonNode.parentElement;
 if(!box)return;
 if(!box.querySelector('code'))contactBlock(box,p.prometei_contact,'PROMETEI contact');
}
function proofCard(row,t,own){
 if(!t.proof_state||t.left_at)return;
 const box=group(row,'proof','section');box.id='proof-'+t.id;box.dataset.state=t.proof_state;
 add(box,'h3',proofTitle()+' · '+t.name);
 const tag='#'+t.id.slice(0,8);
 add(box,'small',(own?'':t.tester_name+' · ')+tag);
 add(box,'strong',proofLabels()[t.proof_state]);
 if(t.proof_reason)add(box,'p',t.proof_reason);
 if(t.proof_state==='approved'){
  add(box,'small',new Date(t.proof_reviewed).toLocaleDateString(lang));return;
 }
 const path=proofPath(t);
 if(t.proof_state==='pending'){
  const native=t.proof_channel==='prometei';
  add(box,'p',(native?'PROMETEI':'TestSwap')+' · '+new Date(t.proof_sent).toLocaleString(lang));
  if(own)return;
  const check=group(box,'check','label');
  const tick=add(check,'input','');tick.type='checkbox';tick.disabled=!native;
  add(check,'span',localText('I checked the screenshot and confirm installation','Я проверил скриншот и подтверждаю установку','Revisé la captura y confirmo la instalación'));
  if(native){
   const guide=add(box,'p',localText('Check the screenshot in your PROMETEI conversation with ','Проверьте скриншот в PROMETEI в диалоге с ','Revisa la captura en PROMETEI con ')+t.tester_name);
   box.insertBefore(guide,check);
   const contact=button(box,'PROMETEI',()=>partnerAddress(t,contact));box.insertBefore(contact,check);
  }else{
   const image=add(box,'img','');image.alt=t.name;image.hidden=true;box.insertBefore(image,check);
   const view=button(box,localText('Show screenshot','Показать скриншот','Ver captura'),()=>{
    image.onload=()=>{tick.disabled=false;image.hidden=false;view.hidden=true};
    image.onerror=()=>status('Request failed. Try again.');
    image.src=path+'?rev='+encodeURIComponent(t.proof_revision);
   });
   box.insertBefore(view,check);
  }
  const decide=async(decision,reason)=>{
   await api(path+'/review','POST',{decision,revision:t.proof_revision,confirmed:tick.checked,reason});
   await refresh();focusProof(t.id);
  };
  const approve=button(box,localText('Confirm installation','Подтвердить установку','Confirmar instalación'),async()=>{
   if(tick.checked&&!tick.disabled)await decide('approved');
  });
  approve.className='primary';approve.disabled=true;
  tick.onchange=()=>{approve.disabled=!tick.checked};
  const change=group(box,'','details');
  add(change,'summary',localText('Request another screenshot','Попросить другой скриншот','Pedir otra captura'));
  const reason=add(change,'textarea','');reason.maxLength=240;
  reason.placeholder=localText('What is missing?','Что не видно на снимке?','¿Qué falta en la imagen?');
  reason.setAttribute('aria-label',reason.placeholder);
  const retry=button(change,localText('Send request','Запросить замену','Solicitar otra'),()=>decide('retry',reason.value.trim()));
  retry.disabled=true;reason.oninput=()=>{retry.disabled=reason.value.trim().length<3};
  return;
 }
 if(!own)return;
 const guide=localText('Show the app name and Open in Google Play or its first screen. No daily screenshots.','Покажите название и кнопку «Открыть» в Google Play или первый экран приложения. Ежедневные снимки не нужны.','Muestra el nombre y Abrir en Google Play o la pantalla inicial. Sin capturas diarias.');
 add(box,'p',guide);
 button(box,localText('Send in TestSwap chat','Отправить в чат TestSwap','Enviar al chat de TestSwap'),()=>{
  screenshotDialog(t.name,guide+' '+localText('Deleted on review or after 30 days.','Удалим после проверки или через 30 дней.','Se elimina tras la revisión o a los 30 días.'),async blob=>{
   const res=await fetch(path,{method:'PUT',body:blob,redirect:'error'});
   if(!res.ok)throw Error(tr(errors[(await res.json()).error]||'Request failed. Try again.'));
   await refresh();focusProof(t.id);
  });
 }).className='primary';
 if(!t.can_message_native)return;
 const external=group(box,'','details');
 add(external,'summary',localText('Send via PROMETEI','Отправить через PROMETEI','Enviar por PROMETEI'));
 add(external,'p',proofPrivacy()+' '+localText('Send it to your partner in the messenger, then return here.','Отправьте снимок партнёру в мессенджере и вернитесь сюда.','Envíala en el mensajero y vuelve aquí.'));
 button(external,localText('Copy test reference','Скопировать подпись и ссылку на проверку','Copiar referencia'),()=>copyText('TestSwap · '+t.name+' · '+tag+'\n'+location.origin+'/pilot?screen=tests#install-'+t.id,localText('Copied','Скопировано','Copiado'),external));
 const contact=button(external,'PROMETEI contact',()=>partnerAddress(t,contact));
 button(external,localText('Already sent in PROMETEI','Уже отправил в PROMETEI','Ya la envié por PROMETEI'),async()=>{
  if(!confirm(t.name+' · '+localText('Did you send the screenshot to the owner?','Уже отправили скриншот владельцу?','¿Enviaste la captura al propietario?')))return;
  await api(path,'PUT',{channel:'prometei',sent:true});await refresh();focusProof(t.id);
 });
}
