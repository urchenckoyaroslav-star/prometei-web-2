function syncBenefits(){
 const b=publicBenefits[lang];
 el('benefits-title').textContent=b.title;
 document.querySelectorAll('[data-benefit]').forEach(n=>n.textContent=b.items[Number(n.dataset.benefit)]);
 el('benefits-agents').textContent=b.agents;
 el('benefits-guide').textContent=b.guide+' ↗';
 el('benefits-guide').href='/guides/ai-agents?lang='+lang;
 el('benefits-md').href='/agents.md?lang='+lang;
 document.querySelector('.utilities .give').setAttribute('aria-label',b.support);
}
