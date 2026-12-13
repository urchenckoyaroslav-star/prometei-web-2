// Prefer tests with room that match the volunteer's schedule. Ties retain the API order.
const DAY = 86400000;
const daysOf = a => Math.max(1, Math.min(20, Number(a.duration_days) || 14));
const spots = a => Math.max(0, Math.min(50, Number(a.target)) - Number(a.assigned_count || 0));
const keyOf = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const validAppId = id => typeof id === 'string' && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id);

function selectApps(apps, filters, pending, categoryName) {
  const {limit, text, lang, kind, category, open, locale} = filters;
  const query = keyOf(text);
  const fits = a => (!lang || a.lang === lang) && (!kind || a.kind === kind)
    && (!category || a.category === category) && (!limit || daysOf(a) <= limit)
    && (!(open || limit) || (spots(a) && !pending.has(a.id)))
    && (!query || keyOf([a.name, a.description, a.category, categoryName(a.category),
       a.display_name].join(' ')).includes(query));
  function rank(a) {
    if (!spots(a)) return -2;
    if (pending.has(a.id)) return -1;
    if (!limit) return 0;
    return (daysOf(a) === limit ? 100 : 0) + (locale === a.lang ? 25 : 0) + daysOf(a);
  }
  return apps.filter(fits).sort((a,b) => rank(b) - rank(a));
}

function testProgress(t, now = Date.now()) {
  const duration = daysOf(t);
  const start = t.joined_at ? Date.parse(t.joined_at) : NaN;
  const left = t.left_at ? Date.parse(t.left_at) : NaN;
  const started = Number.isFinite(start);
  const endedEarly = Number.isFinite(left) && (!started || left < start + duration * DAY);
  const elapsed = started ? Math.min(duration, Math.max(0, Math.floor(((endedEarly ? left : now) - start) / DAY))) : 0;
  const state = endedEarly ? (started ? 'left' : 'cancelled') : !started ? 'waiting' : elapsed >= duration ? 'complete' : 'active';
  const today = state === 'active' && now >= start ? elapsed + 1 : 0;
  return {state, elapsed, today, start, left};
}
const testDay = (t, now) => testProgress(t, now).today;

function deriveTestingLink(value) {
  try {
    const url = new URL(value);
    const id = url.searchParams.get('id');
    if (url.origin !== 'https://play.google.com' || url.username || url.password ||
        !/^\/store\/apps\/details\/?$/.test(url.pathname) ||
        !id || !/^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/.test(id)) return '';
    return 'https://play.google.com/apps/testing/' + id;
  } catch { return ''; }
}
