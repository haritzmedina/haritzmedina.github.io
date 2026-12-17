// Configuración centralizada de enlaces y descargas de yex.
const GITHUB_REPO = 'haritzmedina/yex'
const WINGET_ID = 'hmsoft.yex'
const STORE_URL = 'https://apps.microsoft.com/detail/9p3xm8bprh5q'
const PRIVACY_URL =
  'https://github.com/haritzmedina/yex/blob/main/PRIVACY.md'

const RELEASES_LATEST_URL = `https://github.com/${GITHUB_REPO}/releases/latest`
const API_LATEST_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`
const RELEASE_CACHE_KEY = 'yex_latest_release_v1'
const RELEASE_CACHE_TTL_MS = 30 * 60 * 1000
const THEME_STORAGE_KEY = 'yex-theme'
const LANG_STORAGE_KEY = 'yex-lang'

const RELEASE_LINKS = [
  ['downloadExe', 'yex-setup.exe'],
  ['installExeLink', 'yex-setup.exe'],
  ['installPortableLink', 'yex-portable.zip'],
  ['checksumsLink', 'SHA256SUMS.txt']
]

const SUPPORTED_LANGS = ['es', 'en', 'eu', 'fr', 'de', 'pt', 'it']

const TRANSLATIONS = {
  es: {
    decimal: ',',
    pageTitle: 'yex — El explorador de Windows que no se cuelga',
    pageDesc:
      'yex es el explorador de archivos ligero y ultrarrápido para Windows 10 y 11. Abre al instante, consume 0 % de CPU y vuela incluso con miles de archivos.',
    brandAria: 'yex, inicio',
    navAria: 'Navegación principal',
    langSelectAria: 'Idioma',
    navSpeed: 'Velocidad',
    navExperience: 'Experiencia',
    navDownload: 'Descargar',
    menuOpenAria: 'Abrir menú',
    menuCloseAria: 'Cerrar menú',
    themeToLight: 'Cambiar a modo claro',
    themeToDark: 'Cambiar a modo oscuro',
    themeLightLabel: 'Claro',
    themeDarkLabel: 'Oscuro',
    heroTitle: 'El explorador de Windows que no se cuelga.',
    heroSubtitle:
      'Abre al instante, consume 0 % de CPU y vuela incluso con miles de archivos.',
    heroDownload: 'Descargar gratis',
    copyWingetAria: 'Copiar comando winget install hmsoft.yex',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado ✓',
    copyErrBtn: 'Error',
    copySuccessLive: 'Comando copiado al portapapeles.',
    copyErrLive: 'No se pudo copiar el comando.',
    heroDarkAlt: 'Interfaz de yex en modo oscuro para Windows',
    heroLightAlt: 'Interfaz de yex en modo claro para Windows',
    speedTitle: 'Sin esperas. Sin ventiladores.',
    metricStartup: 'Listo desde cero',
    metricIdle: 'Cuando no lo usas',
    metricSearch: 'Busca en 5.000 archivos',
    speedBar1Label: 'Carpetas con 10.000+ archivos',
    speedBar1Value: 'Respuesta instantánea',
    speedBar2Label: 'Filtrado y búsqueda en tiempo real',
    speedBar2Value: 'Sin congelaciones',
    compareTitle: 'Diseñado para sentirse nativo en Windows 11.',
    compareLightAlt: 'yex en modo claro',
    compareSliderAria: 'Comparar modo oscuro y modo claro',
    compareDark: 'Modo oscuro',
    compareHint: 'Arrastra para comparar',
    compareLight: 'Modo claro',
    bentoTab1: 'Proyectos',
    bentoTab3: 'Papelera',
    bentoPaletteRow: 'Ctrl+K · 4 terminales y SHA-256',
    bentoBulkRow: 'F2 · Renombrado masivo',
    bentoSyncRow: 'Recientes persistentes (recent.json)',
    bento1Title: 'Ctrl+K contextual, .zip y recientes',
    bento1Desc:
      '4 terminales (wt.exe), acciones según selección, SHA-256 bajo demanda, historial persistente y navegador .zip.',
    menuOpen: 'Abrir',
    menuOpenWith: 'Abrir con yex',
    menuCopyPath: 'Google Drive ▸',
    menuProps: 'Integraciones (config.toml)',
    bento2Title: 'Google Drive e integraciones IA',
    bento2Desc:
      'Google Drive nativo, menú Windows 11 e integraciones en config.toml configurables en 1 paso con tu IA.',
    bentoSmbSub: 'Red local SMB',
    bentoTrashTitle: 'Papelera',
    bentoTrashSub: 'Integrada y lista',
    bento3Title: 'Carpetas de red y Papelera',
    bento3Desc:
      'Tus unidades SMB y la Papelera en la misma interfaz, sin bloqueos.',
    pillLangs: '7 idiomas',
    pillTelemetry: '0 telemetría',
    pillOpenSource: 'Código abierto',
    pillCli: 'También con CLI',
    bento4Title: 'Ligero y 100 % privado',
    bento4Desc:
      '~6 MB, código abierto, auto-refresco por eventos, 7 idiomas y cero telemetría.',
    ctaTitle: 'Cambia de explorador en 10 segundos.',
    ctaDownload: 'Descargar yex (.exe)',
    docGuide: 'Guía de uso',
    docIntegrations: 'Integraciones personalizadas',
    docLlms: 'llms.txt (IA)',
    storeSoonPill: 'Pronto',
    storeSoonTitle: 'Disponible próximamente en Microsoft Store',
    storeSoonText: 'Microsoft Store (próximamente)',
    footerNavAria: 'Pie de página',
    footerPrivacy: 'Privacidad',
    footerProjects: 'Otros proyectos del desarrollador',
    footerAiNote: 'Traducciones realizadas con IA.'
  },
  en: {
    decimal: '.',
    pageTitle: 'yex — The Windows file explorer that never freezes',
    pageDesc:
      'yex is a lightweight, ultra-fast file explorer for Windows 10 and 11. Instant startup, 0% idle CPU, and effortless speed even with thousands of files.',
    brandAria: 'yex, home',
    navAria: 'Main navigation',
    langSelectAria: 'Language',
    navSpeed: 'Speed',
    navExperience: 'Experience',
    navDownload: 'Download',
    menuOpenAria: 'Open menu',
    menuCloseAria: 'Close menu',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    themeLightLabel: 'Light',
    themeDarkLabel: 'Dark',
    heroTitle: 'The Windows file explorer that never freezes.',
    heroSubtitle:
      'Starts instantly, uses 0% idle CPU, and flies even with thousands of files.',
    heroDownload: 'Download free',
    copyWingetAria: 'Copy winget install hmsoft.yex command',
    copyBtn: 'Copy',
    copiedBtn: 'Copied ✓',
    copyErrBtn: 'Error',
    copySuccessLive: 'Command copied to clipboard.',
    copyErrLive: 'Could not copy the command.',
    heroDarkAlt: 'yex dark mode interface on Windows',
    heroLightAlt: 'yex light mode interface on Windows',
    speedTitle: 'No waiting. No fan noise.',
    metricStartup: 'Cold start ready',
    metricIdle: 'When idle',
    metricSearch: 'Search across 5,000 files',
    speedBar1Label: 'Folders with 10,000+ files',
    speedBar1Value: 'Instant response',
    speedBar2Label: 'Real-time filtering & search',
    speedBar2Value: 'Zero freezes',
    compareTitle: 'Designed to feel native on Windows 11.',
    compareLightAlt: 'yex in light mode',
    compareSliderAria: 'Compare dark mode and light mode',
    compareDark: 'Dark mode',
    compareHint: 'Drag to compare',
    compareLight: 'Light mode',
    bentoTab1: 'Projects',
    bentoTab3: 'Recycle Bin',
    bentoPaletteRow: 'Ctrl+K · 4 terminals & SHA-256',
    bentoBulkRow: 'F2 · Bulk rename',
    bentoSyncRow: 'Persistent recent history',
    bento1Title: 'Contextual Ctrl+K, .zip & recents',
    bento1Desc:
      '4 terminals (wt.exe), selection-aware actions, on-demand SHA-256, persistent recents with network control, and .zip browser.',
    menuOpen: 'Open',
    menuOpenWith: 'Open with yex',
    menuCopyPath: 'Google Drive ▸',
    menuProps: 'Custom integrations (config.toml)',
    bento2Title: 'Google Drive & AI integrations',
    bento2Desc:
      'Native Google Drive submenu, Windows 11 menu, and config.toml integrations set up in 1 step with your AI.',
    bentoSmbSub: 'Local SMB network',
    bentoTrashTitle: 'Recycle Bin',
    bentoTrashSub: 'Integrated & ready',
    bento3Title: 'Network shares & Recycle Bin',
    bento3Desc:
      'Your SMB drives and Recycle Bin in the same interface, without freezing.',
    pillLangs: '7 languages',
    pillTelemetry: '0 telemetry',
    pillOpenSource: 'Open source',
    pillCli: 'Built-in CLI',
    bento4Title: 'Lightweight & 100% private',
    bento4Desc:
      '~6 MB, open source, event-driven auto-refresh, 7 languages, and zero telemetry.',
    ctaTitle: 'Switch file explorers in 10 seconds.',
    ctaDownload: 'Download yex (.exe)',
    docGuide: 'User guide',
    docIntegrations: 'Custom integrations',
    docLlms: 'llms.txt (AI)',
    storeSoonPill: 'Soon',
    storeSoonTitle: 'Coming soon to Microsoft Store',
    storeSoonText: 'Microsoft Store (coming soon)',
    footerNavAria: 'Footer navigation',
    footerPrivacy: 'Privacy',
    footerProjects: 'More projects by the developer',
    footerAiNote: 'Translations made with AI.'
  },
  eu: {
    decimal: ',',
    pageTitle: 'yex — Inoiz trabatzen ez den Windows esploratzailea',
    pageDesc:
      'yex Windows 10 eta 11rako fitxategi-esploratzaile arin eta ultraazkarra da. Berehala irekitzen da, % 0 CPU kontsumitzen du eta milaka fitxategirekin ere hegan egiten du.',
    brandAria: 'yex, hasiera',
    navAria: 'Nabigazio nagusia',
    langSelectAria: 'Hizkuntza',
    navSpeed: 'Abiadura',
    navExperience: 'Esperientzia',
    navDownload: 'Deskargatu',
    menuOpenAria: 'Ireki menua',
    menuCloseAria: 'Itxi menua',
    themeToLight: 'Aldatu modu argira',
    themeToDark: 'Aldatu modu ilunera',
    themeLightLabel: 'Argia',
    themeDarkLabel: 'Iluna',
    heroTitle: 'Inoiz trabatzen ez den Windows esploratzailea.',
    heroSubtitle:
      'Berehala irekitzen da, % 0 CPU erabiltzen du eta milaka fitxategirekin ere hegan egiten du.',
    heroDownload: 'Deskargatu doan',
    copyWingetAria: 'Kopiatu winget install hmsoft.yex komandoa',
    copyBtn: 'Kopiatu',
    copiedBtn: 'Kopiatuta ✓',
    copyErrBtn: 'Errorea',
    copySuccessLive: 'Komandoa arbelean kopiatu da.',
    copyErrLive: 'Ezin izan da komandoa kopiatu.',
    heroDarkAlt: 'yex interfazea modu ilunean Windows-en',
    heroLightAlt: 'yex interfazea modu argian Windows-en',
    speedTitle: 'Itxaronaldirik gabe. Haizagailurik gabe.',
    metricStartup: 'Hutsetik prest',
    metricIdle: 'Erabiltzen ez duzunean',
    metricSearch: '5.000 fitxategitan bilatzen du',
    speedBar1Label: '10.000+ fitxategiko karpetak',
    speedBar1Value: 'Berehalako erantzuna',
    speedBar2Label: 'Denbora errealeko iragazketa eta bilaketa',
    speedBar2Value: 'Izozterik gabe',
    compareTitle: 'Windows 11n natiboa sentitzeko diseinatua.',
    compareLightAlt: 'yex modu argian',
    compareSliderAria: 'Konparatu modu iluna eta modu argia',
    compareDark: 'Modu iluna',
    compareHint: 'Arrastatu konparatzeko',
    compareLight: 'Modu argia',
    bentoTab1: 'Proiektuak',
    bentoTab3: 'Zakarrontzia',
    bentoPaletteRow: 'Ctrl+K · 4 terminal eta SHA-256',
    bentoBulkRow: 'F2 · Izen-aldaketa masiboa',
    bentoSyncRow: 'Historia iraunkorra (recent.json)',
    bento1Title: 'Ctrl+K testuingurukoa, .zip eta historia',
    bento1Desc:
      '4 terminal (wt.exe), hautapeneko ekintzak, SHA-256 eskaerapean, historia iraunkorra eta .zip arakatzailea.',
    menuOpen: 'Ireki',
    menuOpenWith: 'Ireki yex-ekin',
    menuCopyPath: 'Google Drive ▸',
    menuProps: 'Integrazioak (config.toml)',
    bento2Title: 'Google Drive eta AA integrazioak',
    bento2Desc:
      'Google Drive natiboa, Windows 11 menua eta config.toml integrazioak urrats bakarrean zure AArekin.',
    bentoSmbSub: 'SMB sare lokala',
    bentoTrashTitle: 'Zakarrontzia',
    bentoTrashSub: 'Integratua eta prest',
    bento3Title: 'Sareko karpetak eta Zakarrontzia',
    bento3Desc:
      'Zure SMB unitateak eta Zakarrontzia interfaze berean, blokeorik gabe.',
    pillLangs: '7 hizkuntza',
    pillTelemetry: '0 telemetria',
    pillOpenSource: 'Kode irekia',
    pillCli: 'CLI-arekin ere bai',
    bento4Title: 'Arina eta % 100 pribatua',
    bento4Desc:
      '~6 MB, kode irekia, freskatze automatikoa, 7 hizkuntza eta zero telemetria.',
    ctaTitle: 'Aldatu esploratzailea 10 segundotan.',
    ctaDownload: 'Deskargatu yex (.exe)',
    docGuide: 'Erabilera-gida',
    docIntegrations: 'Integrazio pertsonalizatuak',
    docLlms: 'llms.txt (AA)',
    storeSoonPill: 'Laster',
    storeSoonTitle: 'Laster eskuragarri Microsoft Store-n',
    storeSoonText: 'Microsoft Store (laster)',
    footerNavAria: 'Orri-oina',
    footerPrivacy: 'Pribatutasuna',
    footerProjects: 'Garatzailearen beste proiektu batzuk',
    footerAiNote: 'Itzulpenak AA bidez eginak.'
  },
  fr: {
    decimal: ',',
    pageTitle: 'yex — L’explorateur Windows qui ne se fige jamais',
    pageDesc:
      'yex est l’explorateur de fichiers léger et ultrarapide pour Windows 10 et 11. Démarrage instantané, 0 % de CPU au repos et fluidité totale même avec des milliers de fichiers.',
    brandAria: 'yex, accueil',
    navAria: 'Navigation principale',
    langSelectAria: 'Langue',
    navSpeed: 'Vitesse',
    navExperience: 'Expérience',
    navDownload: 'Télécharger',
    menuOpenAria: 'Ouvrir le menu',
    menuCloseAria: 'Fermer le menu',
    themeToLight: 'Passer en mode clair',
    themeToDark: 'Passer en mode sombre',
    themeLightLabel: 'Clair',
    themeDarkLabel: 'Sombre',
    heroTitle: 'L’explorateur Windows qui ne se fige jamais.',
    heroSubtitle:
      'S’ouvre instantanément, consomme 0 % de CPU et file même avec des milliers de fichiers.',
    heroDownload: 'Télécharger gratuitement',
    copyWingetAria: 'Copier la commande winget install hmsoft.yex',
    copyBtn: 'Copier',
    copiedBtn: 'Copié ✓',
    copyErrBtn: 'Erreur',
    copySuccessLive: 'Commande copiée dans le presse-papiers.',
    copyErrLive: 'Impossible de copier la commande.',
    heroDarkAlt: 'Interface de yex en mode sombre sur Windows',
    heroLightAlt: 'Interface de yex en mode clair sur Windows',
    speedTitle: 'Sans attente. Sans ventilateurs.',
    metricStartup: 'Prêt à froid',
    metricIdle: 'Au repos',
    metricSearch: 'Recherche dans 5 000 fichiers',
    speedBar1Label: 'Dossiers de 10 000+ fichiers',
    speedBar1Value: 'Réponse instantanée',
    speedBar2Label: 'Filtrage et recherche en temps réel',
    speedBar2Value: 'Zéro blocage',
    compareTitle: 'Conçu pour être natif sur Windows 11.',
    compareLightAlt: 'yex en mode clair',
    compareSliderAria: 'Comparer le mode sombre et le mode clair',
    compareDark: 'Mode sombre',
    compareHint: 'Glisser pour comparer',
    compareLight: 'Mode clair',
    bentoTab1: 'Projets',
    bentoTab3: 'Corbeille',
    bentoPaletteRow: 'Ctrl+K · 4 terminaux et SHA-256',
    bentoBulkRow: 'F2 · Renommage par lots',
    bentoSyncRow: 'Historique persistant (recent.json)',
    bento1Title: 'Ctrl+K contextuel, .zip et récents',
    bento1Desc:
      '4 terminaux (wt.exe), actions sur la sélection, SHA-256 à la demande, historique persistant et navigateur .zip.',
    menuOpen: 'Ouvrir',
    menuOpenWith: 'Ouvrir avec yex',
    menuCopyPath: 'Google Drive ▸',
    menuProps: 'Intégrations (config.toml)',
    bento2Title: 'Google Drive et intégrations IA',
    bento2Desc:
      'Google Drive natif, menu Windows 11 et intégrations config.toml configurables en 1 étape avec votre IA.',
    bentoSmbSub: 'Réseau local SMB',
    bentoTrashTitle: 'Corbeille',
    bentoTrashSub: 'Intégrée et prête',
    bento3Title: 'Dossiers réseau et Corbeille',
    bento3Desc:
      'Vos lecteurs SMB et la Corbeille dans la même interface, sans blocage.',
    pillLangs: '7 langues',
    pillTelemetry: '0 télémétrie',
    pillOpenSource: 'Open source',
    pillCli: 'CLI intégrée',
    bento4Title: 'Léger et 100 % privé',
    bento4Desc:
      '~6 Mo, open source, rafraîchissement automatique, 7 langues et zéro télémétrie.',
    ctaTitle: 'Changez d’explorateur en 10 secondes.',
    ctaDownload: 'Télécharger yex (.exe)',
    docGuide: 'Guide d’utilisation',
    docIntegrations: 'Intégrations personnalisées',
    docLlms: 'llms.txt (IA)',
    storeSoonPill: 'Bientôt',
    storeSoonTitle: 'Bientôt disponible sur le Microsoft Store',
    storeSoonText: 'Microsoft Store (bientôt)',
    footerNavAria: 'Pied de page',
    footerPrivacy: 'Confidentialité',
    footerProjects: 'Autres projets du développeur',
    footerAiNote: 'Traductions réalisées avec l’IA.'
  },
  de: {
    decimal: ',',
    pageTitle: 'yex — Der Windows-Explorer, der nie einfriert',
    pageDesc:
      'yex ist der leichte, ultraschnelle Datei-Explorer für Windows 10 und 11. Sofortstart, 0 % CPU im Leerlauf und volle Geschwindigkeit selbst bei Tausenden Dateien.',
    brandAria: 'yex, Startseite',
    navAria: 'Hauptnavigation',
    langSelectAria: 'Sprache',
    navSpeed: 'Tempo',
    navExperience: 'Erlebnis',
    navDownload: 'Download',
    menuOpenAria: 'Menü öffnen',
    menuCloseAria: 'Menü schließen',
    themeToLight: 'Zum hellen Modus wechseln',
    themeToDark: 'Zum dunklen Modus wechseln',
    themeLightLabel: 'Hell',
    themeDarkLabel: 'Dunkel',
    heroTitle: 'Der Windows-Explorer, der nie einfriert.',
    heroSubtitle:
      'Startet sofort, verbraucht 0 % CPU im Leerlauf und fliegt selbst bei Tausenden Dateien.',
    heroDownload: 'Kostenlos laden',
    copyWingetAria: 'Befehl winget install hmsoft.yex kopieren',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert ✓',
    copyErrBtn: 'Fehler',
    copySuccessLive: 'Befehl in die Zwischenablage kopiert.',
    copyErrLive: 'Befehl konnte nicht kopiert werden.',
    heroDarkAlt: 'yex im Dunkelmodus unter Windows',
    heroLightAlt: 'yex im Hellmodus unter Windows',
    speedTitle: 'Kein Warten. Keine Lüfter.',
    metricStartup: 'Kaltstartbereit',
    metricIdle: 'Im Leerlauf',
    metricSearch: 'Sucht in 5.000 Dateien',
    speedBar1Label: 'Ordner mit 10.000+ Dateien',
    speedBar1Value: 'Sofortige Reaktion',
    speedBar2Label: 'Filtern und Suchen in Echtzeit',
    speedBar2Value: 'Kein Einfrieren',
    compareTitle: 'Entwickelt, um sich in Windows 11 nativ anzufühlen.',
    compareLightAlt: 'yex im Hellmodus',
    compareSliderAria: 'Dunkel- und Hellmodus vergleichen',
    compareDark: 'Dunkelmodus',
    compareHint: 'Zum Vergleichen ziehen',
    compareLight: 'Hellmodus',
    bentoTab1: 'Projekte',
    bentoTab3: 'Papierkorb',
    bentoPaletteRow: 'Strg+K · 4 Terminals & SHA-256',
    bentoBulkRow: 'F2 · Mehrfachumbenennung',
    bentoSyncRow: 'Dauerhafter Verlauf (recent.json)',
    bento1Title: 'Kontext-Strg+K, .zip & Verlauf',
    bento1Desc:
      '4 Terminals (wt.exe), Auswahl-Aktionen, SHA-256 auf Abruf, dauerhafter Verlauf und virtueller .zip-Browser.',
    menuOpen: 'Öffnen',
    menuOpenWith: 'Mit yex öffnen',
    menuCopyPath: 'Google Drive ▸',
    menuProps: 'Integrationen (config.toml)',
    bento2Title: 'Google Drive & KI-Integrationen',
    bento2Desc:
      'Natives Google Drive, Windows-11-Menü und config.toml-Integrationen in 1 Schritt per KI konfigurierbar.',
    bentoSmbSub: 'Lokales SMB-Netzwerk',
    bentoTrashTitle: 'Papierkorb',
    bentoTrashSub: 'Integriert & bereit',
    bento3Title: 'Netzwerkordner & Papierkorb',
    bento3Desc:
      'Ihre SMB-Laufwerke und der Papierkorb in derselben Oberfläche, ohne Hänger.',
    pillLangs: '7 Sprachen',
    pillTelemetry: '0 Telemetrie',
    pillOpenSource: 'Open Source',
    pillCli: 'Mit CLI',
    bento4Title: 'Leicht & 100 % privat',
    bento4Desc:
      '~6 MB, Open Source, Auto-Aktualisierung per Events, 7 Sprachen und null Telemetrie.',
    ctaTitle: 'Wechseln Sie den Explorer in 10 Sekunden.',
    ctaDownload: 'yex herunterladen (.exe)',
    docGuide: 'Benutzerhandbuch',
    docIntegrations: 'Eigene Integrationen',
    docLlms: 'llms.txt (KI)',
    storeSoonPill: 'Bald',
    storeSoonTitle: 'Bald im Microsoft Store verfügbar',
    storeSoonText: 'Microsoft Store (bald)',
    footerNavAria: 'Fußzeile',
    footerPrivacy: 'Datenschutz',
    footerProjects: 'Weitere Projekte des Entwicklers',
    footerAiNote: 'Übersetzungen mit KI erstellt.'
  },
  pt: {
    decimal: ',',
    pageTitle: 'yex — O explorador do Windows que não trava',
    pageDesc:
      'yex é o explorador de ficheiros leve e ultrarrápido para Windows 10 e 11. Abre num instante, consome 0 % de CPU e voa mesmo com milhares de ficheiros.',
    brandAria: 'yex, início',
    navAria: 'Navegação principal',
    langSelectAria: 'Idioma',
    navSpeed: 'Velocidade',
    navExperience: 'Experiência',
    navDownload: 'Transferir',
    menuOpenAria: 'Abrir menu',
    menuCloseAria: 'Fechar menu',
    themeToLight: 'Mudar para modo claro',
    themeToDark: 'Mudar para modo escuro',
    themeLightLabel: 'Claro',
    themeDarkLabel: 'Escuro',
    heroTitle: 'O explorador do Windows que não trava.',
    heroSubtitle:
      'Abre num instante, consome 0 % de CPU e voa mesmo com milhares de ficheiros.',
    heroDownload: 'Transferir grátis',
    copyWingetAria: 'Copiar comando winget install hmsoft.yex',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado ✓',
    copyErrBtn: 'Erro',
    copySuccessLive: 'Comando copiado para a área de transferência.',
    copyErrLive: 'Não foi possível copiar o comando.',
    heroDarkAlt: 'Interface do yex em modo escuro no Windows',
    heroLightAlt: 'Interface do yex em modo claro no Windows',
    speedTitle: 'Sem esperas. Sem ventoinhas.',
    metricStartup: 'Pronto do zero',
    metricIdle: 'Em repouso',
    metricSearch: 'Pesquisa em 5.000 ficheiros',
    speedBar1Label: 'Pastas com 10.000+ ficheiros',
    speedBar1Value: 'Resposta instantânea',
    speedBar2Label: 'Filtragem e pesquisa em tempo real',
    speedBar2Value: 'Sem bloqueios',
    compareTitle: 'Concebido para parecer nativo no Windows 11.',
    compareLightAlt: 'yex em modo claro',
    compareSliderAria: 'Comparar modo escuro e modo claro',
    compareDark: 'Modo escuro',
    compareHint: 'Arraste para comparar',
    compareLight: 'Modo claro',
    bentoTab1: 'Projetos',
    bentoTab3: 'Reciclagem',
    bentoPaletteRow: 'Ctrl+K · 4 terminais e SHA-256',
    bentoBulkRow: 'F2 · Renomeação em massa',
    bentoSyncRow: 'Histórico persistente (recent.json)',
    bento1Title: 'Ctrl+K contextual, .zip e recentes',
    bento1Desc:
      '4 terminais (wt.exe), ações na seleção, SHA-256 sob demanda, histórico persistente e navegador .zip.',
    menuOpen: 'Abrir',
    menuOpenWith: 'Abrir com yex',
    menuCopyPath: 'Google Drive ▸',
    menuProps: 'Integrações (config.toml)',
    bento2Title: 'Google Drive e integrações IA',
    bento2Desc:
      'Google Drive nativo, menu Windows 11 e integrações em config.toml configuráveis em 1 passo com a sua IA.',
    bentoSmbSub: 'Rede local SMB',
    bentoTrashTitle: 'Reciclagem',
    bentoTrashSub: 'Integrada e pronta',
    bento3Title: 'Pastas de rede e Reciclagem',
    bento3Desc:
      'As suas unidades SMB e a Reciclagem na mesma interface, sem bloqueios.',
    pillLangs: '7 idiomas',
    pillTelemetry: '0 telemetria',
    pillOpenSource: 'Código aberto',
    pillCli: 'Também com CLI',
    bento4Title: 'Leve e 100 % privado',
    bento4Desc:
      '~6 MB, código aberto, atualização automática por eventos, 7 idiomas e zero telemetria.',
    ctaTitle: 'Mude de explorador em 10 segundos.',
    ctaDownload: 'Transferir yex (.exe)',
    docGuide: 'Guia de utilização',
    docIntegrations: 'Integrações personalizadas',
    docLlms: 'llms.txt (IA)',
    storeSoonPill: 'Em breve',
    storeSoonTitle: 'Disponível em breve na Microsoft Store',
    storeSoonText: 'Microsoft Store (em breve)',
    footerNavAria: 'Rodapé',
    footerPrivacy: 'Privacidade',
    footerProjects: 'Outros projetos do programador',
    footerAiNote: 'Traduções feitas com IA.'
  },
  it: {
    decimal: ',',
    pageTitle: 'yex — L’esplora file di Windows che non si blocca mai',
    pageDesc:
      'yex è l’esplora file leggero e ultraveloce per Windows 10 e 11. Si apre all’istante, consuma 0 % di CPU e vola anche con migliaia di file.',
    brandAria: 'yex, inizio',
    navAria: 'Navigazione principale',
    langSelectAria: 'Lingua',
    navSpeed: 'Velocità',
    navExperience: 'Esperienza',
    navDownload: 'Scarica',
    menuOpenAria: 'Apri menu',
    menuCloseAria: 'Chiudi menu',
    themeToLight: 'Passa alla modalità chiara',
    themeToDark: 'Passa alla modalità scura',
    themeLightLabel: 'Chiaro',
    themeDarkLabel: 'Scuro',
    heroTitle: 'L’esplora file di Windows che non si blocca mai.',
    heroSubtitle:
      'Si apre all’istante, consuma 0 % di CPU e vola anche con migliaia di file.',
    heroDownload: 'Scarica gratis',
    copyWingetAria: 'Copia comando winget install hmsoft.yex',
    copyBtn: 'Copia',
    copiedBtn: 'Copiato ✓',
    copyErrBtn: 'Errore',
    copySuccessLive: 'Comando copiato negli appunti.',
    copyErrLive: 'Impossibile copiare il comando.',
    heroDarkAlt: 'Interfaccia di yex in modalità scura su Windows',
    heroLightAlt: 'Interfaccia di yex in modalità chiara su Windows',
    speedTitle: 'Nessuna attesa. Nessuna ventola.',
    metricStartup: 'Pronto da zero',
    metricIdle: 'A riposo',
    metricSearch: 'Cerca in 5.000 file',
    speedBar1Label: 'Cartelle con 10.000+ file',
    speedBar1Value: 'Risposta istantanea',
    speedBar2Label: 'Filtro e ricerca in tempo reale',
    speedBar2Value: 'Zero blocchi',
    compareTitle: 'Progettato per sentirsi nativo su Windows 11.',
    compareLightAlt: 'yex in modalità chiara',
    compareSliderAria: 'Confronta modalità scura e chiara',
    compareDark: 'Modalità scura',
    compareHint: 'Trascina per confrontare',
    compareLight: 'Modalità chiara',
    bentoTab1: 'Progetti',
    bentoTab3: 'Cestino',
    bentoPaletteRow: 'Ctrl+K · 4 terminali e SHA-256',
    bentoBulkRow: 'F2 · Rinomina di massa',
    bentoSyncRow: 'Cronologia persistente (recent.json)',
    bento1Title: 'Ctrl+K contestuale, .zip e recenti',
    bento1Desc:
      '4 terminali (wt.exe), azioni sulla selezione, SHA-256 su richiesta, cronologia persistente e browser .zip.',
    menuOpen: 'Apri',
    menuOpenWith: 'Apri con yex',
    menuCopyPath: 'Google Drive ▸',
    menuProps: 'Integrazioni (config.toml)',
    bento2Title: 'Google Drive e integrazioni IA',
    bento2Desc:
      'Google Drive nativo, menu Windows 11 e integrazioni in config.toml configurabili in 1 passo con la tua IA.',
    bentoSmbSub: 'Rete locale SMB',
    bentoTrashTitle: 'Cestino',
    bentoTrashSub: 'Integrato e pronto',
    bento3Title: 'Cartelle di rete e Cestino',
    bento3Desc:
      'Le tue unità SMB e il Cestino nella stessa interfaccia, senza blocchi.',
    pillLangs: '7 lingue',
    pillTelemetry: '0 telemetria',
    pillOpenSource: 'Open source',
    pillCli: 'Anche con CLI',
    bento4Title: 'Leggero e 100 % privato',
    bento4Desc:
      '~6 MB, open source, aggiornamento automatico a eventi, 7 lingue e zero telemetria.',
    ctaTitle: 'Cambia esplora file in 10 secondi.',
    ctaDownload: 'Scarica yex (.exe)',
    docGuide: 'Guida utente',
    docIntegrations: 'Integrazioni personalizzate',
    docLlms: 'llms.txt (IA)',
    storeSoonPill: 'Presto',
    storeSoonTitle: 'Presto disponibile su Microsoft Store',
    storeSoonText: 'Microsoft Store (presto)',
    footerNavAria: 'Piè di pagina',
    footerPrivacy: 'Privacy',
    footerProjects: 'Altri progetti dello sviluppatore',
    footerAiNote: 'Traduzioni realizzate con IA.'
  }
}

let currentLang = 'es'

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key] ?? ''
}

function normalizeLang(raw) {
  if (!raw || typeof raw !== 'string') return null
  const code = raw.trim().toLowerCase().split(/[-_]/)[0]
  return SUPPORTED_LANGS.includes(code) ? code : null
}

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = normalizeLang(params.get('lang'))
    if (fromUrl) return fromUrl
  } catch {
    // Ignorar si URLSearchParams falla.
  }

  try {
    const saved = normalizeLang(localStorage.getItem(LANG_STORAGE_KEY))
    if (saved) return saved
  } catch {
    // Ignorar si localStorage no está disponible.
  }

  const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language]
  for (const candidate of browserLangs) {
    const matched = normalizeLang(candidate)
    if (matched) return matched
  }

  return 'en'
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function formatCounterNumber(val, decimals, suffix) {
  const fixed =
    decimals > 0
      ? val.toFixed(decimals).replace('.', t('decimal'))
      : String(Math.round(val))
  return `${fixed}${suffix}`
}

function refreshThemeLabels() {
  const toggle = document.getElementById('themeToggle')
  const label = toggle?.querySelector('.theme-label')
  const isDark = document.documentElement.dataset.theme !== 'light'
  if (toggle) {
    const action = isDark ? t('themeToLight') : t('themeToDark')
    toggle.setAttribute('aria-label', action)
    toggle.title = action
  }
  if (label) {
    label.textContent = isDark ? t('themeLightLabel') : t('themeDarkLabel')
  }
}

function applyLanguage(lang) {
  currentLang = normalizeLang(lang) || 'en'
  document.documentElement.lang = currentLang
  document.title = t('pageTitle')

  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.content = t('pageDesc')

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n
    if (key) el.textContent = t(key)
  })

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria
    if (key) el.setAttribute('aria-label', t(key))
  })

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.dataset.i18nAlt
    if (key) el.setAttribute('alt', t(key))
  })

  document.querySelectorAll('.counter').forEach((el) => {
    const target = Number(el.dataset.target || 0)
    const decimals = Number(el.dataset.decimals || 0)
    const suffix = el.dataset.suffix || ''
    el.textContent = formatCounterNumber(target, decimals, suffix)
  })

  const select = document.getElementById('langSelect')
  if (select && select.value !== currentLang) {
    select.value = currentLang
  }

  refreshThemeLabels()
  applyStoreState()

  const menuToggle = document.querySelector('.menu-toggle')
  const nav = document.getElementById('primary-nav')
  if (menuToggle && nav) {
    const open = nav.classList.contains('is-open')
    menuToggle.setAttribute('aria-label', open ? t('menuCloseAria') : t('menuOpenAria'))
  }
}

function initLanguage() {
  const select = document.getElementById('langSelect')
  applyLanguage(detectInitialLang())

  select?.addEventListener('change', () => {
    const next = normalizeLang(select.value) || 'en'
    applyLanguage(next)
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // Ignorar si localStorage no está disponible.
    }
  })
}

function initLinks() {
  document.querySelectorAll('[data-github-link]').forEach((link) => {
    link.href = `https://github.com/${GITHUB_REPO}`
  })

  document.querySelectorAll('[data-privacy-link]').forEach((link) => {
    link.href = PRIVACY_URL
  })

  const wingetCommand = `winget install ${WINGET_ID}`
  document.querySelectorAll('.js-winget-command').forEach((el) => {
    el.textContent = wingetCommand
  })
}

