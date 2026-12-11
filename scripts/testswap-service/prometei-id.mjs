// PROMETEI ID v1: a dedicated Android Keystore P-256 identity, NOT an asserted
// messenger contact code. Keep disabled until Android integration and security tests pass.
import {readFileSync} from 'node:fs';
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
 app.get('/auth/prometei',limit,(req,res)=>{
  res.set('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  res.type('html').send('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PROMETEI ID — pilot</title><style>body{font:16px system-ui;background:#0d1422;color:#f2f5ff;padding:24px}main{max-width:480px;margin:8vh auto;padding:25px;border:1px solid #94744d;border-radius:22px;background:#172233}h1{color:#ffca87}button{padding:14px;border:1px solid #e7ac68;border-radius:12px;background:#392b1e;color:#ffdaac;font:inherit;cursor:pointer}code{display:block;overflow-wrap:anywhere;padding:16px;background:#0b1421;margin:12px 0;color:#78e4d9}p{line-height:1.6}</style><main><h1>✦ PROMETEI ID</h1><p>Developer pilot. Requires an updated PROMETEI app. Never share the request with another person.</p><button id="start">Create sign-in request</button><p id="status" role="status"></p><div id="details" hidden><p>Open the PROMETEI ID screen in your own phone, enter this request, and compare the verification code before approving:</p><code id="request"></code><p>Verification code: <strong id="code"></strong></p><button id="copy">Copy request</button></div><script>const el=id=>document.getElementById(id);let epoch=0;const post=async(path,body)=>fetch("/auth/prometei/"+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});el("start").onclick=async()=>{const run=++epoch;el("start").disabled=true;el("details").hidden=true;try{const r=await post("start",{});if(!r.ok)throw Error();const f=await r.json();el("request").textContent=f.id;el("code").textContent=f.verification_code;el("details").hidden=false;el("status").textContent="Waiting for confirmation on your phone…";const deadline=Date.now()+f.expires_in*1000;while(epoch===run&&Date.now()<deadline){await new Promise(resolve=>setTimeout(resolve,3000));const p=await post("finish",{id:f.id});if(p.status===202){const j=await p.json();if(j.status==="enrollment_required"){el("status").textContent="Pilot access is restricted. Give this public device fingerprint to the project administrator: "+j.fingerprint;el("details").hidden=true;return}continue;}if(!p.ok)break;const j=await p.json();if(j.status==="authenticated"){location.replace("/pilot");return}}el("status").textContent="Request expired. Create a new one."}catch{el("status").textContent="Service unavailable. Try again."}finally{el("start").disabled=false}};el("copy").onclick=async()=>{try{await navigator.clipboard.writeText(el("request").textContent)}catch{el("status").textContent="Select and copy the request manually."}}</script></main></html>');
 });
 app.post('/auth/prometei/start',limit,async(req,res)=>{
  const old=cookie(req,'__Host-pid-flow');
  if(validToken(old))await pool.query('DELETE FROM ts_prometei_flows WHERE browser_hash=$1',[hash(old)]);
  await pool.query('DELETE FROM ts_prometei_flows WHERE expires_at<=now()');
  const id=token(),secret=token();
  await pool.query("INSERT INTO ts_prometei_flows(id,browser_hash,expires_at) VALUES($1,$2,now()+interval '3 minutes')",[id,hash(secret)]);
  res.cookie('__Host-pid-flow',secret,{...opts,maxAge:180000});
  res.json({id,origin,verification_code:hash(id).slice(0,8).toUpperCase(),expires_in:180});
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
