import test from 'node:test';
import assert from 'node:assert/strict';
import {agentPage,agentURL,agentMap} from './agents.mjs';
import {renderPilotPage,pilotSitemapFor} from './page.mjs';

for(const site of ['https://android-app-testers.is-pro.dev','https://prometei-id-pilot.onrender.com']){
 test('Agent discovery, installation and device checks on '+site,()=>{
  assert.ok(pilotSitemapFor(site).includes(agentMap(site)));
  for(const [lang,mark] of [['en','unverified'],['ru','не проверена'],['es','sin verificar']]){
   const html=agentPage(site,lang);
   assert.ok(html.includes('href="'+agentURL(site,lang)+'"'));
   assert.ok(html.includes('id="install"'));
   assert.ok(html.includes('/agents.md?lang='+lang));
   assert.ok(html.includes(mark));
   assert.ok(renderPilotPage(lang,site).includes('/guides/ai-agents?lang='+lang));
   const md=agentPage(site,lang,true);
   assert.ok(md.includes(mark));
   assert.equal(md.match(/^## /gm).length,7);
   assert.ok(!md.includes('/api/'));
  }
 });
}
