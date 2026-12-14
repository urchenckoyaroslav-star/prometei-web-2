import {createHash} from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {pilotPage,pilotSitemap,renderPilotPage} from './page.mjs';

const code=readFileSync(new URL('./ui/matching.js',import.meta.url),'utf8');
const {selectApps,spots,testDay,validAppId,deriveTestingLink,exchangeOpen,partnerUpdates}=vm.runInNewContext(code+
  '\n({selectApps,spots,testDay,validAppId,deriveTestingLink,exchangeOpen,partnerUpdates})',{URL});
const app=(id,duration_days,extra={})=>({id,duration_days,name:'Café',category:'games',target:12,lang:'en',kind:'closed',...extra});
const list=[app('short',7),app('long',20),app('full',14,{assigned_count:12}),app('exact',14,{lang:'es'}),app('locale',14),app('waiting',14)];
const find=f=>selectApps(list,{locale:'en',...f},new Map([['waiting',true]]),v=>v).map(a=>a.id);

test('compiled page keeps the per-request nonce and parses as one script',()=>{
  assert.equal(pilotPage.match(/__PILOT_NONCE__/g).length,2);
  const meta=pilotPage.match(/<script type="application\/ld\+json" nonce="__PILOT_NONCE__">(.*?)<\/script>/);
  assert.ok(JSON.parse(meta[1])['@graph'].length>=2);
  assert.equal(pilotPage.match(/<script/g).length,2);
  new vm.Script(pilotPage.split('<script nonce="__PILOT_NONCE__">')[1].split('</script>')[0]);
  assert.ok(!pilotPage.includes('/* client */'));
  const ids=[...pilotPage.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
});
test('limit excludes full, already requested and overlong tests',()=>{
  assert.deepEqual(find({limit:14}),['locale','exact','short']);
  assert.deepEqual(find({limit:7}),['short']);
  assert.equal(find({}).length,6);
  assert.equal(find({}).at(-1),'full');
  assert.equal(spots(app('legacy',14,{target:90,assigned_count:50})),0);
});
test('filters compose and accent-insensitive search keeps stable ordering',()=>{
  assert.deepEqual(find({lang:'es',text:'CAFE',kind:'closed',open:true}),['exact']);
  assert.deepEqual(find({category:'games',open:true}),['short','long','exact','locale']);
  assert.deepEqual(find({category:'other'}),[]);
});
test('invitation and opt-in inputs use the intended format',()=>{
  assert.equal(validAppId('cb39852f-380c-4111-bffb-3cf024db3e98'),true);
  assert.equal(validAppId('wrong'),false);
  assert.equal(deriveTestingLink('https://play.google.com/store/apps/details?id=com.example.test&hl=en'),'https://play.google.com/apps/testing/com.example.test');
  assert.equal(deriveTestingLink('https://example.org/store/apps/details?id=com.example.test'),'');
});
test('notes use elapsed 24-hour periods like the API and stop at the end',()=>{
  const start=Date.parse('2026-01-01T12:30Z');
  const t={joined_at:new Date(start).toISOString(),duration_days:2};
  assert.equal(testDay(t,start-1),0);
  assert.equal(testDay(t,start),1);
  assert.equal(testDay(t,start+86400000),2);
  assert.equal(testDay(t,start+172800000),0);
  assert.equal(testDay({...t,left_at:t.joined_at},start),0);
});

test('the donation QR remains paired to the original TRON address',()=>{
  const address=pilotPage.match(/id="donation-address">([^<]+)/)[1];
  const qr=pilotPage.match(/alt="QR · TRON" src="data:image\/png;base64,([^"]+)/)[1];
  // The PNG was independently decoded on creation. A change requires verifying the pair again.
  assert.equal(address,'TMGRFJKH851fjYZB6RmJSXKhsnDBq5gkGr');
  assert.equal(createHash('sha256').update(Buffer.from(qr,'base64')).digest('hex'),'014b9d3744e7cda4433ee5a927ba40b0384b4d865e3c52e5061085befb176459');
});

test('PayPal opens the displayed recipient with no predefined amount or recurring payment',()=>{
  const address=pilotPage.match(/<code id="paypal-address"[^>]*>([^<]+)<\/code>/)[1];
  const link=pilotPage.match(/<a id="paypal-donate"[^>]*>/)[0];
  const url=new URL(link.match(/href="([^"]+)"/)[1].replaceAll('&amp;','&'));
  assert.equal(address,'yuryar38@gmail.com');
  assert.equal(url.origin+url.pathname,'https://www.paypal.com/donate/');
  assert.deepEqual([...url.searchParams],[['business',address],['item_name','TestSwap by PROMETEI']]);
  assert.match(link,/target="_blank" rel="noopener noreferrer"/);
});

