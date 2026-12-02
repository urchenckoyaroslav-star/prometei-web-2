import fs from 'node:fs';
import path from 'node:path';
import {labels,urlFor,locales} from '../fm-locales.js';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c');
const topics=['radar','connection-modes','messenger-comparison'];
const data={
en:{hub:'PROMETEI original guides',by:'Original editorial content · PROMETEI project',date:'1 December 2026',install:'Get PROMETEI on Google Play',home:'Messenger',related:'Read next',articles:[
['How PROMETEI Radar works on Android','Find nearby or available contacts in PROMETEI: discovery, permissions and what a radar result actually means.',[
['Discovery is not delivery','Radar helps discover people or entries available through the selected connection mode. An entry is not proof that a message has arrived, that a person is online everywhere, or that you know their precise GPS location. Open a conversation and check its delivery status separately.'],
['Try it on two Android phones','Install the same current Play release on both phones, enable Bluetooth and the required nearby-device permissions, then open Radar. Start with both phones close together. For an offline trial, disable mobile data and Internet Wi-Fi on both, leave Bluetooth enabled, and use Bluetooth mode. Refresh the list, choose the intended contact and send a short test message. Check the recipient independently.'],
['When discovery fails','Check the selected mode on both phones, permissions, Bluetooth state, background restrictions and whether the other device is reachable. Walls, interference and Android power saving can reduce discovery reliability. For an Internet trial, reconnect both devices. Avoid sharing private contact details or screenshots of people without consent.'],
['What to record in a reproducible test','Record the app version, phone models, Android versions, selected modes, permissions, distance, network state, whether discovery succeeded and whether the message was confirmed. Do not confuse signal strength with exact distance. This guide is a test procedure, not a claim that a specific device pair has passed.']]],
['Bluetooth, Internet and Mixed: PROMETEI connection modes','Understand Bluetooth, local Wi-Fi/LAN, Internet and Mixed messaging, and how to test each on Android.',[
['Bluetooth nearby','Bluetooth exchanges data over a short-range radio link. A mobile carrier or public Internet is not the same as a Bluetooth connection. Both compatible devices must be reachable, with relevant permissions and application settings. Distance and obstacles matter.'],
['Internet and local Wi-Fi','Internet delivery uses a reachable network and the necessary service endpoints. A local Wi-Fi network can still connect devices when the router has no Internet uplink, but local messaging requires supported app functionality and a network that permits device-to-device traffic. Guest network isolation may block it.'],
['Mixed mode','Mixed mode is intended to use available supported routes rather than relying on only one transport. Which route works depends on both endpoints, their settings, permissions and the installed release. A relay is not an unlimited-range guarantee.'],
['Run a controlled comparison','With two phones, send a unique test text in each mode. First test both online; then Bluetooth with Internet disabled; then a shared Wi-Fi network with the router uplink disconnected if the installed release supports local Wi-Fi; finally try mixed mode with different endpoint settings. Record successful receipt, acknowledgements and elapsed time; do not count a queued message as delivered.']]],
['PROMETEI vs Telegram, WhatsApp, Signal and Viber: messaging without Internet','Compare messaging use cases fairly: everyday Internet chat versus nearby communication when mobile data is unavailable.',[
['Which problem are you trying to solve?','Telegram, WhatsApp, Signal and Viber are established messaging services. PROMETEI focuses on Android communication using Internet and nearby connectivity. These are different use cases; popularity alone does not prove that one is the best for every situation.'],
['Connectivity comparison','WhatsApp documentation describes Internet access via mobile data or Wi-Fi; Signal documentation likewise describes Internet-based message delivery. For Telegram and Viber, consult their official help before assuming any offline functionality. PROMETEI offers Bluetooth and Mixed modes, subject to device compatibility and permissions; check local Wi-Fi availability in the installed release.'],
['How to compare on your own phones','Use the same two phones and a new message for every app. Test online, then with Internet disabled on both phones. Record whether the other phone actually received the message and whether the app displays a pending state. Do not compare security, encryption, reliability or speed without a separate evidence-based test.'],
['Choosing a messenger','Choose based on your contacts, platforms, privacy requirements and actual connectivity. PROMETEI is an independent project, not affiliated with these brands. None of these recommendations replaces an emergency communications service.']]]]},
ru:{hub:'Авторские материалы PROMETEI',by:'Авторский редакционный материал · проект PROMETEI',date:'1 декабря 2026',install:'Установить PROMETEI из Google Play',home:'Мессенджер',related:'Читайте также',articles:[
['Как работает радар PROMETEI на Android','Поиск доступных собеседников в радаре PROMETEI: режимы, разрешения Android и проверка доставки.',[
['Радар и доставка — разные вещи','Радар помогает обнаруживать собеседников или доступные записи в выбранном режиме связи. Появление контакта не подтверждает доставку сообщения, не гарантирует доступность в любой точке мира и не показывает точные GPS-координаты человека. Откройте диалог и отдельно проверьте статус доставки.'],
['Проверка на двух телефонах','Установите одинаковую актуальную версию из Google Play. Включите Bluetooth, предоставьте необходимые разрешения на поиск ближайших устройств, откройте радар. Для проверки без интернета отключите мобильные данные и интернет-Wi-Fi на обоих телефонах, оставив Bluetooth. Выберите режим Bluetooth, обновите список, отправьте короткое сообщение нужному собеседнику и убедитесь, что оно появилось на втором телефоне.'],
['Почему радар может не находить','Проверьте настройки режимов на обоих телефонах, разрешения, Bluetooth, ограничения фоновой работы и доступность второго устройства. Стены, помехи и энергосбережение влияют на обнаружение. Для интернет-проверки восстановите подключение. Не публикуйте чужие контакты и персональные данные.'],
['Как фиксировать результат','Запишите версию приложения, модели телефонов, Android, режимы, разрешения, расстояние, состояние сети, факт обнаружения и подтверждённую доставку. Уровень сигнала не равен точному расстоянию. Это методика тестирования, а не отчёт о проведённом эксперименте.']]],
['Типы связи PROMETEI: Bluetooth, интернет и Mixed','Как различаются Bluetooth, локальный Wi-Fi/LAN, интернет и смешанная связь в мессенджере для Android.',[
['Bluetooth поблизости','Bluetooth передаёт данные по радиоканалу на ограниченном расстоянии. Для него не обязательно подключение к мобильному оператору или публичному интернету. Нужны совместимые устройства, доступность друг друга и необходимые разрешения. Стены и помехи влияют на связь.'],
['Интернет и локальный Wi-Fi','Интернет-режим использует доступную сеть и необходимые серверные соединения. Локальная сеть Wi-Fi может связывать телефоны даже при отключённом внешнем интернете, если соответствующий сценарий поддерживается установленной версией приложения и маршрутизатор разрешает обмен между устройствами. Гостевая сеть может изолировать клиентов.'],
['Смешанный режим Mixed','Mixed предназначен для использования доступных поддерживаемых маршрутов. Результат зависит от настроек отправителя и получателя, версии приложения, разрешений и доступности устройств. Возможность ретрансляции не гарантирует неограниченную дальность.'],
['Эксперимент на двух Android','Отправляйте уникальный текст в каждом режиме: сначала интернет на обоих телефонах, затем Bluetooth при отключённом интернете, затем общая Wi-Fi сеть без внешнего подключения, если такой сценарий поддерживается, и в конце Mixed с разными настройками. Фиксируйте получение, подтверждение доставки и время. Сообщение в очереди ещё не доставлено.']]],
['PROMETEI, Telegram, WhatsApp, Signal и Viber: сравнение связи без интернета','Сравниваем сценарии мессенджеров: обычный интернет-чат и переписку поблизости без мобильной сети.',[
['Разные задачи','Telegram, WhatsApp, Signal и Viber — известные сервисы для общения. PROMETEI ориентирован на Android и сочетание интернет-связи с доступными локальными каналами. Популярность приложения сама по себе не определяет, подходит ли оно для конкретной задачи.'],
['Что известно о подключении','Документация WhatsApp и Signal описывает обмен сообщениями через интернет. Для Telegram и Viber проверяйте возможности по официальным справкам, не предполагая наличие офлайн-режима. PROMETEI предлагает Bluetooth и Mixed при соблюдении условий совместимости; доступность локального Wi-Fi проверяйте в установленной версии.'],
['Честный сравнительный тест','Используйте два одинаковых телефона и новое сообщение для каждого приложения. Сначала проверьте связь с интернетом, затем отключите его на обоих устройствах. Фиксируйте реальное получение сообщения и статус ожидания. Не делайте выводов о скорости, безопасности или шифровании без отдельного исследования.'],
['Как выбрать','Учитывайте круг контактов, платформы, требования к приватности и условия связи. PROMETEI — независимый проект, не связанный с перечисленными брендами. Ни один из этих сценариев не заменяет экстренную связь.']]]]},
uk:{hub:'Авторські матеріали PROMETEI',by:'Авторський редакційний матеріал · проєкт PROMETEI',date:'1 грудня 2026',install:'Встановити PROMETEI з Google Play',home:'Месенджер',related:'Читайте також',articles:[
['Як працює радар PROMETEI на Android','Пошук доступних співрозмовників: режими зв’язку, дозволи Android і перевірка доставки.',[
['Виявлення та доставка','Радар допомагає знаходити доступні записи або співрозмовників у вибраному режимі. Поява контакту не підтверджує доставку та не означає, що відомі точні GPS-координати людини. Перевіряйте статус повідомлення окремо.'],
['Перевірка на двох телефонах','Встановіть однакову актуальну версію з Google Play, увімкніть Bluetooth, надайте потрібні дозволи та відкрийте радар. Вимкніть мобільні дані й інтернет-Wi-Fi на обох телефонах, залишивши Bluetooth. Оберіть відповідний режим, оновіть список і надішліть тестове повідомлення. Перевірте його отримання на другому телефоні.'],
['Якщо контакт не знайдено','Перевірте дозволи, режим обох пристроїв, Bluetooth і обмеження фонової роботи. Стіни, перешкоди та енергозбереження впливають на виявлення. Не публікуйте чужі персональні дані.'],
['Що записати','Зафіксуйте версію застосунку, моделі телефонів, версії Android, режими, дозволи, відстань, стан мережі та підтверджену доставку. Це методика перевірки, а не звіт про проведений тест.']]],
['Bluetooth, інтернет і Mixed: режими зв’язку PROMETEI','Як працюють Bluetooth, локальна мережа Wi-Fi/LAN, інтернет і змішаний режим на Android.',[
['Bluetooth поблизу','Bluetooth передає дані радіоканалом на обмеженій відстані без обов’язкового підключення до публічного інтернету. Потрібні сумісні пристрої та необхідні дозволи.'],
['Інтернет та локальна мережа','Інтернет-режим потребує доступної мережі й необхідних серверів. Локальна Wi-Fi мережа може працювати без зовнішнього інтернету, якщо застосунок підтримує такий сценарій, а маршрутизатор не ізолює пристрої.'],
['Mixed','Змішаний режим призначений для доступних підтримуваних маршрутів. Результат залежить від обох пристроїв, дозволів, версії та налаштувань. Це не гарантія необмеженої дальності.'],
['Практичне порівняння','Надішліть унікальний текст у кожному режимі: з інтернетом, через Bluetooth без інтернету, через локальну Wi-Fi мережу без зовнішнього підключення за наявності підтримки та в Mixed. Перевірте отримання, підтвердження й час доставки.']]],
['PROMETEI, Telegram, WhatsApp, Signal і Viber: зв’язок без інтернету','Порівняння сценаріїв звичайного інтернет-чату та обміну повідомленнями поблизу.',[
['Різні завдання','Telegram, WhatsApp, Signal і Viber — відомі сервіси спілкування. PROMETEI орієнтований на Android та поєднання інтернет-зв’язку з доступними локальними каналами.'],
['Умови підключення','Документація WhatsApp і Signal описує обмін повідомленнями через інтернет. Для Telegram і Viber перевіряйте можливості за офіційними довідками. PROMETEI пропонує Bluetooth і Mixed за умов сумісності; підтримку локального Wi-Fi перевіряйте в поточній версії.'],
['Перевірка','На двох телефонах надішліть нове повідомлення в кожному застосунку з інтернетом та без нього. Фіксуйте реальне отримання й стан очікування. Не робіть висновків про швидкість або безпеку без окремого дослідження.'],
['Вибір','Враховуйте контакти, платформи, приватність та умови зв’язку. PROMETEI є незалежним проєктом і не пов’язаний із переліченими брендами. Це не заміна екстреного зв’язку.']]]]}
};
const sources=[['Telegram FAQ','https://telegram.org/faq'],['WhatsApp Help Center','https://faq.whatsapp.com/494964175875406/'],['Signal Support','https://support.signal.org/hc/en-us/articles/360008216551-Installing-Signal/'],['Viber Support','https://help.viber.com/hc/en-us/articles/9210039148189-Supported-platforms']];
const slug=(lang,topic='')=>(lang==='en'?'':lang+'/')+'original/'+(topic?topic+'/':'');
const href=(base,lang,topic='')=>base+slug(lang,topic);
const css=':root{color-scheme:dark;--bg:#09121e;--ink:#e6effa;--muted:#a9bfd4;--accent:#72e2cb}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 system-ui,sans-serif}header,main,footer{max-width:920px;margin:auto;padding:20px 24px}header{display:flex;gap:16px;flex-wrap:wrap;align-items:center;border-bottom:1px solid #30445b}a{color:var(--accent)}h1{font-size:clamp(30px,5vw,52px);line-height:1.1;margin:16px 0}h2{line-height:1.25}article section{padding:18px 0;border-top:1px solid #30445b}.meta,footer{color:var(--muted)}.lead{font-size:20px;color:var(--muted)}.cards{display:grid;gap:16px}.cards a{display:block;padding:20px;border:1px solid #30445b;border-radius:14px;text-decoration:none}.cta{display:inline-block;background:#72e2cb;color:#09121e;padding:12px 20px;border-radius:9px;font-weight:700}';
// Attribute organic visits by article and language using Play's install referrer.
function installLink(lang,topic){
 const u=new URL('https://play.google.com/store/apps/details?id=com.meshnetwork.app');
 u.searchParams.set('referrer',new URLSearchParams({utm_source:'prometei_render',utm_medium:'organic_web',utm_campaign:topic||'original_hub',utm_content:lang}).toString());
 return u.href;
}
const articleAdPublisher='ca-pub-7195249956747821';
const articleAdSlot='5795021530';
const articleAdLabels={en:'Advertisement',ru:'Реклама',uk:'Реклама'};
const articleAdScript='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+articleAdPublisher+'" crossorigin="anonymous"></script>';
function articleAd(lang){
 const label=articleAdLabels[lang];
 return '<aside class="article-ad" aria-label="'+label+'"><p class="meta">'+label+'</p><ins class="adsbygoogle" style="display:block" data-ad-client="'+articleAdPublisher+'" data-ad-slot="'+articleAdSlot+'" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(window.adsbygoogle=window.adsbygoogle||[]).push({});</script></aside>';
}
function page(base,lang,topic,title,description,body,schema){
 const d=data[lang],url=href(base,lang,topic);
 const alternates=Object.keys(data).map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+esc(href(base,l,topic))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+esc(href(base,'en',topic))+'">';
 const languages=Object.keys(data).map(l=>'<a hreflang="'+l+'" lang="'+l+'" href="'+esc(href(base,l,topic))+'">'+l.toUpperCase()+'</a>').join(' ');
 return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1"><meta name="author" content="PROMETEI"><meta name="description" content="'+esc(description)+'"><title>'+esc(title)+'</title><link rel="canonical" href="'+esc(url)+'">'+alternates+'<meta property="og:type" content="'+(topic?'article':'website')+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(url)+'"><meta property="og:image" content="'+esc(base+'assets/og-cover.png')+'"><script type="application/ld+json">'+json(schema)+'</script>'+(topic?articleAdScript:'')+'<style>'+css+'</style></head><body><header><a href="'+base+'">✦ PROMETEI</a><a href="'+href(base,lang)+'">'+esc(d.hub)+'</a>'+languages+'</header><main id="main">'+body+'<p><a class="cta" href="'+esc(installLink(lang,topic))+'">'+esc(d.install)+'</a></p></main><footer>© 2026 PROMETEI · <a href="'+base+'">'+esc(d.home)+'</a></footer></body></html>';
}
function write(output,route,html){const dir=path.join(output,route);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html,'utf8');}
export function generateOriginal(output,base){
 const routes=[];
 const videoFile='assets/original/radar-demo.mp4', posterFile='assets/original/radar-demo.jpg';
 const manifest=path.join(output,'assets/original/radar-demo.json');
 let radarVideo=null;
 if(fs.existsSync(manifest)){
  const m=JSON.parse(fs.readFileSync(manifest,'utf8'));
  if(!Number.isFinite(m.seconds)||m.seconds<=0||!fs.existsSync(path.join(output,videoFile))||!fs.existsSync(path.join(output,posterFile)))throw Error('Invalid radar video assets');
  radarVideo={seconds:Math.ceil(m.seconds),uploadDate:m.uploadDate};
 }

 for(const [lang,d] of Object.entries(data)){
  const hub=href(base,lang);
  const cards=topics.map((t,i)=>'<a href="'+href(base,lang,t)+'"><h2>'+esc(d.articles[i][0])+'</h2><p>'+esc(d.articles[i][1])+'</p></a>').join('');
  write(output,slug(lang),page(base,lang,'',d.hub,d.articles[0][1]+' '+d.articles[1][1],'<h1>'+esc(d.hub)+'</h1><p class="meta">'+esc(d.by)+'</p><div class="cards">'+cards+'</div>',{'@context':'https://schema.org','@type':'CollectionPage',name:d.hub,url:hub,inLanguage:lang}));
  routes.push(slug(lang));
  for(let i=0;i<topics.length;i++){
   const t=topics[i],[title,description,sections]=d.articles[i],url=href(base,lang,t);
   const videoTitle={en:'PROMETEI Radar demonstration',ru:'Демонстрация радара PROMETEI',uk:'Демонстрація радара PROMETEI'}[lang];
   const video=t==='radar'&&radarVideo?{'@type':'VideoObject',name:videoTitle,description:description,thumbnailUrl:[base+posterFile],uploadDate:radarVideo.uploadDate,duration:'PT'+radarVideo.seconds+'S',contentUrl:base+videoFile,publisher:{'@type':'Organization',name:'PROMETEI',url:base}}:null;
   const media=video?'<section><h2>'+esc(videoTitle)+'</h2><video controls playsinline preload="metadata" poster="'+esc(base+posterFile)+'" style="width:100%;max-height:75vh;background:#000" aria-label="'+esc(videoTitle)+'"><source src="'+esc(base+videoFile)+'" type="video/mp4"></video></section>':'';
   const body='<article><p class="meta">'+esc(d.by)+' · <time datetime="2026-12-01">'+esc(d.date)+'</time></p><h1>'+esc(title)+'</h1><p class="lead">'+esc(description)+'</p>'+media+sections.map(([h,p])=>'<section><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p></section>').join('')+(i===2?'<section><h2>Official documentation</h2><ul>'+sources.map(([n,u])=>'<li><a href="'+esc(u)+'">'+esc(n)+'</a></li>').join('')+'</ul></section>':'')+'</article>'+articleAd(lang)+'<h2>'+esc(d.related)+'</h2><div class="cards">'+topics.filter(x=>x!==t).map(x=>'<a href="'+href(base,lang,x)+'">'+esc(d.articles[topics.indexOf(x)][0])+'</a>').join('')+'</div>';
   const schema={'@context':'https://schema.org','@type':'TechArticle',headline:title,description,inLanguage:lang,url,mainEntityOfPage:url,datePublished:'2026-12-01',author:{'@type':'Organization',name:'PROMETEI',url:base},publisher:{'@type':'Organization',name:'PROMETEI',url:base},copyrightHolder:{'@type':'Organization',name:'PROMETEI'},image:base+'assets/og-cover.png',...(video?{video}: {})};
   write(output,slug(lang,t),page(base,lang,t,title,description,body,schema));routes.push(slug(lang,t));
  }
  for(const file of [path.join(output,lang==='en'?'':lang,'index.html'),path.join(output,lang==='en'?'':lang,'guides','index.html')]){
   if(!fs.existsSync(file))throw Error('Discovery page missing: '+file);
   const old=fs.readFileSync(file,'utf8'),link='<section aria-label="'+esc(d.hub)+'" style="max-width:920px;margin:32px auto;padding:24px"><h2>'+esc(d.hub)+'</h2><ul>'+topics.map((t,i)=>'<li><a href="'+href(base,lang,t)+'">'+esc(d.articles[i][0])+'</a></li>').join('')+'</ul></section>';
   if(!/<\/main>/i.test(old))throw Error('Discovery page main missing: '+file);
   fs.writeFileSync(file,old.replace(/<\/main>/i,link+'</main>'),'utf8');
  }
 }
 return routes;
}
// Render static hosting does not run the Cloudflare history function. Keep old routes usable
// without inventing recent tracks or advertising an unsupported live API.
export function fixRenderHistory(output,base){
 for(const lang of locales){
  const route=urlFor(lang,'fm-history').slice(1),target=base+urlFor(lang,'fm').slice(1)+'#history',t=labels(lang);
  const file=path.join(output,route+'.html');fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,'<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="canonical" href="'+esc(base+urlFor(lang,'fm').slice(1))+'"><meta http-equiv="refresh" content="0;url='+esc(target)+'"><title>'+esc(t.history)+' | PROMETEI FM</title></head><body><main><h1>'+esc(t.history)+'</h1><p><a href="'+esc(target)+'">'+esc(t.radio)+' · '+esc(t.history)+'</a></p></main></body></html>','utf8');
 }
}
