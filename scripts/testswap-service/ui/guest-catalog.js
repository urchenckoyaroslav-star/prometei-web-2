const guestCopy={
 en:{title:'Public testing catalog',intro:'Browse listings that developers have chosen to show everyone. Sign in only to see full details and send a request.',search:'Find a public app',bot:'Find partners in our Telegram bot',guides:'Practical Android testing guides',video:'Watch the TestSwap bot demonstration',consent:'Show this app in the public guest catalog',consentDetail:'Anyone can see the app title, category, language, type of test, duration and tester count. No contact, description or testing links are shown to guests. You can turn this off any time.',loading:'Loading public apps…',empty:'No public listings match yet. Sign in to see the members’ catalog, or find partners in Telegram.',error:'Public catalog is temporarily unavailable.',login:'Sign in to view and request',count:'Public listings'},
 ru:{title:'Открытый каталог тестов',intro:'Смотрите карточки, которые разработчики разрешили показывать всем. Вход нужен только для подробностей и отправки запроса.',search:'Найти открытое приложение',bot:'Найти партнёров в нашем Telegram-боте',guides:'Практические руководства по тестированию Android',video:'Посмотреть видео о боте TestSwap',consent:'Показывать приложение в открытом каталоге для гостей',consentDetail:'Все посетители увидят название приложения, категорию, язык, тип теста, срок и число тестировщиков. Контакт, описание и ссылки тестирования гостям недоступны. Настройку можно отключить в любой момент.',loading:'Загрузка открытых приложений…',empty:'Открытых карточек пока нет. Войдите для просмотра каталога участников или найдите партнёров в Telegram.',error:'Открытый каталог временно недоступен.',login:'Войти для просмотра и запроса',count:'Открытые карточки'},
 es:{title:'Catálogo público de pruebas',intro:'Consulta fichas que sus desarrolladores eligieron mostrar a todos. Inicia sesión solo para ver detalles y solicitar pruebas.',search:'Buscar una app pública',bot:'Busca socios en nuestro bot de Telegram',guides:'Guías prácticas de pruebas Android',video:'Ver la demostración del bot TestSwap',consent:'Mostrar esta app en el catálogo público de invitados',consentDetail:'Cualquiera puede ver el nombre de la app, categoría, idioma, tipo de prueba, duración y número de testers. No se muestran contactos, descripciones ni enlaces privados. Puedes desactivarlo en cualquier momento.',loading:'Cargando las apps públicas…',empty:'No hay fichas públicas que coincidan. Inicia sesión para ver el catálogo de miembros o busca socios en Telegram.',error:'El catálogo público no está disponible temporalmente.',login:'Iniciar sesión para ver y solicitar',count:'Fichas públicas'}
};
let guestRows=[], guestSerial=0, guestState='loading';
const growthText=key=>(guestCopy[lang]||guestCopy.en)[key];
function clearGuestCatalog(){guestSerial++;guestRows=[];el('guest-catalog-list').replaceChildren();}
function translateGrowth(){
 for(const node of document.querySelectorAll('[data-growth-copy]')) node.textContent=growthText(node.dataset.growthCopy);
 const links=el('growth-guide-links');
 if(links)for(const link of links.querySelectorAll('a')){const url=new URL(link.href);if(lang==='en')url.searchParams.delete('lang');else url.searchParams.set('lang',lang);link.href=url.href;link.textContent=publicGuideTitles[link.dataset.topic][lang];}
 if(!me)renderGuestCatalog();
}
function renderGuestCatalog(){
 const box=el('guest-catalog-list');box.replaceChildren();
 if(guestState!=='ready'){el('guest-catalog-state').textContent=growthText(guestState);return;}
 const search=el('guest-search').value.trim().toLocaleLowerCase();
 const rows=guestRows.filter(a=>a.name.toLocaleLowerCase().includes(search)&&(!limit||Number(a.duration_days)<=limit));
 el('guest-catalog-state').textContent=rows.length?growthText('count')+' · '+rows.length:growthText('empty');
 if(!rows.length&&(search||limit)){
  button(box,'Reset filters',()=>{el('guest-search').value='';limit=0;updatePlan();renderGuestCatalog()});
 }
 for(const a of rows){
  const card=group(box,'card','article');identity(card,a);meter(card,a);
  const footer=group(card,'cardfoot');
  const link=add(footer,'a',growthText('login'));link.className='btn primary';
  link.href='/auth/prometei?start=1&lang='+encodeURIComponent(lang)+'&next=browse';
  link.onclick=()=>{invite=a.id;rememberPlan();};
 }
}
async function loadGuestCatalog(){
 const serial=++guestSerial;guestRows=[];guestState='loading';renderGuestCatalog();
 try{const data=await api('/api/public-catalog');if(me||serial!==guestSerial)return;
  guestRows=Array.isArray(data)?data.filter(a=>a&&validAppId(a.id)&&typeof a.name==='string'):[];guestState='ready';
 }catch{if(me||serial!==guestSerial)return;guestState='error';}
 renderGuestCatalog();
}
el('guest-search').oninput=renderGuestCatalog;
