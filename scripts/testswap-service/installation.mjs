import express from 'express';
import sharp from 'sharp';
import {randomUUID} from 'node:crypto';

// No row for a legacy assignment. One independent review per direction of a swap.
export const installSchema=`CREATE TABLE IF NOT EXISTS ts_installations(
 test_id uuid PRIMARY KEY REFERENCES ts_tests(id) ON DELETE CASCADE,
 state text NOT NULL DEFAULT 'needed' CHECK(state IN ('needed','pending','approved','retry','expired')),
 channel text CHECK(channel IN ('chat','prometei')), revision uuid, image bytea, submitted_at timestamptz, reviewed_at timestamptz, reason text,
 CHECK ((state='pending' AND channel='chat')=(image IS NOT NULL))
)`;

export const clearExpired=`UPDATE ts_installations SET state='expired',image=NULL
 WHERE state='pending' AND submitted_at<=now()-interval '30 days'`;

export async function prepareImage(bytes){
 if(!Buffer.isBuffer(bytes)||!bytes.length||bytes.length>1048576)return null;
 try{
  const source=sharp(bytes,{limitInputPixels:4000000,failOn:'warning'});
  const meta=await source.metadata();
  if(meta.format!=='jpeg'||Math.min(meta.width,meta.height)<160||meta.pages>1)return null;
  // Decode and re-encode without EXIF, location, profile or the original filename.
  return await source.rotate().resize(1200,1200,{fit:'inside',withoutEnlargement:true})
   .webp({quality:82,effort:3}).toBuffer();
 }catch{return null}
}

export const imageParser=express.raw({type:'image/jpeg',limit:'1mb',inflate:false});

export function mountInstallations(app,{auth,idGuard,pool,one,error,uuid}){
 const path='/api/tests/:id/installation';
 const clean=()=>pool.query(clearExpired).catch(()=>console.error('Installation expiry failed'));
 clean();
 setInterval(clean,3600000).unref();

 app.get(path,idGuard,auth,async(req,res)=>{
  const proof=await one(`SELECT p.image FROM ts_installations p
   JOIN ts_tests t ON t.id=p.test_id JOIN ts_apps a ON a.id=t.app_id
   WHERE t.id=$1 AND a.owner=$2 AND t.tester<>$2 AND t.left_at IS NULL
   AND p.revision=$3 AND p.state='pending' AND p.submitted_at>now()-interval '30 days'`,
   [req.params.id,req.uid,uuid(req.query.rev)?req.query.rev:null]);
  if(!proof?.image)return error(res,404,'not_found');
  res.set({'Cache-Control':'private, no-store','Cross-Origin-Resource-Policy':'same-origin',
   'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"}).type('image/webp').send(Buffer.from(proof.image));
 });

 const upload=imageParser;
 app.put(path,idGuard,auth,(req,res,next)=>upload(req,res,e=>e?error(res,413,'bad_proof'):next()),async(req,res)=>{
  const args=[req.params.id,req.uid];
  const ready=await one(`SELECT p.state FROM ts_tests t JOIN ts_installations p ON p.test_id=t.id
    WHERE t.id=$1 AND t.tester=$2 AND t.left_at IS NULL`,args);
  if(!ready)return error(res,404,'not_found');
  if(!['needed','retry','expired'].includes(ready.state))return error(res,409,'proof_changed');
  const external=req.is('application/json')&&req.body?.channel==='prometei'&&req.body?.sent===true;
  const image=external?null:await prepareImage(req.body);
  if(!external&&!image)return error(res,400,'bad_proof');
  const db=await pool.connect();
  try{
   await db.query('BEGIN');
   const test=await db.query(`UPDATE ts_tests SET joined_at=COALESCE(joined_at,now())
     WHERE id=$1 AND tester=$2 AND left_at IS NULL RETURNING id`,args);
   if(external){
    const contacts=await db.query(`SELECT 1 FROM ts_tests t JOIN ts_apps a ON a.id=t.app_id
     JOIN ts_users dev ON dev.id=a.owner JOIN ts_users tester ON tester.id=t.tester
     WHERE t.id=$1 AND tester.prometei_contact IS NOT NULL AND dev.prometei_contact IS NOT NULL`,[req.params.id]);
    if(!contacts.rows.length){await db.query('ROLLBACK');return error(res,409,'partner_contact_required')}
   }
   const revision=randomUUID();
   const sent=test.rows.length&&await db.query(`UPDATE ts_installations SET state='pending',revision=$2,
    image=$3,channel=$4,submitted_at=now(),reviewed_at=NULL,reason=NULL WHERE test_id=$1
    AND state IN ('needed','retry','expired') RETURNING test_id`,[req.params.id,revision,image,external?'prometei':'chat']);
   if(!sent||!sent.rows.length){await db.query('ROLLBACK');return error(res,409,'proof_changed')}
   if(!external){
    const msg=await db.query(`INSERT INTO ts_swap_messages(room,author,nonce,body,proof_test)
     SELECT t.request_id,t.tester,$2,a.name,t.id FROM ts_tests t JOIN ts_apps a ON a.id=t.app_id
     WHERE t.id=$1 AND NOT EXISTS (SELECT 1 FROM ts_swap_mutes WHERE room=t.request_id)
     RETURNING seq`,[req.params.id,revision]);
    if(!msg.rows.length){await db.query('ROLLBACK');return error(res,409,'chat_paused')}
   }
   await db.query('COMMIT');res.json({state:'pending'});
  }catch(e){await db.query('ROLLBACK');throw e}finally{db.release()}
 });

 app.post(path+'/review',idGuard,auth,async(req,res)=>{
  const {revision,decision,confirmed,reason}=req.body??{};
  const approve=decision==='approved';
  if(!uuid(revision)||!(approve?confirmed===true:decision==='retry'&&typeof reason==='string'&&reason.trim().length>=3&&reason.length<=240))
   return error(res,400,'invalid_review');
  const row=await one(`UPDATE ts_installations p SET state=$4,reviewed_at=now(),reason=$5,image=NULL
   FROM ts_tests t JOIN ts_apps a ON a.id=t.app_id
   WHERE p.test_id=t.id AND t.id=$1 AND t.left_at IS NULL AND a.owner=$2 AND t.tester<>$2
   AND p.state='pending' AND p.revision=$3 AND p.submitted_at>now()-interval '30 days'
   RETURNING p.state`,[req.params.id,req.uid,revision,decision,approve?null:reason.trim()]);
  if(!row)return error(res,409,'proof_changed');
  res.json(row);
 });
}
