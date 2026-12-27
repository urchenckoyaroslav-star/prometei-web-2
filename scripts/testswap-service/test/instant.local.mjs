// Isolated integration check. Install @electric-sql/pglite locally, then run with node.
import {PGlite} from '@electric-sql/pglite';
import pg from 'pg';
import express from 'express';
import {createHash,randomUUID} from 'node:crypto';
import {once} from 'node:events';
import assert from 'node:assert/strict';
const db=new PGlite();
const sql=(s,p)=>db.query(s,p);
pg.Pool=class{query=sql;async connect(){return {query:sql,release(){}}}};
let listener;
const listen=express.application.listen;
express.application.listen=function(){listener=listen.call(this,0,'127.0.0.1');return listener};
const origin='https://fixture.invalid';
Object.assign(process.env,{PUBLIC_ORIGIN:origin,DATABASE_URL:'unused',PROMETEI_ID_ENABLED:'1',GOOGLE_CLIENT_ID:'',GOOGLE_CLIENT_SECRET:''});
try{
 await import('../server.mjs');
 if(!listener.listening)await once(listener,'listening');
 const base='http://127.0.0.1:'+listener.address().port;
 for(const path of ['/agents.md','/guides/ai-agents?lang=ru','/llms.txt','/fonts/manrope-latin-wght-normal.woff2','/pilot']){
  const r=await fetch(base+path);assert.equal(r.status,200,path);
  if(path.endsWith('.txt'))assert.ok((await r.text()).includes('/agents.md'));
 }
 async function user(){
  const uid=randomUUID(),key=randomUUID();
  await sql("INSERT INTO ts_users(id,display_name,prometei_contact) VALUES ($1,'Demo',$2)",[uid,'0x'+'a'.repeat(64)]);
  await sql("INSERT INTO ts_auth_sessions VALUES($1,$2,now()+interval '1 hour')",[createHash('sha256').update(key).digest('hex'),uid]);
  return async(path,body,status=body?201:200,method=body?'POST':'GET')=>{
   const r=await fetch(base+'/api/'+path,{method,headers:{origin,cookie:'__Host-ts-session='+key,'Content-Type':'application/json'},body:JSON.stringify(body)});
   const result=await r.json();assert.equal(r.status,status,JSON.stringify(result));return result;
  };
 }
 const owner=await user(),tester=await user(),other=await user();
 const input={name:'Demo',description:'Fixture application',kind:'closed',category:'games',lang:'en',target:1,play:'https://play.google.com/store/apps/details?id=com.test.demo',opt:'https://play.google.com/apps/testing/com.test.demo',tasks:'Try one game',issues:'None',feedback:'Report crashes'};
 const app=await owner('apps',{...input,instant_volunteers:true});
 const visibility='apps/'+app.id+'/visibility';
 await tester(visibility,{catalog_public:true},404,'PATCH');
 assert.equal((await tester('public-catalog')).length,0);
 await owner(visibility,{catalog_public:true},200,'PATCH');
 const guest=(await tester('public-catalog'))[0];
 assert.equal(guest.name,input.name);
 assert.equal(guest.tasks,undefined);
 await owner(visibility,{catalog_public:false},200,'PATCH');
 assert.equal((await tester('public-catalog')).length,0);
 const mine=await tester('apps',input);
 assert.equal(mine.instant_volunteers,false);
 const listing=(await tester('workspace')).apps[0];
 assert.equal(listing.tasks,input.tasks);assert.equal(listing.opt_url,undefined);
 assert.equal((await tester('requests',{target_app:app.id,instant:true})).status,'accepted');
 const record=(await tester('workspace')).tests[0];
 assert.equal(record.tasks,input.tasks);assert.equal(record.joined_at,null);assert.equal(record.play_url,input.play);
 await other('requests',{target_app:app.id,instant:true},409);
 assert.equal((await other('requests')).length,0);
 assert.equal((await other('requests',{target_app:mine.id,instant:true})).status,'pending');
 const third=await other('apps',{...input,instant_volunteers:true});
 assert.equal((await owner('requests',{target_app:third.id,own_app:app.id,instant:true})).status,'pending');
 assert.equal((await other('tests')).length,0);
 console.log('PASS migrations, guide, fonts, private links, approval, instant volunteer, capacity rollback, manual swaps.');
}finally{listener?.close();await db.close()}
