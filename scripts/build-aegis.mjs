import fs from 'node:fs';
import path from 'node:path';
const articles={
  "en": {
    "title": "PROMETEI AEGIS: Post-Quantum Security and Messaging Without Internet",
    "description": "Discover ML-KEM-768, Bluetooth, local Wi-Fi and mixed routing in PROMETEI 168, and compare its approach with Signal, WhatsApp, Telegram and iMessage.",
    "label": "AEGIS security update",
    "heads": [
      "Security for tomorrow",
      "One messenger, multiple connections",
      "How we compare",
      "Radar and release evidence",
      "Try PROMETEI"
    ],
    "paras": [
      "Quantum computing is changing the way secure messaging is designed. Encrypted traffic collected today could be attacked in the future if sufficiently powerful quantum computers emerge. PROMETEI AEGIS integrates ML-KEM-768, a NIST FIPS 203 key-encapsulation mechanism, into the v168 security development. It establishes shared secrets rather than encrypting every message directly. The work also addresses session and key management, replay protection, downgrade resistance and delivery acknowledgment verification.",
      "PROMETEI is built for Android communication via Internet, nearby Bluetooth, local Wi-Fi/LAN where supported, and Mixed mode. A nearby or reachable relay can offer another route where supported. Unlike Internet-only messaging, local communication does not necessarily require an external Internet uplink. Actual delivery depends on reachability, distance, Android permissions, battery restrictions and device compatibility. There is no guaranteed communication when every route is unavailable.",
      "Signal has PQXDH and SPQR post-quantum ratcheting and documents Internet-based messaging. WhatsApp uses end-to-end encryption for personal chats and requires Internet; December 2026 reporting describes post-quantum features in development. Telegram distinguishes cloud chats from end-to-end encrypted Secret Chats. Apple iMessage uses PQ3 for initial key establishment and ongoing key updates; supported devices and regions also offer satellite messaging. PROMETEI's differentiator is the combination of local Android messaging and post-quantum development, not a proven universal security ranking.",
      "Version 168 also improves Radar connection discovery and listing filters, Bluetooth reconnection, delivery checks and the profile interface. On December 12, 2026, v168 RC2 (1.60.14.50) built successfully; 115 JVM tests passed against debug and release classes, and the AAB upload certificate matched versions 166 and 167. Internal tests are not an independent cryptographic audit. Full device validation and public rollout are not confirmed.",
      "Security and communication resilience belong together. Explore PROMETEI, try available communication modes and share reproducible feedback. Google Play may still serve an earlier public version."
    ]
  },
  "ru": {
    "title": "PROMETEI AEGIS: постквантовая защита и связь без интернета",
    "description": "ML-KEM-768, Bluetooth, локальный Wi-Fi и Mixed в PROMETEI 168: сравнение с Signal, WhatsApp, Telegram и iMessage.",
    "label": "Новая защита AEGIS",
    "heads": [
      "Защита будущего",
      "Один мессенджер — разные пути связи",
      "Сравнение с другими мессенджерами",
      "Радар и результаты испытаний",
      "Попробуйте PROMETEI"
    ],
    "paras": [
      "Квантовые вычисления меняют подход к защите переписки. Перехваченные сегодня зашифрованные данные могут попытаться расшифровать в будущем при появлении достаточно мощных квантовых компьютеров. В разработке PROMETEI AEGIS для версии 168 используется ML-KEM-768 — стандартизованный NIST в FIPS 203 механизм инкапсуляции ключей. Он помогает формировать общий секрет, а не шифрует каждое сообщение напрямую. Также ведётся работа над управлением ключами и сессиями, защитой от повторов и отката ключей, проверкой подтверждений доставки.",
      "PROMETEI для Android поддерживает интернет, Bluetooth поблизости, локальную Wi-Fi/LAN-связь там, где она доступна, и смешанный режим. При поддержке соответствующего маршрута промежуточное устройство может помочь доставке. В отличие от исключительно интернет-связи, локальная переписка может работать без внешнего подключения. Доставка зависит от доступности маршрута, расстояния, разрешений Android, энергосбережения и совместимости устройств. Если нет ни одного пути связи, немедленная доставка невозможна.",
      "Signal использует PQXDH и постквантовый механизм обновления ключей SPQR, а его документация описывает интернет-связь. WhatsApp защищает личные чаты сквозным шифрованием и требует интернет; в декабре 2026 года сообщалось о разработке постквантовых функций. Telegram различает облачные и секретные чаты: сквозное шифрование предусмотрено в секретных чатах. Apple iMessage применяет PQ3 при установлении и обновлении ключей и на поддерживаемых устройствах в отдельных регионах предлагает спутниковую связь. Особенность PROMETEI — сочетание локальных каналов Android с постквантовой разработкой, а не доказанное превосходство по всем аспектам безопасности.",
      "В версии 168 доработаны поиск связи и фильтры объявлений в Радаре, восстановление Bluetooth, проверка доставки и интерфейс профиля. 12 декабря 2026 года успешно собрана версия 168 RC2 (1.60.14.50). Все 115 JVM-тестов прошли для debug и release-классов, сертификат загрузки AAB совпал с версиями 166 и 167. Внутренние тесты не заменяют независимый криптографический аудит. Полная проверка физических устройств и публичный выпуск 168 пока не подтверждены.",
      "Безопасность переписки и устойчивость связи должны дополнять друг друга. Попробуйте доступные режимы PROMETEI и поделитесь воспроизводимыми результатами тестирования. В Google Play пока может быть доступна предыдущая публичная версия."
    ]
  },
  "uk": {
    "title": "PROMETEI AEGIS: постквантовий захист і зв’язок без інтернету",
    "description": "ML-KEM-768, Bluetooth, локальний Wi-Fi та змішані маршрути в PROMETEI 168.",
    "label": "Новий захист AEGIS",
    "heads": [
      "Захист майбутнього",
      "Один месенджер, різні маршрути",
      "Порівняння",
      "Радар і випробування",
      "Спробуйте PROMETEI"
    ],
    "paras": [
      "Зашифровані дані, зібрані сьогодні, у майбутньому можуть стати ціллю достатньо потужних квантових комп’ютерів. PROMETEI AEGIS інтегрує ML-KEM-768 — механізм інкапсуляції ключів за стандартом NIST FIPS 203 — у розробку версії 168. Він створює спільні секрети, а не шифрує кожне повідомлення безпосередньо. Також удосконалюються керування ключами й сеансами, захист від повторів та перевірка підтверджень доставки.",
      "PROMETEI для Android підтримує інтернет, Bluetooth поблизу, локальну Wi-Fi/LAN мережу за наявності відповідної підтримки та змішані маршрути. Локальний зв’язок може працювати без зовнішнього інтернету. Доставка залежить від відстані, доступного маршруту, дозволів і сумісності пристроїв.",
      "Signal має PQXDH і SPQR та використовує інтернет-зв’язок. WhatsApp має наскрізне шифрування особистих чатів; у грудні 2026 року повідомлялося про розробку постквантових функцій. Telegram розрізняє хмарні й секретні чати. Apple iMessage використовує PQ3 та підтримує супутниковий зв’язок на сумісних пристроях у певних регіонах. Особливість PROMETEI — поєднання локального зв’язку Android із постквантовою розробкою, а не доведена перевага за всіма критеріями.",
      "Версія 168 покращує пошук зв’язку, фільтри оголошень у Радарі, відновлення Bluetooth і перевірку доставки. 12 грудня 2026 року RC2 успішно зібрано, 115 JVM-тестів пройдено для debug і release, сертифікат завантаження AAB відповідає попереднім версіям. Незалежний аудит та повна перевірка на пристроях ще необхідні; публічний випуск не підтверджено.",
      "Випробуйте доступні режими PROMETEI та поділіться результатами. У Google Play може бути попередня публічна версія."
    ]
  },
  "de": {
    "title": "PROMETEI AEGIS: Post-Quanten-Sicherheit und Nachrichten ohne Internet",
    "description": "ML-KEM-768, Bluetooth, lokales WLAN und Mixed Mode in PROMETEI 168.",
    "label": "AEGIS-Sicherheitsupdate",
    "heads": [
      "Sicherheit für morgen",
      "Ein Messenger, mehrere Verbindungen",
      "Im Vergleich",
      "Radar und Tests",
      "PROMETEI ausprobieren"
    ],
    "paras": [
      "Heute abgefangene verschlüsselte Daten könnten später mit ausreichend leistungsfähigen Quantencomputern angegriffen werden. PROMETEI AEGIS integriert ML-KEM-768, ein Schlüsselverkapselungsverfahren gemäß NIST FIPS 203, in die Entwicklung von Version 168. Es dient der Vereinbarung gemeinsamer Geheimnisse, nicht der direkten Verschlüsselung jeder Nachricht. Weitere Arbeiten betreffen Schlüssel- und Sitzungsverwaltung, Replay-Schutz und Zustellbestätigungen.",
      "PROMETEI für Android unterstützt Internet, Bluetooth in der Nähe, lokales WLAN/LAN auf kompatiblen Geräten und gemischte Verbindungen. Lokale Nachrichten können ohne externen Internetzugang funktionieren. Reichweite, Berechtigungen, verfügbare Routen und Gerätekompatibilität bestimmen die Zustellung.",
      "Signal bietet PQXDH und SPQR und nutzt Internetverbindungen. WhatsApp verschlüsselt persönliche Chats Ende-zu-Ende; im Dezember 2026 wurde über Post-Quanten-Funktionen in Entwicklung berichtet. Telegram unterscheidet Cloud-Chats von Ende-zu-Ende-verschlüsselten geheimen Chats. Apple iMessage verwendet PQ3 und bietet auf geeigneten Geräten in unterstützten Regionen Satellitennachrichten. PROMETEI verbindet lokale Android-Kommunikation mit Post-Quanten-Entwicklung, ohne einen allgemeinen Sicherheitsvorsprung zu behaupten.",
      "Version 168 verbessert die Radar-Verbindungssuche, Anzeigenfilter, Bluetooth-Wiederverbindung und Zustellprüfung. Am 12. Dezember 2026 wurde RC2 erfolgreich erstellt; alle 115 JVM-Tests für Debug- und Release-Klassen bestanden, das AAB-Upload-Zertifikat stimmt mit 166 und 167 überein. Ein unabhängiges Audit, vollständige Gerätetests und die öffentliche Freigabe sind noch nicht bestätigt.",
      "Entdecke die verfügbaren Verbindungsarten und sende nachvollziehbares Feedback. Google Play kann noch eine frühere öffentliche Version anbieten."
    ]
  },
  "es": {
    "title": "PROMETEI AEGIS: seguridad poscuántica y mensajes sin Internet",
    "description": "ML-KEM-768, Bluetooth, Wi-Fi local y modo mixto en PROMETEI 168.",
    "label": "Actualización de seguridad AEGIS",
    "heads": [
      "Seguridad para el futuro",
      "Un mensajero, varias conexiones",
      "Comparación",
      "Radar y pruebas",
      "Prueba PROMETEI"
    ],
    "paras": [
      "Los datos cifrados capturados hoy podrían sufrir ataques futuros si aparecen ordenadores cuánticos suficientemente potentes. PROMETEI AEGIS integra ML-KEM-768, un mecanismo de encapsulación de claves del estándar NIST FIPS 203, en el desarrollo de la versión 168. Establece secretos compartidos, no cifra directamente cada mensaje. También se trabaja en gestión de claves y sesiones, protección contra repetición y verificación de entrega.",
      "PROMETEI para Android admite Internet, Bluetooth de proximidad, Wi-Fi/LAN local cuando es compatible y rutas mixtas. La comunicación local puede funcionar sin acceso externo a Internet. La entrega depende del alcance, la ruta disponible, los permisos y la compatibilidad de los dispositivos.",
      "Signal ofrece PQXDH y SPQR y utiliza Internet. WhatsApp cifra de extremo a extremo los chats personales; en diciembre de 2026 se informó sobre funciones poscuánticas en desarrollo. Telegram distingue chats en la nube y chats secretos con cifrado de extremo a extremo. Apple iMessage utiliza PQ3 y ofrece mensajería satelital en dispositivos y regiones compatibles. PROMETEI combina comunicación local en Android y desarrollo poscuántico, sin afirmar una superioridad universal en seguridad.",
      "La versión 168 mejora la búsqueda de conexiones y los filtros de anuncios de Radar, la reconexión Bluetooth y la verificación de entrega. El 12 de diciembre de 2026 se compiló RC2 correctamente: 115 pruebas JVM superadas para clases debug y release, con el mismo certificado de subida AAB que las versiones 166 y 167. Faltan confirmar auditoría independiente, validación completa en dispositivos y publicación general.",
      "Explora los modos disponibles y comparte resultados reproducibles. Google Play puede ofrecer todavía una versión pública anterior."
    ]
  },
  "zh": {
    "title": "PROMETEI AEGIS：后量子安全与无互联网通信",
    "description": "了解 PROMETEI 168 的 ML-KEM-768、蓝牙、本地 Wi-Fi 和混合路由。",
    "label": "AEGIS 安全更新",
    "heads": [
      "面向未来的安全",
      "一种应用，多种连接",
      "即时通信应用对比",
      "雷达与测试",
      "体验 PROMETEI"
    ],
    "paras": [
      "今天被截获的加密数据，未来可能受到足够强大的量子计算机的攻击。PROMETEI AEGIS 在 168 版本的研发中集成 NIST FIPS 203 标准规定的 ML-KEM-768 密钥封装机制，用于建立共享秘密，而不是直接加密每条消息。研发还涉及密钥和会话管理、防重放及送达确认验证。",
      "PROMETEI Android 支持互联网、近距离蓝牙、受支持的本地 Wi-Fi/LAN 和混合路由。设备之间存在可用路径时，本地通信可以不依赖外部互联网。送达取决于距离、可用路由、权限和设备兼容性。",
      "Signal 提供 PQXDH 和 SPQR，并使用互联网通信。WhatsApp 的个人聊天采用端到端加密；2026 年 12 月有报道称其正在开发后量子功能。Telegram 区分云聊天与端到端加密的秘密聊天。Apple iMessage 使用 PQ3，并在支持的设备和地区提供卫星消息。PROMETEI 的特色是 Android 本地通信与后量子研发的结合，并非已证明在所有安全方面领先。",
      "168 版本改进雷达连接发现、公告筛选、蓝牙重连和送达验证。2026 年 12 月 12 日 RC2 构建成功，debug 和 release 类均通过 115 项 JVM 测试，AAB 上传证书与 166 和 167 版本一致。独立审计、完整真机验证和公开发布尚未确认。",
      "欢迎体验现有通信模式并提供可复现的测试反馈。Google Play 仍可能提供较早的公开版本。"
    ]
  },
  "ja": {
    "title": "PROMETEI AEGIS：耐量子セキュリティとインターネット不要の通信",
    "description": "PROMETEI 168 の ML-KEM-768、Bluetooth、ローカル Wi-Fi、混合ルートを解説。",
    "label": "AEGIS セキュリティ更新",
    "heads": [
      "未来のためのセキュリティ",
      "複数の通信経路",
      "他のメッセンジャーとの比較",
      "レーダーと検証結果",
      "PROMETEI を試す"
    ],
    "paras": [
      "現在取得された暗号化データは、将来十分に強力な量子コンピューターが登場すると攻撃される可能性があります。PROMETEI AEGIS はバージョン168の開発で NIST FIPS 203 の鍵カプセル化方式 ML-KEM-768 を統合しています。これは各メッセージを直接暗号化するのではなく、共有秘密を確立する仕組みです。鍵・セッション管理、リプレイ対策、配信確認の検証も開発対象です。",
      "Android 用 PROMETEI はインターネット、近距離 Bluetooth、対応するローカル Wi-Fi/LAN、混合ルートを利用できます。利用可能な経路があれば外部インターネットがなくてもローカル通信が可能です。配信は距離、権限、経路、端末の互換性に依存します。",
      "Signal は PQXDH と SPQR を備え、インターネットで通信します。WhatsApp の個人チャットはエンドツーエンド暗号化され、2026年12月には耐量子機能の開発が報じられました。Telegram はクラウドチャットと秘密チャットを区別します。Apple iMessage は PQ3 を採用し、対応端末と地域では衛星通信も提供します。PROMETEI の特徴は Android のローカル通信と耐量子技術開発の組み合わせであり、あらゆる面での安全性の優位を主張するものではありません。",
      "168ではレーダーの接続探索・掲載情報フィルター、Bluetooth再接続、配信確認を改善しています。2026年12月12日に RC2 のビルドが成功し、debug・releaseクラス双方で115件のJVMテストに合格、AABアップロード証明書も166・167と一致しました。独立監査、全端末テスト、一般公開は未確認です。",
      "利用できる通信モードを試し、再現可能なフィードバックをお寄せください。Google Play では以前の一般公開版が配信されている場合があります。"
    ]
  }
};
const sources=[["NIST FIPS 203 — ML-KEM","https://csrc.nist.gov/pubs/fips/203/final"],["Signal — post-quantum ratchets","https://signal.org/blog/spqr/"],["Signal — Internet communication","https://support.signal.org/hc/en-us/articles/360009303072-Troubleshooting-sending-messages"],["WhatsApp — privacy","https://www.whatsapp.com/privacy"],["WhatsApp — Internet connection","https://faq.whatsapp.com/494964175875406/"],["WABetaInfo — 9 Dec 2026","https://wabetainfo.com/whatsapp-is-testing-post-quantum-encryption-on-android/"],["Telegram FAQ","https://telegram.org/faq"],["Apple — PQ3","https://security.apple.com/blog/imessage-pq3/"],["Apple — satellite messaging","https://support.apple.com/guide/iphone/set-up-messages-iph3d039b67/ios"]];

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const lang=l=>l==='zh'?'zh-CN':l;
const route=l=>(l==='en'?'':l+'/')+'aegis/';
const css=':root{color-scheme:dark;background:#080e1b;color:#eaf3ff;font:17px/1.75 system-ui,sans-serif}*{box-sizing:border-box}body{margin:0}main,header,footer{max-width:860px;margin:auto;padding:24px}header{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center}a{color:#8de6ff;text-underline-offset:.2em}h1{font-size:clamp(2rem,6vw,3.6rem);line-height:1.12;letter-spacing:-.035em;margin:.4em 0}h2{font-size:1.45rem;line-height:1.3;margin:1.7em 0 .4em}p{margin:.5em 0 1.2em}.hero{padding:clamp(22px,5vw,48px);background:linear-gradient(135deg,#18334a,#171d36);border:1px solid #31576c;border-radius:22px}.eyebrow{color:#8de6ff;font-weight:700;letter-spacing:.1em;font-size:.8em}.langs{display:flex;flex-wrap:wrap;gap:12px}.cta{display:inline-block;background:#8de6ff;color:#08131f;border-radius:12px;padding:12px 20px;font-weight:750;text-decoration:none}.sources{padding-left:24px}footer{border-top:1px solid #294052;font-size:.85em}';
export function generateAegis(output,base){
 const locales=Object.keys(articles),urls=[];
 const labels={en:'Sources',ru:'Источники',uk:'Джерела',de:'Quellen',es:'Fuentes',zh:'资料来源',ja:'参考資料'};
 for(const l of locales){
  const d=articles[l],slug=route(l),url=base+slug;urls.push(slug);
  const alternates=locales.map(k=>'<link rel="alternate" hreflang="'+lang(k)+'" href="'+esc(base+route(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+esc(base+route('en'))+'">';
  const schema=JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:d.title,description:d.description,inLanguage:lang(l),datePublished:'2026-12-12',mainEntityOfPage:url,author:{'@type':'Organization',name:'PROMETEI'},publisher:{'@type':'Organization',name:'PROMETEI'}}).replace(/</g,'\\u003c');
  const body=d.heads.map((h,i)=>'<section><h2>'+esc(h)+'</h2><p>'+esc(d.paras[i])+'</p></section>').join('');
  const html='<!doctype html><html lang="'+lang(l)+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(d.title)+'</title><meta name="description" content="'+esc(d.description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+esc(url)+'">'+alternates+'<meta property="og:type" content="article"><meta property="og:title" content="'+esc(d.title)+'"><meta property="og:description" content="'+esc(d.description)+'"><meta property="og:url" content="'+esc(url)+'"><meta property="og:image" content="'+esc(base+'assets/og-cover.png')+'"><link rel="icon" href="/assets/mark.svg"><script type="application/ld+json">'+schema+'</script><style>'+css+'</style></head><body><header><a href="'+esc(base+(l==='en'?'':l+'/'))+'">✦ PROMETEI</a><div class="langs">'+locales.map(k=>'<a hreflang="'+lang(k)+'" lang="'+lang(k)+'" href="'+esc(base+route(k))+'"'+(k===l?' aria-current="page"':'')+'>'+esc(k.toUpperCase())+'</a>').join('')+'</div></header><main><div class="hero"><div class="eyebrow">PROMETEI AEGIS · ML-KEM-768 · v168 RC2</div><h1>'+esc(d.title)+'</h1><p>'+esc(d.description)+'</p><time datetime="2026-12-12">2026-12-12</time></div>'+body+'<p><a class="cta" href="https://play.google.com/store/apps/details?id=com.meshnetwork.app">Google Play · PROMETEI ↗</a></p><h2>'+esc(labels[l])+'</h2><ul class="sources">'+sources.map(([title,link])=>'<li><a href="'+esc(link)+'">'+esc(title)+'</a></li>').join('')+'</ul></main><footer>© 2026 PROMETEI · <a href="'+esc(base)+'">PROMETEI Messenger</a></footer></body></html>';
  const dir=path.join(output,slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html,'utf8');
  const homepage=path.join(output,l==='en'?'':l,'index.html');
  let home=fs.readFileSync(homepage,'utf8');
  const card='<aside class="container" style="padding:18px 24px;margin:24px auto;border:1px solid #3b8296;border-radius:18px;background:#102c40;color:#edf8ff"><strong>✦ PROMETEI AEGIS · ML-KEM-768</strong> — <a style="color:#8de6ff;text-decoration:underline" href="'+esc(url)+'">'+esc(d.label)+'</a></aside>';
  if(!home.includes('href="'+esc(url)+'"')){if(!/<\/main>/i.test(home))throw Error('Missing homepage main: '+l);home=home.replace(/<\/main>/i,card+'</main>');fs.writeFileSync(homepage,home,'utf8');}
 }
 return urls;
}
