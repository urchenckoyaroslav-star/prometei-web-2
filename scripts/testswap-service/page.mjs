import {readFileSync} from 'node:fs';
import {testingHelp} from './testing-guide.mjs';

const root = 'https://prometei-id-pilot.onrender.com/pilot';
const hero = {
  en: {
    badge: 'Free Android app testing',
    headline: 'Find testers for your Android app',
    lead: 'Find beta testers for Google Play or swap tests with another developer. Try each other’s apps on real Android devices and share useful feedback.',
    requirement: 'Need 12 testers for a Google Play closed test?',
    rule: 'For newer personal developer accounts, Google Play requires at least 12 testers to stay opted in for 14 days in a row before you apply for production access.',
    source: 'Google Play requirements',
    title: 'Find Android Beta Testers for Google Play | TestSwap',
    description: 'Find Android beta testers for Google Play closed testing. Swap app tests for free, share feedback, and track testing days on TestSwap by PROMETEI.',
  },
  ru: {
    badge: 'Бесплатное тестирование Android',
    headline: 'Найди тестировщиков для Android-приложения',
    lead: 'Найди бета-тестировщиков для Google Play или договорись о взаимном тестировании. Проверяйте приложения друг друга на реальных Android-устройствах и делитесь отзывами.',
    requirement: 'Нужны 12 тестировщиков для закрытого теста Google Play?',
    rule: 'Для новых личных аккаунтов Google Play требует, чтобы не менее 12 тестировщиков оставались участниками закрытого теста 14 дней подряд до подачи заявки на доступ к публикации.',
    source: 'Требования Google Play',
    title: 'Тестировщики Android для закрытого теста Google Play | TestSwap',
    description: 'Найди бета-тестировщиков для Android и закрытого теста Google Play. Бесплатно обменивайся тестами, отчётами об ошибках и отзывами в TestSwap от PROMETEI.',
  },
  es: {
    badge: 'Pruebas gratuitas de apps Android',
    headline: 'Encuentra testers para tu app Android',
    lead: 'Busca beta testers para Google Play o intercambia pruebas con otro desarrollador. Prueben sus apps en dispositivos Android reales y compartan sus impresiones.',
    requirement: '¿Necesitas 12 testers para una prueba cerrada de Google Play?',
    rule: 'Para las cuentas personales de desarrollador más recientes, Google Play exige al menos 12 testers inscritos durante 14 días consecutivos antes de solicitar acceso a producción.',
    source: 'Requisitos de Google Play',
    title: 'Beta testers para pruebas cerradas de Google Play | TestSwap',
    description: 'Encuentra beta testers para tu app Android en Google Play. Intercambia pruebas gratis, comparte comentarios y registra el progreso en TestSwap de PROMETEI.',
  },
};
const languageNames = {en:'English',ru:'Русский',es:'Español'};
const languages = Object.keys(hero);
const urls = Object.fromEntries(languages.map(lang => [lang, lang === 'en' ? root : root + '?lang=' + lang]));
const escape = v => v.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const alternatives = [...languages, 'x-default'].map(lang =>
  '<link rel="alternate" hreflang="' + lang + '" href="' + escape(urls[lang] || root) + '">').join('\n');
const languageLinks = languages.map(lang => '<a href="' + escape(urls[lang]) + '" hreflang="' + lang + '" lang="' + lang + '">' + languageNames[lang] + '</a>').join(' ');
export const pilotSitemap = '<?xml version="1.0" encoding="UTF-8"?>' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  languages.map(lang => '<url><loc>' + escape(urls[lang]) + '</loc><lastmod>2026-12-14</lastmod></url>').join('') + '</urlset>';

// Assemble once at startup. The route adds its unique nonce to each response.
const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const clientHelp = 'const publicTestingHelp = ' + JSON.stringify(testingHelp).replaceAll('<', '\\u003c') + ';\n';
const client = clientHelp + 'const publicHero = ' + JSON.stringify(hero).replaceAll('<', '\\u003c') + ';\n' +
  ['i18n','matching','workspace','catalog','client'].map(name => read('./ui/' + name + '.js')).join('\n');
export const controlPalette = read('./ui/controls.css');
const template = read('./testswap-pilot.html').replace('/* styles */', () =>
  '@layer testswap-base {\n' + read('./ui/styles.css') + '\n}\n' + controlPalette);
const pages = new Map(languages.map(lang => {
  const fields = {...hero[lang], lang, url:urls[lang]};
  return [lang, template
    .replace(/__SEO_([a-z]+)__/g, (_, name) => escape(fields[name]))
    .replace(/__HELP_([A-Za-z]+)__/g, (_, name) => escape(testingHelp[lang][name]))
    .replace('<!-- SEO alternatives -->', () => alternatives)
    .replace('<!-- Language links -->', () => languageLinks)
    .replace('/* client */', () => client)];
}));
export const renderPilotPage = lang => pages.get(lang) ?? pages.get('en');
export const pilotPage = renderPilotPage('en');