test('all support text is present in English, Russian and Spanish',()=>{
  const strings=readFileSync(new URL('./ui/i18n.js',import.meta.url),'utf8');
  const document={createTreeWalker:()=>({nextNode:()=>false}),querySelectorAll:()=>[]};
  const dictionaries=vm.runInNewContext(strings+'\n({copy,labels,languages})',
    {location:{search:'?lang=en'},URLSearchParams,document,NodeFilter:{SHOW_TEXT:4}});
  const section=pilotPage.split('<section id="support"')[1].split('<footer')[0];
  assert.deepEqual([...dictionaries.languages],['en','ru','es']);
  for (const [,key] of section.matchAll(/data-copy="([^"]+)"/g)) {
    const translations=dictionaries.copy[key];
    assert.equal(translations?.length,3,key);
    assert.ok(translations.every(text=>text.trim()),key);
  }
  for(const key of ['Copy PayPal email','PayPal email copied.','Select and copy this address manually.']) {
    assert.equal(dictionaries.labels.get(key)?.length,2,key);
  }
});

test('only exchanges with a live assignment still block catalog actions',()=>{
 const now=Date.parse('2026-12-14T10:00Z');
 const r={id:'r',status:'accepted'};
 const early={id:'a',request_id:'r',left_at:'2026-12-14T09:00Z'};
 const waiting={id:'b',request_id:'r'};
 const completed={...waiting,joined_at:'2026-12-07T10:00Z',duration_days:7};
 assert.equal(exchangeOpen(r,[early,waiting],now),true);
 assert.equal(exchangeOpen(r,[early,completed],now),false);
 assert.equal(exchangeOpen({...r,has_live_test:true},[],now),true);
 assert.equal(exchangeOpen({...r,has_live_test:false},[waiting],now),false);
});

test('updates show reasons and continuing assignment only to the intended participants',()=>{
 const now=Date.parse('2026-12-14T10:00Z'), ts='2026-12-14T09:00Z';
 const requests=[
  {id:'r',sender:'A',recipient:'B',status:'declined',responded_at:ts},
  {id:'s',sender:'A',recipient:'B',status:'withdrawn',responded_at:ts,closure_reason:'app_archived'},
 ];
 const tests=[
  {id:'1',request_id:'t',owner:'A',tester:'B',left_at:ts,leave_reason:'access'},
  {id:'2',request_id:'t',owner:'B',tester:'A'},
  {id:'3',request_id:'u',owner:'C',tester:'A',left_at:ts,leave_reason:'other'}
 ];
 const a=partnerUpdates(requests,tests,'A',now);
 assert.equal(a.length,3);
 assert.equal(a.find(e=>e.id==='test-1').other.id,'2');
 assert.equal(a.find(e=>e.id==='test-1').test.leave_reason,'access');
 assert.equal(partnerUpdates(requests,tests,'B',now).map(e=>e.id).join(','),'request-s');
 assert.equal(partnerUpdates([],tests,'A',now+31*86400000).length,0);
});

test('public banners and search metadata exist in all three languages without JavaScript',()=>{
  const base='https://prometei-id-pilot.onrender.com/pilot';
  for(const [lang,phrase,rule] of [
    ['en','Find testers for your Android app','12 testers'],
    ['ru','Найди тестировщиков для Android-приложения','12 тестировщиков'],
    ['es','Encuentra testers para tu app Android','12 testers'],
  ]){
    const url=lang==='en'?base:base+'?lang='+lang;
    const page=renderPilotPage(lang);
    const markup=page.split('<script nonce="__PILOT_NONCE__">')[0];
    assert.ok(markup.includes('<html lang="'+lang+'">'));
    assert.ok(markup.includes('<h1 id="headline">'+phrase+'</h1>'));
    assert.ok(markup.match(/<summary id="hero-question">(.*?)<\/summary>/)[1].includes(rule));
    assert.ok(markup.includes('<link rel="canonical" href="'+url+'">'));
    assert.ok(markup.includes('hreflang="'+lang+'" href="'+url+'">'));
    for(const other of ['en','ru','es','x-default'])assert.ok(markup.includes('rel="alternate" hreflang="'+other+'"'));
    assert.ok(!markup.includes('__SEO_'));
    assert.ok(pilotSitemap.includes('<loc>'+url+'</loc>'));
  }
  assert.equal(renderPilotPage(['ru','es']),pilotPage);
  assert.equal(renderPilotPage('<img>'),pilotPage);
});