function initTheme() {
  const toggle = document.getElementById('themeToggle')
  const root = document.documentElement

  function applyTheme(theme) {
    const isDark = theme === 'dark'
    root.dataset.theme = isDark ? 'dark' : 'light'
    refreshThemeLabels()
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.content = isDark ? '#05070c' : '#f6f8fc'
    }
  }

  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark')

  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignorar si localStorage no está disponible.
    }
  })
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle')
  const nav = document.getElementById('primary-nav')
  if (!toggle || !nav) return

  function setOpen(open) {
    nav.classList.toggle('is-open', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? t('menuCloseAria') : t('menuOpenAria'))
  }

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('is-open'))
  })

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setOpen(false)
    }
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false)
      toggle.focus()
    }
  })
}

function initScrollReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'))
  if (!items.length) return

  items.forEach((el) => {
    const delay = Number(el.dataset.delay || 0)
    if (delay > 0) {
      el.style.setProperty('--reveal-delay', `${delay}ms`)
    }
  })

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'))
    return
  }

  const reveal = (el) => {
    el.classList.add('is-visible')
    observer.unobserve(el)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          reveal(entry.target)
        }
      }
    },
    { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
  )

  items.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible')
    } else {
      observer.observe(el)
    }
  })

  // Fail-safe en scrolls rápidos hasta el final de la página.
  let scrollCheckRaf = 0
  const revealAboveFold = () => {
    scrollCheckRaf = 0
    const cutoff = window.innerHeight + 20
    for (const el of items) {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= cutoff) {
          reveal(el)
        }
      }
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollCheckRaf) {
        scrollCheckRaf = window.requestAnimationFrame(revealAboveFold)
      }
    },
    { passive: true }
  )
}

