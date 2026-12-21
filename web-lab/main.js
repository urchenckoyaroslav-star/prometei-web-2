(() => {
  // strings06.mjs
  var dict = { "scan": ["\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C QR \u0441 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430", "Scan computer QR", "\u0421\u043A\u0430\u043D\u0443\u0432\u0430\u0442\u0438 QR \u0437 \u043A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440\u0430", "QR am Computer scannen", "Scanner le QR de l\u2019ordinateur", "Escanear QR del ordenador", "Skanuj QR z komputera"], "aim": ["\u041D\u0430\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u0430\u043C\u0435\u0440\u0443 \u043D\u0430 QR \u0432 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0438 PROMETEI", "Scan the QR in the PROMETEI extension", "\u041D\u0430\u0432\u0435\u0434\u0456\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443 \u043D\u0430 QR \u0443 \u0440\u043E\u0437\u0448\u0438\u0440\u0435\u043D\u043D\u0456 PROMETEI", "QR im PROMETEI-Add-on scannen", "Scannez le QR dans l\u2019extension PROMETEI", "Escanea el QR de la extensi\xF3n PROMETEI", "Zeskanuj QR w rozszerzeniu PROMETEI"], "refresh": ["\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 QR \u0432 PROMETEI Web", "Refresh QR in PROMETEI Web", "\u041E\u043D\u043E\u0432\u0456\u0442\u044C QR \u0443 PROMETEI Web", "QR in PROMETEI Web erneuern", "Renouvelez le QR dans PROMETEI Web", "Renueva el QR en PROMETEI Web", "Od\u015Bwie\u017C QR w PROMETEI Web"], "lens": ["\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u0430\u043C\u0435\u0440\u0443 Google \u0438\u043B\u0438 Google Lens", "Use Google Camera or Lens", "\u0421\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0439\u0442\u0435\u0441\u044F \u043A\u0430\u043C\u0435\u0440\u043E\u044E Google \u0430\u0431\u043E Lens", "Google Kamera oder Lens verwenden", "Utilisez Appareil photo Google ou Lens", "Usa C\xE1mara de Google o Lens", "U\u017Cyj Aparatu Google lub Lens"], "match": ["\u0421\u0432\u0435\u0440\u044C\u0442\u0435 \u043A\u043E\u0434 \u043D\u0430 \u043E\u0431\u043E\u0438\u0445 \u044D\u043A\u0440\u0430\u043D\u0430\u0445. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0439\u0442\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u043E\u0439 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440. \u041E\u043D \u0441\u043C\u043E\u0436\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u0447\u0430\u0442\u044B \u0438 \u043F\u0438\u0441\u0430\u0442\u044C \u043E\u0442 \u0432\u0430\u0448\u0435\u0433\u043E \u0438\u043C\u0435\u043D\u0438 30 \u043C\u0438\u043D\u0443\u0442. \u0421\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F.", "Match the code on both screens. Only link your own computer. It can read and send messages for 30 minutes. Minimize the app to disconnect.", "\u0417\u0432\u0456\u0440\u0442\u0435 \u043A\u043E\u0434 \u043D\u0430 \u043E\u0431\u043E\u0445 \u0435\u043A\u0440\u0430\u043D\u0430\u0445. \u041B\u0438\u0448\u0435 \u0432\u043B\u0430\u0441\u043D\u0438\u0439 \u043A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440! \u0412\u0456\u043D \u0437\u043C\u043E\u0436\u0435 \u0447\u0438\u0442\u0430\u0442\u0438 \u0439 \u043D\u0430\u0434\u0441\u0438\u043B\u0430\u0442\u0438 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F 30 \u0445\u0432\u0438\u043B\u0438\u043D. \u0417\u0433\u043E\u0440\u043D\u0456\u0442\u044C \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043E\u043A \u0434\u043B\u044F \u0432\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043D\u044F.", "Codes vergleichen. Nur eigenen PC verbinden. Er kann 30 Minuten lang Nachrichten lesen und senden. App zum Trennen minimieren.", "V\xE9rifiez les deux codes. Liez uniquement votre PC. Il pourra lire et envoyer des messages pendant 30 min. R\xE9duisez l\u2019appli pour d\xE9connecter.", "Compara los c\xF3digos. Vincula solo tu PC. Podr\xE1 leer y enviar mensajes durante 30 min. Minimiza la app para desconectar.", "Por\xF3wnaj kody. Po\u0142\u0105cz tylko w\u0142asny komputer. Przez 30 min mo\u017Ce czyta\u0107 i wysy\u0142a\u0107 wiadomo\u015Bci. Zminimalizuj aplikacj\u0119, aby roz\u0142\u0105czy\u0107."], "next": ["\u041A\u043E\u0434\u044B \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u044E\u0442", "Codes match", "\u041A\u043E\u0434\u0438 \u0437\u0431\u0456\u0433\u0430\u044E\u0442\u044C\u0441\u044F", "Codes stimmen \xFCberein", "Codes identiques", "Los c\xF3digos coinciden", "Kody s\u0105 zgodne"], "wait": ["\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\xBB \u043D\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435. \u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C.", "Click Connect on your computer. Keep the app open.", "\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0438\xBB \u043D\u0430 \u043A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440\u0456. \u041D\u0435 \u0437\u0430\u043A\u0440\u0438\u0432\u0430\u0439\u0442\u0435 \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043E\u043A.", "Am PC auf Verbinden klicken. App ge\xF6ffnet lassen.", "Cliquez sur Connecter sur le PC. Gardez l\u2019appli ouverte.", "Pulsa Conectar en el PC. Mant\xE9n la app abierta.", "Kliknij Po\u0142\u0105cz na komputerze. Nie zamykaj aplikacji."], "connect": ["\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C", "Connect", "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0438", "Verbinden", "Connecter", "Conectar", "Po\u0142\u0105cz"], "fail": ["\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 Wi-Fi \u0438 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442, \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 QR \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435", "Check Wi-Fi and internet, refresh QR and retry", "\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 Wi-Fi \u0442\u0430 \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442, \u043E\u043D\u043E\u0432\u0456\u0442\u044C QR \u0456 \u043F\u043E\u0432\u0442\u043E\u0440\u0456\u0442\u044C", "WLAN und Internet pr\xFCfen, QR erneuern und erneut versuchen", "V\xE9rifiez le Wi-Fi et Internet, renouvelez le QR et r\xE9essayez", "Comprueba Wi-Fi e Internet, renueva el QR y reintenta", "Sprawd\u017A Wi-Fi i internet, od\u015Bwie\u017C QR i spr\xF3buj ponownie"], "allow": ["\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u0441 \u044D\u0442\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430?", "Allow access from this computer?", "\u0414\u043E\u0437\u0432\u043E\u043B\u0438\u0442\u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u0456\u0437 \u0446\u044C\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440\u0430?", "Zugriff f\xFCr diesen PC erlauben?", "Autoriser cet ordinateur ?", "\xBFPermitir acceso desde este ordenador?", "Zezwoli\u0107 na dost\u0119p z tego komputera?"], "yes": ["\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C", "Allow", "\u0414\u043E\u0437\u0432\u043E\u043B\u0438\u0442\u0438", "Erlauben", "Autoriser", "Permitir", "Zezw\xF3l"], "cancel": ["\u041E\u0442\u043C\u0435\u043D\u0430", "Cancel", "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438", "Abbrechen", "Annuler", "Cancelar", "Anuluj"], "old": ["\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u043E\u0434 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Show code on phone", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u043A\u043E\u0434 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Code auf dem Handy anzeigen", "Afficher le code sur le t\xE9l\xE9phone", "Mostrar c\xF3digo en el tel\xE9fono", "Poka\u017C kod na telefonie"], "update": ["\u2191 \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \xB7 Google Play", "\u2191 Update to latest \xB7 Google Play", "\u2191 \u041E\u043D\u043E\u0432\u0438\u0442\u0438 \u0434\u043E \u043E\u0441\u0442\u0430\u043D\u043D\u044C\u043E\u0457 \u0432\u0435\u0440\u0441\u0456\u0457 \xB7 Google Play", "\u2191 Jetzt aktualisieren \xB7 Google Play", "\u2191 Installer la derni\xE8re version \xB7 Google Play", "\u2191 Actualizar a la \xFAltima versi\xF3n \xB7 Google Play", "\u2191 Zaktualizuj do najnowszej wersji \xB7 Google Play"], "radar": ["\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 PROMETEI \u0440\u044F\u0434\u043E\u043C. \u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043F\u043E \u0441\u0438\u0433\u043D\u0430\u043B\u0443 Bluetooth \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435.", "Nearby PROMETEI users only. Bluetooth distance is approximate.", "\u041B\u0438\u0448\u0435 \u043A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0447\u0456 PROMETEI \u043F\u043E\u0440\u0443\u0447. \u0412\u0456\u0434\u0441\u0442\u0430\u043D\u044C \u0437\u0430 Bluetooth \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u043D\u0430.", "Nur PROMETEI-Nutzer in der N\xE4he. Bluetooth-Entfernung gesch\xE4tzt.", "Utilisateurs PROMETEI proches uniquement. Distance Bluetooth approximative.", "Solo usuarios de PROMETEI cercanos. Distancia Bluetooth aproximada.", "Tylko pobliscy u\u017Cytkownicy PROMETEI. Odleg\u0142o\u015B\u0107 Bluetooth jest szacunkowa."], "erase": ["\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C LIVE \u0438 \u0441\u0442\u0435\u0440\u0435\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u044C \u0418\u0418?", "Stop LIVE and clear AI memory?", "\u0417\u0443\u043F\u0438\u043D\u0438\u0442\u0438 LIVE \u0439 \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u043F\u0430\u043C\u2019\u044F\u0442\u044C \u0428\u0406?", "LIVE stoppen und KI-Speicher l\xF6schen?", "Arr\xEAter LIVE et effacer la m\xE9moire IA ?", "\xBFDetener LIVE y borrar la memoria de IA?", "Zatrzyma\u0107 LIVE i wyczy\u015Bci\u0107 pami\u0119\u0107 AI?"], "memory": ["\u041F\u043E\u043C\u043D\u0438\u0442\u044C 3 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u043F\u0430\u0440\u044B \u0432\u043E\u043F\u0440\u043E\u0441\u2013\u043E\u0442\u0432\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0441\u0435\u0430\u043D\u0441\u0430\u043C\u0438", "Remember 3 recent exchanges across sessions", "\u041F\u0430\u043C\u2019\u044F\u0442\u0430\u0442\u0438 3 \u043E\u0441\u0442\u0430\u043D\u043D\u0456 \u043F\u0430\u0440\u0438 \u0437\u0430\u043F\u0438\u0442\u0430\u043D\u044C \u0456 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0435\u0439 \u043C\u0456\u0436 \u0441\u0435\u0430\u043D\u0441\u0430\u043C\u0438", "Letzte 3 Fragen und Antworten sitzungs\xFCbergreifend merken", "Garder les 3 derniers \xE9changes entre les sessions", "Recordar los \xFAltimos 3 intercambios entre sesiones", "Pami\u0119taj 3 ostatnie wymiany mi\u0119dzy sesjami"], "off": ["LIVE \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D", "LIVE unavailable", "LIVE \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439", "LIVE nicht verf\xFCgbar", "LIVE indisponible", "LIVE no disponible", "LIVE niedost\u0119pny"], "title": ["\u0421\u0432\u044F\u0437\u0430\u0442\u044C \u0442\u0435\u043B\u0435\u0444\u043E\u043D", "Link your phone", "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D", "Telefon verbinden", "Associer le t\xE9l\xE9phone", "Vincular tel\xE9fono", "Po\u0142\u0105cz telefon"], "open": ["\u041E\u0442\u043A\u0440\u044B\u0442\u044C PROMETEI", "Open PROMETEI", "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 PROMETEI", "PROMETEI \xF6ffnen", "Ouvrir PROMETEI", "Abrir PROMETEI", "Otw\xF3rz PROMETEI"], "hero": ["\u0412\u0430\u0448\u0438 \u0447\u0430\u0442\u044B. \u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D.", "Your chats. Bigger screen.", "\u0412\u0430\u0448\u0456 \u0447\u0430\u0442\u0438. \u0412\u0435\u043B\u0438\u043A\u0438\u0439 \u0435\u043A\u0440\u0430\u043D.", "Deine Chats. Gro\xDFer Bildschirm.", "Vos discussions en grand.", "Tus chats en pantalla grande.", "Twoje czaty na du\u017Cym ekranie."], "hint": ["\u041E\u0434\u043D\u0430 \u0441\u0435\u0442\u044C Wi-Fi \xB7 Android LAB 178. \u0421\u043A\u0430\u043D\u0438\u0440\u0443\u0439\u0442\u0435 \u043A\u0430\u043C\u0435\u0440\u043E\u0439 Google \u0438\u043B\u0438 \u0432 \u041F\u0440\u043E\u0444\u0438\u043B\u0435 \u2192 PROMETEI Web.", "Same Wi-Fi \xB7 Android LAB 178. Scan with Google Camera or Profile \u2192 PROMETEI Web.", "\u0421\u043F\u0456\u043B\u044C\u043D\u0430 \u043C\u0435\u0440\u0435\u0436\u0430 Wi-Fi \xB7 Android LAB 178. \u041A\u0430\u043C\u0435\u0440\u0430 Google \u0430\u0431\u043E \u041F\u0440\u043E\u0444\u0456\u043B\u044C \u2192 PROMETEI Web.", "Gleiches WLAN \xB7 Android LAB 178. Mit Google Kamera oder Profil \u2192 PROMETEI Web scannen.", "M\xEAme Wi-Fi \xB7 Android LAB 178. Scannez via Appareil photo Google ou Profil \u2192 PROMETEI Web.", "Misma Wi-Fi \xB7 Android LAB 178. Escanea con C\xE1mara de Google o Perfil \u2192 PROMETEI Web.", "Ta sama sie\u0107 Wi-Fi \xB7 Android LAB 178. Skanuj Aparatem Google lub Profil \u2192 PROMETEI Web."], "newqr": ["\u041D\u043E\u0432\u044B\u0439 QR", "New QR", "\u041D\u043E\u0432\u0438\u0439 QR", "Neuer QR", "Nouveau QR", "Nuevo QR", "Nowy QR"], "preview": ["\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0435\u043C\u043E", "Try demo", "\u041F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0438 \u0434\u0435\u043C\u043E", "Demo ansehen", "Voir la d\xE9mo", "Ver demo", "Zobacz demo"], "manual": ["\u0412\u0432\u0435\u0441\u0442\u0438 \u043A\u043E\u0434 \u0432\u0440\u0443\u0447\u043D\u0443\u044E", "Enter code manually", "\u0412\u0432\u0435\u0441\u0442\u0438 \u043A\u043E\u0434 \u0432\u0440\u0443\u0447\u043D\u0443", "Code eingeben", "Saisir le code", "Introducir c\xF3digo", "Wpisz kod r\u0119cznie"], "ready": ["\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0430\u0439\u0434\u0435\u043D. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435.", "Phone found. Allow local access.", "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E. \u0414\u043E\u0437\u0432\u043E\u043B\u044C\u0442\u0435 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u0438\u0439 \u0434\u043E\u0441\u0442\u0443\u043F.", "Telefon gefunden. Lokalen Zugriff erlauben.", "T\xE9l\xE9phone d\xE9tect\xE9. Autorisez l\u2019acc\xE8s local.", "Tel\xE9fono detectado. Permite el acceso local.", "Znaleziono telefon. Zezw\xF3l na dost\u0119p lokalny."], "confirm": ["\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Confirm on your phone", "\u041F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u044C\u0442\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Am Telefon best\xE4tigen", "Confirmez sur le t\xE9l\xE9phone", "Confirma en el tel\xE9fono", "Potwierd\u017A na telefonie"], "exit": ["\u0412\u044B\u0439\u0442\u0438", "Log out", "\u0412\u0438\u0439\u0442\u0438", "Abmelden", "D\xE9connexion", "Salir", "Wyloguj"], "logout": ["\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0432\u0435\u0431-\u0441\u0435\u0430\u043D\u0441 \u0438 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438?", "End web session and clear drafts in this tab?", "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0438 \u0432\u0435\u0431\u0441\u0435\u0430\u043D\u0441 \u0456 \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u0447\u0435\u0440\u043D\u0435\u0442\u043A\u0438 \u0432\u043A\u043B\u0430\u0434\u043A\u0438?", "Websitzung beenden und Entw\xFCrfe in diesem Tab l\xF6schen?", "Terminer la session et effacer les brouillons de cet onglet ?", "\xBFCerrar la sesi\xF3n y borrar los borradores de esta pesta\xF1a?", "Zako\u0144czy\u0107 sesj\u0119 i usun\u0105\u0107 szkice w tej karcie?"], "notice": ["\u0422\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0441\u0432\u043E\u0435\u0433\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430. \u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u043A\u043E\u0434 \u0441 \u044D\u043A\u0440\u0430\u043D\u043E\u043C \u043D\u043E\u0443\u0442\u0431\u0443\u043A\u0430. \u0415\u0441\u043B\u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u043B\u043E\u0441\u044C, \u0441\u043A\u0430\u043D\u0438\u0440\u0443\u0439\u0442\u0435 \u0438\u0437 \u041F\u0440\u043E\u0444\u0438\u043B\u044F \u2192 PROMETEI Web \u0432 LAB 178.", "Only link your computer. Check the code on your laptop. If the app does not open, scan from Profile \u2192 PROMETEI Web in LAB 178.", "\u041B\u0438\u0448\u0435 \u0432\u043B\u0430\u0441\u043D\u0438\u0439 \u043A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440. \u0417\u0432\u0456\u0440\u0442\u0435 \u043A\u043E\u0434 \u043D\u0430 \u043D\u043E\u0443\u0442\u0431\u0443\u0446\u0456. \u042F\u043A\u0449\u043E \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043E\u043A \u043D\u0435 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0441\u044F, \u0441\u043A\u0430\u043D\u0443\u0439\u0442\u0435 \u0437 \u041F\u0440\u043E\u0444\u0456\u043B\u044E \u2192 PROMETEI Web \u0443 LAB 178.", "Nur eigenen PC koppeln. Code vergleichen. Falls die App nicht startet, in LAB 178 unter Profil \u2192 PROMETEI Web scannen.", "Uniquement votre PC. Comparez les codes. Si l\u2019appli ne s\u2019ouvre pas, scannez via Profil \u2192 PROMETEI Web dans LAB 178.", "Solo tu PC. Compara los c\xF3digos. Si no se abre la app, escanea desde Perfil \u2192 PROMETEI Web en LAB 178.", "Tylko w\u0142asny komputer. Por\xF3wnaj kody. Je\u015Bli aplikacja si\u0119 nie otwiera, skanuj w LAB 178 z Profil \u2192 PROMETEI Web."], "secret": ["\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u044B\u0439 QR \xB7 \u043D\u0435 \u0434\u0435\u043B\u0438\u0442\u0435\u0441\u044C \u0438\u043C", "Private one-time QR \xB7 do not share", "\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0438\u0439 QR \xB7 \u043D\u0435 \u043F\u043E\u0448\u0438\u0440\u044E\u0439\u0442\u0435", "Einmal-QR \xB7 nicht teilen", "QR \xE0 usage unique \xB7 gardez-le secret", "QR de un solo uso \xB7 no compartir", "Jednorazowy QR \xB7 nie udost\u0119pniaj"], "lost": ["\u0421\u0435\u0430\u043D\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D", "Session ended", "\u0421\u0435\u0430\u043D\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E", "Sitzung beendet", "Session termin\xE9e", "Sesi\xF3n finalizada", "Sesja zako\u0144czona"], "live": ["LIVE \u0430\u043A\u0442\u0438\u0432\u0435\u043D. \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435.", "LIVE is active. Stop it on your phone.", "LIVE \u0430\u043A\u0442\u0438\u0432\u043D\u0438\u0439. \u0417\u0443\u043F\u0438\u043D\u0456\u0442\u044C \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456.", "LIVE aktiv. Am Telefon beenden.", "LIVE actif. Arr\xEAt sur le t\xE9l\xE9phone.", "LIVE activo. Det\xE9n en el tel\xE9fono.", "LIVE aktywny. Zatrzymaj na telefonie."], "ask": ["\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0418\u0418 \u0447\u0435\u0440\u0435\u0437 LIVE? \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u044B \u0440\u0430\u0441\u0445\u043E\u0434\u044B.", "Send this to AI via LIVE? Charges may apply.", "\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u0438 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u0428\u0406 \u0447\u0435\u0440\u0435\u0437 LIVE? \u041C\u043E\u0436\u043B\u0438\u0432\u0430 \u043E\u043F\u043B\u0430\u0442\u0430.", "\xDCber LIVE an KI senden? Kosten m\xF6glich.", "Envoyer \xE0 l\u2019IA via LIVE ? Frais possibles.", "\xBFEnviar a la IA por LIVE? Posibles cargos.", "Wys\u0142a\u0107 do AI przez LIVE? Mo\u017Cliwe op\u0142aty."], "\u0427\u0430\u0442\u044B": ["\u0427\u0430\u0442\u044B", "Chats", "\u0427\u0430\u0442\u0438", "Chats", "Discussions", "Chats", "Czaty"], "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435": ["\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", "Saved", "\u041E\u0431\u0440\u0430\u043D\u0435", "Gespeichert", "Favoris", "Guardados", "Zapisane"], "\u0420\u0430\u0434\u0430\u0440 \xB7 \u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F": ["\u0420\u0430\u0434\u0430\u0440 \xB7 \u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F", "Radar \xB7 Listings", "\u0420\u0430\u0434\u0430\u0440 \xB7 \u041E\u0433\u043E\u043B\u043E\u0448\u0435\u043D\u043D\u044F", "Radar \xB7 Anzeigen", "Radar \xB7 Annonces", "Radar \xB7 Anuncios", "Radar \xB7 Og\u0142oszenia"], "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B Android": ["\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B Android", "Android tools", "\u0406\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0438 Android", "Android-Werkzeuge", "Outils Android", "Herramientas Android", "Narz\u0119dzia Android"], "\u041E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0438": ["\u041E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0438", "Connection", "\u0417\u2019\u0454\u0434\u043D\u0430\u043D\u043D\u044F", "Verbindung", "Connexion", "Conexi\xF3n", "Po\u0142\u0105czenie"], "\u041F\u043E\u0438\u0441\u043A \u0434\u0438\u0430\u043B\u043E\u0433\u0430": ["\u041F\u043E\u0438\u0441\u043A \u0434\u0438\u0430\u043B\u043E\u0433\u0430", "Search chats", "\u041F\u043E\u0448\u0443\u043A \u0447\u0430\u0442\u0443", "Chats suchen", "Rechercher un chat", "Buscar chat", "Szukaj czatu"], "\u0412\u0441\u0435": ["\u0412\u0441\u0435", "All", "\u0423\u0441\u0456", "Alle", "Tous", "Todos", "Wszystkie"], "\u041D\u043E\u0432\u044B\u0435": ["\u041D\u043E\u0432\u044B\u0435", "New", "\u041D\u043E\u0432\u0456", "Neu", "Nouveaux", "Nuevos", "Nowe"], "\u0413\u0440\u0443\u043F\u043F\u044B": ["\u0413\u0440\u0443\u043F\u043F\u044B", "Groups", "\u0413\u0440\u0443\u043F\u0438", "Gruppen", "Groupes", "Grupos", "Grupy"], "\u041A\u0430\u043D\u0430\u043B\u044B": ["\u041A\u0430\u043D\u0430\u043B\u044B", "Channels", "\u041A\u0430\u043D\u0430\u043B\u0438", "Kan\xE4le", "Cha\xEEnes", "Canales", "Kana\u0142y"], "\u041A \u0441\u043F\u0438\u0441\u043A\u0443": ["\u041A \u0441\u043F\u0438\u0441\u043A\u0443", "Back", "\u041D\u0430\u0437\u0430\u0434", "Zur\xFCck", "Retour", "Volver", "Wstecz"], "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u043D\u0430 \u0432\u0440\u0435\u043C\u044F \u0441\u0435\u0430\u043D\u0441\u0430": ["\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u043D\u0430 \u0432\u0440\u0435\u043C\u044F \u0441\u0435\u0430\u043D\u0441\u0430", "Pin for session", "\u0417\u0430\u043A\u0440\u0456\u043F\u0438\u0442\u0438 \u043D\u0430 \u0447\u0430\u0441 \u0441\u0435\u0430\u043D\u0441\u0443", "F\xFCr Sitzung anheften", "\xC9pingler pour la session", "Fijar durante la sesi\xF3n", "Przypnij na czas sesji"], "\u041D\u0430\u0439\u0442\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435": ["\u041D\u0430\u0439\u0442\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435", "Find message", "\u0417\u043D\u0430\u0439\u0442\u0438 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F", "Nachricht suchen", "Rechercher un message", "Buscar mensaje", "Znajd\u017A wiadomo\u015B\u0107"], "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0418\u0418 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0418\u0418 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Open AI on phone", "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0428\u0406 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "KI am Handy \xF6ffnen", "Ouvrir l\u2019IA sur le t\xE9l\xE9phone", "Abrir IA en el tel\xE9fono", "Otw\xF3rz AI na telefonie"], "\u2726 \u0418\u0418": ["\u2726 \u0418\u0418", "\u2726 AI", "\u2726 \u0428\u0406", "\u2726 KI", "\u2726 IA", "\u2726 IA", "\u2726 AI"], "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0442 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0442 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Open chat on phone", "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0447\u0430\u0442 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Chat am Handy \xF6ffnen", "Ouvrir le chat sur mobile", "Abrir chat en el m\xF3vil", "Otw\xF3rz czat na telefonie"], "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u043C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C": ["\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u043C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C", "Search loaded messages", "\u041F\u043E\u0448\u0443\u043A \u0441\u0435\u0440\u0435\u0434 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u0438\u0445 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u044C", "Geladene Nachrichten durchsuchen", "Chercher dans les messages charg\xE9s", "Buscar en mensajes cargados", "Szukaj w za\u0142adowanych wiadomo\u015Bciach"], "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u2026": ["\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u2026", "Message\u2026", "\u041F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F\u2026", "Nachricht\u2026", "Message\u2026", "Mensaje\u2026", "Wiadomo\u015B\u0107\u2026"], "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435": ["\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435", "Message", "\u041F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F", "Nachricht", "Message", "Mensaje", "Wiadomo\u015B\u0107"], "\u042D\u043C\u043E\u0434\u0437\u0438": ["\u042D\u043C\u043E\u0434\u0437\u0438", "Emoji", "\u0415\u043C\u043E\u0434\u0437\u0456", "Emoji", "\xC9mojis", "Emojis", "Emoji"], "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C": ["\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C", "Send", "\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438", "Senden", "Envoyer", "Enviar", "Wy\u015Blij"], "\u041F\u043E\u043D\u044F\u0442\u043D\u043E": ["\u041F\u043E\u043D\u044F\u0442\u043D\u043E", "OK", "\u0417\u0440\u043E\u0437\u0443\u043C\u0456\u043B\u043E", "OK", "Compris", "Entendido", "Rozumiem"], "\u041B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442": ["\u041B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442", "Private", "\u041E\u0441\u043E\u0431\u0438\u0441\u0442\u0438\u0439 \u0447\u0430\u0442", "Privat", "Priv\xE9", "Privado", "Prywatny"], "\u0413\u0440\u0443\u043F\u043F\u0430": ["\u0413\u0440\u0443\u043F\u043F\u0430", "Group", "\u0413\u0440\u0443\u043F\u0430", "Gruppe", "Groupe", "Grupo", "Grupa"], "\u0421\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E": ["\u0421\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E", "Community", "\u0421\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0430", "Community", "Communaut\xE9", "Comunidad", "Spo\u0142eczno\u015B\u0107"], "\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438": ["\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438", "Personal notes", "\u041E\u0441\u043E\u0431\u0438\u0441\u0442\u0456 \u043D\u043E\u0442\u0430\u0442\u043A\u0438", "Notizen", "Notes personnelles", "Notas personales", "Notatki"], "\u0427\u0430\u0442": ["\u0427\u0430\u0442", "Chat", "\u0427\u0430\u0442", "Chat", "Discussion", "Chat", "Czat"], "\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A": ["\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "Draft", "\u0427\u0435\u0440\u043D\u0435\u0442\u043A\u0430", "Entwurf", "Brouillon", "Borrador", "Szkic"], "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u0438\u0430\u043B\u043E\u0433\u043E\u0432.": ["\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u0438\u0430\u043B\u043E\u0433\u043E\u0432.", "No chats yet", "\u0427\u0430\u0442\u0456\u0432 \u0449\u0435 \u043D\u0435\u043C\u0430\u0454", "Noch keine Chats", "Aucun chat", "A\xFAn no hay chats", "Brak czat\xF3w"], "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440": ["\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440", "Local preview", "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u0438\u0439 \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434", "Lokale Vorschau", "Aper\xE7u local", "Vista local", "Podgl\u0105d lokalny"], "\u0421\u0432\u044F\u0437\u0430\u043D\u043E \u0441 Android": ["\u0421\u0432\u044F\u0437\u0430\u043D\u043E \u0441 Android", "Linked to Android", "\u0417\u2019\u0454\u0434\u043D\u0430\u043D\u043E \u0437 Android", "Mit Android verbunden", "Li\xE9 \xE0 Android", "Conectado a Android", "Po\u0142\u0105czono z Androidem"], "\u0414\u0415\u041C\u041E": ["\u0414\u0415\u041C\u041E", "DEMO", "\u0414\u0415\u041C\u041E", "DEMO", "D\xC9MO", "DEMO", "DEMO"], "\u0418\u0418 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u0418\u0418 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "AI on phone", "\u0428\u0406 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "KI am Handy", "IA mobile", "IA en el m\xF3vil", "AI na telefonie"], "\u0432\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0418\u0418": ["\u0432\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0418\u0418", "sent to AI", "\u0437\u0430\u043F\u0438\u0442\u0438 \u043E\u0442\u0440\u0438\u043C\u0430\u0454 \u0428\u0406", "Fragen an KI", "questions \xE0 l\u2019IA", "preguntas a la IA", "pytania do AI"], "\u0430\u0432\u0442\u043E\u043E\u0442\u0432\u0435\u0442\u044B \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u0430\u0432\u0442\u043E\u043E\u0442\u0432\u0435\u0442\u044B \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "phone auto-replies", "\u0430\u0432\u0442\u043E\u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0456 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Autoantwort am Handy", "r\xE9ponses auto sur mobile", "respuestas autom\xE1ticas del m\xF3vil", "autoodpowiedzi telefonu"], " \xB7 \u0447\u0435\u0440\u0435\u0437 Android": [" \xB7 \u0447\u0435\u0440\u0435\u0437 Android", " \xB7 via Android", " \xB7 \u0447\u0435\u0440\u0435\u0437 Android", " \xB7 \xFCber Android", " \xB7 via Android", " \xB7 v\xEDa Android", " \xB7 przez Android"], "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0434\u0438\u0430\u043B\u043E\u0433 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0430\u0442 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430.": ["\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0434\u0438\u0430\u043B\u043E\u0433 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0430\u0442 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430.", "Select a chat or open it on your phone.", "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u0447\u0430\u0442 \u0430\u0431\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0439\u0442\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456.", "Chat w\xE4hlen oder am Handy \xF6ffnen.", "S\xE9lectionnez un chat ou ouvrez-le sur mobile.", "Elige un chat o \xE1brelo en el m\xF3vil.", "Wybierz czat lub otw\xF3rz na telefonie."], "\u041F\u0440\u0438\u043C\u0435\u0440 \xB7 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435": ["\u041F\u0440\u0438\u043C\u0435\u0440 \xB7 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435", "Demo \xB7 messages stay in this tab", "\u0414\u0435\u043C\u043E \xB7 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043B\u0438\u0448\u0435 \u0432 \u0446\u0456\u0439 \u0432\u043A\u043B\u0430\u0434\u0446\u0456", "Demo \xB7 nur in diesem Tab", "D\xE9mo \xB7 messages dans cet onglet", "Demo \xB7 mensajes en esta pesta\xF1a", "Demo \xB7 wiadomo\u015Bci tylko w tej karcie"], "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u0438\u0435": ["\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u0438\u0435", "Show older", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456", "\xC4ltere anzeigen", "Voir plus anciens", "Ver anteriores", "Poka\u017C starsze"], "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u043C": ["\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u043C", "Message actions", "\u0414\u0456\u0457 \u0437 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F\u043C", "Nachrichtenaktionen", "Actions", "Acciones", "Akcje wiadomo\u015Bci"], "\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u2197": ["\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u2197", "Translate \u2197", "\u041F\u0435\u0440\u0435\u043A\u043B\u0430\u0434 \u2197", "\xDCbersetzen \u2197", "Traduire \u2197", "Traducir \u2197", "T\u0142umacz \u2197"], "\u041E\u0442\u0432\u0435\u0442 \u0418\u0418 \u2197": ["\u041E\u0442\u0432\u0435\u0442 \u0418\u0418 \u2197", "AI reply \u2197", "\u0412\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u044C \u0428\u0406 \u2197", "KI-Antwort \u2197", "R\xE9ponse IA \u2197", "Respuesta IA \u2197", "Odpowied\u017A AI \u2197"], "\u041F\u0440\u0430\u0432\u043A\u0430 \u2197": ["\u041F\u0440\u0430\u0432\u043A\u0430 \u2197", "Edit \u2197", "\u0420\u0435\u0434\u0430\u0433\u0443\u0432\u0430\u0442\u0438 \u2197", "Bearbeiten \u2197", "Modifier \u2197", "Editar \u2197", "Edytuj \u2197"], "\u0426\u0438\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C": ["\u0426\u0438\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "Quote", "\u0426\u0438\u0442\u0443\u0432\u0430\u0442\u0438", "Zitieren", "Citer", "Citar", "Cytuj"], "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C": ["\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "Copy", "\u041A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438", "Kopieren", "Copier", "Copiar", "Kopiuj"], "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E": ["\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E", "Copied", "\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E", "Kopiert", "Copi\xE9", "Copiado", "Skopiowano"], "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0434\u043B\u044F \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F": ["\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0434\u043B\u044F \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F", "Select text to copy", "\u0412\u0438\u0434\u0456\u043B\u0456\u0442\u044C \u0442\u0435\u043A\u0441\u0442", "Text markieren", "S\xE9lectionnez le texte", "Selecciona texto", "Zaznacz tekst"], "\u0412 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A": ["\u0412 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "To draft", "\u0423 \u0447\u0435\u0440\u043D\u0435\u0442\u043A\u0443", "Zum Entwurf", "Au brouillon", "A borrador", "Do szkicu"], "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439 \u043D\u0435\u0442": ["\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439 \u043D\u0435\u0442", "No matches", "\u0417\u0431\u0456\u0433\u0456\u0432 \u043D\u0435\u043C\u0430\u0454", "Keine Treffer", "Aucun r\xE9sultat", "Sin resultados", "Brak wynik\xF3w"], "\u041D\u0435\u0442 \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439": ["\u041D\u0435\u0442 \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439", "No text messages", "\u041D\u0435\u043C\u0430\u0454 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u0438\u0445 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u044C", "Keine Textnachrichten", "Aucun message texte", "Sin mensajes de texto", "Brak wiadomo\u015Bci tekstowych"], "\u0427\u0430\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D": ["\u0427\u0430\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D", "Chat unavailable", "\u0427\u0430\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439", "Chat nicht verf\xFCgbar", "Chat indisponible", "Chat no disponible", "Czat niedost\u0119pny"], "\u0414\u043E 3500 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432": ["\u0414\u043E 3500 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432", "3500 characters max", "\u0414\u043E 3500 \u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432", "Max. 3500 Zeichen", "3500 caract\xE8res max.", "M\xE1ximo 3500 caracteres", "Do 3500 znak\xF3w"], "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442": ["\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442", "Write something first", "\u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u0432\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0435\u043A\u0441\u0442", "Zuerst Text eingeben", "\xC9crivez d\u2019abord", "Escribe primero", "Najpierw wpisz tekst"], "\u0416": ["\u0416", "B", "\u0416", "F", "G", "N", "B"], "\u041A": ["\u041A", "I", "\u041A", "K", "I", "C", "I"], "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A": ["\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A", "Heading", "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A", "Titel", "Titre", "T\xEDtulo", "Nag\u0142\xF3wek"], "\u041C\u0430\u0440\u043A\u0435\u0440": ["\u041C\u0430\u0440\u043A\u0435\u0440", "Highlight", "\u041C\u0430\u0440\u043A\u0435\u0440", "Markieren", "Surligner", "Resaltar", "Zakre\u015Bl"], "\u0421\u043A\u0440\u044B\u0442\u044C": ["\u0421\u043A\u0440\u044B\u0442\u044C", "Hide", "\u041F\u0440\u0438\u0445\u043E\u0432\u0430\u0442\u0438", "Verbergen", "Masquer", "Ocultar", "Ukryj"], "\u0426\u0432\u0435\u0442 ": ["\u0426\u0432\u0435\u0442 ", "Color ", "\u041A\u043E\u043B\u0456\u0440 ", "Farbe ", "Couleur ", "Color ", "Kolor "], "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0447\u0430\u0442 \u043D\u0430 Android.": ["\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0447\u0430\u0442 \u043D\u0430 Android.", "Unconfirmed. Check the chat on Android.", "\u041D\u0435 \u043F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0435\u043D\u043E. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0447\u0430\u0442 \u043D\u0430 Android.", "Nicht best\xE4tigt. Android-Chat pr\xFCfen.", "Envoi non confirm\xE9. V\xE9rifiez sur Android.", "Sin confirmar. Comprueba el chat en Android.", "Brak potwierdzenia. Sprawd\u017A czat na Androidzie."], "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 Android": ["\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 Android", "Link Android first", "\u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0456\u0442\u044C Android", "Erst Android verbinden", "Associez Android", "Vincula Android", "Po\u0142\u0105cz Androida"], "\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Opened on phone", "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u043E \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Am Handy ge\xF6ffnet", "Ouvert sur mobile", "Abierto en el m\xF3vil", "Otwarto na telefonie"], "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Open Saved on phone", "\u0412\u0456\u0434\u043A\u0440\u0438\u0439\u0442\u0435 \u041E\u0431\u0440\u0430\u043D\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Gespeichertes am Handy \xF6ffnen", "Ouvrez Favoris sur mobile", "Abre Guardados en el m\xF3vil", "Otw\xF3rz Zapisane na telefonie"], "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430": ["\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430", "Devices", "\u041F\u0440\u0438\u0441\u0442\u0440\u043E\u0457", "Ger\xE4te", "Appareils", "Dispositivos", "Urz\u0105dzenia"], "\u0414\u0435\u043C\u043E-\u043F\u0440\u043E\u0444\u0438\u043B\u044C": ["\u0414\u0435\u043C\u043E-\u043F\u0440\u043E\u0444\u0438\u043B\u044C", "Demo profile", "\u0414\u0435\u043C\u043E\u043F\u0440\u043E\u0444\u0456\u043B\u044C", "Demoprofil", "Profil d\xE9mo", "Perfil demo", "Profil demo"], "\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 Android": ["\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 Android", "Connect Android first", "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0456\u0442\u044C Android", "Android verbinden", "Connectez Android", "Conecta Android", "Po\u0142\u0105cz Androida"], "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Continue on phone", "\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0442\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Weiter am Handy", "Continuez sur mobile", "Contin\xFAa en el m\xF3vil", "Kontynuuj na telefonie"], "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0447\u0430\u0442\u0430": ["\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0447\u0430\u0442\u0430", "Unavailable in this chat", "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u0446\u044C\u043E\u043C\u0443 \u0447\u0430\u0442\u0456", "Hier nicht verf\xFCgbar", "Indisponible ici", "No disponible aqu\xED", "Tutaj niedost\u0119pne"], "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "Continue on phone", "\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "Weiter am Handy", "Continuer sur mobile", "Continuar en el m\xF3vil", "Kontynuuj na telefonie"], "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B. \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 Android.": ["\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B. \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 Android.", "Select a tool. Confirm actions on Android.", "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u0440\u043E\u0437\u0434\u0456\u043B. \u041F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0443\u0439\u0442\u0435 \u043D\u0430 Android.", "Funktion w\xE4hlen. Auf Android best\xE4tigen.", "Choisissez un outil. Confirmez sur Android.", "Elige una opci\xF3n. Confirma en Android.", "Wybierz narz\u0119dzie. Potwierd\u017A na Androidzie."], "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B": ["\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", "Contacts", "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u0438", "Kontakte", "Contacts", "Contactos", "Kontakty"], "\u0410\u0440\u0435\u043D\u0430": ["\u0410\u0440\u0435\u043D\u0430", "Arena", "\u0410\u0440\u0435\u043D\u0430", "Arena", "Ar\xE8ne", "Arena", "Arena"], "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0447\u0430\u0442\u043E\u043C": ["\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0447\u0430\u0442\u043E\u043C", "Manage chat", "\u041A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0447\u0430\u0442\u043E\u043C", "Chat verwalten", "G\xE9rer le chat", "Gestionar chat", "Zarz\u0105dzaj czatem"], "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434": ["\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434", "E.g. bicycle", "\u041D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434, \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434", "Z. B. Fahrrad", "Ex. v\xE9lo", "P. ej., bicicleta", "Np. rower"], "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\u043C \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C.": ["\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\u043C \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C.", "Link phone to search listings.", "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0456\u0442\u044C \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0434\u043B\u044F \u043F\u043E\u0448\u0443\u043A\u0443.", "Handy f\xFCr Suche verbinden.", "Connectez votre mobile pour chercher.", "Vincula el m\xF3vil para buscar.", "Po\u0142\u0105cz telefon, aby wyszuka\u0107."], "\u0418\u0449\u0435\u043C\u2026": ["\u0418\u0449\u0435\u043C\u2026", "Searching\u2026", "\u0428\u0443\u043A\u0430\u0454\u043C\u043E\u2026", "Suche\u2026", "Recherche\u2026", "Buscando\u2026", "Szukam\u2026"], "\u041F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u043D\u0435\u0442.": ["\u041F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u043D\u0435\u0442.", "No listings found", "\u041E\u0433\u043E\u043B\u043E\u0448\u0435\u043D\u044C \u043D\u0435\u043C\u0430\u0454", "Keine Anzeigen", "Aucune annonce", "No hay anuncios", "Brak og\u0142osze\u0144"], "\u041D\u0430\u0439\u0442\u0438": ["\u041D\u0430\u0439\u0442\u0438", "Search", "\u0417\u043D\u0430\u0439\u0442\u0438", "Suchen", "Rechercher", "Buscar", "Szukaj"], "\u2726 Radar AI \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435": ["\u2726 Radar AI \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "\u2726 Radar AI on phone", "\u2726 Radar AI \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456", "\u2726 Radar AI am Handy", "\u2726 Radar AI sur mobile", "\u2726 Radar AI en el m\xF3vil", "\u2726 Radar AI na telefonie"] };
  var codes = ["ru", "en", "uk", "de", "fr", "es", "pl"];
  var lang = new URLSearchParams(location.search).get("lang") || navigator.language.slice(0, 2);
  if (!codes.includes(lang)) lang = "en";
  var tr = (k) => dict[k]?.[codes.indexOf(lang)] || k;
  function translate() {
    document.documentElement.lang = lang;
    const select2 = document.querySelector("#lang");
    codes.forEach((c) => select2.add(new Option(c === "uk" ? "UA" : c.toUpperCase(), c, false, c === lang)));
    select2.onchange = () => {
      location.replace(location.pathname + "?lang=" + select2.value + location.hash);
    };
    for (const el of document.querySelectorAll("*")) {
      for (const a of ["title", "placeholder", "aria-label"]) if (el.hasAttribute(a)) el.setAttribute(a, tr(el.getAttribute(a)));
      if (el.dataset.t) el.textContent = tr(el.dataset.t);
      else for (const n of el.childNodes) if (n.nodeType === 3 && Object.hasOwn(dict, n.data)) n.data = tr(n.data);
    }
  }
  for (const line of `match|\u0421\u0432\u0435\u0440\u044C\u0442\u0435 \u043A\u043E\u0434\u044B. \u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u0441\u043C\u043E\u0436\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0434\u0430\u0436\u0435 \u043F\u0440\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043D\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435. \u0412\u044B\u0445\u043E\u0434 \u2014 \u0432 \u041F\u0440\u043E\u0444\u0438\u043B\u0435 \u2192 PROMETEI Web \u0438\u043B\u0438 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.|Compare codes. The computer can read and send messages even when the screen is off. Sign out in Profile \u2192 PROMETEI Web or in your browser.|\u0417\u0432\u0456\u0440\u0442\u0435 \u043A\u043E\u0434\u0438. \u041A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440 \u0437\u043C\u043E\u0436\u0435 \u0447\u0438\u0442\u0430\u0442\u0438 \u0439 \u043D\u0430\u0434\u0441\u0438\u043B\u0430\u0442\u0438 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043D\u0430\u0432\u0456\u0442\u044C \u0456\u0437 \u0432\u0438\u043C\u043A\u043D\u0435\u043D\u0438\u043C \u0435\u043A\u0440\u0430\u043D\u043E\u043C. \u0412\u0438\u0445\u0456\u0434 \u2014 \u041F\u0440\u043E\u0444\u0456\u043B\u044C \u2192 PROMETEI Web \u0430\u0431\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440.|Codes vergleichen. Der PC kann bei ausgeschaltetem Bildschirm lesen und senden. Abmelden unter Profil \u2192 PROMETEI Web oder im Browser.|Comparez les codes. Le PC pourra lire et envoyer des messages m\xEAme \xE9cran \xE9teint. D\xE9connexion dans Profil \u2192 PROMETEI Web ou le navigateur.|Compara los c\xF3digos. El PC podr\xE1 leer y enviar mensajes incluso con la pantalla apagada. Sal en Perfil \u2192 PROMETEI Web o en el navegador.|Por\xF3wnaj kody. Komputer mo\u017Ce czyta\u0107 i wysy\u0142a\u0107 wiadomo\u015Bci nawet przy wy\u0142\u0105czonym ekranie. Wyloguj w Profil \u2192 PROMETEI Web lub w przegl\u0105darce.
disconnect|\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0441\u0435\u0430\u043D\u0441 \u043D\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435|Disconnect computer|\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0438 \u0441\u0435\u0430\u043D\u0441 \u043D\u0430 \u043A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440\u0456|Computer trennen|D\xE9connecter l\u2019ordinateur|Desconectar ordenador|Od\u0142\u0105cz komputer
linked|\u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D|Computer linked|\u041A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440 \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E|Computer verbunden|Ordinateur connect\xE9|Ordenador conectado|Komputer po\u0142\u0105czony
appearance|\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435|Appearance|\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u043D\u044F|Darstellung|Apparence|Apariencia|Wygl\u0105d
follow|\u041A\u0430\u043A \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435|Match phone|\u042F\u043A \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456|Wie auf dem Handy|Comme sur le t\xE9l\xE9phone|Igual que el m\xF3vil|Jak na telefonie
size|\u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430|Text size|\u0420\u043E\u0437\u043C\u0456\u0440 \u0442\u0435\u043A\u0441\u0442\u0443|Textgr\xF6\xDFe|Taille du texte|Tama\xF1o de texto|Rozmiar tekstu
reconnect|\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u043C \u0441\u0432\u044F\u0437\u044C \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C\u2026|Reconnecting to phone\u2026|\u0412\u0456\u0434\u043D\u043E\u0432\u043B\u044E\u0454\u043C\u043E \u0437\u0432\u2019\u044F\u0437\u043E\u043A\u2026|Telefon wird verbunden\u2026|Reconnexion au t\xE9l\xE9phone\u2026|Reconectando al m\xF3vil\u2026|Ponowne \u0142\u0105czenie\u2026
again|\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C|Retry|\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0438|Erneut versuchen|R\xE9essayer|Reintentar|Pon\xF3w
unknown|\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0447\u0430\u0442 \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u043C.|Delivery unconfirmed. Check the chat before retrying.|\u041D\u0430\u0434\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0435 \u043F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0435\u043D\u043E. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0447\u0430\u0442 \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u043C.|Versand unbest\xE4tigt. Vor erneutem Senden Chat pr\xFCfen.|Envoi non confirm\xE9. V\xE9rifiez la discussion avant de r\xE9essayer.|Env\xEDo sin confirmar. Revisa el chat antes de repetir.|Wysy\u0142ka niepotwierdzona. Sprawd\u017A czat przed ponowieniem.
localexit|\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438. \u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0441\u0435\u0430\u043D\u0441 \u0442\u0430\u043A\u0436\u0435 \u0432 \u043F\u0440\u043E\u0444\u0438\u043B\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430.|Offline. Also end the session in your phone profile.|\u041D\u0435\u043C\u0430\u0454 \u0437\u0432\u2019\u044F\u0437\u043A\u0443. \u0417\u0430\u0432\u0435\u0440\u0448\u0456\u0442\u044C \u0441\u0435\u0430\u043D\u0441 \u0456 \u0432 \u043F\u0440\u043E\u0444\u0456\u043B\u0456 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430.|Offline. Auch im Handyprofil abmelden.|Hors ligne. Fermez aussi la session sur le t\xE9l\xE9phone.|Sin conexi\xF3n. Cierra tambi\xE9n la sesi\xF3n desde el m\xF3vil.|Brak po\u0142\u0105czenia. Zako\u0144cz sesj\u0119 tak\u017Ce na telefonie.
profile|\u0427\u0430\u0442\u044B \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F LAB|Chats from the linked LAB profile|\u0427\u0430\u0442\u0438 \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0456\u043B\u044E LAB|Chats des verbundenen LAB-Profils|Discussions du profil LAB associ\xE9|Chats del perfil LAB vinculado|Czaty po\u0142\u0105czonego profilu LAB`.split("\n")) {
    const [k, ...v] = line.split("|");
    dict[k] = v;
  }
  for (const line of `attach|\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0444\u0430\u0439\u043B\u044B|Attach files|\u0414\u043E\u0434\u0430\u0442\u0438 \u0444\u0430\u0439\u043B\u0438|Dateien anh\xE4ngen|Joindre des fichiers|Adjuntar archivos|Do\u0142\u0105cz pliki
save|\u0421\u043A\u0430\u0447\u0430\u0442\u044C|Download|\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438|Herunterladen|T\xE9l\xE9charger|Descargar|Pobierz
view|\u041E\u0442\u043A\u0440\u044B\u0442\u044C|Open|\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438|\xD6ffnen|Ouvrir|Abrir|Otw\xF3rz
accept|\u041F\u0440\u0438\u043D\u044F\u0442\u044C|Accept|\u041F\u0440\u0438\u0439\u043D\u044F\u0442\u0438|Annehmen|Accepter|Aceptar|Odbierz
ring|\u0412\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0437\u0432\u043E\u043D\u043E\u043A|Incoming call|\u0412\u0445\u0456\u0434\u043D\u0438\u0439 \u0434\u0437\u0432\u0456\u043D\u043E\u043A|Eingehender Anruf|Appel entrant|Llamada entrante|Po\u0142\u0105czenie przychodz\u0105ce
voice|\u0410\u0443\u0434\u0438\u043E\u0437\u0432\u043E\u043D\u043E\u043A|Audio call|\u0410\u0443\u0434\u0456\u043E\u0434\u0437\u0432\u0456\u043D\u043E\u043A|Sprachanruf|Appel audio|Llamada de voz|Po\u0142\u0105czenie g\u0142osowe
video|\u0412\u0438\u0434\u0435\u043E\u0437\u0432\u043E\u043D\u043E\u043A|Video call|\u0412\u0456\u0434\u0435\u043E\u0434\u0437\u0432\u0456\u043D\u043E\u043A|Videoanruf|Appel vid\xE9o|Videollamada|Rozmowa wideo
hang|\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C|Hang up|\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0438|Auflegen|Raccrocher|Colgar|Zako\u0144cz
mic|\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D|Microphone|\u041C\u0456\u043A\u0440\u043E\u0444\u043E\u043D|Mikrofon|Microphone|Micr\xF3fono|Mikrofon
camera|\u041A\u0430\u043C\u0435\u0440\u0430|Camera|\u041A\u0430\u043C\u0435\u0440\u0430|Kamera|Cam\xE9ra|C\xE1mara|Kamera
dial|\u0412\u044B\u0437\u043E\u0432\u2026|Calling\u2026|\u0412\u0438\u043A\u043B\u0438\u043A\u2026|Anruf\u2026|Appel\u2026|Llamando\u2026|Dzwonienie\u2026
stun|\u0418\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 Google STUN (\u0432\u0438\u0434\u0438\u0442 IP). \u0411\u0435\u0437 \u0433\u0430\u043B\u043E\u0447\u043A\u0438 \u2014 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0435\u0442\u044C.|Internet via Google STUN (sees IP). Leave off for LAN.|\u0406\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 Google STUN (\u0431\u0430\u0447\u0438\u0442\u044C IP). \u0411\u0435\u0437 \u043F\u043E\u0437\u043D\u0430\u0447\u043A\u0438 \u2014 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u0430 \u043C\u0435\u0440\u0435\u0436\u0430.|Internet mit Google STUN (sieht IP). Sonst lokal.|Internet via Google STUN (voit l\u2019IP). Sinon r\xE9seau local.|Internet v\xEDa Google STUN (ve la IP). Sin marcar, red local.|Internet przez Google STUN (widzi IP). Bez zaznaczenia sie\u0107 lokalna.
start|\u041D\u0430\u0447\u0430\u0442\u044C|Start|\u041F\u043E\u0447\u0430\u0442\u0438|Starten|D\xE9marrer|Empezar|Rozpocznij
errorMedia|\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F.|Operation failed. Check connection and permissions.|\u041F\u043E\u043C\u0438\u043B\u043A\u0430. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0437\u2019\u0454\u0434\u043D\u0430\u043D\u043D\u044F \u0442\u0430 \u0434\u043E\u0437\u0432\u043E\u043B\u0438.|Verbindung und Rechte pr\xFCfen.|V\xE9rifiez la connexion et les autorisations.|Comprueba conexi\xF3n y permisos.|Sprawd\u017A po\u0142\u0105czenie i uprawnienia.
limitMedia|\u041D\u0435\u043F\u0443\u0441\u0442\u044B\u0435 \u0444\u0430\u0439\u043B\u044B \u0434\u043E 256 \u041C\u0438\u0411 \u043A\u0430\u0436\u0434\u044B\u0439|Nonempty files up to 256 MiB each|\u041D\u0435\u043F\u043E\u0440\u043E\u0436\u043D\u0456 \u0444\u0430\u0439\u043B\u0438 \u0434\u043E 256 \u041C\u0456\u0411 \u043A\u043E\u0436\u0435\u043D|Nicht leere Dateien bis je 256 MiB|Fichiers non vides de 256 Mio maximum|Archivos no vac\xEDos de hasta 256 MiB|Niepuste pliki do 256 MiB ka\u017Cdy
verifyMedia|\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E|Verified|\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0435\u043D\u043E|Verifiziert|V\xE9rifi\xE9|Verificado|Sprawdzono
queuedMedia|\u041F\u0435\u0440\u0435\u0434\u0430\u043D\u043E \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D|Sent to phone|\u041F\u0435\u0440\u0435\u0434\u0430\u043D\u043E \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D|Ans Handy \xFCbertragen|Transmis au t\xE9l\xE9phone|Enviado al m\xF3vil|Wys\u0142ano na telefon
stoppedMedia|\u0417\u0432\u043E\u043D\u043E\u043A \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D|Call ended|\u0414\u0437\u0432\u0456\u043D\u043E\u043A \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E|Anruf beendet|Appel termin\xE9|Llamada finalizada|Rozmowa zako\u0144czona
privateMedia|\u041B\u0438\u0447\u043D\u044B\u0435 \u0447\u0430\u0442\u044B \xB7 LAB 178|Private chats \xB7 LAB 178|\u041E\u0441\u043E\u0431\u0438\u0441\u0442\u0456 \u0447\u0430\u0442\u0438 \xB7 LAB 178|Private Chats \xB7 LAB 178|Chats priv\xE9s \xB7 LAB 178|Chats privados \xB7 LAB 178|Czaty prywatne \xB7 LAB 178
sendVia|\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442|Send via internet|\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442|\xDCber Internet senden|Envoyer par Internet|Enviar por internet|Wy\u015Blij przez internet
refuse|\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C|Decline|\u0412\u0456\u0434\u0445\u0438\u043B\u0438\u0442\u0438|Ablehnen|Refuser|Rechazar|Odrzu\u0107
retryMedia|\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0443|Retry transfer|\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0443|Erneut senden|R\xE9essayer|Reintentar|Pon\xF3w transfer
inactive|\u041D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E|Incomplete|\u041D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E|Unvollst\xE4ndig|Incomplet|Incompleto|Nie uko\u0144czono`.split("\n")) {
    const [k, ...v] = line.split("|");
    dict[k] = v;
  }
  for (const line of `sounds|\u0417\u0432\u0443\u043A\u0438 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439|Notification sounds|\u0417\u0432\u0443\u043A\u0438 \u0441\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u044C|Benachrichtigungst\xF6ne|Sons des notifications|Sonidos de notificaci\xF3n|D\u017Awi\u0119ki powiadomie\u0144
msg|\u041D\u043E\u0432\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F|New messages|\u041D\u043E\u0432\u0456 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F|Neue Nachrichten|Nouveaux messages|Mensajes nuevos|Nowe wiadomo\u015Bci
testTone|\u041F\u0440\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C|Preview sound|\u041F\u0440\u043E\u0441\u043B\u0443\u0445\u0430\u0442\u0438|Anh\xF6ren|\xC9couter|Escuchar|Ods\u0142uchaj
soundTip|\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439. \u0421\u0438\u0433\u043D\u0430\u043B\u044B \u0432\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043A\u043B\u0438\u043A\u0430 \u0438\u043B\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u044F \u043A\u043B\u0430\u0432\u0438\u0448\u0438.|Keep this tab open. Sounds start after a click or key press.|\u0417\u0430\u043B\u0438\u0448\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E\u044E. \u0417\u0432\u0443\u043A \u043F\u0456\u0441\u043B\u044F \u043A\u043B\u0456\u043A\u0443 \u0430\u0431\u043E \u043D\u0430\u0442\u0438\u0441\u043A\u0430\u043D\u043D\u044F \u043A\u043B\u0430\u0432\u0456\u0448\u0456.|Tab offen lassen. Ton nach Klick oder Tastendruck.|Gardez cet onglet ouvert. Cliquez pour activer le son.|Mant\xE9n esta pesta\xF1a abierta. Haz clic para activar el sonido.|Pozostaw kart\u0119 otwart\u0105. Kliknij, aby w\u0142\u0105czy\u0107 d\u017Awi\u0119k.`.split("\n")) {
    const [k, ...v] = line.split("|");
    dict[k] = v;
  }
  dict.noteTitle = ["\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435", "Record voice message", "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u0438 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0435", "Sprachnachricht aufnehmen", "Enregistrer un vocal", "Grabar mensaje de voz", "Nagraj wiadomo\u015B\u0107 g\u0142osow\u0105"];
  dict.stopNote = ["\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438 \u043F\u0440\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C", "Stop and review", "\u0417\u0443\u043F\u0438\u043D\u0438\u0442\u0438 \u0439 \u043F\u0440\u043E\u0441\u043B\u0443\u0445\u0430\u0442\u0438", "Stoppen und anh\xF6ren", "Arr\xEAter et \xE9couter", "Detener y escuchar", "Zatrzymaj i ods\u0142uchaj"];

  // ui06.mjs
  var styles = ["AURORA", "MINT", "AMBER", "VOID", "RUBY_SILK"];
  var names = ["Aurora Ice", "Mint Cyberpunk", "Amber Fire", "Obsidian Void", "Ruby Silk"];
  var $ = (s) => document.querySelector(s);
  var phone = "AURORA";
  var size = 16;
  var prefs = () => {
    try {
      return JSON.parse(localStorage.getItem("ui5")) || {};
    } catch {
      return {};
    }
  };
  function set() {
    const ui = prefs();
    document.body.dataset.theme = styles.includes(ui.mode) ? ui.mode : phone;
    document.body.style.setProperty("--msg", ([14, 16, 18, 20, 22].includes(ui.size) ? ui.size : size) + "px");
  }
  function paletteSync(d) {
    if (styles.includes(d.theme)) phone = d.theme;
    if ([14, 16, 18, 20, 22].includes(d.size)) size = d.size;
    set();
  }
  function setup() {
    set();
    const panel = $("#appearance");
    $("#styleBtn").onclick = () => {
      const prefs0 = prefs();
      panel.replaceChildren();
      const make = (tag, text) => {
        const el = document.createElement(tag);
        el.textContent = text;
        panel.append(el);
        return el;
      };
      const close = make("button", "\xD7");
      close.onclick = () => panel.close();
      close.className = "exit";
      make("h2", tr("appearance"));
      const save = () => {
        localStorage.setItem("ui5", JSON.stringify(prefs0));
        set();
        mark();
      };
      const opts = [];
      function mark() {
        for (const [el, k, v] of opts) el.setAttribute("aria-pressed", String((prefs0[k] || null) === v));
      }
      function option(k, v, title) {
        const b = make("button", title);
        opts.push([b, k, v]);
        b.onclick = () => {
          prefs0[k] = v;
          save();
        };
        if (k === "mode" && v) b.dataset.theme = v;
      }
      option("mode", null, tr("follow"));
      styles.forEach((v, i) => option("mode", v, names[i]));
      make("h3", tr("size"));
      option("size", null, tr("follow"));
      for (const n of [14, 16, 18, 20, 22]) option("size", n, n);
      make("div", "Aa   \xB7   " + tr("\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u2026")).className = "sample";
      mark();
      panel.showModal();
    };
  }

  // demoLang06.mjs
  for (const r of `local|\u0414\u0435\u043C\u043E \u0431\u0435\u0437 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430|Demo without a phone|\u0414\u0435\u043C\u043E \u0431\u0435\u0437 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430|Demo ohne Handy|D\xE9mo sans t\xE9l\xE9phone|Demo sin tel\xE9fono|Demo bez telefonu
desc|\u0412\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u044B\u0435 \u0447\u0430\u0442\u044B. \u0422\u0435\u043A\u0441\u0442 \u0438\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u043F\u0440\u0438 \u0432\u044B\u0445\u043E\u0434\u0435. \u041D\u0435 \u0432\u0432\u043E\u0434\u0438\u0442\u0435 \u043B\u0438\u0447\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435.|Sample chats clear on exit. Do not enter personal data.|\u0414\u0435\u043C\u043E-\u0447\u0430\u0442\u0438 \u043E\u0447\u0438\u0441\u0442\u044F\u0442\u044C\u0441\u044F \u043F\u0456\u0441\u043B\u044F \u0432\u0438\u0445\u043E\u0434\u0443. \u041D\u0435 \u0432\u0432\u043E\u0434\u044C\u0442\u0435 \u043E\u0441\u043E\u0431\u0438\u0441\u0442\u0456 \u0434\u0430\u043D\u0456.|Beispielchats werden beim Abmelden gel\xF6scht. Keine privaten Daten eingeben.|Discussions fictives effac\xE9es \xE0 la sortie. Aucune donn\xE9e personnelle.|Chats ficticios que se borran al salir. No introduzcas datos personales.|Przyk\u0142adowe czaty znikn\u0105 po wyj\u015Bciu. Nie wpisuj prywatnych danych.
get|\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435|Download extension|\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0440\u043E\u0437\u0448\u0438\u0440\u0435\u043D\u043D\u044F|Erweiterung laden|T\xE9l\xE9charger l\u2019extension|Descargar extensi\xF3n|Pobierz rozszerzenie
risk|\u042D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0431\u0435\u0437 \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0433\u043E \u0430\u0443\u0434\u0438\u0442\u0430. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Android LAB 178 \u0438 \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0439 Wi-Fi. \u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u0441\u043C\u043E\u0436\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F.|Experimental and unaudited. Use only an Android LAB 178 test profile on trusted Wi-Fi. The computer can read and send messages.|\u0415\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430 \u0432\u0435\u0440\u0441\u0456\u044F \u0431\u0435\u0437 \u043D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u043E\u0433\u043E \u0430\u0443\u0434\u0438\u0442\u0443. \u041B\u0438\u0448\u0435 \u0442\u0435\u0441\u0442\u043E\u0432\u0438\u0439 \u043F\u0440\u043E\u0444\u0456\u043B\u044C Android LAB 178 \u0456 \u0434\u043E\u0432\u0456\u0440\u0435\u043D\u0438\u0439 Wi-Fi. \u041A\u043E\u043C\u043F\u2019\u044E\u0442\u0435\u0440 \u0437\u043C\u043E\u0436\u0435 \u0447\u0438\u0442\u0430\u0442\u0438 \u0439 \u043D\u0430\u0434\u0441\u0438\u043B\u0430\u0442\u0438 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F.|Experimentell, ohne externes Audit. Nur mit Testprofil in Android LAB 178 und vertrautem WLAN. Der PC kann Nachrichten lesen und senden.|Version exp\xE9rimentale sans audit ind\xE9pendant. Utilisez un profil de test Android LAB 178 et un Wi-Fi fiable. Le PC peut lire et envoyer des messages.|Experimental, sin auditor\xEDa independiente. Usa un perfil de prueba Android LAB 178 y una Wi-Fi de confianza. El PC podr\xE1 leer y enviar mensajes.|Eksperyment bez niezale\u017Cnego audytu. Tylko profil testowy Android LAB 178 i zaufana sie\u0107 Wi-Fi. Komputer mo\u017Ce czyta\u0107 i wysy\u0142a\u0107 wiadomo\u015Bci.
data|\u041A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C|Privacy|\u041A\u043E\u043D\u0444\u0456\u0434\u0435\u043D\u0446\u0456\u0439\u043D\u0456\u0441\u0442\u044C|Datenschutz|Confidentialit\xE9|Privacidad|Prywatno\u015B\u0107
how|\u0420\u0430\u0441\u043F\u0430\u043A\u0443\u0439\u0442\u0435 ZIP. \u0412 opera://extensions \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0440\u0435\u0436\u0438\u043C \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u0430 \u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0440\u0430\u0441\u043F\u0430\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435.|Unzip. At opera://extensions enable developer mode and load the unpacked extension.|\u0420\u043E\u0437\u043F\u0430\u043A\u0443\u0439\u0442\u0435 ZIP. \u041D\u0430 opera://extensions \u0443\u0432\u0456\u043C\u043A\u043D\u0456\u0442\u044C \u0440\u0435\u0436\u0438\u043C \u0440\u043E\u0437\u0440\u043E\u0431\u043D\u0438\u043A\u0430 \u0439 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0442\u0435 \u0440\u043E\u0437\u043F\u0430\u043A\u043E\u0432\u0430\u043D\u0435 \u0440\u043E\u0437\u0448\u0438\u0440\u0435\u043D\u043D\u044F.|ZIP entpacken. Unter opera://extensions Entwicklermodus aktivieren und entpackte Erweiterung laden.|D\xE9compressez le ZIP. Dans opera://extensions activez le mode d\xE9veloppeur et chargez le dossier.|Descomprime el ZIP. En opera://extensions activa el modo de desarrollador y carga la extensi\xF3n descomprimida.|Rozpakuj ZIP. W opera://extensions w\u0142\u0105cz tryb programisty i za\u0142aduj rozpakowane rozszerzenie.`.split("\n")) {
    const [key, ...v] = r.split("|");
    dict[key] = v;
  }

  // demo06.mjs
  function end() {
  }
  function begin() {
  }
  translate();
  setup();
  var $2 = (q) => document.querySelector(q);
  var all = (q) => Array.from(document.querySelectorAll(q));
  var node = (tag, c = "", txt = "") => {
    let e = document.createElement(tag);
    e.className = c;
    e.textContent = txt;
    return e;
  };
  var icons = {
    chat: "M5 18a9 9 0 1 1 5 3l-7 1z M8 10h8m-8 4h5",
    bookmark: "M5 4Q5 2 7 2h10q2 0 2 2v18l-7-5-7 5Z",
    swap: "M3 8h18l-5-5m5 13H3l5 5",
    shield: "M12 2 3 5v6q0 7 9 11 9-4 9-11V5Z M8 12l3 3 5-6",
    logout: "M10 3H4v18h6m-1-9h12m-5-5 5 5-5 5",
    back: "M21 12H3l7-7M3 12l7 7",
    right: "M3 12h18l-7-7m7 7-7 7",
    scan: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M3 12h18",
    search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6",
    phone: "M6 4Q6 2 8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2ZM11 18h2",
    pin: "M15 3l6 6-3 1-5 5-1 5-8-8 5-1 5-5ZM8 16l-6 6",
    face: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 10h.2m7.8 0h-.2M8 15q4 4 8 0",
    send: "M3 3l19 9-19 9 3-9z M6 12h15"
  };
  for (let e of all("[data-ico]")) {
    let title = e.title || e.textContent;
    if (title) e.setAttribute("aria-label", title);
    e.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + icons[e.dataset.ico] + '"/></svg>');
  }
  var state = $2("#state");
  var input = $2("textarea");
  var thread = $2("#thread");
  var pal = $2("#palette");
  var welcome = $2("#welcome");
  var desk = $2("#desk");
  var video = $2("video");
  var link = null;
  var demo = false;
  var epoch = 0;
  var selected = "";
  var rooms = [];
  var messages = [];
  var filter = "all";
  var name = "";
  var limit = 60;
  var loading = false;
  var toastTimer;
  var activeAt = 0;
  var sending = false;
  var pinned = /* @__PURE__ */ new Set();
  var drafts = /* @__PURE__ */ new Map();
  var sample = /* @__PURE__ */ new Map();
  var types = { PRIVATE: tr("\u041B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442"), GROUP: tr("\u0413\u0440\u0443\u043F\u043F\u0430"), COMMUNITY: tr("\u0421\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E"), SAVED: tr("\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438") };
  function toast(t) {
    $2("#toast").textContent = t;
    $2("#toast").hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $2("#toast").hidden = true, 4e3);
  }
  function info(h, t) {
    $2("dialog h2").textContent = h;
    $2("dialog p").textContent = t;
    $2("dialog").showModal();
  }
  $2("#ok").onclick = () => $2("dialog").close();
  var view = 0;
  var morePages = false;
  var older = false;
  var pageMode = false;
  var expanded = false;
  function drop() {
    location.reload();
  }
  function lost() {
    drop();
  }
  function avatar(title) {
    const a = node("div", "avatar", title.trim().split(/\s+/).slice(0, 2).map((s) => Array.from(s)[0] || "").join("").toUpperCase());
    a.style.setProperty("--h", String(Array.from(title).reduce((h, c) => h * 13 % 359 + c.codePointAt(0), 7) % 360));
    return a;
  }
  function identity(title, caption) {
    const m = node("div", "meta");
    m.append(node("b", "", title), node("small", "", caption));
    return [avatar(title), m];
  }
  function label(r) {
    return r.id === "SAVED" ? tr("\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435") : r.title || types[r.type] || tr("\u0427\u0430\u0442");
  }
  var clock = (t) => new Date(t).toLocaleTimeString(document.documentElement.lang, { hour: "2-digit", minute: "2-digit" });
  function list() {
    const q = $2("#query").value.trim().toLowerCase();
    const items = rooms.filter((r) => label(r).toLowerCase().includes(q) && (filter === "all" || filter === "new" && r.count || filter === "group" && r.type === "GROUP" || filter === "channel" && r.type === "COMMUNITY"));
    items.sort((a, b) => Number(pinned.has(b.id)) - Number(pinned.has(a.id)) || b.time - a.time);
    const box = $2("#rooms");
    box.replaceChildren();
    for (const r of items) {
      const row = node("button", selected === r.id ? "chosen" : ""), s = node("div", "side");
      s.append(node("time", "", clock(r.time)));
      if (r.count) s.append(node("span", "count", r.count));
      else if (pinned.has(r.id)) s.append(node("small", "", "\u25C6"));
      row.append(...identity(label(r), r.live || (drafts.get(r.id) ? tr("\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A") : r.preview || types[r.id === "SAVED" ? "SAVED" : r.type] || "PROMETEI")), s);
      row.onclick = () => select(r.id);
      box.append(row);
    }
    if (!items.length) box.append(node("p", "", tr("\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u0438\u0430\u043B\u043E\u0433\u043E\u0432.")));
    for (const b of all("[data-f]")) b.classList.toggle("active", b.dataset.f === filter);
  }
  $2("#query").oninput = list;
  for (const b of all("[data-f]")) b.onclick = () => {
    filter = b.dataset.f;
    list();
  };
  function enter(data) {
    pageMode = data.history === 2;
    paletteSync(data);
    name = data.name;
    rooms = data.chats;
    welcome.hidden = true;
    desk.hidden = false;
    activeAt = Date.now();
    for (const r of rooms) if (r.pin) pinned.add(r.id);
    $2("#account").replaceChildren(...identity(name || "PROMETEI", demo ? tr("\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440") : tr("profile")));
    $2("#status").textContent = demo ? tr("\u0414\u0415\u041C\u041E") : "X-WING";
    select(rooms[0]?.id || "");
    desk.classList.remove("reading");
  }
  function showLive(r) {
    if (!r || demo) return;
    const ai = $2("#ai");
    ai.classList.toggle("live", !!r.live);
    ai.title = r.live ? tr("live") : tr("\u0418\u0418 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435");
    $2("#contact").replaceChildren(...identity(label(r), r.live ? r.live + " \xB7 " + (r.id === "SAVED" ? tr("\u0432\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0418\u0418") : tr("\u0430\u0432\u0442\u043E\u043E\u0442\u0432\u0435\u0442\u044B \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435")) : r.preview || types[r.id === "SAVED" ? "SAVED" : r.type] + tr(" \xB7 \u0447\u0435\u0440\u0435\u0437 Android")));
  }
  function select(id) {
    if (selected) drafts.set(selected, input.value);
    view++;
    older = expanded = morePages = false;
    selected = id;
    limit = 60;
    messages = [];
    pal.hidden = $2("#quote").hidden = $2("#inchat").hidden = true;
    $2("#inchat").value = "";
    const r = rooms.find((x) => x.id === id);
    $2("#contact").replaceChildren();
    $2("#composer").hidden = !r;
    $2("#ai").disabled = $2("#pin").disabled = $2("#phone").disabled = $2("#search").disabled = !r;
    $2("#pin").classList.toggle("active", pinned.has(id));
    input.value = drafts.get(id) || "";
    resize();
    list();
    thread.replaceChildren();
    if (!r) {
      thread.append(node("div", "hint", tr("\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0434\u0438\u0430\u043B\u043E\u0433 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0430\u0442 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430.")));
      return;
    }
    $2("#contact").append(...identity(label(r), demo ? tr("\u041F\u0440\u0438\u043C\u0435\u0440 \xB7 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435") : types[id === "SAVED" ? "SAVED" : r.type] + tr(" \xB7 \u0447\u0435\u0440\u0435\u0437 Android")));
    showLive(r);
    desk.classList.add("reading");
    if (demo) {
      messages = sample.get(id) || [];
      render(true);
    } else read(true);
  }
  var colors = ["#6af5d0", "#4cdeff", "#ffc96b", "#cd9aff", "#ff8bae", "#65a3ff", "#ff4545", "#ff9438", "#ffdf42", "#57e679", "#52cbff", "#7196ff", "#b781fc", "#ff1493", "#ff32f5", "#b86bff", "#19ffff", "#39ff14", "#c0ff12", "#ffff00", "#ff5323"];
  var marks = "mcavrbABCDEFGHIJKLMNO";
  function formatted(text, box) {
    const tokens = /(§[a-zA-Z0-2]§|\*\*|~~|__|\*|`)([^\n]{1,3500}?)\1/g;
    let i = 0;
    for (const m of text.matchAll(tokens)) {
      box.append(text.slice(i, m.index));
      const tag = { "**": "strong", "*": "em", "~~": "s", "__": "u", "`": "code", "\xA7h\xA7": "mark" }[m[1]] || "span";
      const span = node(tag, "", m[2]), k = marks.indexOf(m[1][1]);
      if (k >= 0 && m[1].startsWith("\xA7")) span.style.color = colors[k];
      if (m[1] === "\xA7x\xA7") {
        span.textContent = "\u2022\u2022\u2022\u2022\u2022";
        span.onclick = (e) => {
          e.stopPropagation();
          span.textContent = m[2];
        };
      }
      if (m[1] === "\xA7t\xA7") span.style.fontSize = "22px";
      box.append(span);
      i = m.index + m[0].length;
    }
    box.append(text.slice(i));
  }
  function render(scroll = false) {
    const q = $2("#inchat").value.toLowerCase(), old = thread.scrollTop;
    thread.replaceChildren();
    let day = "";
    if (!demo && (pageMode ? morePages : limit < 180)) {
      const more = node("button", "more", tr("\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u0438\u0435"));
      more.onclick = () => {
        if (pageMode) read(false, true);
        else {
          limit += 60;
          read(false);
        }
      };
      thread.append(more);
    }
    for (const m of messages.filter((m2) => m2.text.toLowerCase().includes(q))) {
      const d = new Date(m.time).toLocaleDateString(document.documentElement.lang, { day: "numeric", month: "long" });
      if (d !== day) {
        thread.append(node("div", "day", d));
        day = d;
      }
      const bubble = node("div", "bubble" + (m.mine ? " mine" : ""));
      if (!m.mine && m.sender) bubble.append(node("b", "author", m.sender));
      formatted(m.text, bubble);
      bubble.append(node("time", "", clock(m.time) + (m.mine ? "  " + (m.status === "READ" || m.status === "DELIVERED" ? "\u2713\u2713" : m.status === "SAVED" ? "\u25C6" : m.status === "SENT" ? "\u2713" : "\xB7") : "")));
      bubble.title = tr("\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u043C");
      bubble.onclick = () => {
        const bar = $2("#quote");
        bar.hidden = false;
        bar.replaceChildren();
        const action = (s, fn) => {
          const b = node("button", "", s);
          b.onclick = () => {
            bar.hidden = true;
            fn();
          };
          bar.append(b);
        };
        if (!demo) {
          action(tr("\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u2197"), () => handoff("translate", { packet: m.id }));
          action(tr("\u041E\u0442\u0432\u0435\u0442 \u0418\u0418 \u2197"), () => handoff("reply", { packet: m.id }));
          if (m.mine) action(tr("\u041F\u0440\u0430\u0432\u043A\u0430 \u2197"), () => handoff("edit", { packet: m.id }));
        }
        action(tr("\u0426\u0438\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"), () => insert("> " + m.text.slice(0, 200) + "\n"));
        action(tr("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"), async () => {
          try {
            await navigator.clipboard.writeText(m.text);
            toast(tr("\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E"));
          } catch {
            toast(tr("\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0434\u043B\u044F \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F"));
          }
        });
        if (m.mine) action(tr("\u0412 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A"), () => insert(m.text));
        action("\xD7", () => {
        });
      };
      thread.append(bubble);
    }
    if (!day) thread.append(node("div", "hint", q ? tr("\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439 \u043D\u0435\u0442") : tr("\u041D\u0435\u0442 \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439")));
    thread.scrollTop = scroll ? thread.scrollHeight : old;
  }
  async function read(scroll, back = false) {
    if (!link || !selected || older) return;
    const id = selected, session = epoch, revision = view, first = messages[0];
    if (back) {
      if (!first || !morePages) return;
      older = true;
    }
    try {
      const data = await request({ op: "read", id, limit, ...back ? { before: first.time, cursor: first.id } : {} });
      if (id !== selected || session !== epoch || revision !== view) return;
      if (!data.messages) {
        rooms = rooms.filter((r) => r.id !== id);
        select("");
        toast(tr("\u0427\u0430\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D"));
        return;
      }
      let next = data.messages;
      if (back) {
        const oldHeight = thread.scrollHeight, oldTop = thread.scrollTop;
        const ids = new Set(messages.map((m) => m.id));
        const add = next.filter((m) => !ids.has(m.id));
        messages = [...add, ...messages];
        morePages = !!data.more && !!add.length;
        expanded = true;
        render();
        thread.scrollTop = oldTop + thread.scrollHeight - oldHeight;
        return;
      }
      if (pageMode && expanded && next.length && data.more) {
        const cut = messages.findIndex((m) => m.id === next[0].id);
        if (cut >= 0) next = [...messages.slice(0, cut), ...next];
        else expanded = false;
      } else expanded = false;
      if (!expanded) morePages = !!data.more;
      if (scroll || JSON.stringify(next) !== JSON.stringify(messages)) {
        const bottom = thread.scrollHeight - thread.scrollTop - thread.clientHeight < 64;
        messages = next;
        render(scroll || bottom);
      }
    } catch {
      if (session === epoch) lost();
    } finally {
      if (revision === view) older = false;
    }
  }
  function resize() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight + 2, 160) + "px";
  }
  function insert(text) {
    if (input.value.length + text.length > 3500) return toast(tr("\u0414\u043E 3500 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"));
    input.setRangeText(text, input.selectionStart, input.selectionEnd, "end");
    input.focus();
    resize();
  }
  input.oninput = resize;
  function format(mark) {
    let a = input.selectionStart, b = input.selectionEnd;
    if (a === b) {
      a = 0;
      b = input.value.length;
    }
    if (!b) return toast(tr("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442"));
    const content = input.value.slice(a, b);
    if (input.value.length + 2 * mark.length > 3500) return;
    input.setRangeText(mark + content + mark, a, b);
    input.setSelectionRange(a + mark.length, b + mark.length);
    input.focus();
    resize();
  }
  function palette(mode) {
    if (!pal.hidden && pal.dataset.mode === mode) {
      pal.hidden = true;
      return;
    }
    pal.replaceChildren();
    pal.hidden = false;
    pal.dataset.mode = mode;
    function tool(text, click) {
      const b = node("button", "", text);
      b.onclick = click;
      pal.append(b);
      return b;
    }
    if (mode === "faces") for (const f of ["\u{1F600}", "\u{1F60A}", "\u{1F602}", "\u{1F60D}", "\u{1F60E}", "\u{1F979}", "\u{1F4AA}", "\u{1F44D}", "\u{1F91D}", "\u{1F64F}", "\u{1F680}", "\u{1F525}", "\u{1F48E}", "\u2764\uFE0F", "\u2728", "\u{1F389}", "\u{1F4AF}"]) tool(f, () => insert(f));
    else {
      for (const [s, m] of [[tr("\u0416"), "**"], [tr("\u041A"), "*"], ["S", "~~"], [tr("\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A"), "\xA7t\xA7"], [tr("\u041C\u0430\u0440\u043A\u0435\u0440"), "\xA7h\xA7"], [tr("\u0421\u043A\u0440\u044B\u0442\u044C"), "\xA7x\xA7"]]) tool(s, () => format(m));
      colors.forEach((c, i) => {
        let b = tool("", () => format("\xA7" + marks[i] + "\xA7"));
        b.style.background = c;
        b.className = "sw";
        b.title = tr("\u0426\u0432\u0435\u0442 ") + c;
      });
    }
  }
  $2("#studio").onclick = () => palette("style");
  $2("#faces").onclick = () => palette("faces");
  async function send() {
    const text = input.value.trim(), id = selected, session = epoch;
    if (!id || !text || sending || !$2("#offline").hidden) return;
    sending = true;
    $2("#send").disabled = true;
    pal.hidden = true;
    const orig = input.value;
    try {
      if (demo) {
        messages.push({ time: Date.now(), mine: true, text, status: "SAVED" });
        sample.set(id, messages);
        render(true);
      } else {
        const liveConsent = id === "SAVED" && !!rooms.find((r2) => r2.id === id)?.live;
        if (liveConsent && !confirm(tr("ask"))) return;
        const r = await request({ op: "send", id, text, liveConsent });
        if (epoch !== session) return;
        if (!r.ok) return toast(tr("\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0447\u0430\u0442 \u043D\u0430 Android."));
      }
      if (id === selected && input.value === orig) {
        input.value = "";
        resize();
      }
      if (drafts.get(id) === orig) drafts.delete(id);
      if (!demo && selected === id) await read(true);
    } catch {
      if (epoch === session) {
        lost();
        toast(tr("unknown"));
      }
    } finally {
      sending = false;
      $2("#send").disabled = !$2("#offline").hidden;
    }
  }
  $2("#send").onclick = send;
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      send();
    }
  };
  $2("#search").onclick = () => {
    const f = $2("#inchat");
    f.hidden = !f.hidden;
    f.value = "";
    render(true);
    if (!f.hidden) f.focus();
  };
  $2("#inchat").oninput = () => render(true);
  $2("#pin").onclick = () => {
    if (pinned.has(selected)) pinned.delete(selected);
    else pinned.add(selected);
    $2("#pin").classList.toggle("active", pinned.has(selected));
    list();
  };
  $2("#phone").onclick = async () => {
    if (demo) return toast(tr("\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 Android"));
    try {
      toast((await request({ op: "open", id: selected })).ok ? tr("\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435") : tr("\u0427\u0430\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D"));
    } catch {
      lost();
    }
  };
  $2("#swap").onclick = () => window.open("https://android-app-testers.is-pro.dev/pilot?lang=ru&screen=inbox#prometei-chat", "_blank", "noopener,noreferrer");
  $2("#all").onclick = $2("#back").onclick = () => {
    filter = "all";
    $2("#query").value = "";
    desk.classList.remove("reading");
    list();
  };
  $2("#saved").onclick = () => rooms.some((r) => r.id === "SAVED") ? select("SAVED") : toast(tr("\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435"));
  $2("#secure").onclick = () => info(tr("\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430"), demo ? tr("\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440") : "X-Wing (ML-KEM-768 + X25519) \xB7 HKDF-SHA-256 \xB7 AES-256-GCM \xB7 LAB\n" + tr("match"));
  async function logout() {
    if (!demo && !confirm(tr("logout"))) return;
    const old = link;
    epoch++;
    $2("#desk").hidden = true;
    $2("#offline").hidden = true;
    let ok = !old;
    try {
      if (old) ok = !!await Promise.race([old.call({ op: "bye" }), new Promise((r) => setTimeout(r, 3e3))]);
    } catch {
    }
    drop();
    begin();
    toast(tr(ok ? "lost" : "localexit"));
  }
  for (const el of all(".exitWeb,#quit")) el.onclick = logout;
  var cycles = 0;
  async function syncNow() {
    if (!link || loading) return;
    const session = epoch;
    loading = true;
    try {
      if (!selected || ++cycles % 5 === 0 || document.hidden || !$2("#offline").hidden) {
        const data = await request({ op: "list" });
        if (session !== epoch) return;
        if (!data.chats) throw Error();
        paletteSync(data);
        rooms = data.chats;
        list();
        showLive(rooms.find((r) => r.id === selected));
        if (!selected || !rooms.some((r) => r.id === selected)) select(rooms[0]?.id || "");
      }
      if (!document.hidden) await read(false);
    } catch {
      if (session === epoch) lost();
    } finally {
      loading = false;
    }
  }
  setInterval(syncNow, 3200);
  $2("#retry").onclick = syncNow;
  window.addEventListener("online", syncNow);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncNow();
  });
  $2("#preview").onclick = () => {
    end();
    demo = true;
    const now = Date.now(), chats = [["lab", "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 PROMETEI", "GROUP"], ["SAVED", tr("\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435"), "SAVED"], ["anna", "\u0410\u043D\u044F \u0412\u0435\u0442\u0440\u043E\u0432\u0430", "PRIVATE"], ["hike", "\u041F\u043E\u0445\u043E\u0434 \u0432 \u041A\u0430\u0440\u043F\u0430\u0442\u044B", "GROUP"], ["news", "\u0414\u043D\u0435\u0432\u043D\u0438\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0430", "COMMUNITY"], ["leo", "\u041B\u0435\u0432 \u041C\u0430\u0440\u0447\u0435\u043D\u043A\u043E", "PRIVATE"]].map(([id, title, type], i) => ({ id, title, type, time: now - 6e5 * i, count: i === 2 ? 2 : 0 }));
    sample.set("lab", [["\u0410\u043D\u044F", "\u041A\u0430\u043A \u043D\u0430\u0441\u0447\u0451\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435?"], ["", "\u042F \u0443\u0436\u0435 \u0437\u0434\u0435\u0441\u044C. \u041E\u0442\u043A\u0440\u044B\u043B **Studio**, \u043F\u0440\u043E\u0431\u0443\u044E \u0446\u0432\u0435\u0442\u0430."], ["\u041B\u0435\u0432", "\u0412\u044B\u0434\u0435\u043B\u0438 \u0433\u043B\u0430\u0432\u043D\u043E\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 Aa \u0441\u043B\u0435\u0432\u0430 \u043E\u0442 \u043F\u043E\u043B\u044F \u0432\u0432\u043E\u0434\u0430."], ["", "\xA7m\xA7\u041F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C!\xA7m\xA7 \u0414\u0430\u0432\u0430\u0439\u0442\u0435 \u043F\u043E\u043A\u0430\u0436\u0435\u043C \u043A\u043E\u043C\u0430\u043D\u0434\u0435."], ["\u0410\u043D\u044F", "\u041A\u043B\u0430\u0441\u0441! \u0418 \u0435\u0449\u0451 \u043C\u043E\u0436\u043D\u043E \u0438\u0441\u043A\u0430\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043F\u0440\u044F\u043C\u043E \u0432 \u0447\u0430\u0442\u0435."]].map(([sender, text], i) => ({ time: now - (6 - i) * 61e3, sender, mine: !sender, text, status: "READ" })));
    enter({ chats, name: tr("\u0414\u0435\u043C\u043E-\u043F\u0440\u043E\u0444\u0438\u043B\u044C") });
  };
  var menu = node("dialog");
  menu.id = "toolsMenu";
  document.body.append(menu);
  function menuStart(title) {
    const x = node("button", "exit", "\xD7");
    x.onclick = () => menu.close();
    menu.replaceChildren(x, node("h2", "", title));
    if (!menu.open) menu.showModal();
  }
  function cmd(label2, fn) {
    const b = node("button", "", label2);
    b.onclick = fn;
    menu.append(b);
  }
  async function handoff(op, extra = {}) {
    if (demo || !link) return toast(tr("\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 Android"));
    const run = epoch;
    menu.close();
    try {
      const result = await request({ op, id: selected, ...extra });
      if (epoch === run) toast(result.ok ? tr("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435") : tr("\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0447\u0430\u0442\u0430"));
    } catch {
      if (run === epoch) lost();
    }
  }
  $2("#ai").onclick = () => handoff("assistant");
  $2("#tools").onclick = () => {
    menuStart(tr("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435"));
    menu.append(node("p", "", tr("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B. \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 Android.")));
    for (const [key, text] of [["contacts", tr("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B")], ["arena", tr("\u0410\u0440\u0435\u043D\u0430")], ["radar", "Radar AI"]]) cmd(text, () => handoff("tools", { tool: key }));
    const r = rooms.find((r2) => r2.id === selected);
    if (r && ["GROUP", "COMMUNITY"].includes(r.type)) cmd(tr("\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0447\u0430\u0442\u043E\u043C"), () => handoff("admin"));
  };
  $2("#market").onclick = () => {
    menuStart(tr("\u0420\u0430\u0434\u0430\u0440 \xB7 \u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F"));
    const search = node("input"), result = node("div");
    search.type = "search";
    search.placeholder = tr("\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434");
    menu.append(search);
    async function find() {
      if (!link || demo) {
        result.textContent = tr("\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\u043C \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C.");
        return;
      }
      const q = search.value, run = epoch;
      result.textContent = tr("\u0418\u0449\u0435\u043C\u2026");
      try {
        const data = await request({ op: "radar", query: q });
        if (epoch !== run || !menu.open || search.value !== q) return;
        result.replaceChildren();
        if (!data.cards?.length) result.textContent = tr("\u041F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u043D\u0435\u0442.");
        for (const c of data.cards || []) {
          const card = node("article");
          card.append(node("small", "", [c.category, c.price].filter(Boolean).join(" \xB7 ")), node("b", "", c.title), node("p", "", c.description));
          result.append(card);
        }
      } catch {
        if (epoch === run) lost();
      }
    }
    cmd(tr("\u041D\u0430\u0439\u0442\u0438"), find);
    cmd(tr("\u2726 Radar AI \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435"), () => handoff("tools", { tool: "radar", text: search.value }));
    menu.append(result);
    search.onkeydown = (e) => {
      if (e.key === "Enter") find();
    };
    find();
  };
})();
