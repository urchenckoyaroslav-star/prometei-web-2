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
    && (!query || keyOf([a.name, a.description, a.tasks, a.category, categoryName(a.category),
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
const testIsOpen = (t,now) => ['waiting','active'].includes(testProgress(t,now).state);
function exchangeOpen(r,tests,now) {
  return r.status==='accepted' && (r.has_live_test ?? tests.some(t=>t.request_id===r.id && testIsOpen(t,now)));
}
const leaveLabels={schedule:'Not enough time',access:'Could not join or install',technical:'Technical problem',other:'Other reason',unspecified:'No reason given'};
const closureLabels={app_archived:'An app in the invitation was archived.',matching_accepted:'The matching invitation was accepted.'};
function partnerUpdates(requests,tests,user,now=Date.now()) {
  const events=[];
  const recent=t=>Number.isFinite(Date.parse(t)) && Date.parse(t)>=now-30*DAY;
  for(const r of requests) {
    if (!recent(r.responded_at)) continue;
    if (closureLabels[r.closure_reason] || (r.status==='declined' && r.sender===user)) {
      events.push({id:'request-'+r.id,time:r.responded_at,request:r,
        title:closureLabels[r.closure_reason] || 'Your invitation was declined.'});
    }
  }
  for(const t of tests) {
    if(t.owner!==user || t.tester===user || !t.leave_reason || !recent(t.left_at)) continue;
    const other=tests.find(x=>x.request_id===t.request_id && x.id!==t.id && testIsOpen(x,now));
    events.push({id:'test-'+t.id,time:t.left_at,test:t,other,
      title:t.joined_at?'Your partner ended their test early.':'Your partner cancelled before starting.'});
  }
  return events.sort((a,b)=>Date.parse(b.time)-Date.parse(a.time)).slice(0,30);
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