function initHeroPerspective() {
  const stage = document.getElementById('heroStage')
  if (!stage || prefersReducedMotion()) return

  let rafId = 0

  const update = () => {
    rafId = 0
    const rect = stage.getBoundingClientRect()
    const vh = window.innerHeight || 800
    const start = vh * 0.82
    const end = vh * 0.24
    const raw = (start - rect.top) / Math.max(1, start - end)
    const progress = Math.min(1, Math.max(0, raw))
    const rx = (1 - progress) * 6
    const scale = 0.96 + progress * 0.04

    stage.style.setProperty('--hero-rx', `${rx.toFixed(2)}deg`)
    stage.style.setProperty('--hero-scale', scale.toFixed(4))
  }

  const schedule = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(update)
    }
  }

  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
}

function initCounters() {
  const row = document.getElementById('metricsRow')
  if (!row) return

  const counters = Array.from(row.querySelectorAll('.counter'))
  if (!counters.length) return

  const runCounters = () => {
    if (row.dataset.counted === '1') return
    row.dataset.counted = '1'

    if (prefersReducedMotion()) {
      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0)
        const decimals = Number(el.dataset.decimals || 0)
        const suffix = el.dataset.suffix || ''
        el.textContent = formatCounterNumber(target, decimals, suffix)
      })
      return
    }

    const duration = 950
    const startTime = performance.now()

    const tick = (now) => {
      const tNorm = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - tNorm, 3)

      counters.forEach((el) => {
        const from = Number(el.dataset.from ?? 0)
        const target = Number(el.dataset.target ?? 0)
        const decimals = Number(el.dataset.decimals ?? 0)
        const suffix = el.dataset.suffix || ''
        const value = from + (target - from) * eased
        el.textContent = formatCounterNumber(value, decimals, suffix)
      })

      if (tNorm < 1) {
        window.requestAnimationFrame(tick)
      }
    }

    window.requestAnimationFrame(tick)
  }

  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    runCounters()
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          runCounters()
          observer.disconnect()
          break
        }
      }
    },
    { threshold: 0.25 }
  )

  observer.observe(row)
}

