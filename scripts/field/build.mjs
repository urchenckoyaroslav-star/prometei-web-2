import fs from 'node:fs'
import path from 'node:path'

const languages={en:'English',ru:'Русский',uk:'Українська',de:'Deutsch',es:'Español',zh:'简体中文',ja:'日本語'}
const topics=['offline-messenger','bluetooth-chat','messenger-without-sim','offline-messenger-android','chat-without-phone-number','wifi-lan-messenger','messenger-for-camping']
const reading=['bluetooth-versus-wifi-messaging','bluetooth-messaging-without-internet','local-network-vs-mobile-data','bluetooth-range-and-android-permissions','messenger-without-phone-number-comparison','wifi-router-without-uplink-test','mixed-routes-and-offline-fallback']
const read=name=>fs.readFileSync(new URL(name,import.meta.url),'utf8').trim()
const prefix=l=>l==='en'?'':l+'/'
const route=(l,i)=>prefix(l)+'guides/'+topics[i]+'/'
const tag=l=>l==='zh'?'zh-CN':l
const play='https://play.google.com/store/apps/details?id=com.meshnetwork.app'
const css=read('field.css')
const art=read('landscape.svg')
const icons=[
 'M-13 0h26m-6-6 6 6-6 6M-7-6l-6 6 6 6',
 'M-9-9 9 8 0 15V-15l9 7-18 17',
 'M-10-14H3l8 8v20h-21ZM-5 0H5v9H-5Z',
 'M-13 0l8 8L13-10',
 'M-11-10Q-3-10 0-15Q3-10 11-10V0Q11 9 0 15Q-11 9-11 0ZM-4 0l3 3 6-6',
 'M-14-4Q0-17 14-4M-9 2Q0-7 9 2M-4 8Q0 4 4 8M0 13h.1',
 'M-15 11 4-14M15 11-4-14M-15 11H15M-5 11 0 3 5 11'
]
const hues=['#70f5d0','#86ceff','#ffd497','#b6b3ff','#ffa9ca','#91ebfe','#ffcb82']
function layout(l,i,labels,articles,base){
 const [choice,guide,steps,more,learn,install,reset,done,language,...short]=labels
 const [title,summary,a,b,c,question,answer]=articles[i]
 const root=base+prefix(l),url=base+route(l,i)
 const entries=Object.entries(languages)
 const schema={'@context':'https://schema.org','@type':'TechArticle',headline:title,description:summary,inLanguage:tag(l),mainEntityOfPage:url,author:{'@type':'Organization',name:'PROMETEI',url:base},about:{'@type':'SoftwareApplication',name:'PROMETEI',operatingSystem:'Android',applicationCategory:'CommunicationApplication',url:play},image:base+'assets/og-cover.png'}
 const cards=articles.map(([name],j)=>j===i?'':`<a style="--tone:${hues[j]}" href="${base+route(l,j)}"><small>0${j+1} / ${short[j]}</small><strong>${name} ↗</strong></a>`).join('')
 const related=`<section class="other" id="topics"><h2>${i?more:choice}</h2><div class="grid">${cards}</div></section>`
 return `<!doctype html><html lang="${tag(l)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | PROMETEI</title><meta name="description" content="${summary}"><link rel="canonical" href="${url}">
${entries.map(([k])=>`<link rel="alternate" hreflang="${tag(k)}" href="${base+route(k,i)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${base+route('en',i)}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${summary}"><meta property="og:type" content="article"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}assets/og-cover.png">
<link rel="icon" href="/assets/mark.svg"><script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>${css}</style></head><body style="--accent:${hues[i]}">
<header class="bar shell"><a href="${root}" class="logo"><img src="/assets/mark.svg" width="34" height="34" alt="">PROMETEI</a>
<details><summary aria-label="${language}">◎ ${l.toUpperCase()} ⌄</summary><div>${entries.map(([k,label])=>`<a lang="${tag(k)}" hreflang="${tag(k)}" href="${base+route(k,i)}"${k===l?' aria-current="page"':''}>${label}</a>`).join('')}</div></details>
<a class="store" href="${play}">Google Play ↗</a></header>
<main><article class="shell field">
<div class="intro"><div><small><a href="${base+route(l,0)}">${guide}</a> / 0${i+1}</small><h1>${title}</h1><p>${summary}</p>
<div class="actions"><a class="store" href="#steps">${steps} ↓</a><a href="${play}">${install} ↗</a></div></div>
<figure>${art.replace('SYMBOL',icons[i])}<figcaption><b>0${i+1} / 07</b> ${short[i]}</figcaption></figure></div>
${i===0?related:''}
<div class="work" id="steps"><section><h2>${steps}</h2><div class="meter" hidden><progress value="0" max="3"></progress><output aria-live="polite">${done} 0/3</output><button>${reset}</button></div>
${[a,b,c].map((text,n)=>`<label><input type="checkbox"><span><b>0${n+1}</b>${text}</span></label>`).join('')}</section>
<aside><h2>${question}</h2><p>${answer}</p><a href="${root}guides/${reading[i]}/">${learn} ↗</a></aside></div>
${i?related:''}</article></main>
<script>
const meter=document.querySelector('.meter'),items=[...document.querySelectorAll('.work input')];
meter.hidden=false;
function count(){
 const n=items.filter(x=>x.checked).length;
 meter.querySelector('progress').value=n;
 meter.querySelector('output').textContent='${done} '+n+'/3';
 meter.querySelector('button').disabled=n===0;
}
items.forEach(x=>x.onchange=count);
meter.querySelector('button').onclick=()=>{items.forEach(x=>x.checked=false);count()};
count()
</script></body></html>`
}
export function buildField(output,base){
 const urls=[],links=['','## PROMETEI Android field guides']
 for(const [l,name] of Object.entries(languages)){
  const [labels,...articles]=read(l+'.txt').split(/\r?\n/).map(row=>row.split('|'))
  if(labels.length!==16||articles.length!==topics.length||articles.some(row=>row.length!==7||row.some(x=>!x||/[<>&]/.test(x))))throw Error('Invalid translation: '+l)
  links.push('','### '+name)
  for(const [i,[title]] of articles.entries()){
   const dest=route(l,i),dir=path.join(output,dest)
   fs.mkdirSync(dir,{recursive:true})
   fs.writeFileSync(path.join(dir,'index.html'),layout(l,i,labels,articles,base))
   urls.push(dest)
   links.push(`- [${title}](${base+dest})`)
  }
  for(const slug of ['',...reading.map(x=>x+'/')]){
   const file=path.join(output,prefix(l),'guides',slug,'index.html')
   const source=fs.readFileSync(file,'utf8')
   const id=slug?reading.indexOf(slug.slice(0,-1)):0
   const link=`<a href="/${route(l,id)}" style="display:block;max-width:1060px;margin:22px auto;padding:18px 24px;background:#10283b;color:#8fffe1;border:1px solid #336572;border-radius:18px;font-weight:700">${labels[1]} · ${articles[id][0]} ↗</a>`
   if(!source.includes('</main>'))throw Error(file)
   fs.writeFileSync(file,slug?source.replace('</main>',link+'</main>'):source.replace('</h1>','</h1>'+link))
  }
 }
 return {urls,links}
}
