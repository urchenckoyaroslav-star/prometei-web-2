import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import express from 'express';
import {renderPilotPage,pilotSitemapFor} from './page.mjs';
import {growthSlugs,growthGuideURL,renderGrowthGuide,mountGrowthGuides} from './growth-guides.mjs';
import {mountGuestCatalog,GUEST_CATALOG_SQL,publicCard,guestVisibility} from './guest-catalog.mjs';
const origin='https://android-app-testers.is-pro.dev';
const testCard={id:'cb39852f-380c-4111-bffb-3cf024db3e98',name:'Public test app',kind:'closed',category:'games',lang:'en',target:20,duration_days:14,assigned_count:3};
test('nine editorial guides expose clean canonical, reciprocal hreflang, visible human content and official links',()=>{
 const sitemap=pilotSitemapFor(origin), titles=new Set();
 assert.equal((sitemap.match(/<loc>/g)||[]).length,15);
 for(const topic of growthSlugs)for(const lang of ['en','ru','es']){
  const url=growthGuideURL(origin,topic,lang), page=renderGrowthGuide(topic,lang,origin);
  assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
  assert.ok(page.includes('<html lang="'+lang+'">'));
  assert.ok(page.includes('<link rel="canonical" href="'+url+'">'));
  for(const code of ['en','ru','es','x-default']) assert.ok(page.includes('hreflang="'+code+'" href="'+growthGuideURL(origin,topic,code==='x-default'?'en':code)+'"'));
  const title=page.match(/<title>(.*?)<\/title>/)[1];assert.ok(!titles.has(title));titles.add(title);
  assert.equal((page.match(/<section>/g)||[]).length,5);
  assert.ok(page.includes('https://t.me/Test_android_test_bot'));
  assert.ok(page.includes('https://youtube.com/shorts/idlp2-UUVk8'));
  assert.ok(page.includes('https://support.google.com/googleplay/android-developer/answer/14151465'));
  assert.ok(!page.includes('<script'));
 }
 assert.equal(titles.size,9);
 assert.equal(renderGrowthGuide('constructor','en',origin),null);
 assert.equal(renderGrowthGuide('<script>','en',origin),null);
 assert.match(renderGrowthGuide(growthSlugs[0],['ru'],origin),/<html lang="en">/);
});
test('guest listing projection strips private data and rejects ambiguous consent',()=>{
 const secret={...testCard,owner:'secret-owner',owner_contact:'secret-contact',display_name:'secret-name',group_url:'secret-group',opt_url:'secret-opt',play_url:'secret-play',description:'secret-desc',catalog_public:true};
 assert.deepEqual(publicCard(secret),testCard);
 assert.match(GUEST_CATALOG_SQL,/WHERE a\.active AND a\.catalog_public/);
 for(const name of ['owner','description','play_url','opt_url','group_url','contact']) assert.ok(!GUEST_CATALOG_SQL.includes(name));
 assert.equal(guestVisibility({}),null);
 assert.equal(guestVisibility({catalog_public:true}),true);
 assert.equal(guestVisibility({catalog_public:false}),false);
 for(const value of [null,'true','false','on',1,{},[]])assert.equal(guestVisibility({catalog_public:value}),undefined);
 const server=readFileSync(new URL('./server.mjs',import.meta.url),'utf8');
 assert.match(server,/catalog_public boolean NOT NULL DEFAULT false/);
 assert.match(server,/catalog_public=COALESCE\(\$13,catalog_public\) WHERE id=\$1 AND owner=\$2/);
 assert.match(server,/app\.patch\('\/api\/apps\/:id',idGuard,auth,saveApp\)/);
 assert.match(server,/app\.get\('\/api\/apps',auth/);
 assert.match(server,/app\.post\('\/api\/requests',auth/);
});
test('public entry points work via real HTTP routing with isolated fixture and no production connection',async()=>{
 const app=express();
 mountGuestCatalog(app,async sql=>{assert.equal(sql,GUEST_CATALOG_SQL);return {rows:[{...testCard,owner_contact:'SECRET',group_url:'SECRET',description:'SECRET'}]};});
 mountGrowthGuides(app,()=>origin);
 app.get('/sitemap.xml',(req,res)=>res.type('application/xml').send(pilotSitemapFor(origin)));
 app.get('/pilot',(req,res)=>res.type('html').send(renderPilotPage(req.query.lang,origin).replaceAll('__PILOT_NONCE__','fixture').replace('__GUEST__','true').replaceAll('__GUEST_HIDDEN__','').replace('__MEMBER_HIDDEN__','hidden')));
 const srv=app.listen(0,'127.0.0.1');
 await new Promise(resolve=>srv.once('listening',resolve));
 try{
  const base='http://127.0.0.1:'+srv.address().port;
  const res=await fetch(base+'/api/public-catalog');assert.equal(res.status,200);assert.equal(res.headers.get('cache-control'),'no-store');assert.deepEqual(await res.json(),[testCard]);
  assert.equal((await fetch(base+'/api/public-catalog',{method:'POST'})).status,404);
  for(const topic of growthSlugs)for(const lang of ['en','ru','es']){
   const guide=await fetch(base+'/guides/'+topic+'?lang='+lang);assert.equal(guide.status,200);
   assert.ok(guide.headers.get('content-security-policy').includes("default-src 'none'"));
   assert.ok((await guide.text()).includes('<html lang="'+lang+'">'));
  }
  assert.equal((await fetch(base+'/guides/not-real')).status,404);
  const home=await (await fetch(base+'/pilot?lang=ru')).text();for(const topic of growthSlugs)assert.ok(home.includes('/guides/'+topic+'?lang=ru'));
  assert.ok(home.includes('id="guest-catalog"'));assert.ok(home.includes('name="catalog_public"'));
  assert.equal((await (await fetch(base+'/sitemap.xml')).text()).match(/<loc>/g).length,15);
 }finally{srv.close();}
});