function initComparator() {
  const frame = document.getElementById('themeComparator')
  const slider = document.getElementById('compareSlider')
  if (!frame || !slider) return

  let percent = 50
  let dragging = false

  const setPercent = (next) => {
    percent = Math.min(95, Math.max(5, next))
    frame.style.setProperty('--pos', `${percent.toFixed(2)}%`)
    slider.setAttribute('aria-valuenow', String(Math.round(percent)))
  }

  const updateFromClientX = (clientX) => {
    const rect = frame.getBoundingClientRect()
    if (!rect.width) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPercent(next)
  }

  frame.addEventListener('pointerdown', (event) => {
    dragging = true
    frame.classList.add('is-dragging')
    frame.setPointerCapture(event.pointerId)
    updateFromClientX(event.clientX)
  })

  frame.addEventListener('pointermove', (event) => {
    if (!dragging) return
    updateFromClientX(event.clientX)
  })

  const endDrag = (event) => {
    if (!dragging) return
    dragging = false
    frame.classList.remove('is-dragging')
    if (frame.hasPointerCapture(event.pointerId)) {
      frame.releasePointerCapture(event.pointerId)
    }
  }

  frame.addEventListener('pointerup', endDrag)
  frame.addEventListener('pointercancel', endDrag)

  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setPercent(percent - 5)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setPercent(percent + 5)
    } else if (event.key === 'Home') {
      event.preventDefault()
      setPercent(5)
    } else if (event.key === 'End') {
      event.preventDefault()
      setPercent(95)
    }
  })

  setPercent(50)
}

