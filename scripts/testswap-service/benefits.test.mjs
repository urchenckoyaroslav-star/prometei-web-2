import test from 'node:test';
import assert from 'node:assert/strict';
import {renderPilotPage} from './page.mjs';
import {benefits,benefitsMarkup} from './benefits.mjs';
for (const lang of ['en','ru','es']) test('Localized public benefits '+lang,()=>{
 const page=renderPilotPage(lang,'https://android-app-testers.is-pro.dev');
 assert.ok(page.includes(benefitsMarkup(lang)));
 assert.ok(page.indexOf('id="benefits"')<page.indexOf('id="hero-badge"'));
 assert.equal(benefits[lang].items.length,6);
 assert.ok(page.includes('href="#support"'));
 assert.ok(page.includes('prefers-reduced-motion:reduce'));
 assert.ok(page.includes('/guides/ai-agents?lang='+lang));
});
