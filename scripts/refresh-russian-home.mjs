// The Russian Render homepage has a compact masthead, with no sideways navigation.
const articleLinks = [
  ['/ru/guides/', 'Все статьи о связи'],
  ['/ru/aegis/meet-lab/', 'Постквантовая защита · Meet Lab'],
  ['/ru/original/connection-modes/', 'Bluetooth, Wi-Fi, интернет и Mixed'],
  ['/ru/original/radar/', 'Как работает радар PROMETEI'],
  ['/ru/original/messenger-comparison/', 'Сравнение мессенджеров'],
];
const projectLinks = [
  ['#ecosystem', 'Приложения'], ['/portfolio', 'Портфолио'],
  ['/ru/crypto-atlas/proi/', 'PROI'], ['/crypto-atlas/', 'Crypto Atlas · EN'],
  ['/news/', 'Новости мира · EN'], ['/ru/fm', 'Прометей FM'],
  ['#story', 'Наша история'], ['/support', 'Поддержка'], ['/site-map/', 'Карта сайта'],
];
const links = items => items.map(([href, label]) => '<a href="' + href + '">' + label + '</a>').join('');
const group = (label, items, scope) => '<details class="signal-group" name="signal-' + scope + '"><summary>' + label + '</summary><div class="signal-group-panel">' + links(items) + '</div></details>';
const nav = scope => '<a href="#network">Мессенджер</a><a href="#features">Возможности</a>' +
  group('Статьи', articleLinks, scope) + group('Проекты', projectLinks, scope) +
  '<a class="signal-testswap" href="/ru/testswap/">TestSwap</a>';
const shelf = '<section class="signal-shelf container" aria-labelledby="signal-shelf-title">' +
  '<div class="signal-shelf-head"><div><span class="signal-kicker">PROMETEI / ПУТЕВОДИТЕЛЬ</span><h2 id="signal-shelf-title">Что внутри PROMETEI</h2></div><a class="signal-all" href="/ru/guides/">Все статьи <span aria-hidden="true">↗</span></a></div>' +
  '<div class="signal-grid"><a class="signal-card signal-amber" href="/ru/aegis/meet-lab/"><span class="signal-label">01 / ЗАЩИТА</span><strong>Как защищены сообщения</strong><span>Постквантовая криптография и результаты испытаний Meet Lab.</span><span class="signal-arrow" aria-hidden="true">↗</span></a>' +
  '<a class="signal-card signal-blue" href="/ru/original/connection-modes/"><span class="signal-label">02 / СВЯЗЬ</span><strong>Один чат, разные маршруты</strong><span>Когда помогают Bluetooth, локальный Wi-Fi, интернет и Mixed.</span><span class="signal-arrow" aria-hidden="true">↗</span></a>' +
  '<a class="signal-card signal-mint" href="/ru/testswap/"><span class="signal-label">03 / TESTSWAP</span><strong>Найти Android-тестировщиков</strong><span>Бесплатный обмен тестами и обратной связью.</span><span class="signal-arrow" aria-hidden="true">↗</span></a></div></section>';
export function refreshRussianHome(html) {
  const desktop = /(<nav class="desktop-nav"[^>]*>)[\s\S]*?(<\/nav>)/;
  const mobile = /(<nav class="mobile-menu"[^>]*>)[\s\S]*?(<\/nav>)/;
  if (!desktop.test(html) || !mobile.test(html) || !html.includes('<div class="marquee-band"')) {
    throw new Error('PROMETEI homepage redesign anchors changed');
  }
  return html
    .replace('class="site-header"', 'class="site-header signal-header"')
    .replace(desktop, (_m, open, close) => open.replace('Main navigation','Основная навигация') + nav('desktop') + close)
    .replace(mobile, (_m, open, close) => open.replace('Mobile navigation','Мобильная навигация') + nav('mobile') + '<a href="https://play.google.com/store/apps/details?id=com.meshnetwork.app">Установить из Google Play</a>' + close)
    .replace('<div class="marquee-band"', shelf + '\n<div class="marquee-band"')
    .replace('</head>', '<link rel="stylesheet" href="/ru-home.css">\n</head>');
}