function initBentoSpotlight() {
  const cards = document.querySelectorAll('.bento-card')
  if (!cards.length || prefersReducedMotion()) return

  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    })
  })
}

function createStoreIcon() {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '1.8')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.setAttribute('aria-hidden', 'true')

  const bag = document.createElementNS(ns, 'path')
  bag.setAttribute('d', 'M5 8h14l-1 12H6L5 8z')
  const handle = document.createElementNS(ns, 'path')
  handle.setAttribute('d', 'M9 8V6a3 3 0 0 1 6 0v2')

  const sq1 = document.createElementNS(ns, 'rect')
  sq1.setAttribute('x', '9.2')
  sq1.setAttribute('y', '11.4')
  sq1.setAttribute('width', '2.3')
  sq1.setAttribute('height', '2.3')
  sq1.setAttribute('fill', 'currentColor')
  sq1.setAttribute('stroke', 'none')

  const sq2 = document.createElementNS(ns, 'rect')
  sq2.setAttribute('x', '12.5')
  sq2.setAttribute('y', '11.4')
  sq2.setAttribute('width', '2.3')
  sq2.setAttribute('height', '2.3')
  sq2.setAttribute('fill', 'currentColor')
  sq2.setAttribute('stroke', 'none')

  const sq3 = document.createElementNS(ns, 'rect')
  sq3.setAttribute('x', '9.2')
  sq3.setAttribute('y', '14.7')
  sq3.setAttribute('width', '2.3')
  sq3.setAttribute('height', '2.3')
  sq3.setAttribute('fill', 'currentColor')
  sq3.setAttribute('stroke', 'none')

  const sq4 = document.createElementNS(ns, 'rect')
  sq4.setAttribute('x', '12.5')
  sq4.setAttribute('y', '14.7')
  sq4.setAttribute('width', '2.3')
  sq4.setAttribute('height', '2.3')
  sq4.setAttribute('fill', 'currentColor')
  sq4.setAttribute('stroke', 'none')

  svg.append(bag, handle, sq1, sq2, sq3, sq4)
  return svg
}

