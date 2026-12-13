import {readFileSync} from 'node:fs';

// Assemble once at startup. The original route adds its unique nonce to each response.
const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
export const pilotPage = read('./testswap-pilot.html')
  .replace('/* styles */', () => read('./ui/styles.css'))
  .replace('/* client */', () => ['i18n','matching','workspace','catalog','client']
    .map(name => read('./ui/' + name + '.js')).join('\n'));
