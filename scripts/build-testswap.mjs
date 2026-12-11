import fs from 'node:fs';
import path from 'node:path';
const content={
  "en": {
    "label": "Find Android testers",
    "title": "TestSwap — find Android app testers on Telegram",
    "desc": "Find real Android beta testers for Google Play closed testing, browse app cards, agree on mutual tests and collect private feedback with TestSwap.",
    "intro": "Need testers for a new Android app or game? TestSwap is a Telegram bot for independent developers and people who enjoy trying new software. Browse apps one card at a time, find a testing partner and coordinate real testing without leaving Telegram.",
    "sections": [
      [
        "How to find Google Play closed testers",
        "Open the bot, choose English or Russian, add your app with its testing links, description and desired test period. Browse Closed Testing cards, select an app and propose a mutual test. Your partner can accept or decline. Follow the developer’s Google Play opt-in instructions and test on your own device."
      ],
      [
        "Discover released Android apps",
        "Switch to Production to discover public apps, open their Google Play listings and optionally invite a developer to try your own release. Share private feedback and an honest rating from 1 to 5 stars. No positive reviews, installs or reciprocal ratings are required."
      ],
      [
        "Make beta testing useful",
        "Check installation, permissions, sign-in, navigation and core features. Document reproducible bugs with steps, expected and actual results, device and Android version. The bot helps coordinate agreements and reports; it does not verify Play installations or guarantee production approval."
      ]
    ],
    "faq": [
      [
        "Is TestSwap free?",
        "The bot is free to use. Voluntary donations support hosting and other PROMETEI projects."
      ],
      [
        "Can I find 12 testers for Google Play?",
        "TestSwap helps you meet testing partners; the number and duration of testers depend on participation and Google Play requirements for your account. Check Play Console for your current requirements."
      ],
      [
        "Does TestSwap publish Google Play reviews?",
        "No. Its private ratings and feedback go to the developer. Public store reviews are independent and optional."
      ]
    ],
    "cta": "Open TestSwap in Telegram",
    "home": "Home",
    "portfolio": "Developer portfolio",
    "heading": "Find real testers. Build better apps.",
    "faqTitle": "Frequently asked questions",
    "steps": "Getting started"
  },
  "ru": {
    "label": "Найти тестировщиков Android",
    "title": "TestSwap — поиск тестировщиков Android для Google Play",
    "desc": "Найдите тестировщиков для закрытого тестирования Google Play: анкеты приложений, взаимные тесты и приватные отзывы в Telegram-боте TestSwap.",
    "intro": "Ищете тестировщиков для нового Android-приложения или игры? TestSwap — Telegram-бот для независимых разработчиков и любителей новых приложений. Листайте анкеты по одной, находите партнёров и организуйте реальное тестирование прямо в Telegram.",
    "sections": [
      [
        "Как найти тестировщиков для закрытого тестирования Google Play",
        "Откройте бота, выберите русский или английский, добавьте приложение с описанием, ссылками и сроком теста. Откройте фильтр Closed Testing, выберите интересную анкету и предложите взаимное тестирование. Партнёр может принять или отклонить запрос. Следуйте инструкциям разработчика по вступлению в тест и проверяйте приложение на своём устройстве."
      ],
      [
        "Каталог опубликованных Android-приложений",
        "В разделе Production можно познакомиться с релизами, открыть страницу Google Play и добровольно пригласить разработчика попробовать ваш проект. Оставляйте приватные отзывы и честные оценки от 1 до 5 звёзд. Положительные оценки, установки и встречные отзывы не обязательны."
      ],
      [
        "Как сделать бета-тестирование полезным",
        "Проверьте установку, разрешения, вход, навигацию и основные функции. Для ошибки укажите шаги воспроизведения, ожидаемый и фактический результат, модель телефона и версию Android. Бот помогает согласовывать тесты и отчёты, но не проверяет установки в Google Play и не гарантирует допуск к публикации."
      ]
    ],
    "faq": [
      [
        "TestSwap бесплатный?",
        "Да. Добровольные донаты помогают оплачивать сервер и развивать другие проекты PROMETEI."
      ],
      [
        "Можно ли найти 12 тестировщиков для Google Play?",
        "Бот помогает найти партнёров. Количество и длительность тестов зависят от участников и требований к вашему аккаунту. Актуальные условия смотрите в Play Console."
      ],
      [
        "Бот публикует отзывы в Google Play?",
        "Нет. Приватные оценки и отзывы получает разработчик. Публичные отзывы в магазине независимы и добровольны."
      ]
    ],
    "cta": "Открыть TestSwap в Telegram",
    "home": "Главная",
    "portfolio": "Портфолио разработчика",
    "heading": "Реальные тестировщики. Лучшие приложения.",
    "faqTitle": "Частые вопросы",
    "steps": "Как начать"
  },
  "uk": {
    "label": "Знайти тестувальників Android",
    "title": "TestSwap — пошук тестувальників Android для Google Play",
    "desc": "Знайдіть тестувальників для закритого тестування Google Play: анкети застосунків, взаємні тести та приватні відгуки в Telegram.",
    "intro": "Шукаєте тестувальників для нового Android-застосунку чи гри? TestSwap — Telegram-бот для незалежних розробників і людей, які люблять випробовувати нові програми. Гортайте анкети, знаходьте партнерів та організовуйте реальне тестування.",
    "sections": [
      [
        "Як знайти тестувальників для закритого тестування Google Play",
        "Відкрийте бота, оберіть англійську або російську мову, додайте застосунок з описом, посиланнями та бажаним строком. У фільтрі Closed Testing оберіть анкету та запропонуйте взаємне тестування. Партнер може прийняти або відхилити запит. Дотримуйтеся інструкцій розробника щодо участі в тесті."
      ],
      [
        "Каталог опублікованих застосунків",
        "У розділі Production переглядайте релізи, відкривайте їх у Google Play та добровільно запрошуйте розробника спробувати ваш застосунок. Залишайте приватний відгук і чесну оцінку від 1 до 5 зірок. Позитивні оцінки, встановлення та взаємні відгуки не є обов’язковими."
      ],
      [
        "Корисне бета-тестування",
        "Перевірте встановлення, дозволи, вхід, навігацію та основні функції. Опишіть кроки відтворення помилки, очікуваний і фактичний результат, модель телефона й версію Android. Бот допомагає координувати тести, але не перевіряє встановлення в Google Play і не гарантує публікацію."
      ]
    ],
    "faq": [
      [
        "Чи безкоштовний TestSwap?",
        "Так. Добровільні донати допомагають оплачувати сервер та підтримувати інші проєкти PROMETEI."
      ],
      [
        "Чи можна знайти 12 тестувальників?",
        "Бот допомагає шукати партнерів. Кількість і тривалість тестів залежать від участі людей та вимог до вашого акаунта. Перевірте Play Console."
      ],
      [
        "Чи публікує бот відгуки в Google Play?",
        "Ні. Приватні оцінки отримує розробник. Публічні відгуки в магазині незалежні й добровільні."
      ]
    ],
    "cta": "Відкрити TestSwap у Telegram",
    "home": "Головна",
    "portfolio": "Портфоліо розробника",
    "heading": "Реальні тестувальники. Кращі застосунки.",
    "faqTitle": "Поширені запитання",
    "steps": "Як почати"
  },
  "de": {
    "label": "Android-Tester finden",
    "title": "TestSwap — Android-Tester für Google Play finden",
    "desc": "Finde Beta-Tester für geschlossene Google-Play-Tests: App-Karten, gegenseitige Tests und privates Feedback im Telegram-Bot TestSwap.",
    "intro": "Du suchst Tester für deine Android-App oder dein Spiel? TestSwap ist ein Telegram-Bot für unabhängige Entwickler und Menschen, die neue Apps ausprobieren möchten. Entdecke App-Karten einzeln, finde Testpartner und organisiere echte Tests direkt in Telegram.",
    "sections": [
      [
        "Tester für geschlossene Google-Play-Tests finden",
        "Starte den Bot, wähle Englisch oder Russisch und füge deine App mit Beschreibung, Testlinks und gewünschter Dauer hinzu. Öffne Closed Testing, wähle eine Karte und schlage einen gegenseitigen Test vor. Dein Partner kann annehmen oder ablehnen. Folge den Teilnahmehinweisen des Entwicklers und teste auf deinem Gerät."
      ],
      [
        "Veröffentlichte Android-Apps entdecken",
        "Unter Production findest du öffentliche Apps und ihre Google-Play-Seiten. Lade Entwickler freiwillig ein, deine App auszuprobieren. Gib privates Feedback und eine ehrliche Bewertung mit 1 bis 5 Sternen. Installationen, positive Bewertungen und Gegenleistungen sind nicht erforderlich."
      ],
      [
        "Beta-Tests mit Mehrwert",
        "Prüfe Installation, Berechtigungen, Anmeldung, Navigation und Kernfunktionen. Beschreibe Fehler mit Reproduktionsschritten, erwartetem und tatsächlichem Ergebnis, Gerätemodell und Android-Version. Der Bot koordiniert Tests, überprüft aber keine Play-Installationen und garantiert keine Produktionsfreigabe."
      ]
    ],
    "faq": [
      [
        "Ist TestSwap kostenlos?",
        "Ja. Freiwillige Spenden unterstützen Hosting und weitere PROMETEI-Projekte."
      ],
      [
        "Kann ich zwölf Tester für Google Play finden?",
        "TestSwap hilft bei der Partnersuche. Anzahl und Dauer hängen von der Teilnahme und den Anforderungen deines Kontos ab. Prüfe die Play Console."
      ],
      [
        "Veröffentlicht der Bot Rezensionen im Play Store?",
        "Nein. Privates Feedback geht an den Entwickler. Öffentliche Rezensionen bleiben unabhängig und freiwillig."
      ]
    ],
    "cta": "TestSwap in Telegram öffnen",
    "home": "Startseite",
    "portfolio": "Entwicklerportfolio",
    "heading": "Echte Tester. Bessere Apps.",
    "faqTitle": "Häufige Fragen",
    "steps": "So funktioniert es"
  },
  "es": {
    "label": "Encontrar testers de Android",
    "title": "TestSwap — encuentra testers de Android para Google Play",
    "desc": "Encuentra beta testers para pruebas cerradas de Google Play, explora fichas de apps, acuerda pruebas mutuas y recibe comentarios privados en Telegram.",
    "intro": "¿Buscas testers para tu nueva aplicación o juego de Android? TestSwap es un bot de Telegram para desarrolladores independientes y personas que disfrutan probando aplicaciones. Explora fichas una a una, encuentra compañeros y organiza pruebas reales.",
    "sections": [
      [
        "Cómo encontrar testers para pruebas cerradas de Google Play",
        "Abre el bot, elige inglés o ruso y añade tu app con descripción, enlaces de prueba y duración. En Closed Testing, selecciona una ficha y propón una prueba mutua. La otra persona puede aceptar o rechazar. Sigue las instrucciones del desarrollador para participar y prueba en tu dispositivo."
      ],
      [
        "Descubre aplicaciones publicadas",
        "En Production puedes explorar aplicaciones públicas, abrir sus fichas de Google Play e invitar voluntariamente a un desarrollador a probar tu lanzamiento. Comparte comentarios privados y una valoración honesta de 1 a 5 estrellas. No se exigen instalaciones, reseñas positivas ni reciprocidad."
      ],
      [
        "Cómo aportar valor durante una beta",
        "Comprueba instalación, permisos, inicio de sesión, navegación y funciones principales. Documenta los fallos con pasos, resultado esperado y real, modelo del móvil y versión de Android. El bot coordina pruebas, pero no verifica instalaciones en Google Play ni garantiza la aprobación para producción."
      ]
    ],
    "faq": [
      [
        "¿TestSwap es gratis?",
        "Sí. Las donaciones voluntarias ayudan a financiar el servidor y otros proyectos PROMETEI."
      ],
      [
        "¿Puedo encontrar 12 testers para Google Play?",
        "El bot facilita encontrar colaboradores. El número y la duración dependen de la participación y los requisitos de tu cuenta. Consulta Play Console."
      ],
      [
        "¿Publica reseñas en Google Play?",
        "No. Las valoraciones privadas se envían al desarrollador. Las reseñas públicas son independientes y voluntarias."
      ]
    ],
    "cta": "Abrir TestSwap en Telegram",
    "home": "Inicio",
    "portfolio": "Portafolio del desarrollador",
    "heading": "Testers reales. Mejores aplicaciones.",
    "faqTitle": "Preguntas frecuentes",
    "steps": "Primeros pasos"
  },
  "zh": {
    "label": "寻找 Android 测试人员",
    "title": "TestSwap — 寻找 Google Play Android 封闭测试人员",
    "desc": "通过 Telegram 机器人 TestSwap 寻找 Android 应用测试人员，浏览应用卡片，协调互测并收集私密反馈。",
    "intro": "正在为新的 Android 应用或游戏寻找测试人员？TestSwap 是面向独立开发者和应用体验者的 Telegram 机器人。逐张浏览应用卡片，寻找测试伙伴，并在 Telegram 中组织真实的测试。",
    "sections": [
      [
        "如何寻找 Google Play 封闭测试人员",
        "打开机器人，选择英语或俄语，添加应用说明、测试链接和计划测试时长。在 Closed Testing 分类中选择应用并提出互测请求。对方可以接受或拒绝。按照开发者提供的 Google Play 参与步骤，在自己的设备上实际测试。"
      ],
      [
        "发现已发布的 Android 应用",
        "在 Production 分类中浏览已公开的应用，打开 Google Play 页面，并自愿邀请开发者体验自己的应用。可以提供私密反馈及 1 至 5 星的真实评分。不要求安装、好评或互相评分。"
      ],
      [
        "让 Beta 测试更有价值",
        "检查安装、权限、登录、导航和核心功能。反馈错误时说明复现步骤、预期与实际结果、设备型号和 Android 版本。机器人帮助协调测试和报告，但不验证 Google Play 安装，也不保证通过正式发布审核。"
      ]
    ],
    "faq": [
      [
        "TestSwap 免费吗？",
        "是的。自愿捐助用于服务器费用及其他 PROMETEI 项目。"
      ],
      [
        "能找到 12 名 Google Play 测试人员吗？",
        "机器人帮助寻找测试伙伴。人数和持续时间取决于参与情况及账号要求，请查看 Play Console 的最新条件。"
      ],
      [
        "会自动发布 Google Play 评论吗？",
        "不会。私密评分和反馈仅提供给开发者；商店公开评论独立且自愿。"
      ]
    ],
    "cta": "在 Telegram 中打开 TestSwap",
    "home": "首页",
    "portfolio": "开发者作品集",
    "heading": "真实测试，打造更好的应用。",
    "faqTitle": "常见问题",
    "steps": "开始使用"
  },
  "ja": {
    "label": "Android テスターを探す",
    "title": "TestSwap — Google Play の Android テスターを探す",
    "desc": "Telegram ボット TestSwap で Android アプリのクローズドテスト参加者を探し、相互テストを調整し、非公開のフィードバックを集めましょう。",
    "intro": "新しい Android アプリやゲームのテスターを探していますか？ TestSwap は個人開発者と新しいアプリを試したい人のための Telegram ボットです。アプリのカードを一枚ずつ閲覧し、テスト仲間を見つけて実際のテストを調整できます。",
    "sections": [
      [
        "Google Play のクローズドテスト参加者を探す",
        "ボットを開き、英語またはロシア語を選択し、アプリの説明・テスト用リンク・希望期間を登録します。Closed Testing でカードを選び、相互テストを提案してください。相手は承諾または拒否できます。開発者の参加手順に従い、自分の端末で実際にテストしましょう。"
      ],
      [
        "公開済み Android アプリを発見する",
        "Production では公開済みアプリを閲覧し、Google Play のページを開いたり、自分のアプリを試すよう任意で招待したりできます。非公開の感想と 1〜5 星の率直な評価を送れます。インストール、高評価、見返りは必須ではありません。"
      ],
      [
        "役立つベータテストの進め方",
        "インストール、権限、ログイン、画面遷移、主要機能を確認します。不具合は再現手順、期待結果と実際の結果、端末と Android バージョンを記録しましょう。ボットはテストを調整しますが、Google Play のインストールを検証せず、製品版への承認も保証しません。"
      ]
    ],
    "faq": [
      [
        "TestSwap は無料ですか？",
        "はい。任意の寄付はサーバー費用と他の PROMETEI プロジェクトに役立ちます。"
      ],
      [
        "Google Play のテスターを12人見つけられますか？",
        "テスト仲間を探す手段を提供します。人数や期間は参加状況とアカウント要件によります。Play Console で最新条件を確認してください。"
      ],
      [
        "Google Play にレビューを投稿しますか？",
        "いいえ。非公開の評価は開発者に届きます。ストアの公開レビューは独立した任意のものです。"
      ]
    ],
    "cta": "Telegram で TestSwap を開く",
    "home": "ホーム",
    "portfolio": "開発者ポートフォリオ",
    "heading": "本物のテストで、より良いアプリへ。",
    "faqTitle": "よくある質問",
    "steps": "使い方"
  }
};
const languages={en:'English',uk:'Українська',ru:'Русский',de:'Deutsch',es:'Español',zh:'中文',ja:'日本語'};
const codes={en:'en',uk:'uk',ru:'ru',de:'de',es:'es',zh:'zh-CN',ja:'ja'};
const bot='https://t.me/Test_android_test_bot';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route=l=>(l==='en'?'':l+'/')+'testswap/';
const webPreviewLabels={en:'Explore TestSwap Web preview',ru:'Открыть демоверсию TestSwap Web',uk:'Відкрити демоверсію TestSwap Web',de:'TestSwap Web Vorschau',es:'Explorar la vista previa de TestSwap Web',zh:'体验 TestSwap Web 预览版',ja:'TestSwap Web プレビューを開く'};
const webPreviewLink=l=>'<a class="btn" style="margin-left:12px" href="/testswap-web/index.html?lang='+(['en','ru','es'].includes(l)?l:'en')+'">'+esc(webPreviewLabels[l])+' ↗</a>';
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
@media(prefers-reduced-motion:reduce){.btn{transition:none}.btn:hover{transform:none}}
`;
export function generateTestSwap(output,base){
 const langs=Object.keys(languages), urls=langs.map(route);
 for(const l of langs){
  const d=content[l], canonical=base+route(l);
  const alt=langs.map(k=>'<link rel="alternate" hreflang="'+codes[k]+'" href="'+esc(base+route(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+esc(base+route('en'))+'">';
  const schema={'@context':'https://schema.org','@type':'Article',headline:d.title,description:d.desc,inLanguage:codes[l],datePublished:'2026-12-11',dateModified:'2026-12-11',mainEntityOfPage:canonical,author:{'@type':'Organization',name:'PROMETEI',url:base},publisher:{'@type':'Organization',name:'PROMETEI',url:base},about:{'@type':'SoftwareApplication',name:'TestSwap',applicationCategory:'DeveloperApplication',operatingSystem:'Telegram',url:bot}};
  const html='<!doctype html><html lang="'+codes[l]+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(d.title)+' | PROMETEI</title><meta name="description" content="'+esc(d.desc)+'"><meta name="robots" content="index,follow"><link rel="canonical" href="'+esc(canonical)+'">'+alt+'<meta property="og:type" content="article"><meta property="og:site_name" content="PROMETEI"><meta property="og:title" content="'+esc(d.title)+'"><meta property="og:description" content="'+esc(d.desc)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+esc(d.title)+'"><meta name="twitter:description" content="'+esc(d.desc)+'"><script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>'+fontLinks(l)+'<style>'+css+'</style></head><body><header class="wrap"><a class="brand" href="/'+(l==='en'?'':l+'/')+'">✦ PROMETEI</a><a href="/portfolio">'+esc(d.portfolio)+'</a></header><main class="wrap"><nav class="langs" aria-label="Languages">'+langs.map(k=>'<a lang="'+codes[k]+'" hreflang="'+codes[k]+'" href="/'+route(k)+'"'+(l===k?' aria-current="page"':'')+'>'+languages[k]+'</a>').join('')+'</nav><article><section class="hero"><div><span class="tag">PROMETEI / TESTSWAP · 11.12.2026</span><h1>'+esc(d.title)+'</h1><p class="lead">'+esc(d.intro)+'</p><a class="btn" href="'+bot+'">'+esc(d.cta)+' ↗</a>'+webPreviewLink(l)+'<p>@Test_android_test_bot</p></div><div class="mark" aria-hidden="true">↔ TS<small>TESTSWAP</small></div></section><h2>'+esc(d.heading)+'</h2>'+d.sections.map(([h,p])=>'<section class="panel"><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p></section>').join('')+'<section class="faq"><h2>'+esc(d.faqTitle)+'</h2>'+d.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</section><a class="btn" href="'+bot+'">'+esc(d.cta)+' ↗</a></article></main><footer class="wrap">© 2026 PROMETEI · <a href="/'+(l==='en'?'':l+'/')+'">'+esc(d.home)+'</a> · <a href="/portfolio">'+esc(d.portfolio)+'</a></footer></body></html>';
  const dir=path.join(output,route(l));fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html,'utf8');
  const homepage=path.join(output,l==='en'?'index.html':l+'/index.html');
  const banner='<section class="container" aria-label="TestSwap" style="padding:24px 0"><h2>TestSwap — '+esc(d.label)+'</h2><p>'+esc(d.desc)+'</p><a class="button button-primary" href="/'+route(l)+'">'+esc(d.label)+' ↗</a>'+webPreviewLink(l)+'</section>';
  let h=fs.readFileSync(homepage,'utf8');if(!h.includes('href="/'+route(l)+'"')){if(!/<\/main>/i.test(h))throw Error('Missing homepage main '+l);h=h.replace(/<\/main>/i,banner+'</main>');fs.writeFileSync(homepage,h);}
 }
 const portfolio=path.join(output,'portfolio.html');let p=fs.readFileSync(portfolio,'utf8');if(!p.includes('href="/testswap/"')){p=p.replace(/<\/main>/i,'<section class="container" id="case-testswap"><h2>TestSwap — Android testing community</h2><p>Telegram bot for finding test partners, discovering released apps and collecting private feedback.</p><a class="button button-primary" href="/testswap/">Explore TestSwap ↗</a><p>'+langs.map(l=>'<a href="/'+route(l)+'" hreflang="'+codes[l]+'">'+languages[l]+'</a>').join(' · ')+'</p></section></main>');fs.writeFileSync(portfolio,p);}
 return urls;
}
