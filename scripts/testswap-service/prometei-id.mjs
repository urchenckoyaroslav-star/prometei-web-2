// PROMETEI ID v1: a dedicated Android Keystore P-256 identity, NOT an asserted
// messenger contact code. Keep disabled until Android integration and security tests pass.
import {readFileSync} from 'node:fs';
import QRCode from 'qrcode';
import {createHash,randomBytes,randomUUID,createPublicKey,verify} from 'node:crypto';
const pilotPage = readFileSync(new URL('./testswap-pilot.html', import.meta.url), 'utf8');
const token=()=>randomBytes(32).toString('base64url');
const hash=s=>createHash('sha256').update(s).digest('hex');
const validToken=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{43}$/.test(s);
const cookie=(req,key)=>String(req.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(key+'='))?.slice(key.length+1)||'';
const opts={httpOnly:true,secure:true,sameSite:'strict',path:'/'};
const fail=(res,status,error)=>res.status(status).json({error});
export const message=(origin,id)=>Buffer.from('PROMETEI-ID/1\n'+origin+'\n'+id+'\n','utf8');
export function verifyProof(origin,id,publicKey,signature){
 if(!validToken(id)||typeof publicKey!=='string'||typeof signature!=='string'||! /^[A-Za-z0-9_-]{100,150}$/.test(publicKey)||! /^[A-Za-z0-9_-]{80,110}$/.test(signature))return null;
 try{
  const key=createPublicKey({key:Buffer.from(publicKey,'base64url'),format:'der',type:'spki'});
  if(key.asymmetricKeyType!=='ec'||key.asymmetricKeyDetails?.namedCurve!=='prime256v1')return null;
  if(!verify('sha256',message(origin,id),key,Buffer.from(signature,'base64url')))return null;
  return hash(key.export({type:'spki',format:'der'}));
 }catch{return null}
}
export async function mountPrometeiId(app,pool,origin){
 await pool.query('ALTER TABLE ts_users ALTER COLUMN google_sub DROP NOT NULL');
 await pool.query('ALTER TABLE ts_users ADD COLUMN IF NOT EXISTS prometei_id text UNIQUE');
 await pool.query('CREATE TABLE IF NOT EXISTS ts_prometei_flows(id text PRIMARY KEY,browser_hash text NOT NULL,expires_at timestamptz NOT NULL,identity text)');
 await pool.query('ALTER TABLE ts_prometei_flows ADD COLUMN IF NOT EXISTS enrollment_fingerprint text');
 const allowedIdentities=new Set((process.env.PROMETEI_ID_ALLOWED_FINGERPRINTS||'')
  .split(',')
  .map(value=>value.trim().toLowerCase())
  .filter(value=>/^[a-f0-9]{64}$/.test(value)));
 const rate=new Map();
 function limit(req,res,next){
  const now=Date.now(),key=req.ip||'unknown';
  for(const [k,v] of rate)if(v.until<=now)rate.delete(k);
  let v=rate.get(key);
  if(!v){if(rate.size>=10000)return fail(res,429,'rate_limited');v={until:now+60000,n:0};rate.set(key,v)}
  if(++v.n>90)return fail(res,429,'rate_limited');
  next();
 }
 app.get('/pilot', (req,res) => {
  const nonce = token();
  res.set('Content-Security-Policy', "default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  res.type('html').send(pilotPage.replace('__PILOT_NONCE__', nonce));
 });
 app.get('/.well-known/assetlinks.json',(req,res)=>res.json([{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"com.meshnetwork.app","sha256_cert_fingerprints":["2F:A2:24:E0:40:F9:53:23:3C:4B:29:86:62:A0:8E:9F:0D:DD:0A:1E:A6:2C:D3:32:20:EA:EC:79:98:4F:34:B1"]}}]));
 function sendQuickPage(res,html){const nonce=token();res.set('Content-Security-Policy',"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");res.type('html').send(html.replace('__NONCE__',nonce));}
 app.get('/auth/prometei',limit,(req,res)=>sendQuickPage(res,"<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>PROMETEI Quick ID · TestSwap</title><style>*{box-sizing:border-box}[hidden]{display:none!important}body{font:16px system-ui;background:radial-gradient(ellipse at top,#153f46,#0d1422 65%);color:#f2f5ff;margin:0;padding:20px;min-height:100vh}main{max-width:590px;margin:3vh auto;padding:clamp(18px,5vw,32px);border:1px solid #396b76;border-radius:26px;background:#142233;box-shadow:0 15px 50px #0005}header{display:flex;align-items:center;justify-content:space-between;gap:10px}h1{color:#7cefe0;font-size:clamp(26px,6vw,36px);letter-spacing:-.045em}h2{font-size:19px}p{line-height:1.6;color:#c7d7e6}a,button,select{font:inherit;color:#e8f5ff}button,.action{display:block;text-align:center;width:100%;min-height:49px;border:1px solid #65dfcf;border-radius:13px;background:#174b50;color:#abfff0;padding:13px;font-weight:750;text-decoration:none;cursor:pointer;margin:10px 0}button:disabled{opacity:.55;cursor:wait}.secondary{background:#263148;color:#e4efff;border-color:#526b88}select{background:#182b40;padding:8px;border:1px solid #4b6c83;border-radius:9px}code{display:block;overflow-wrap:anywhere;font:14px monospace;background:#0b1421;padding:12px;border-radius:9px;color:#83e3d9;margin:10px 0}#code{font:700 24px monospace;color:#ffd58e;letter-spacing:.08em}#status{min-height:25px;overflow-wrap:anywhere}#qr{width:200px;height:200px;border:12px solid white;border-radius:12px;background:white;display:block;margin:12px auto;image-rendering:pixelated}.step{display:flex;align-items:flex-start;gap:10px;margin:12px 0}.step b{background:#214c56;color:#a3f9e8;border-radius:50%;width:30px;height:30px;display:grid;place-items:center;flex:none}.step span{line-height:1.45}.panel{border:1px solid #355063;border-radius:16px;padding:16px;margin:14px 0}summary{cursor:pointer;color:#9cc9f6;font-weight:700}.hint{font-size:13px;color:#a9c2d6}.gold{color:#ffda8c}a:focus-visible,button:focus-visible{outline:2px solid #ffda76;outline-offset:3px}</style><main><header><strong>TestSwap · PROMETEI</strong><select id=\"lang\" aria-label=\"Language\"><option value=\"en\">EN</option><option value=\"ru\">RU</option><option value=\"es\">ES</option></select></header><h1>PROMETEI Quick ID</h1><p data-t=\"intro\"></p><div class=\"step\"><b>1</b><span data-t=\"step1\"></span></div><div class=\"step\"><b>2</b><span data-t=\"step2\"></span></div><div class=\"step\"><b>3</b><span data-t=\"step3\"></span></div><button id=\"start\" data-t=\"start\"></button><p id=\"status\" role=\"status\" aria-live=\"polite\"></p><div id=\"details\" hidden><div class=\"panel\"><div class=\"gold\" data-t=\"compare\"></div><strong id=\"code\"></strong><p class=\"hint\" data-t=\"newversion\"></p><a id=\"open\" class=\"action\" data-t=\"open\"></a><img id=\"qr\" hidden alt=\"QR\"><p class=\"hint\" data-t=\"scan\"></p></div><details class=\"panel\"><summary data-t=\"manual\"></summary><p data-t=\"manualhelp\"></p><code id=\"request\"></code><button id=\"copy\" class=\"secondary\" data-t=\"copy\"></button></details></div><details><summary data-t=\"help\"></summary><p data-t=\"safe\"></p><p data-t=\"pilot\"></p></details><a href=\"https://play.google.com/store/apps/details?id=com.meshnetwork.app\" class=\"action secondary\" data-t=\"install\"></a><a href=\"/pilot\" data-t=\"back\"></a></main><script nonce=\"__NONCE__\">\nconst dict={en:{intro:\"One account. No password, email or SMS.\",step1:\"Install or update PROMETEI on Android.\",step2:\"Open PROMETEI on your phone or scan the QR from your computer (v166+).\",step3:\"Compare the code in PROMETEI and approve. TestSwap opens automatically.\",start:\"Start secure sign-in\",compare:\"Compare this code in your app:\",newversion:\"Quick link and QR require PROMETEI v166+; v165 supports manual copy.\",open:\"Open PROMETEI (v166+)\",scan:\"On a computer? Scan with your phone camera.\",manual:\"Use PROMETEI v165 or enter manually\",manualhelp:\"Copy the request, open PROMETEI → Profile → PROMETEI ID, paste, tap Verify, compare the code and approve.\",copy:\"Copy request\",help:\"Security and access\",safe:\"Never approve a request you did not start. Your signing key stays on your phone.\",pilot:\"Developer pilot: only approved test devices can sign in. Public registration is not yet open.\",install:\"Install / update PROMETEI\",back:\"Back to TestSwap\",waiting:\"Waiting for confirmation…\",copied:\"Copied. Open PROMETEI → Profile → PROMETEI ID.\",expired:\"Request expired. Start again.\",error:\"Connection unavailable. Try again.\",enroll:\"This device requires administrator approval. Public fingerprint: \"},ru:{intro:\"Один аккаунт. Без пароля, почты и SMS.\",step1:\"Установи или обнови PROMETEI на Android.\",step2:\"Нажми «Открыть PROMETEI» на телефоне или сканируй QR с компьютера (v166+).\",step3:\"Сверь код в PROMETEI и подтверди вход. TestSwap откроется автоматически.\",start:\"Начать безопасный вход\",compare:\"Сверь этот код в приложении:\",newversion:\"Быстрая ссылка и QR требуют PROMETEI v166+. В v165 доступен ручной ввод.\",open:\"Открыть PROMETEI (v166+)\",scan:\"На компьютере? Отсканируй QR камерой телефона.\",manual:\"Вход для v165 или вручную\",manualhelp:\"Скопируй запрос, открой PROMETEI → Профиль → PROMETEI ID, вставь запрос, нажми «Проверить», сверь код и подтверди.\",copy:\"Скопировать запрос\",help:\"Безопасность и доступ\",safe:\"Не подтверждай чужие запросы. Ключ подписи остаётся на телефоне.\",pilot:\"Тестовый режим: вход только с разрешённых устройств. Публичная регистрация пока закрыта.\",install:\"Установить / обновить PROMETEI\",back:\"Назад в TestSwap\",waiting:\"Ожидаем подтверждения…\",copied:\"Скопировано. Открой PROMETEI → Профиль → PROMETEI ID.\",expired:\"Запрос истёк. Начни снова.\",error:\"Нет соединения. Попробуй ещё раз.\",enroll:\"Устройству требуется разрешение администратора. Публичный отпечаток: \"},es:{intro:\"Una cuenta. Sin contraseña, correo ni SMS.\",step1:\"Instala o actualiza PROMETEI en Android.\",step2:\"Abre PROMETEI en tu teléfono o escanea el QR del ordenador (v166+).\",step3:\"Compara el código en PROMETEI y confirma. TestSwap se abre automáticamente.\",start:\"Iniciar acceso seguro\",compare:\"Compara este código en tu app:\",newversion:\"El enlace rápido y QR requieren PROMETEI v166+. v165 permite copiar.\",open:\"Abrir PROMETEI (v166+)\",scan:\"¿En un ordenador? Escanea con la cámara del teléfono.\",manual:\"Acceso para v165 o manual\",manualhelp:\"Copia la solicitud, abre PROMETEI → Perfil → PROMETEI ID, pega, verifica y confirma el código.\",copy:\"Copiar solicitud\",help:\"Seguridad y acceso\",safe:\"No apruebes solicitudes ajenas. Tu clave permanece en el teléfono.\",pilot:\"Piloto: solo dispositivos autorizados. El registro público todavía está cerrado.\",install:\"Instalar / actualizar PROMETEI\",back:\"Volver a TestSwap\",waiting:\"Esperando confirmación…\",copied:\"Copiado. Abre PROMETEI → Perfil → PROMETEI ID.\",expired:\"Solicitud caducada. Inténtalo de nuevo.\",error:\"Sin conexión. Inténtalo de nuevo.\",enroll:\"El dispositivo necesita autorización. Huella pública: \"}};\nconst el=id=>document.getElementById(id);let lang=new URLSearchParams(location.search).get(\"lang\")||navigator.language.slice(0,2);if(!dict[lang])lang=\"en\";let epoch=0,current=null;const t=k=>dict[lang][k];function translate(){document.documentElement.lang=lang;el(\"lang\").value=lang;document.querySelectorAll(\"[data-t]\").forEach(n=>n.textContent=t(n.dataset.t));}el(\"lang\").onchange=()=>{lang=el(\"lang\").value;translate()};translate();const post=async(path,body)=>fetch(\"/auth/prometei/\"+path,{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(body)});el(\"start\").onclick=async()=>{const run=++epoch;el(\"start\").disabled=true;el(\"details\").hidden=true;el(\"qr\").hidden=true;try{const r=await post(\"start\",{});if(!r.ok)throw Error();const f=await r.json();current=f;el(\"request\").textContent=f.id;el(\"code\").textContent=f.verification_code;el(\"open\").href=location.origin+\"/open-prometei#\"+f.id;el(\"open\").setAttribute(\"referrerpolicy\",\"no-referrer\");el(\"details\").hidden=false;el(\"start\").hidden=true;if(typeof f.qr===\"string\"&&f.qr.startsWith(\"data:image/png;base64,\")){el(\"qr\").src=f.qr;el(\"qr\").hidden=false}el(\"status\").textContent=t(\"waiting\");const deadline=Date.now()+f.expires_in*1000;while(epoch===run&&Date.now()<deadline){await new Promise(resolve=>setTimeout(resolve,2500));const p=await post(\"finish\",{id:f.id});if(p.status===202){const j=await p.json();if(j.status===\"enrollment_required\"){el(\"status\").textContent=t(\"enroll\")+j.fingerprint;el(\"details\").hidden=true;return}continue}if(!p.ok)break;const j=await p.json();if(j.status===\"authenticated\"){location.replace(\"/pilot\");return}}el(\"status\").textContent=t(\"expired\")}catch{el(\"status\").textContent=t(\"error\")}finally{current=null;el(\"details\").hidden=true;el(\"start\").hidden=false;el(\"start\").disabled=false}};if(new URLSearchParams(location.search).get(\"start\")===\"1\"){history.replaceState(null,\"\",location.pathname+\"?lang=\"+encodeURIComponent(lang));el(\"start\").click()}el(\"copy\").onclick=async()=>{if(!current)return;try{await navigator.clipboard.writeText(current.id);el(\"status\").textContent=t(\"copied\")}catch{const range=document.createRange();range.selectNodeContents(el(\"request\"));getSelection().removeAllRanges();getSelection().addRange(range)}};</script></html>"));
 app.get('/open-prometei',limit,(req,res)=>sendQuickPage(res,"<!doctype html><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta charset=\"utf-8\"><title>PROMETEI Quick ID</title><style>body{font:18px system-ui;max-width:550px;margin:30px auto;padding:20px;background:#101a2a;color:#eef5ff}a{color:#75e9df}code{overflow-wrap:anywhere}</style><h1>PROMETEI Quick ID</h1><p>Update PROMETEI to use the direct link. For v165, copy the request below and open Profile → PROMETEI ID.</p><p>Обновите PROMETEI для быстрого входа. Для v165 скопируйте запрос и откройте Профиль → PROMETEI ID.</p><code id=\"request\"></code><p><button id=\"copy\">Copy / Скопировать</button></p><a href=\"https://play.google.com/store/apps/details?id=com.meshnetwork.app\">Google Play</a><script nonce=\"__NONCE__\">const id=location.hash.slice(1);if(/^[A-Za-z0-9_-]{43}$/.test(id)){document.getElementById(\"request\").textContent=id;document.getElementById(\"copy\").onclick=()=>navigator.clipboard.writeText(id)}else{document.getElementById(\"copy\").disabled=true}</script>"));
 app.post('/auth/prometei/start',limit,async(req,res)=>{
  const old=cookie(req,'__Host-pid-flow');
  if(validToken(old))await pool.query('DELETE FROM ts_prometei_flows WHERE browser_hash=$1',[hash(old)]);
  await pool.query('DELETE FROM ts_prometei_flows WHERE expires_at<=now()');
  const id=token(),secret=token();
  await pool.query("INSERT INTO ts_prometei_flows(id,browser_hash,expires_at) VALUES($1,$2,now()+interval '3 minutes')",[id,hash(secret)]);
  res.cookie('__Host-pid-flow',secret,{...opts,maxAge:180000});
  const qr=await QRCode.toDataURL(origin+'/open-prometei#'+id,{width:240,margin:2,errorCorrectionLevel:'M'});
  res.json({id,origin,verification_code:hash(id).slice(0,8).toUpperCase(),expires_in:180,qr});
 });
 // Android submits proof directly over HTTPS, without browser cookies.
 // The native app must fetch the challenge and explicitly confirm the browser's displayed
 // verification code and the allowlisted HTTPS origin before signing.
 app.get('/auth/prometei/challenge/:id',limit,async(req,res)=>{
  const id=req.params.id;if(!validToken(id))return fail(res,400,'invalid_challenge');
  const r=await pool.query('SELECT id FROM ts_prometei_flows WHERE id=$1 AND identity IS NULL AND expires_at>now()',[id]);
  if(!r.rowCount)return fail(res,404,'expired_or_used');
  res.json({id,origin,verification_code:hash(id).slice(0,8).toUpperCase(),message:message(origin,id).toString('utf8')});
 });
 app.post('/auth/prometei/approve',limit,async(req,res)=>{
  const {id,public_key,signature}=req.body||{};
  const identity=verifyProof(origin,id,public_key,signature);
  if(!identity)return fail(res,400,'invalid_proof');
  if(!allowedIdentities.has(identity)){
   await pool.query('UPDATE ts_prometei_flows SET enrollment_fingerprint=$2 WHERE id=$1 AND identity IS NULL AND enrollment_fingerprint IS NULL AND expires_at>now()',[id,identity]);
   return fail(res,403,'pilot_access_denied');
  }
  const r=await pool.query('UPDATE ts_prometei_flows SET identity=$2 WHERE id=$1 AND identity IS NULL AND expires_at>now() RETURNING id',[id,identity]);
  if(!r.rowCount)return fail(res,409,'expired_or_used');
  res.json({ok:true});
 });
 app.post('/auth/prometei/finish',limit,async(req,res)=>{
  const id=req.body?.id,secret=cookie(req,'__Host-pid-flow');
  if(!validToken(id)||!validToken(secret))return fail(res,400,'invalid_flow');
  const db=await pool.connect();
  try{
   await db.query('BEGIN');
   const r=await db.query('SELECT identity,enrollment_fingerprint FROM ts_prometei_flows WHERE id=$1 AND browser_hash=$2 AND expires_at>now() FOR UPDATE',[id,hash(secret)]);
   if(!r.rowCount){await db.query('ROLLBACK');return fail(res,404,'expired_or_invalid')}
   const identity=r.rows[0].identity;
   if(!identity){await db.query('ROLLBACK');const fingerprint=r.rows[0].enrollment_fingerprint;return res.status(202).json(fingerprint?{status:'enrollment_required',fingerprint}:{status:'pending'})}
   if(!allowedIdentities.has(identity)){await db.query('ROLLBACK');return fail(res,403,'pilot_access_denied')}
   const u=await db.query("INSERT INTO ts_users(id,prometei_id,display_name) VALUES($1,$2,'PROMETEI user') ON CONFLICT(prometei_id) DO UPDATE SET prometei_id=excluded.prometei_id RETURNING id",[randomUUID(),identity]);
   const raw=token(),old=cookie(req,'__Host-ts-session');
   if(old)await db.query('DELETE FROM ts_auth_sessions WHERE hash=$1',[hash(old)]);
   await db.query("INSERT INTO ts_auth_sessions VALUES($1,$2,now()+interval '30 days')",[hash(raw),u.rows[0].id]);
   await db.query('DELETE FROM ts_prometei_flows WHERE id=$1',[id]);
   await db.query('COMMIT');
   res.clearCookie('__Host-pid-flow',opts);
   res.cookie('__Host-ts-session',raw,{httpOnly:true,secure:true,sameSite:'lax',path:'/',maxAge:30*86400000});
   res.json({status:'authenticated'});
  }catch(e){await db.query('ROLLBACK');throw e}finally{db.release()}
 });
}
