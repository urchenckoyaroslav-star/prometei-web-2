(() => {
  'use strict';

  const API = window.TESTSWAP_API_ORIGIN || location.origin;
  const words = {
    en: {
      connected: 'Connected to the shared TestSwap workspace. Your changes are saved to the server.', catalogApp: 'Shared app', myApp: 'My app', appOwner: 'App owner', withdraw: 'Withdraw', inviteHelp: 'Send a request to the developer. The invitation is stored in TestSwap and can be accepted or declined.',
      signIn: 'Sign in to enable shared apps, invitations and testing records.',
      offline: 'TestSwap server is unavailable right now. Your local preview remains on this device.',
      logout: 'Sign out', deleteAccount: 'Delete my account', deleteConfirm: 'Delete your TestSwap account and all associated data? This cannot be undone.',
      noTests: 'No accepted testing agreements yet.', selectTest: 'Open calendar', openLinks: 'Testing links',
      incoming: 'Incoming invitations', outgoing: 'Sent invitations', accept: 'Accept', decline: 'Decline',
      accepted: 'Accepted', pending: 'Awaiting response', declined: 'Declined', withdrawn: 'Withdrawn',
      partner: 'PROMETEI contact', mutual: 'Offer one of your apps in return', noContact: 'Add your PROMETEI contact code before sending an invitation.',
      signedIn: 'Signed in as ', deleteDone: 'Your account and data were deleted.', saved: 'Saved to your shared account.',
      serverError: 'The server could not complete that action.', requestSent: 'Invitation sent.', contactCode: 'Contact code'
    },
    ru: {
      connected: 'TestSwap подключён к общей базе. Изменения сохраняются на сервере.', catalogApp: 'В общем каталоге', myApp: 'Моё приложение', appOwner: 'Владелец приложения', withdraw: 'Отозвать', inviteHelp: 'Отправьте разработчику запрос на тестирование. Запрос появится в TestSwap, его можно принять или отклонить.',
      signIn: 'Войдите, чтобы использовать общий каталог, приглашения и записи тестов.',
      offline: 'Сервер TestSwap сейчас недоступен. Локальная демоверсия остаётся на этом устройстве.',
      logout: 'Выйти', deleteAccount: 'Удалить аккаунт', deleteConfirm: 'Удалить аккаунт TestSwap и все связанные данные? Это нельзя отменить.',
      noTests: 'Пока нет принятых соглашений о тестировании.', selectTest: 'Открыть календарь', openLinks: 'Ссылки для теста',
      incoming: 'Входящие приглашения', outgoing: 'Отправленные приглашения', accept: 'Принять', decline: 'Отклонить',
      accepted: 'Принято', pending: 'Ожидает ответа', declined: 'Отклонено', withdrawn: 'Отозвано',
      partner: 'Контакт PROMETEI', mutual: 'Предложить своё приложение взамен', noContact: 'Добавьте код контакта PROMETEI перед отправкой приглашения.',
      signedIn: 'Вход выполнен: ', deleteDone: 'Аккаунт и данные удалены.', saved: 'Сохранено в общей базе.',
      serverError: 'Сервер не смог выполнить действие.', requestSent: 'Приглашение отправлено.', contactCode: 'Код контакта'
    },
    es: {
      connected: 'TestSwap está conectado al espacio compartido. Los cambios se guardan en el servidor.', catalogApp: 'App compartida', myApp: 'Mi app', appOwner: 'Desarrollador', withdraw: 'Retirar', inviteHelp: 'Envía una solicitud al desarrollador. Aparecerá en TestSwap y podrá aceptarla o rechazarla.',
      signIn: 'Inicia sesión para usar el catálogo, las invitaciones y los registros de pruebas compartidos.',
      offline: 'El servidor de TestSwap no está disponible. La vista previa local sigue en este dispositivo.',
      logout: 'Cerrar sesión', deleteAccount: 'Eliminar mi cuenta', deleteConfirm: '¿Eliminar tu cuenta de TestSwap y todos sus datos? No se puede deshacer.',
      noTests: 'Todavía no hay acuerdos de prueba aceptados.', selectTest: 'Abrir calendario', openLinks: 'Enlaces de prueba',
      incoming: 'Invitaciones recibidas', outgoing: 'Invitaciones enviadas', accept: 'Aceptar', decline: 'Rechazar',
      accepted: 'Aceptada', pending: 'Pendiente', declined: 'Rechazada', withdrawn: 'Retirada',
      partner: 'Contacto PROMETEI', mutual: 'Ofrecer una de tus apps a cambio', noContact: 'Añade tu código de contacto de PROMETEI antes de enviar una invitación.',
      signedIn: 'Sesión iniciada: ', deleteDone: 'Tu cuenta y tus datos se eliminaron.', saved: 'Guardado en tu cuenta compartida.',
      serverError: 'El servidor no pudo completar la acción.', requestSent: 'Invitación enviada.', contactCode: 'Código de contacto'
    }
  };

  let live = false;
  let me = null;
  let remoteCatalog = [];
  let remoteMine = [];
  let remoteRequests = [];
  let remoteTests = [];
  let selectedTestId = '';
  let pendingTargetId = '';
  let offlineMessage = '';

  const say = (key) => (words[st.lang] || words.en)[key] || words.en[key] || key;
  const notify = (msg) => {
    $('toast').textContent = msg;
    $('toast').hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => $('toast').hidden = true, 4000);
  };
  async function api(path, options) {
    const opts = options || {};
    const headers = Object.assign({}, opts.headers || {});
    if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
    const res = await fetch(API + path, Object.assign({}, opts, { headers, credentials: 'include' }));
    let data = {};
    try { data = await res.json(); } catch (_) {}
    if (!res.ok) {
      const err = new Error(data.error || 'server_error');
      err.status = res.status;
      throw err;
    }
    return data;
  }
  const appFromApi = (a, owned) => ({
    id: a.id, name: a.name, description: a.description, kind: a.kind, category: a.category,
    lang: a.lang, group: a.group_url || '', opt: a.opt_url || '', play: a.play_url,
    target: a.target, example: !owned, displayName: a.display_name || '', owner: a.owner
  });
  const statusText = (s) => say(s || 'pending');
  function flashError(err) {
    const messages = {
      sign_in_required: say('signIn'),
      prometei_contact_required: say('noContact'),
      partner_contact_required: say('serverError'),
      invalid_prometei_contact: t('pc_invalid'),
      invalid_app: t('invalid'),
      duplicate_request: say('pending'),
      request_limit: say('serverError'),
      not_found: say('serverError'),
      server_error: say('serverError')
    };
    notify(messages[err.message] || say('serverError'));
  }
  function testForCalendar() {
    return remoteTests.find(x => x.id === selectedTestId) ||
      remoteTests.find(x => x.tester === me?.id && x.joined_at && !x.left_at) ||
      remoteTests.find(x => x.tester === me?.id) || null;
  }
  function applySession() {
    const test = testForCalendar();
    if (!test || test.tester !== me?.id || !test.joined_at || test.left_at) {
      st.session = null;
      return;
    }
    selectedTestId = test.id;
    const notes = {};
    for (const n of (test.notes || [])) notes[n.day] = { body: n.body, at: new Date(n.recorded_at).getTime() };
    st.session = {
      testId: test.id,
      start: new Date(test.joined_at).getTime(),
      leftAt: test.left_at ? new Date(test.left_at).getTime() : null,
      notes
    };
  }
  async function refresh() {
    me = await api('/api/me');
    const results = await Promise.all([
      api('/api/my-apps'),
      api('/api/apps'),
      api('/api/requests'),
      api('/api/tests')
    ]);
    remoteMine = results[0].map(x => appFromApi(x, true));
    remoteCatalog = results[1].map(x => appFromApi(x, false));
    remoteRequests = results[2];
    remoteTests = results[3];
    st.apps = remoteMine;
    st.requests = remoteRequests;
    st.contactCode = me.prometei_contact || '';
    live = true;
    if (!selectedTestId || !remoteTests.some(x => x.id === selectedTestId)) {
      selectedTestId = (remoteTests.find(x => x.tester === me.id)?.id) || '';
    }
    applySession();
    render();
  }
  function setOffline(message) {
    live = false;
    me = null;
    $('login').hidden = false;
    $('login').style.display = '';
    offlineMessage = message || say('signIn');
    $('preview').textContent = offlineMessage;
    const account = $('live-account');
    if (account) account.remove();
  }
  function addAccountButton() {
    $('login').hidden = true;
    $('login').style.display = 'none';
    let account = $('live-account');
    if (!account) {
      account = document.createElement('button');
      account.id = 'live-account';
      account.type = 'button';
      account.className = 'subtle';
      account.addEventListener('click', async () => {
        try { await api('/api/logout', { method: 'POST' }); location.reload(); }
        catch (err) { flashError(err); }
      });
      $('login').insertAdjacentElement('afterend', account);
    }
    account.textContent = say('logout');
    account.title = say('signedIn') + (me.display_name || 'Tester');
  }
  function mapRequest(r) {
    const outgoing = r.sender === me.id;
    return {
      id: r.id, name: r.target_name || r.own_name || 'Android app',
      status: r.status, incoming: !outgoing, partner: outgoing ? r.recipient_name : r.sender_name,
      target_name: r.target_name, own_name: r.own_name
    };
  }
  function appCard(a) {
    const owned = remoteMine.some(x => x.id === a.id);
    const who = a.displayName ? '<div class="muted">' + e(a.displayName) + '</div>' : '';
    const play = a.play ? '<a href="' + e(a.play) + '" target="_blank" rel="noopener noreferrer">' + e(t('open')) + ' ↗</a>' : '';
    const actions = owned
      ? button(t('edit'), 'edit', 'primary', a.id) + button(t('remove'), 'remove', 'subtle', a.id)
      : button(t('invite'), 'invite', 'primary', a.id);
    return '<article class="app-card"><div class="apphead"><div class="appicon">' + e(a.name.slice(0, 2).toUpperCase()) +
      '</div><div><h3>' + e(a.name) + '</h3><div class="muted">' + e(t(a.category)) + ' · ' + e(a.lang.toUpperCase()) + '</div>' + who +
      '</div></div><div class="chips"><span class="pill">' + e(t(a.kind)) + '</span><span class="pill">' +
      e(owned ? say('myApp') : say('catalogApp')) + '</span></div><p>' + e(a.description) + '</p><div class="actions">' + play + actions + '</div></article>';
  }
  const oldExamples = examples;
  const oldCard = card;
  const oldCatalogResults = catalogResults;
  const oldInbox = inbox;
  const oldTests = tests;
  examples = function () {
    return live ? remoteCatalog.map(x => Object.assign({}, x, { example: true })) : oldExamples();
  };
  card = function (a) { return live ? appCard(a) : oldCard(a); };
  catalogResults = function () {
    if (!live) return oldCatalogResults();
    const items = remoteCatalog.filter(x => (filter === 'all' || x.kind === filter) &&
      [x.name, x.description, t(x.category), x.displayName].join(' ').toLowerCase().includes(query.toLowerCase()));
    return items.length ? items.map(appCard).join('') : '<div class="empty">' + e(t('empty')) + '</div>';
  };
  inbox = function () {
    if (!live) return oldInbox();
    const incoming = remoteRequests.filter(r => r.recipient === me.id);
    const outgoing = remoteRequests.filter(r => r.sender === me.id);
    const row = (r, isIncoming) => {
      const partner = isIncoming ? r.sender_name : r.recipient_name;
      const app = r.target_name || 'Android app';
      let actions = '<span class="pill">' + e(statusText(r.status)) + '</span>';
      if (isIncoming && r.status === 'pending') actions =
        button(say('accept'), 'request-respond', 'primary', r.id + '|accepted') +
        button(say('decline'), 'request-respond', 'subtle', r.id + '|declined');
      if (!isIncoming && r.status === 'pending') actions += button(say('withdraw'), 'request-respond', 'subtle', r.id + '|withdrawn');
      if (r.status === 'accepted') actions += button(say('partner'), 'request-contact', 'subtle', r.id);
      return '<div class="listitem"><div class="rowline"><b>' + e(app) + '</b><span>' + e(partner || '') +
        '</span></div><div class="actions">' + actions + '</div></div>';
    };
    return heading('inbox') + '<section class="panel"><h3>' + e(say('incoming')) + '</h3>' +
      (incoming.length ? incoming.map(r => row(r, true)).join('') : '<p>' + e(t('empty')) + '</p>') +
      '<h3>' + e(say('outgoing')) + '</h3>' +
      (outgoing.length ? outgoing.map(r => row(r, false)).join('') : '<p>' + e(t('empty')) + '</p>') + '</section>';
  };
  tests = function () {
    if (!live) return oldTests();
    const ownTests = remoteTests.filter(x => x.tester === me.id);
    const current = testForCalendar();
    const cards = remoteTests.map(x => {
      const canJoin = x.tester === me.id && !x.joined_at && !x.left_at;
      const canSelect = x.tester === me.id;
      const links = x.opt_url || x.group_url
        ? '<p>' + e(say('openLinks')) + ': ' +
          (x.opt_url ? '<a href="' + e(x.opt_url) + '" target="_blank" rel="noopener noreferrer">' + e(t('opt')) + ' ↗</a> ' : '') +
          (x.group_url ? '<a href="' + e(x.group_url) + '" target="_blank" rel="noopener noreferrer">' + e(t('group')) + ' ↗</a>' : '') + '</p>'
        : '';
      const notes = (x.notes || []).map(n => '<div class="listitem"><b>' + e(t('day')) + ' ' + n.day + '</b><p>' + e(n.body) + '</p></div>').join('');
      const actions = (canSelect ? button(say('selectTest'), 'test-select', canJoin ? 'primary' : 'subtle', x.id) : '') +
        (canJoin ? button(t('join'), 'test-join', 'subtle', x.id) : '') +
        (x.tester === me.id && x.joined_at && !x.left_at ? button(t('leave'), 'test-leave', 'subtle', x.id) : '');
      return '<article class="panel"><div class="rowline"><h3>' + e(x.name) + '</h3><span class="pill">' +
        e(x.tester === me.id ? t('session') : say('appOwner')) + '</span></div><p>' + e(x.tester_name || '') + '</p>' + links +
        '<div class="actions">' + actions + '</div>' + notes + '</article>';
    }).join('');
    const empty = ownTests.length ? '' : '<div class="empty">' + e(say('noTests')) + '</div>';
    return heading('tests') + (current && current.tester === me.id && current.joined_at && !current.left_at ? calendar() : '') +
      '<div class="grid">' + (cards || empty) + '</div>';
  };
  const oldContactProfile = contactProfile;
  contactProfile = function () {
    if (!live) return oldContactProfile();
    return heading('contact') + '<div class="panel messenger-panel"><span class="eyebrow">PROMETEI · MESSENGER</span>' +
      '<h3>' + e(t('pc_title')) + '</h3><p>' + e(t('pc_lead')) + '</p>' + messengerLink() +
      '<p>' + e(t('pc_steps')) + '</p><form id="contact-form" novalidate><label class="field">' + e(t('pc_label')) +
      '<input id="contact-code" class="contact-code" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" required minlength="66" pattern="0x[0-9A-Fa-f]{64}" value="' +
      e(st.contactCode) + '" aria-describedby="contact-hint contact-error"></label><p id="contact-hint">' + e(t('pc_hint')) +
      '</p><p id="contact-error" role="alert" hidden>' + e(t('pc_invalid')) + '</p><div class="actions"><button class="primary" type="submit">' +
      e(t('save')) + '</button>' + (st.contactCode ? button(t('pc_copy'), 'contact-copy', 'subtle') + button(t('pc_clear'), 'contact-clear', 'subtle') : '') +
      '</div></form><p>' + e(t('pc_verify')) + '</p><div class="actions"><button type="button" class="subtle" data-live-action="delete-account">' +
      e(say('deleteAccount')) + '</button></div></div>';
  };
  const oldHow = how;
  how = function () {
    if (!live) return oldHow();
    return heading('stepsTitle') + '<div class="panel">' + [1,2,3,4,5].map(i =>
      '<div class="listitem"><span class="eyebrow">0' + i + '</span><h3>' + e(t('s' + i)) + '</h3></div>').join('') +
      '<p>' + e(t('howText')) + '</p><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">' +
      e(t('policy')) + '</a><p>' + e(t('privacy')) + '</p></div>';
  };
  const baseRender = render;
  render = function () {
    baseRender();
    if (live && me) {
      $('preview').textContent = say('connected');
      addAccountButton();
    } else {
      $('preview').textContent = offlineMessage || say('signIn');
    }
  };

  function stop(ev) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  async function onClick(ev) {
    const target = ev.target.closest('[data-action], [data-live-action], #login');
    if (!target) return;
    if (target.id === 'login') {
      stop(ev);
      location.assign(API + '/auth/google');
      return;
    }
    const action = target.dataset.action;
    const arg = target.dataset.arg || '';
    if (!live && target.dataset.liveAction !== 'delete-account') return;
    if (target.dataset.liveAction === 'delete-account') {
      stop(ev);
      if (!confirm(say('deleteConfirm'))) return;
      try { await api('/api/me', { method: 'DELETE' }); st.apps = []; st.requests = []; st.contactCode = ''; notify(say('deleteDone')); setTimeout(() => location.reload(), 900); }
      catch (err) { flashError(err); }
      return;
    }
    if (action === 'remove') {
      stop(ev);
      if (!confirm(t('confirmDelete'))) return;
      try { await api('/api/apps/' + encodeURIComponent(arg), { method: 'DELETE' }); await refresh(); notify(say('saved')); }
      catch (err) { flashError(err); }
    } else if (action === 'invite') {
      stop(ev);
      if (!contactValid(st.contactCode)) { screen = 'contact'; render(); notify(say('noContact')); return; }
      pendingTargetId = arg;
      const targetApp = remoteCatalog.find(x => x.id === arg);
      const ownOptions = ['<option value="">—</option>'].concat(remoteMine.map(x =>
        '<option value="' + e(x.id) + '">' + e(x.name) + '</option>')).join('');
      modal(targetApp?.name || t('invite'), '<p>' + e(say('inviteHelp')) + '</p>' +
        (remoteMine.length ? '<label class="field">' + e(say('mutual')) + '<select id="own-app">' + ownOptions + '</select></label>' : '') +
        button(t('invite'), 'send-invite', 'primary', arg));
    } else if (action === 'send-invite') {
      stop(ev);
      if (!contactValid(st.contactCode)) { $('dialog').close(); screen = 'contact'; render(); notify(say('noContact')); return; }
      const own = $('own-app')?.value || null;
      try {
        await api('/api/requests', { method: 'POST', body: JSON.stringify({ target_app: pendingTargetId || arg, own_app: own }) });
        $('dialog').close(); await refresh(); notify(say('requestSent'));
      } catch (err) { flashError(err); }
    } else if (action === 'request-respond') {
      stop(ev);
      const parts = arg.split('|');
      try { await api('/api/requests/' + encodeURIComponent(parts[0]) + '/respond', { method: 'POST', body: JSON.stringify({ status: parts[1] }) }); await refresh(); notify(say(parts[1])); }
      catch (err) { flashError(err); }
    } else if (action === 'request-contact') {
      stop(ev);
      try {
        const result = await api('/api/requests/' + encodeURIComponent(arg) + '/contact');
        const code = result.prometei_contact || '';
        const body = '<p>' + e(result.display_name || '') + '</p><label class="field">' + e(say('contactCode')) +
          '<input id="partner-code" readonly value="' + e(code) + '"></label>' +
          (code ? '<button class="primary" type="button" data-live-action="copy-partner">' + e(t('pc_copy')) + '</button>' : '<p>' + e(t('pc_missing')) + '</p>');
        modal(say('partner'), body);
      } catch (err) { flashError(err); }
    } else if (action === 'contact-clear') {
      stop(ev);
      try { await api('/api/me/prometei-contact', { method: 'DELETE' }); await refresh(); notify(t('pc_removed')); }
      catch (err) { flashError(err); }
    } else if (action === 'test-select') {
      stop(ev); selectedTestId = arg; applySession(); screen = 'tests'; render();
    } else if (action === 'test-join') {
      stop(ev); selectedTestId = arg; applySession(); modal(t('join'), '<p>' + e(t('joinHelp')) + '</p>' + button(t('join'), 'join-confirm', 'primary'));
    } else if (action === 'test-leave') {
      stop(ev); selectedTestId = arg;
      if (!confirm(t('leave') + '?')) return;
      try { await api('/api/tests/' + encodeURIComponent(arg) + '/leave', { method: 'POST', body: '{}' }); await refresh(); notify(t('left')); }
      catch (err) { flashError(err); }
    } else if (action === 'join-confirm') {
      stop(ev);
      const current = testForCalendar();
      if (!current || current.tester !== me.id) { $('dialog').close(); notify(say('noTests')); return; }
      try {
        await api('/api/tests/' + encodeURIComponent(current.id) + '/join', { method: 'POST', body: JSON.stringify({ confirmed: true }) });
        $('dialog').close(); await refresh(); notify(say('saved'));
      } catch (err) { flashError(err); }
    } else if (action === 'leave') {
      stop(ev);
      const current = testForCalendar();
      if (!current || !confirm(t('leave') + '?')) return;
      try { await api('/api/tests/' + encodeURIComponent(current.id) + '/leave', { method: 'POST', body: '{}' }); await refresh(); notify(t('left')); }
      catch (err) { flashError(err); }
    } else if (action === 'save-note') {
      stop(ev);
      const body = $('note').value.trim();
      if (body.length < 10) { notify(t('noteError')); return; }
      const current = testForCalendar();
      if (!current) { notify(say('noTests')); return; }
      try {
        await api('/api/tests/' + encodeURIComponent(current.id) + '/notes', { method: 'PUT', body: JSON.stringify({ day: Number(arg), body }) });
        $('dialog').close(); await refresh(); notify(say('saved'));
      } catch (err) { flashError(err); }
    } else if (target.dataset.liveAction === 'copy-partner') {
      stop(ev);
      const input = $('partner-code');
      if (input) navigator.clipboard.writeText(input.value).then(() => notify(t('pc_copied')), () => notify(t('pc_copyfail')));
    } else if (action === 'reset') {
      stop(ev);
      notify(say('serverError'));
    }
  }
  document.addEventListener('click', onClick, true);
  document.addEventListener('submit', async (ev) => {
    if (!live) return;
    if (ev.target.id === 'contact-form') {
      stop(ev);
      const input = $('contact-code');
      if (!contactValid(input.value)) { $('contact-error').hidden = false; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      try { await api('/api/me/prometei-contact', { method: 'PUT', body: JSON.stringify({ code: input.value }) }); await refresh(); notify(t('pc_saved')); }
      catch (err) { flashError(err); }
      return;
    }
    if (ev.target.id === 'wizard') {
      if (step < 2) return;
      stop(ev); capture();
      const payload = {
        name: form.name, description: form.description, kind: form.kind, category: form.category, lang: form.lang,
        group: form.group || '', opt: form.opt || '', play: form.play, target: Number(form.target || 12)
      };
      try {
        if (form.id) await api('/api/apps/' + encodeURIComponent(form.id), { method: 'PATCH', body: JSON.stringify(payload) });
        else await api('/api/apps', { method: 'POST', body: JSON.stringify(payload) });
        form = null; await refresh(); screen = 'mine'; render(); notify(say('saved'));
      } catch (err) { flashError(err); }
    }
  }, true);

  if (location.hostname === 'prometei-web-2.onrender.com') {
    location.replace('https://testswap-api.onrender.com/' + location.search);
    return;
  }
  (async () => {
    const params = new URLSearchParams(location.search);
    if (params.has('auth')) history.replaceState(null, '', location.pathname);
    try { await refresh(); }
    catch (err) {
      if (err.status === 401) {
        setOffline(say('signIn'));
      } else {
        setOffline(say('offline'));
      }
    }
    setInterval(() => { if (live && !document.hidden) refresh().catch(err => { if (err.status === 401) setOffline(say('signIn')); }); }, 60000);
    document.addEventListener('visibilitychange', () => { if (live && !document.hidden) refresh().catch(err => { if (err.status === 401) setOffline(say('signIn')); }); });
  })();
})();