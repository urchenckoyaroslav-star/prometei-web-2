
import {readFileSync} from 'node:fs';
// These editorial pages contain only static public guidance, never account or app data.
const chrome = {
 en:{home:'TestSwap catalog',bot:'Open TestSwap in Telegram',video:'Watch the bot demonstration',rules:'Official Google Play testing requirements',more:'Read more practical guides',tag:'FREE ANDROID TESTING BY PROMETEI',disclaimer:'The web catalog and Telegram bot are separate products. Sign in to the web service for invitations and private testing links. Testing is voluntary and free.'},
 ru:{home:'Каталог TestSwap',bot:'Открыть TestSwap в Telegram',video:'Посмотреть видео о боте',rules:'Официальные требования Google Play',more:'Другие практические руководства',tag:'БЕСПЛАТНОЕ ТЕСТИРОВАНИЕ ANDROID',disclaimer:'Каталог сайта и Telegram-бот — отдельные продукты. Войдите на сайт для приглашений и приватных ссылок. Тестирование добровольное и бесплатное.'},
 es:{home:'Catálogo de TestSwap',bot:'Abrir TestSwap en Telegram',video:'Ver la demostración del bot',rules:'Requisitos oficiales de Google Play',more:'Más guías prácticas',tag:'PRUEBAS ANDROID GRATUITAS',disclaimer:'El catálogo web y el bot de Telegram son productos separados. Inicia sesión en la web para las invitaciones y enlaces privados. Las pruebas son gratuitas y voluntarias.'}
};
const langs = Object.keys(chrome);
const content=Object.fromEntries(langs.map(lang=>[lang,JSON.parse(readFileSync(new URL('./growth-'+lang+'.json',import.meta.url),'utf8'))]));
export const growthSlugs=Object.keys(content.en);
const validLang=lang=>typeof lang==='string'&&Object.hasOwn(chrome,lang)?lang:'en';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const growthGuideURL=(origin,topic,lang='en')=>origin+'/guides/'+topic+(validLang(lang)==='en'?'':'?lang='+lang);
export const growthGuideTitles=Object.fromEntries(growthSlugs.map(topic=>[topic,Object.fromEntries(langs.map(lang=>[lang,content[lang][topic][0]]))]));
export const growthGuideLinks=(origin,lang='en')=>growthSlugs.map(topic=>'<a data-topic="'+topic+'" href="'+esc(growthGuideURL(origin,topic,lang))+'">'+esc(content[lang][topic][0])+'</a>').join('');
export const growthSitemapEntries=origin=>growthSlugs.flatMap(topic=>langs.map(lang=>'<url><loc>'+esc(growthGuideURL(origin,topic,lang))+'</loc><lastmod>2026-12-27</lastmod></url>')).join('');
export const growthResources=origin=>growthSlugs.map(topic=>'- ['+content.en[topic][0]+']('+growthGuideURL(origin,topic)+')').join('\n');
export function renderGrowthGuide(topic,lang='en',origin='https://android-app-testers.is-pro.dev') {
 if(typeof topic!=='string'||!Object.hasOwn(content.en,topic))return null;
 lang=validLang(lang);
 const [title,description,...sections]=content[lang][topic],copy=chrome[lang],url=growthGuideURL(origin,topic,lang);
 const canonical='<link rel="canonical" href="'+esc(url)+'">';
 const alternates=[...langs,'x-default'].map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+esc(growthGuideURL(origin,topic,code==='x-default'?'en':code))+'">').join('');
 const langLinks=langs.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+esc(growthGuideURL(origin,topic,code))+'">'+({en:'English',ru:'Русский',es:'Español'})[code]+'</a>').join('');
 const pilot='/pilot'+(lang==='en'?'':'?lang='+lang);
 const sectionHTML=sections.map(([heading,body])=>'<section><h2>'+esc(heading)+'</h2><p>'+esc(body)+'</p></section>').join('');
 return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' | TestSwap</title><meta name="description" content="'+esc(description)+'">'+canonical+alternates+'<meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(url)+'"><meta name="theme-color" content="#16142a"><style>*{box-sizing:border-box}body{margin:0;background:#121222;color:#f2f0fc;font:17px/1.65 system-ui,sans-serif}main,header,footer{max-width:950px;margin:auto;padding:20px 24px}header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px}nav{display:flex;gap:15px;flex-wrap:wrap}a{color:#bfc5ff;text-underline-offset:4px}a:focus-visible{outline:3px solid #ffd881;outline-offset:4px}.hero{padding:clamp(24px,6vw,54px);border:1px solid #7c69c8;border-radius:22px;background:linear-gradient(145deg,#302447,#172637)}.tag{font-size:12px;letter-spacing:.1em;font-weight:700;color:#b9f4e4}h1{font-size:clamp(32px,6vw,54px);line-height:1.15;margin:12px 0}h2{font-size:24px;line-height:1.3}.lead{font-size:19px;color:#d8d4e9}.actions{display:flex;gap:12px;flex-wrap:wrap}.btn{display:inline-block;padding:12px 16px;border-radius:10px;border:1px solid #857cc1;text-decoration:none}.primary{color:#171432;background:#d7c9ff;font-weight:750}article section{margin:30px 0;padding-bottom:20px;border-bottom:1px solid #423e57}.resources{padding:22px;border-radius:16px;background:#24233b}.resources a{display:block;margin:9px 0}footer{font-size:14px;color:#aaa7bd}@media(prefers-color-scheme:light){body{background:#f7f8fc;color:#25223b}.hero{background:linear-gradient(145deg,#eee6ff,#e3f6f4);border-color:#a28ad8}.tag{color:#514280}.lead{color:#45415b}a{color:#5037a0}.resources{background:#eeedf6}footer{color:#4f4b65}article section{border-color:#d7d4e1}}</style></head><body><header><a href="'+pilot+'"><strong>TestSwap by PROMETEI</strong></a><nav aria-label="Language">'+langLinks+'</nav></header><main><article><div class="hero"><div class="tag">'+esc(copy.tag)+'</div><h1>'+esc(title)+'</h1><p class="lead">'+esc(description)+'</p><div class="actions"><a class="btn primary" href="'+pilot+'">'+esc(copy.home)+'</a><a class="btn" href="https://t.me/Test_android_test_bot">'+esc(copy.bot)+'</a></div></div>'+sectionHTML+'<p><a href="https://support.google.com/googleplay/android-developer/answer/14151465">'+esc(copy.rules)+'</a></p><p><a href="https://youtube.com/shorts/idlp2-UUVk8">'+esc(copy.video)+'</a></p><p>'+esc(copy.disclaimer)+'</p></article><aside class="resources"><h2>'+esc(copy.more)+'</h2>'+growthSlugs.filter(t=>t!==topic).map(t=>'<a href="'+esc(growthGuideURL(origin,t,lang))+'">'+esc(content[lang][t][0])+'</a>').join('')+'</aside></main><footer>© 2026 PROMETEI · TestSwap</footer></body></html>';
}

export function mountGrowthGuides(app,publicOrigin) {
 app.get('/guides/:topic',(req,res)=>{
  const html=renderGrowthGuide(req.params.topic,req.query.lang,publicOrigin());
  if(!html)return res.status(404).json({error:'not_found'});
  res.set('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'").type('html').send(html);
 });
}