test('app detail disclosures meet text and focus contrast in both themes',()=>{
  const css=readFileSync(new URL('./ui/styles.css',import.meta.url),'utf8');
  const declarations=[...css.matchAll(/(:root(?:\[data-theme=dark\])?)\s*\{([^}]+)\}/g)];
  const lum=hex=>{
    const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
      .map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
    return .2126*r+.7152*g+.0722*b;
  };
  const ratio=(a,b)=>{const values=[lum(a),lum(b)].sort((x,y)=>y-x);return (values[0]+.05)/(values[1]+.05);};
  for(const theme of [':root',':root[data-theme=dark]']){
    const pal=Object.fromEntries(declarations.filter(m=>m[1]===theme)
      .flatMap(m=>[...m[2].matchAll(/--detail-([a-z]+):\s*(#[0-9a-f]{6})/g)].map(x=>[x[1],x[2]])));
    for(const bg of [pal.surface,pal.hover]){
      assert.ok(ratio(pal.label,bg)>=4.5,theme+' readable label');
      assert.ok(ratio(pal.focus,bg)>=3,theme+' visible focus');
    }
    assert.ok(ratio(pal.edge,pal.surface)>=3,theme+' visible boundary');
  }
  assert.match(css,/#details details>summary\s*\{[^}]*color:var\(--detail-label\)[^}]*min-height:44px/);
});

test('shared TestSwap button palettes remain readable across both themes and states',()=>{
  const css=readFileSync(new URL('./ui/controls.css',import.meta.url),'utf8');
  const themes=[...css.matchAll(/:root(\[data-theme=dark\])?\s*\{([^}]+)\}/g)].map(m=>
    Object.fromEntries([...m[2].matchAll(/--control-([a-z-]+):\s*(#[0-9a-f]+)\b/g)].map(x=>[x[1],x[2]])));
  assert.equal(themes.length,2);
  const luminance=code=>code.slice(1).replace(/^(.)(.)(.)$/,'$1$1$2$2$3$3').match(/../g)
    .map(hex=>parseInt(hex,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
    .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
  for(const p of [themes[0],{...themes[0],...themes[1]}]){
    for(const [fg,bg] of [
      ['fg','bg'],['fg','hover'],['fg','active'],['on-primary','primary'],['on-primary','primary-hover'],
      ['on-selected','selected'],['on-danger','danger'],['on-danger','danger-hover'],
      ['on-disabled','disabled'],['on-paypal','paypal'],['on-paypal','paypal-hover'],
    ]){
      const values=[luminance(p[fg]),luminance(p[bg])].sort((a,b)=>b-a);
      assert.ok((values[0]+.05)/(values[1]+.05)>=4.5,fg+' / '+bg);
    }
  }
  assert.ok(css.includes(':where(button, .btn, a.quiet, a.give, a.swap-step, select, summary, .quick-id a.action) {'));
  assert.ok(pilotPage.includes(css));
  assert.match(readFileSync(new URL('./prometei-id.mjs',import.meta.url),'utf8'),/quick-id.*data-theme="dark"/);
});

test('the public Android testing guide is rendered before JavaScript in all search locales',()=>{
  for(const [lang,title,term] of [
    ['en','Find Android testers','12 testers'],
    ['ru','Поиск тестировщиков Android','12 тестировщиков'],
    ['es','Encuentra testers de Android','12 testers'],
  ]){
    const markup=renderPilotPage(lang).split('<script nonce="__PILOT_NONCE__">')[0];
    const guide=markup.split('id="closed-testing-guide"')[1].split('id="market"')[0];
    assert.ok(guide.includes(title));
    assert.ok(guide.includes(term));
    assert.ok(guide.includes('support.google.com/googleplay/android-developer/answer/14151465'));
    assert.ok(guide.includes('lang='+lang+'&amp;next=browse'));
    assert.equal((guide.match(/<h3 /g)||[]).length,3);
    assert.doesNotMatch(guide,/__HELP_[A-Za-z]+__/);
  }
});
