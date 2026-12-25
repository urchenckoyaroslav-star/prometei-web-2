import fs from 'node:fs';
import path from 'node:path';
const content={
  "en": {
    "label": "Open free TestSwap",
    "title": "Find 12 Android app testers for free with TestSwap",
    "desc": "Find Android beta testers for free, organize Google Play closed testing and exchange genuine feedback through PROMETEI.",
    "intro": "TestSwap is our independent web platform for Android developers and testers. Registration and organizing tests are completely free; donations are optional. Discover new apps, find willing partners, and turn real device testing into useful feedback.",
    "sections": [
      [
        "Register with PROMETEI",
        "Install or update PROMETEI from Google Play, open TestSwap and confirm the displayed code in the messenger (or scan the QR code on a computer). Your account and signed contact are saved automatically; publishing your address is your choice."
      ],
      [
        "Organize closed testing and production feedback",
        "Publish an app with its Google Play links, description and category. Choose 1–50 testers and 1–20 days. Accept invitations, join the actual test and use the calendar and daily notes to record progress. Report reproducible bugs, device model and Android version."
      ]
    ],
    "faq": [
      [
        "Is testing free?",
        "Yes. Registration and organizing tests cost nothing. Participation is voluntary. No paid installs, required ratings or guaranteed Google Play approval."
      ],
      [
        "Can I find 12 testers for Google Play?",
        "TestSwap helps you meet testing partners; the number and duration of testers depend on participation and Google Play requirements for your account. Check Play Console for your current requirements."
      ]
    ],
    "cta": "Open free TestSwap",
    "home": "Home",
    "portfolio": "Developer portfolio",
    "heading": "Find 12 Android app testers for free with TestSwap",
    "faqTitle": "Frequently asked questions",
    "steps": "Getting started",
    "credit": "Original editorial content by PROMETEI"
  },
  "ru": {
    "label": "Открыть бесплатный TestSwap",
    "title": "Бесплатное тестирование Android-приложений — TestSwap",
    "desc": "Найдите тестировщиков Android бесплатно: закрытые тесты Google Play, календарь, приглашения и связь в PROMETEI.",
    "intro": "TestSwap — наша независимая веб-платформа для разработчиков и тестировщиков Android. Регистрация и организация тестирования абсолютно бесплатны, донаты добровольны. Находите партнёров и получайте полезную обратную связь.",
    "sections": [
      [
        "Регистрация через PROMETEI",
        "Установите или обновите PROMETEI через Google Play, откройте TestSwap и подтвердите код в мессенджере. На компьютере можно отсканировать QR-код. Аккаунт и подписанный контакт сохраняются автоматически; публикация адреса добровольна."
      ],
      [
        "Закрытые тесты и проверка релизов",
        "Добавьте описание, категорию и ссылки Google Play. Выберите от 1 до 50 тестировщиков и от 1 до 20 дней. Принимайте приглашения, вступайте в реальные тесты, ведите календарь и дневные отчёты. Указывайте модель устройства, версию Android и шаги воспроизведения ошибок."
      ]
    ],
    "faq": [
      [
        "Тестирование бесплатное?",
        "Да. Регистрация и организация тестов бесплатны. Участие добровольное, без платных установок, обязательных оценок и гарантии допуска Google Play."
      ],
      [
        "Можно ли найти 12 тестировщиков для Google Play?",
        "Бот помогает найти партнёров. Количество и длительность тестов зависят от участников и требований к вашему аккаунту. Актуальные условия смотрите в Play Console."
      ]
    ],
    "cta": "Открыть бесплатный TestSwap",
    "home": "Главная",
    "portfolio": "Портфолио разработчика",
    "heading": "Бесплатное тестирование Android-приложений — TestSwap",
    "faqTitle": "Частые вопросы",
    "steps": "Как начать",
    "credit": "Авторский материал команды PROMETEI"
  },
  "uk": {
    "label": "Відкрити безкоштовний TestSwap",
    "title": "Безкоштовне тестування Android-застосунків — TestSwap",
    "desc": "Знайдіть тестувальників Android безкоштовно: закриті тести Google Play, календар та зв’язок у PROMETEI.",
    "intro": "TestSwap — наша незалежна вебплатформа для розробників і тестувальників Android. Реєстрація й організація тестів цілком безкоштовні; донати добровільні.",
    "sections": [
      [
        "Реєстрація через PROMETEI",
        "Встановіть або оновіть PROMETEI через Google Play, відкрийте TestSwap та підтвердьте код у месенджері. На комп’ютері відскануйте QR-код. Обліковий запис і підписаний контакт зберігаються автоматично; публікація адреси добровільна."
      ],
      [
        "Закриті тести та перевірка релізів",
        "Додайте опис, категорію та посилання Google Play. Оберіть 1–50 тестувальників і 1–20 днів. Приймайте запрошення, долучайтеся до справжніх тестів і ведіть календар та щоденні звіти з описом помилок."
      ]
    ],
    "faq": [
      [
        "Тестування безкоштовне?",
        "Так. Реєстрація та організація тестів безкоштовні. Участь добровільна, без платних встановлень, обов’язкових оцінок чи гарантії схвалення Google Play."
      ],
      [
        "Чи можна знайти 12 тестувальників?",
        "Бот допомагає шукати партнерів. Кількість і тривалість тестів залежать від участі людей та вимог до вашого акаунта. Перевірте Play Console."
      ]
    ],
    "cta": "Відкрити безкоштовний TestSwap",
    "home": "Головна",
    "portfolio": "Портфоліо розробника",
    "heading": "Безкоштовне тестування Android-застосунків — TestSwap",
    "faqTitle": "Поширені запитання",
    "steps": "Як почати",
    "credit": "Авторський матеріал команди PROMETEI"
  },
  "de": {
    "label": "Kostenloses TestSwap öffnen",
    "title": "Kostenlose Android-App-Tests — Beta-Tester finden mit TestSwap",
    "desc": "Kostenlos Android-Tester finden, geschlossene Google-Play-Tests organisieren und Feedback über PROMETEI austauschen.",
    "intro": "TestSwap ist unsere unabhängige Webplattform für Android-Entwickler und Tester. Registrierung und Testorganisation sind kostenlos; Spenden sind freiwillig.",
    "sections": [
      [
        "Anmeldung mit PROMETEI",
        "Installiere oder aktualisiere PROMETEI über Google Play. Öffne TestSwap und bestätige den Code im Messenger oder scanne am Computer den QR-Code. Konto und signierter Kontakt werden gespeichert; die Veröffentlichung ist freiwillig."
      ],
      [
        "Geschlossene Tests und veröffentlichte Apps",
        "Erstelle eine App-Karte mit Beschreibung, Kategorie und Google-Play-Links. Wähle 1–50 Tester und 1–20 Tage. Nimm Einladungen an, teste die App tatsächlich und dokumentiere Fehler im Kalender und in Tagesnotizen."
      ]
    ],
    "faq": [
      [
        "Ist TestSwap kostenlos?",
        "Ja. Registrierung und Testorganisation sind kostenlos. Teilnahme ist freiwillig, ohne bezahlte Installationen, Pflichtbewertungen oder Garantie einer Google-Play-Freigabe."
      ],
      [
        "Kann ich zwölf Tester für Google Play finden?",
        "TestSwap hilft bei der Partnersuche. Anzahl und Dauer hängen von der Teilnahme und den Anforderungen deines Kontos ab. Prüfe die Play Console."
      ]
    ],
    "cta": "Kostenloses TestSwap öffnen",
    "home": "Startseite",
    "portfolio": "Entwicklerportfolio",
    "heading": "Kostenlose Android-App-Tests — Beta-Tester finden mit TestSwap",
    "faqTitle": "Häufige Fragen",
    "steps": "So funktioniert es",
    "credit": "Originalbeitrag des PROMETEI-Teams"
  },
  "es": {
    "label": "Abrir TestSwap gratis",
    "title": "Pruebas gratuitas de aplicaciones Android — TestSwap",
    "desc": "Encuentra testers Android gratis, organiza pruebas cerradas de Google Play y comparte comentarios con PROMETEI.",
    "intro": "TestSwap es nuestra plataforma web independiente para desarrolladores y testers Android. Registrarse y organizar pruebas es totalmente gratis; las donaciones son voluntarias.",
    "sections": [
      [
        "Registro con PROMETEI",
        "Instala o actualiza PROMETEI desde Google Play. Abre TestSwap y confirma el código en el mensajero, o escanea el QR desde el ordenador. Tu cuenta y contacto firmado se guardan automáticamente; compartir la dirección es opcional."
      ],
      [
        "Pruebas cerradas y apps publicadas",
        "Publica una ficha con descripción, categoría y enlaces de Google Play. Elige de 1 a 50 testers y de 1 a 20 días. Acepta invitaciones, realiza pruebas reales y registra avances e incidencias en el calendario y las notas diarias."
      ]
    ],
    "faq": [
      [
        "¿Es gratis TestSwap?",
        "Sí. El registro y la organización de pruebas son gratuitos. Participación voluntaria, sin instalaciones pagadas, valoraciones obligatorias ni garantía de aprobación de Google Play."
      ],
      [
        "¿Puedo encontrar 12 testers para Google Play?",
        "El bot facilita encontrar colaboradores. El número y la duración dependen de la participación y los requisitos de tu cuenta. Consulta Play Console."
      ]
    ],
    "cta": "Abrir TestSwap gratis",
    "home": "Inicio",
    "portfolio": "Portafolio del desarrollador",
    "heading": "Pruebas gratuitas de aplicaciones Android — TestSwap",
    "faqTitle": "Preguntas frecuentes",
    "steps": "Primeros pasos",
    "credit": "Contenido original del equipo PROMETEI"
  },
  "zh": {
    "label": "免费打开 TestSwap",
    "title": "免费 Android 应用测试 — TestSwap 招募测试者",
    "desc": "免费寻找 Android 测试者，组织 Google Play 封闭测试，并通过 PROMETEI 交流真实反馈。",
    "intro": "TestSwap 是我们为 Android 开发者和测试者打造的独立网站。注册和组织测试完全免费，捐赠自愿。",
    "sections": [
      [
        "使用 PROMETEI 注册",
        "通过 Google Play 安装或更新 PROMETEI，打开 TestSwap，在应用中核对验证码并确认；电脑端可以扫描二维码。账户和签名验证的联系地址自动保存，是否公开由你决定。"
      ],
      [
        "组织封闭测试和正式版测试",
        "发布应用介绍、类别及 Google Play 链接，选择 1–50 名测试者和 1–20 天。接受邀请后实际测试，并使用日历和每日记录报告问题。"
      ]
    ],
    "faq": [
      [
        "TestSwap 免费吗？",
        "是的。注册和组织测试免费，参与自愿。不要求付费安装、强制评分，也不保证 Google Play 审核通过。"
      ],
      [
        "能找到 12 名 Google Play 测试人员吗？",
        "机器人帮助寻找测试伙伴。人数和持续时间取决于参与情况及账号要求，请查看 Play Console 的最新条件。"
      ]
    ],
    "cta": "免费打开 TestSwap",
    "home": "首页",
    "portfolio": "开发者作品集",
    "heading": "免费 Android 应用测试 — TestSwap 招募测试者",
    "faqTitle": "常见问题",
    "steps": "开始使用",
    "credit": "PROMETEI 团队原创内容"
  },
  "ja": {
    "label": "無料の TestSwap を開く",
    "title": "無料 Android アプリテスト — TestSwap でテスターを探す",
    "desc": "Android テスターを無料で探し、Google Play のクローズドテストを管理し、PROMETEI でフィードバックを共有。",
    "intro": "TestSwap は Android 開発者とテスター向けの独立したウェブサービスです。登録とテスト管理は完全無料で、寄付は任意です。",
    "sections": [
      [
        "PROMETEI で登録",
        "Google Play から PROMETEI をインストールまたは更新し、TestSwap を開いてコードを確認します。PC では QR コードを利用できます。アカウントと署名済み連絡先は自動保存され、公開は任意です。"
      ],
      [
        "クローズドテストと公開アプリの検証",
        "アプリの説明、カテゴリ、Google Play リンクを登録し、1〜50 人のテスターと 1〜20 日間を設定します。招待を承認して実際にテストし、カレンダーと毎日の記録に不具合を残します。"
      ]
    ],
    "faq": [
      [
        "TestSwap は無料ですか？",
        "はい。登録とテスト管理は無料で、参加は任意です。有料インストール、評価の強制、Google Play の承認保証はありません。"
      ],
      [
        "Google Play のテスターを12人見つけられますか？",
        "テスト仲間を探す手段を提供します。人数や期間は参加状況とアカウント要件によります。Play Console で最新条件を確認してください。"
      ]
    ],
    "cta": "無料の TestSwap を開く",
    "home": "ホーム",
    "portfolio": "開発者ポートフォリオ",
    "heading": "無料 Android アプリテスト — TestSwap でテスターを探す",
    "faqTitle": "よくある質問",
    "steps": "使い方",
    "credit": "PROMETEI チームのオリジナル記事"
  }
};
const languages={en:'English',uk:'Українська',ru:'Русский',de:'Deutsch',es:'Español',zh:'中文',ja:'日本語'};
const codes={en:'en',uk:'uk',ru:'ru',de:'de',es:'es',zh:'zh-CN',ja:'ja'};
const bot='https://t.me/Test_android_test_bot';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route=l=>(l==='en'?'':l+'/')+'testswap/';
const webPreviewLabels={en:'Open TestSwap',ru:'Открыть TestSwap',uk:'Відкрити TestSwap',de:'TestSwap öffnen',es:'Abrir TestSwap',zh:'打开 TestSwap',ja:'TestSwap を開く'};
const testSwapApp=l=>'https://android-app-testers.is-pro.dev/pilot'+(['ru','es'].includes(l)?'?lang='+l:'');
const webPreviewLink=l=>'<a class="btn" href="'+esc(testSwapApp(l))+'">'+esc(webPreviewLabels[l])+' ↗</a>';
const testPath={
 en:{bot:'Find testers in Telegram',catalog:'Browse Android apps',title:'Try a real closed test: Tanks: Titan Arena',same:'Use the same Google account for all three steps and on your Android device. This is a closed test, not a public release.',steps:[['Join the tester group','Join the Google Group so the test can recognize your account.'],['Opt in to the closed test','Open the Google Play test invitation and accept it.'],['Install from Google Play','Open the store listing on your Android device and install the test build.']]},
 ru:{bot:'Найти тестировщиков в Telegram',catalog:'Смотреть каталог Android-приложений',title:'Реальный пример закрытого теста: «Танчики: Арена Титана»',same:'На всех трёх шагах и на Android-телефоне используй один и тот же аккаунт Google. Это закрытый тест, а не публичный релиз.',steps:[['Вступи в группу тестировщиков','Вступи в Google-группу, чтобы получить доступ к тесту.'],['Присоединись к тесту','Открой приглашение Google Play и подтверди участие.'],['Установи из Google Play','Открой карточку игры на Android-телефоне и установи тестовую версию.']]},
 es:{bot:'Buscar testers en Telegram',catalog:'Ver el catálogo de apps Android',title:'Una prueba cerrada real: Tanques: Arena del Titán',same:'Usa la misma cuenta de Google en los tres pasos y en tu dispositivo Android. Es una prueba cerrada, no un lanzamiento público.',steps:[['Únete al grupo de testers','Únete al grupo de Google para obtener acceso a la prueba.'],['Apúntate a la prueba cerrada','Abre la invitación de Google Play y acepta participar.'],['Instala desde Google Play','Abre la ficha en tu dispositivo Android e instala la versión de prueba.']]}
};
const tankTestLinks=['https://groups.google.com/g/tanks-titan-arena-testers','https://play.google.com/apps/testing/local.queen.tanks.arcade','https://play.google.com/store/apps/details?id=local.queen.tanks.arcade'];
const testActions=(l,d)=>testPath[l]?'<div class="ts-actions"><a class="btn" href="'+esc(bot+'?start=web_'+l)+'">'+esc(testPath[l].bot)+' <span>@Test_android_test_bot</span></a><a class="btn" href="'+esc(testSwapApp(l))+'">'+esc(testPath[l].catalog)+' ↗</a></div>':'<a class="btn" href="'+esc(testSwapApp(l))+'">'+esc(d.cta)+' ↗</a>';
const tankTest=l=>testPath[l]?'<section class="ts-testcase" aria-labelledby="ts-case-title"><h2 id="ts-case-title">'+esc(testPath[l].title)+'</h2><p>'+esc(testPath[l].same)+'</p><ol class="ts-steps">'+testPath[l].steps.map(([title,detail],i)=>'<li><a href="'+esc(tankTestLinks[i])+'">'+esc(title)+' ↗</a><p>'+esc(detail)+'</p></li>').join('')+'</ol></section>':'';
const fontLinks=l=>'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;family=Manrope:wght@500;600;700;800'+(l==='zh'?'&amp;family=Noto+Sans+SC:wght@400;500;600;700':l==='ja'?'&amp;family=Noto+Sans+JP:wght@400;500;600;700':'')+'&amp;display=swap">';
const css=`*{box-sizing:border-box}html{color-scheme:dark}body{margin:0;background:radial-gradient(ellipse at 12% 0,#182d4d,transparent 55%),#080d1b;color:#f0f6ff;font:16px/1.7 system-ui,sans-serif}a{color:#72eaff;text-underline-offset:4px}a:focus-visible{outline:3px solid #72eaff;outline-offset:4px}.wrap{width:min(1040px,calc(100% - 36px));margin:auto}header{padding:20px 0;border-bottom:1px solid #32415c;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}.brand{font-weight:800;letter-spacing:.12em;text-decoration:none;color:#fff}.langs{display:flex;flex-wrap:wrap;gap:8px 16px;padding:18px 0}.langs a[aria-current]{font-weight:800;color:white}.hero{padding:46px 0 28px;display:grid;grid-template-columns:minmax(0,1fr) 200px;align-items:center;gap:30px}.tag{font-size:.8rem;font-weight:750;letter-spacing:.1em;color:#72eaff}h1{font-size:clamp(2rem,5vw,3.8rem);line-height:1.13;margin:12px 0;letter-spacing:-.035em}h2{font-size:clamp(1.35rem,3vw,1.9rem);line-height:1.25}p{color:#c5d3e6}.lead{font-size:1.13rem}.btn{display:inline-block;padding:12px 20px;border-radius:10px;background:#72eaff;color:#071322;text-decoration:none;font-weight:800;margin:12px 0}.mark{aspect-ratio:1;display:grid;place-content:center;border-radius:36px;background:linear-gradient(145deg,#153f67,#2c1955);border:2px solid #72eaff;color:#fff;font-size:64px;font-weight:850;box-shadow:0 15px 60px #080d1b}.mark small{display:block;color:#72eaff;font-size:18px;letter-spacing:.14em;text-align:center}.panel{background:#111b30;border:1px solid #31415c;border-radius:16px;padding:24px;margin:16px 0}.faq{margin:35px 0}details{border-top:1px solid #31415c;padding:14px 0}summary{font-weight:700;cursor:pointer}footer{padding:26px 0 44px;border-top:1px solid #31415c;color:#c5d3e6}@media(max-width:640px){.hero{grid-template-columns:1fr;padding-top:24px}.mark{max-width:140px;grid-row:1;font-size:44px}.panel{padding:18px}}
/* TESTSWAP TYPOGRAPHY 2026-12-11 */
:root{--ts-body:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--ts-display:Manrope,var(--ts-body);--ts-muted:#c4d0e4;--ts-accent:#80f1dd}
html[lang="zh-CN"]{--ts-body:"Noto Sans SC",Inter,system-ui,sans-serif;--ts-display:var(--ts-body)}
html[lang="ja"]{--ts-body:"Noto Sans JP",Inter,system-ui,sans-serif;--ts-display:var(--ts-body)}
body{font:400 16px/1.75 var(--ts-body);background:radial-gradient(ellipse at 85% 0%,#1b3c48 0,transparent 40%),radial-gradient(ellipse at 0% 20%,#1c254e 0,transparent 45%),#090e1b}
.wrap{width:min(1160px,calc(100% - 48px))}
header{align-items:center;padding:22px 0}.brand{font:800 1.08rem/1.3 var(--ts-display);letter-spacing:.07em}
header>a:last-child{font-weight:600;color:#b9cbe1;font-size:.9rem}
.langs{gap:8px;padding:18px 0 12px}.langs a{font-size:.83rem;line-height:1.35;font-weight:600;color:#c2d0e4;text-decoration:none;border:1px solid #35445e;border-radius:999px;padding:7px 12px}.langs a[aria-current]{background:#80f1dd;color:#0b242a;border-color:#80f1dd}
.hero{padding:50px 0 42px;grid-template-columns:minmax(0,1fr) minmax(150px,220px);gap:42px}
.tag{color:var(--ts-accent);font:700 .73rem/1.5 var(--ts-body);letter-spacing:.12em}
h1,h2{font-family:var(--ts-display);font-weight:800;overflow-wrap:anywhere;text-wrap:balance}
h1{font-size:clamp(2.35rem,5vw,4.15rem);line-height:1.12;letter-spacing:-.043em;margin:16px 0 20px}
h2{font-size:clamp(1.45rem,2.8vw,2.1rem);line-height:1.28;letter-spacing:-.024em}
html[lang="zh-CN"] h1,html[lang="ja"] h1,html[lang="zh-CN"] h2,html[lang="ja"] h2{letter-spacing:0;line-height:1.4}
p{color:var(--ts-muted);overflow-wrap:anywhere}.lead{font-size:clamp(1rem,1.6vw,1.13rem);max-width:65ch;line-height:1.85}
.btn{font:700 .94rem/1.45 var(--ts-body);padding:14px 22px;border-radius:12px;background:var(--ts-accent);color:#0a2027;box-shadow:0 8px 30px #80f1dd20;transition:background .18s,transform .18s;max-width:100%}
.btn:hover{background:#b2ffef;transform:translateY(-2px)}
.hero .btn+.btn{background:transparent;color:#d8f9f1;border:1px solid #557c85;box-shadow:none}
.hero p:last-child{font-size:.85rem;color:#a6b9d0}
.mark{border:1px solid #81ecdc;background:radial-gradient(ellipse at 20% 0,#246f78,transparent 75%),linear-gradient(145deg,#172d48,#25264c);border-radius:40px;font-family:var(--ts-display);font-size:clamp(3rem,6vw,4.5rem);letter-spacing:-.05em;box-shadow:0 16px 50px #06101980,0 0 30px #80f1dd18}
.mark small{font:800 .8rem/1.8 var(--ts-body);letter-spacing:.16em}
article>h2{margin:0 0 18px}.panel{border-radius:22px;padding:26px 30px;border-color:#35445c;background:linear-gradient(130deg,#152438,#111b2b);box-shadow:0 8px 26px #0002;margin:14px 0}
.panel h2{font-size:clamp(1.2rem,2.5vw,1.65rem);margin:0 0 10px}.panel p{margin:0;max-width:80ch}
.faq{margin:44px 0 24px}.faq h2{margin:0 0 18px}details{border:1px solid #35445c;border-radius:14px;padding:15px 20px;background:#121e30;margin:9px 0}summary{font-weight:700;color:#f1f7ff}details p{margin-bottom:0}
footer{font-size:.9rem;color:#b5c5da}
@media(max-width:640px){.wrap{width:calc(100% - 32px)}.hero{grid-template-columns:1fr;padding:24px 0 30px;gap:20px}.mark{max-width:112px;border-radius:24px;grid-row:1}.mark small{font-size:.64rem}.hero .btn{display:block;width:100%;text-align:center;margin:10px 0!important}.panel{padding:20px}.langs{gap:6px}.langs a{padding:6px 9px}}
.ts-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch}.ts-actions .btn{display:flex;flex-direction:column;justify-content:center;max-width:100%;overflow-wrap:anywhere;margin:4px 0}.ts-actions .btn span{display:block;font-size:.8rem;font-weight:700}.ts-testcase{margin:0 0 36px;padding:clamp(16px,3vw,28px);background:#152638;border:1px solid #41627e;border-radius:20px}.ts-testcase h2{margin:0 0 .5rem}.ts-testcase>p{margin:.5rem 0 1rem}.ts-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:0;margin:0;list-style:none;counter-reset:ts-step}.ts-steps li{counter-increment:ts-step;min-width:0;padding:14px 16px;background:#0e1d30;border:1px solid #3c526c;border-radius:14px}.ts-steps li:before{content:counter(ts-step);display:grid;place-items:center;width:1.6rem;height:1.6rem;margin-bottom:.6rem;border-radius:50%;background:#80f1dd;color:#0a2027;font-weight:800}.ts-steps a{font-weight:700;overflow-wrap:anywhere}.ts-steps p{margin:.3rem 0 0;line-height:1.55}.ts-steps li::marker{content:''}@media(max-width:700px){.ts-steps{grid-template-columns:1fr}}@media(max-width:640px){.ts-actions{display:block}.hero:has(.ts-actions) .mark{display:none}.ts-testcase{margin-bottom:28px}}
@media(prefers-reduced-motion:reduce){.btn{transition:none}.btn:hover{transform:none}}
`;
export function generateTestSwap(output,base){
 const langs=Object.keys(languages), urls=langs.map(route);
 for(const l of langs){
  const d={...content[l],title:({ru:'Найти 12 тестировщиков Android бесплатно',es:'Encuentra 12 testers para tu app Android gratis'})[l]||content[l].title}, canonical=base+route(l);
  const alt=langs.map(k=>'<link rel="alternate" hreflang="'+codes[k]+'" href="'+esc(base+route(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+esc(base+route('en'))+'">';
  const schema={'@context':'https://schema.org','@type':'Article',headline:d.title,description:d.desc,inLanguage:codes[l],datePublished:'2026-12-11',dateModified:testPath[l]?'2026-12-20':'2026-12-11',mainEntityOfPage:canonical,author:{'@type':'Organization',name:'PROMETEI',url:base},publisher:{'@type':'Organization',name:'PROMETEI',url:base},about:{'@type':'SoftwareApplication',name:'TestSwap',applicationCategory:'DeveloperApplication',operatingSystem:'Web browser',url:'https://android-app-testers.is-pro.dev/pilot',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}};
  const html='<!doctype html><html lang="'+codes[l]+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(d.title)+' | PROMETEI</title><meta name="description" content="'+esc(d.desc)+'"><meta name="robots" content="index,follow"><link rel="canonical" href="'+esc(canonical)+'">'+alt+'<meta property="og:type" content="article"><meta property="og:site_name" content="PROMETEI"><meta property="og:title" content="'+esc(d.title)+'"><meta property="og:description" content="'+esc(d.desc)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+esc(d.title)+'"><meta name="twitter:description" content="'+esc(d.desc)+'"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>'+fontLinks(l)+'<style>'+css+'</style></head><body><header class="wrap"><a class="brand" href="/'+(l==='en'?'':l+'/')+'">✦ PROMETEI</a><a href="/portfolio">'+esc(d.portfolio)+'</a></header><main class="wrap"><nav class="langs" aria-label="Languages">'+langs.map(k=>'<a lang="'+codes[k]+'" hreflang="'+codes[k]+'" href="/'+route(k)+'"'+(l===k?' aria-current="page"':'')+'>'+languages[k]+'</a>').join('')+'</nav><article><section class="hero"><div><span class="tag">PROMETEI / TESTSWAP · 11.12.2026</span><h1>'+esc(d.title)+'</h1><p class="lead">'+esc(d.intro)+'</p>'+testActions(l,d)+('<a class="btn" href="/'+route(l)+'telegram/">'+({en:'14-day guide',ru:'План на 14 дней',es:'Guía de 14 días',uk:'План на 14 днів',de:'14-Tage-Plan',zh:'14 天指南',ja:'14日間の手順'})[l]+' →</a>')+'<p>'+esc(d.credit)+'</p></div><div class="mark" aria-hidden="true">↔ TS<small>TESTSWAP</small></div></section>'+tankTest(l)+'<h2>'+esc(d.heading)+'</h2>'+d.sections.map(([h,p])=>'<section class="panel"><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p></section>').join('')+'<section class="faq"><h2>'+esc(d.faqTitle)+'</h2>'+d.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</section><a class="btn" href="'+esc(testSwapApp(l))+'">'+esc(d.cta)+' ↗</a></article></main><footer class="wrap">© 2026 PROMETEI · '+esc(d.credit)+' · <a href="/'+(l==='en'?'':l+'/')+'">'+esc(d.home)+'</a> · <a href="/portfolio">'+esc(d.portfolio)+'</a></footer></body></html>';
  const dir=path.join(output,route(l));fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html,'utf8');
  const homepage=path.join(output,l==='en'?'index.html':l+'/index.html');
  const banner='<section class="container" aria-label="TestSwap" style="padding:24px 0"><h2>TestSwap — '+esc(d.label)+'</h2><p>'+esc(d.desc)+'</p><a class="button button-primary" href="/'+route(l)+'">'+esc(d.label)+' ↗</a>'+webPreviewLink(l)+'</section>';
  let h=fs.readFileSync(homepage,'utf8');if(!h.includes('href="/'+route(l)+'"')){if(!/<\/main>/i.test(h))throw Error('Missing homepage main '+l);h=h.replace(/<\/main>/i,banner+'</main>');fs.writeFileSync(homepage,h);}
 }
 const portfolio=path.join(output,'portfolio.html');let p=fs.readFileSync(portfolio,'utf8');if(!p.includes('href="/testswap/"')){p=p.replace(/<\/main>/i,'<section class="container" id="case-testswap"><h2>TestSwap — Android testing community</h2><p>Free web platform for Android testing partners, app discovery and genuine private feedback.</p><a class="button button-primary" href="/testswap/">Explore TestSwap ↗</a><p>'+langs.map(l=>'<a href="/'+route(l)+'" hreflang="'+codes[l]+'">'+languages[l]+'</a>').join(' · ')+'</p></section></main>');fs.writeFileSync(portfolio,p);}
 return urls;
}