function applyStoreState() {
  const url = STORE_URL.trim()

  const heroSlot = document.getElementById('heroStoreAction')
  if (heroSlot) {
    heroSlot.replaceChildren()
    if (url) {
      const link = document.createElement('a')
      link.className = 'btn btn-ghost btn-lg'
      link.href = url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.append(createStoreIcon(), document.createTextNode('Microsoft Store'))
      heroSlot.appendChild(link)
    } else {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'btn btn-ghost btn-lg btn-store-pending'
      btn.disabled = true
      btn.title = t('storeSoonTitle')
      const note = document.createElement('span')
      note.className = 'btn-pill-note'
      note.textContent = t('storeSoonPill')
      btn.append(createStoreIcon(), document.createTextNode('Microsoft Store'), note)
      heroSlot.appendChild(btn)
    }
  }

  const container = document.getElementById('storeAction')
  if (!container) return

  container.replaceChildren()

  if (url) {
    const link = document.createElement('a')
    link.className = 'quick-link'
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = 'Microsoft Store'
    container.appendChild(link)
    return
  }

  const label = document.createElement('span')
  label.className = 'store-muted'
  label.textContent = t('storeSoonText')
  container.appendChild(label)
}

function initCopyButtons() {
  const liveRegion = document.getElementById('copyStatus')

  document.querySelectorAll('.copy-btn').forEach((button) => {
    let resetTimer = null
    const stateEl = button.querySelector('.copy-state')

    button.addEventListener('click', async () => {
      const command = button.hasAttribute('data-copy-winget')
        ? `winget install ${WINGET_ID}`
        : (button.dataset.copy ?? '')

      const copied = await copyToClipboard(command)
      const feedback = copied ? t('copiedBtn') : t('copyErrBtn')
      if (stateEl) {
        stateEl.textContent = feedback
      } else {
        button.textContent = feedback
      }
      button.classList.toggle('copied', copied)

      if (liveRegion) {
        liveRegion.textContent = copied ? t('copySuccessLive') : t('copyErrLive')
      }

      window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => {
        if (stateEl) {
          stateEl.textContent = t('copyBtn')
        } else {
          button.textContent = t('copyBtn')
        }
        button.classList.remove('copied')
      }, 1600)
    })
  })
}

async function copyToClipboard(text) {
  if (!text) return false
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Intentar el método clásico como fallback.
  }

  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()

  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

function readReleaseCache() {
  try {
    const raw = sessionStorage.getItem(RELEASE_CACHE_KEY)
    if (!raw) return null
    const cached = JSON.parse(raw)
    if (
      !cached ||
      typeof cached.timestamp !== 'number' ||
      Date.now() - cached.timestamp > RELEASE_CACHE_TTL_MS
    ) {
      return null
    }
    return {
      version: typeof cached.version === 'string' ? cached.version : '',
      assets: cached.assets && typeof cached.assets === 'object' ? cached.assets : {}
    }
  } catch {
    return null
  }
}

function writeReleaseCache(release) {
  try {
    sessionStorage.setItem(
      RELEASE_CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        version: release.version,
        assets: release.assets
      })
    )
  } catch {
    // Ignorar si sessionStorage no está disponible.
  }
}

function releaseAssetUrl(assets, name) {
  const url = assets && assets[name]
  if (
    typeof url === 'string' &&
    url.startsWith(`https://github.com/${GITHUB_REPO}/`)
  ) {
    return url
  }
  return RELEASES_LATEST_URL
}

function applyRelease(release) {
  const versionEl = document.getElementById('versionBadge')
  if (versionEl && release?.version) {
    const version = release.version.trim()
    versionEl.textContent = /^v/i.test(version) ? version : `v${version}`
  }

  const assets = release?.assets ?? {}
  for (const [elementId, assetName] of RELEASE_LINKS) {
    const el = document.getElementById(elementId)
    if (el) {
      el.href = releaseAssetUrl(assets, assetName)
    }
  }
}

async function loadLatestRelease() {
  const cached = readReleaseCache()
  if (cached) {
    applyRelease(cached)
    return
  }

  try {
    const response = await fetch(API_LATEST_URL, {
      headers: { Accept: 'application/vnd.github+json' }
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const data = await response.json()
    const assets = {}
    if (Array.isArray(data?.assets)) {
      for (const asset of data.assets) {
        if (
          asset &&
          typeof asset.name === 'string' &&
          typeof asset.browser_download_url === 'string'
        ) {
          assets[asset.name] = asset.browser_download_url
        }
      }
    }

    const release = {
      version: typeof data?.tag_name === 'string' ? data.tag_name : '',
      assets
    }
    writeReleaseCache(release)
    applyRelease(release)
  } catch {
    applyRelease(null)
  }
}

function init() {
  initLinks()
  initTheme()
  initLanguage()
  initMobileMenu()
  initScrollReveal()
  initHeroPerspective()
  initCounters()
  initComparator()
  initBentoSpotlight()
  initCopyButtons()

  const year = document.getElementById('year')
  if (year) year.textContent = String(new Date().getFullYear())

  applyRelease(null)
  loadLatestRelease()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
