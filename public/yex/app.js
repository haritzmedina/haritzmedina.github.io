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
    pageTitle: 'yex — Un explorador de archivos rápido y personalizable en Rust',
    pageDesc:
      'yex es un explorador de archivos rápido y personalizable escrito en Rust. Una alternativa ligera al Explorador de Windows con integraciones para tus aplicaciones.',
    brandAria: 'yex, inicio',
    navAria: 'Navegación principal',
    langSelectAria: 'Idioma',
    navSpeed: 'Velocidad',
    navSteps: 'Pasos',
    navExperience: 'Experiencia',
    navDownload: 'Descargar',
    menuOpenAria: 'Abrir menú',
    menuCloseAria: 'Cerrar menú',
    themeToLight: 'Cambiar a modo claro',
    themeToDark: 'Cambiar a modo oscuro',
    themeLightLabel: 'Claro',
    themeDarkLabel: 'Oscuro',
    heroTitle: 'Un explorador de archivos rápido y personalizable en Rust.',
    heroSubtitle:
      'Una alternativa ligera al Explorador de Windows, hecha para trabajar más rápido e integrarse con tus aplicaciones.',
    heroDownload: 'Descargar gratis',
    copyWingetAria: 'Copiar comando winget install hmsoft.yex',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado ✓',
    copyErrBtn: 'Error',
    copySuccessLive: 'Comando copiado al portapapeles.',
    copyErrLive: 'No se pudo copiar el comando.',
    heroDarkAlt: 'Interfaz de yex en modo oscuro para Windows',
    heroLightAlt: 'Interfaz de yex en modo claro para Windows',
    ogImageAlt: 'Captura de yex en modo oscuro',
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
    stepsEyebrow: 'Ctrl+K e integraciones',
    stepsTitle: 'Tres pasos para trabajar más rápido.',
    stepsTabsAria: 'Pasos de uso',
    step1Label: 'Paso 1',
    step1Title: 'Explora y selecciona',
    step1Desc:
      'Navega por tus carpetas con pestañas y vistas rápidas y selecciona cualquier archivo o carpeta.',
    step1Alt: 'yex en modo oscuro mostrando carpetas y archivos',
    step2Label: 'Paso 2',
    step2Title: 'Pulsa Ctrl+K y escribe',
    step2Desc:
      'Filtra al instante comandos, terminales y tus aplicaciones integradas sobre el elemento seleccionado.',
    step2Alt: 'Paleta Ctrl+K filtrando comandos e integraciones en yex',
    step3Label: 'Paso 3',
    step3Title: 'Personaliza tus integraciones',
    step3Desc:
      'Activa o añade tus propias herramientas (editores, terminales o asistentes de IA) desde Ajustes o config.toml.',
    step3Alt: 'Ajustes de integraciones de yex',
    viewDetails: 'Detalles',
    viewList: 'Lista',
    viewSmall: 'Iconos pequeños',
    viewLarge: 'Iconos grandes',
    viewExtra: 'Iconos gigantes',
    basicsTab1: 'Descargas',
    basicsTab2: 'Proyectos',
    basicsSearch: 'Buscar en la carpeta…',
    appChipMore: '+ tus apps',
    paletteKbd: 'Ctrl+K',
    paletteSearch: 'Escribe un comando…',
    cmdOpenTerminal: 'Abrir terminal aquí',
    cmdChangeView: 'Cambiar vista',
    cmdChangeTheme: 'Cambiar tema',
    cmdRunIntegration: 'Ejecutar integración',
    bento1Title: 'Integración con tus aplicaciones',
    bento1Desc:
      'Detecta automáticamente tus herramientas habituales (VS Code, 7-Zip, VLC, Notepad++, Terminal, Google Drive) y añade integraciones personalizadas para abrir carpetas o archivos con cualquier app, terminal o herramienta de IA desde el menú contextual y Ctrl+K.',
    bento2Title: 'Funcionalidades básicas del día a día',
    bento2Desc:
      'Pestañas en la barra superior, 5 modos de vista con zoom y miniaturas, búsqueda y filtrado instantáneo, vista previa, navegación de archivos .zip, renombrado en lote y papelera integrada.',
    bento3Title: 'Paleta rápida Ctrl+K',
    bento3Desc:
      'Pulsa Ctrl+K para lanzar acciones sobre el archivo o carpeta actual, abrir una terminal, cambiar de vista o de tema, o ejecutar cualquiera de tus integraciones sin soltar el teclado.',
    pillStartup: 'Arranque instantáneo',
    pillIdle: '0 % CPU en reposo',
    pillNetwork: 'Carpetas de red',
    pillLangs: '7 idiomas',
    pillTelemetry: '0 telemetría',
    pillOpenSource: 'Código abierto',
    bento4Title: 'Ligero, rápido y privado',
    bento4Desc:
      '~6 MB, arranque instantáneo, 0 % de CPU en reposo, carpetas de red, 7 idiomas, código abierto y cero telemetría.',
    ctaTitle: 'Cambia de explorador en 10 segundos.',
    ctaDownload: 'Descargar yex (.exe)',
    ctaPortable: 'Portable (.zip)',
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
    pageTitle: 'yex — A fast, customizable file explorer written in Rust',
    pageDesc:
      'yex is a fast, customizable file explorer written in Rust. A lightweight replacement for Windows Explorer with integrations for your apps.',
    brandAria: 'yex, home',
    navAria: 'Main navigation',
    langSelectAria: 'Language',
    navSpeed: 'Speed',
    navSteps: 'Steps',
    navExperience: 'Experience',
    navDownload: 'Download',
    menuOpenAria: 'Open menu',
    menuCloseAria: 'Close menu',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    themeLightLabel: 'Light',
    themeDarkLabel: 'Dark',
    heroTitle: 'A fast, customizable file explorer written in Rust.',
    heroSubtitle:
      'A lightweight replacement for Windows Explorer, built for speed and seamless integration with your apps.',
    heroDownload: 'Download free',
    copyWingetAria: 'Copy winget install hmsoft.yex command',
    copyBtn: 'Copy',
    copiedBtn: 'Copied ✓',
    copyErrBtn: 'Error',
    copySuccessLive: 'Command copied to clipboard.',
    copyErrLive: 'Could not copy the command.',
    heroDarkAlt: 'yex dark mode interface on Windows',
    heroLightAlt: 'yex light mode interface on Windows',
    ogImageAlt: 'Screenshot of yex in dark mode',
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
    stepsEyebrow: 'Ctrl+K & integrations',
    stepsTitle: 'Three steps to work faster.',
    stepsTabsAria: 'Usage steps',
    step1Label: 'Step 1',
    step1Title: 'Browse and select',
    step1Desc:
      'Browse your folders with tabs and fast views, then select any file or folder.',
    step1Alt: 'yex in dark mode showing folders and files',
    step2Label: 'Step 2',
    step2Title: 'Press Ctrl+K and type',
    step2Desc:
      'Instantly filter commands, terminals and your integrated apps for the selected item.',
    step2Alt: 'Ctrl+K palette filtering commands and integrations in yex',
    step3Label: 'Step 3',
    step3Title: 'Customize your integrations',
    step3Desc:
      'Enable or add your own tools (editors, terminals or AI assistants) from Settings or config.toml.',
    step3Alt: 'yex integrations settings',
    viewDetails: 'Details',
    viewList: 'List',
    viewSmall: 'Small icons',
    viewLarge: 'Large icons',
    viewExtra: 'Extra large icons',
    basicsTab1: 'Downloads',
    basicsTab2: 'Projects',
    basicsSearch: 'Search this folder…',
    appChipMore: '+ your apps',
    paletteKbd: 'Ctrl+K',
    paletteSearch: 'Type a command…',
    cmdOpenTerminal: 'Open terminal here',
    cmdChangeView: 'Change view',
    cmdChangeTheme: 'Change theme',
    cmdRunIntegration: 'Run integration',
    bento1Title: 'Integration with your apps',
    bento1Desc:
      'Automatically detects the tools you already use (VS Code, 7-Zip, VLC, Notepad++, Terminal, Google Drive) and adds custom integrations to open folders or files with any app, terminal or AI tool from the context menu and Ctrl+K.',
    bento2Title: 'Everyday essentials',
    bento2Desc:
      'Tabs in the top bar, 5 view modes with zoom and thumbnails, instant search and filtering, preview, browsing inside .zip files, batch rename, and an integrated Recycle Bin.',
    bento3Title: 'Quick palette Ctrl+K',
    bento3Desc:
      'Press Ctrl+K to run actions on the current file or folder, open a terminal, change view or theme, or launch any of your integrations without leaving the keyboard.',
    pillStartup: 'Instant startup',
    pillIdle: '0% idle CPU',
    pillNetwork: 'Network folders',
    pillLangs: '7 languages',
    pillTelemetry: '0 telemetry',
    pillOpenSource: 'Open source',
    bento4Title: 'Lightweight, fast & private',
    bento4Desc:
      '~6 MB, instant startup, 0% idle CPU, network folders, 7 languages, open source, and zero telemetry.',
    ctaTitle: 'Switch file explorers in 10 seconds.',
    ctaDownload: 'Download yex (.exe)',
    ctaPortable: 'Portable (.zip)',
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
    pageTitle: 'yex — Rust-en idatzitako fitxategi-esploratzaile azkarra eta pertsonalizagarria',
    pageDesc:
      'yex Rust-en idatzitako fitxategi-esploratzaile azkarra eta pertsonalizagarria da. Windows-eko Esploratzailearen alternatiba arina, zure aplikazioekin integratzeko.',
    brandAria: 'yex, hasiera',
    navAria: 'Nabigazio nagusia',
    langSelectAria: 'Hizkuntza',
    navSpeed: 'Abiadura',
    navSteps: 'Urratsak',
    navExperience: 'Esperientzia',
    navDownload: 'Deskargatu',
    menuOpenAria: 'Ireki menua',
    menuCloseAria: 'Itxi menua',
    themeToLight: 'Aldatu modu argira',
    themeToDark: 'Aldatu modu ilunera',
    themeLightLabel: 'Argia',
    themeDarkLabel: 'Iluna',
    heroTitle: 'Rust-en idatzitako fitxategi-esploratzaile azkarra eta pertsonalizagarria.',
    heroSubtitle:
      'Windows-eko Esploratzailearen ordezko arina, azkarrago lan egiteko eta zure aplikazioekin integratzeko prestatua.',
    heroDownload: 'Deskargatu doan',
    copyWingetAria: 'Kopiatu winget install hmsoft.yex komandoa',
    copyBtn: 'Kopiatu',
    copiedBtn: 'Kopiatuta ✓',
    copyErrBtn: 'Errorea',
    copySuccessLive: 'Komandoa arbelean kopiatu da.',
    copyErrLive: 'Ezin izan da komandoa kopiatu.',
    heroDarkAlt: 'yex interfazea modu ilunean Windows-en',
    heroLightAlt: 'yex interfazea modu argian Windows-en',
    ogImageAlt: 'yex modu iluneko pantaila-argazkia',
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
    stepsEyebrow: 'Ctrl+K eta integrazioak',
    stepsTitle: 'Hiru urrats azkarrago lan egiteko.',
    stepsTabsAria: 'Erabilera-urratsak',
    step1Label: '1. urratsa',
    step1Title: 'Arakatu eta hautatu',
    step1Desc:
      'Nabigatu zure karpetetan fitxa eta ikuspegi azkarrekin, eta hautatu edozein fitxategi edo karpeta.',
    step1Alt: 'yex modu ilunean karpetak eta fitxategiak erakusten',
    step2Label: '2. urratsa',
    step2Title: 'Sakatu Ctrl+K eta idatzi',
    step2Desc:
      'Iragazi berehala komandoak, terminalak eta zure aplikazio integratuak hautatutako elementuan.',
    step2Alt: 'Ctrl+K paleta komandoak eta integrazioak iragazten yex-en',
    step3Label: '3. urratsa',
    step3Title: 'Pertsonalizatu zure integrazioak',
    step3Desc:
      'Aktibatu edo gehitu zure tresnak (editoreak, terminalak edo AA laguntzaileak) Ezarpenetatik edo config.toml fitxategitik.',
    step3Alt: 'yex integrazioen ezarpenak',
    viewDetails: 'Xehetasunak',
    viewList: 'Zerrenda',
    viewSmall: 'Ikono txikiak',
    viewLarge: 'Ikono handiak',
    viewExtra: 'Ikono erraldoiak',
    basicsTab1: 'Deskargak',
    basicsTab2: 'Proiektuak',
    basicsSearch: 'Bilatu karpeta honetan…',
    appChipMore: '+ zure aplikazioak',
    paletteKbd: 'Ctrl+K',
    paletteSearch: 'Idatzi komando bat…',
    cmdOpenTerminal: 'Ireki terminala hemen',
    cmdChangeView: 'Aldatu ikuspegia',
    cmdChangeTheme: 'Aldatu gaia',
    cmdRunIntegration: 'Exekutatu integrazioa',
    bento1Title: 'Integrazioa zure aplikazioekin',
    bento1Desc:
      'Zure ohiko tresnak automatikoki detektatzen ditu (VS Code, 7-Zip, VLC, Notepad++, Terminala, Google Drive) eta integrazio pertsonalizatuak gehitzen ditu karpetak edo fitxategiak edozein aplikazio, terminal edo AA tresnarekin irekitzeko, menu kontestualetik eta Ctrl+K-tik.',
    bento2Title: 'Eguneroko oinarrizko funtzionalitateak',
    bento2Desc:
      'Goiko barran fitxak, 5 ikuspegi modu zoomarekin eta miniaturekin, berehalako bilaketa eta iragazketa, aurrebista, .zip fitxategien nabigazioa, lote-berrizendatzea eta zaborrontzi integratua.',
    bento3Title: 'Ctrl+K paleta azkarra',
    bento3Desc:
      'Sakatu Ctrl+K uneko fitxategian edo karpetan ekintzak exekutatzeko, terminal bat irekitzeko, ikuspegia edo gaia aldatzeko, edo zure integrazioetako edozein abiarazteko teklatua utzi gabe.',
    pillStartup: 'Berehalako abiaraztea',
    pillIdle: '% 0 CPU atsedenean',
    pillNetwork: 'Sare-karpetak',
    pillLangs: '7 hizkuntza',
    pillTelemetry: '0 telemetria',
    pillOpenSource: 'Kode irekia',
    bento4Title: 'Arina, azkarra eta pribatua',
    bento4Desc:
      '~6 MB, berehalako abiaraztea, % 0 CPU atsedenean, sare-karpetak, 7 hizkuntza, kode irekia eta zero telemetria.',
    ctaTitle: 'Aldatu esploratzailea 10 segundotan.',
    ctaDownload: 'Deskargatu yex (.exe)',
    ctaPortable: 'Portable (.zip)',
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
    pageTitle: 'yex — Un explorateur de fichiers rapide et personnalisable en Rust',
    pageDesc:
      'yex est un explorateur de fichiers rapide et personnalisable écrit en Rust. Une alternative légère à l’Explorateur Windows, avec des intégrations pour vos applications.',
    brandAria: 'yex, accueil',
    navAria: 'Navigation principale',
    langSelectAria: 'Langue',
    navSpeed: 'Vitesse',
    navSteps: 'Étapes',
    navExperience: 'Expérience',
    navDownload: 'Télécharger',
    menuOpenAria: 'Ouvrir le menu',
    menuCloseAria: 'Fermer le menu',
    themeToLight: 'Passer en mode clair',
    themeToDark: 'Passer en mode sombre',
    themeLightLabel: 'Clair',
    themeDarkLabel: 'Sombre',
    heroTitle: 'Un explorateur de fichiers rapide et personnalisable, écrit en Rust.',
    heroSubtitle:
      'Une alternative légère à l’Explorateur Windows, conçue pour travailler plus vite et s’intégrer à vos applications.',
    heroDownload: 'Télécharger gratuitement',
    copyWingetAria: 'Copier la commande winget install hmsoft.yex',
    copyBtn: 'Copier',
    copiedBtn: 'Copié ✓',
    copyErrBtn: 'Erreur',
    copySuccessLive: 'Commande copiée dans le presse-papiers.',
    copyErrLive: 'Impossible de copier la commande.',
    heroDarkAlt: 'Interface de yex en mode sombre sur Windows',
    heroLightAlt: 'Interface de yex en mode clair sur Windows',
    ogImageAlt: 'Capture de yex en mode sombre',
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
    stepsEyebrow: 'Ctrl+K et intégrations',
    stepsTitle: 'Trois étapes pour travailler plus vite.',
    stepsTabsAria: 'Étapes d’utilisation',
    step1Label: 'Étape 1',
    step1Title: 'Explorer et sélectionner',
    step1Desc:
      'Parcourez vos dossiers avec des onglets et des vues rapides, puis sélectionnez n’importe quel fichier ou dossier.',
    step1Alt: 'yex en mode sombre affichant dossiers et fichiers',
    step2Label: 'Étape 2',
    step2Title: 'Appuyez sur Ctrl+K et tapez',
    step2Desc:
      'Filtrez instantanément les commandes, terminaux et applications intégrées pour l’élément sélectionné.',
    step2Alt: 'Palette Ctrl+K filtrant commandes et intégrations dans yex',
    step3Label: 'Étape 3',
    step3Title: 'Personnalisez vos intégrations',
    step3Desc:
      'Activez ou ajoutez vos propres outils (éditeurs, terminaux ou assistants d’IA) depuis les Paramètres ou config.toml.',
    step3Alt: 'Paramètres des intégrations de yex',
    viewDetails: 'Détails',
    viewList: 'Liste',
    viewSmall: 'Petites icônes',
    viewLarge: 'Grandes icônes',
    viewExtra: 'Très grandes icônes',
    basicsTab1: 'Téléchargements',
    basicsTab2: 'Projets',
    basicsSearch: 'Rechercher dans le dossier…',
    appChipMore: '+ vos apps',
    paletteKbd: 'Ctrl+K',
    paletteSearch: 'Tapez une commande…',
    cmdOpenTerminal: 'Ouvrir un terminal ici',
    cmdChangeView: 'Changer de vue',
    cmdChangeTheme: 'Changer de thème',
    cmdRunIntegration: 'Lancer une intégration',
    bento1Title: 'Intégration avec vos applications',
    bento1Desc:
      'Détecte automatiquement vos outils habituels (VS Code, 7-Zip, VLC, Notepad++, Terminal, Google Drive) et ajoute des intégrations personnalisées pour ouvrir dossiers ou fichiers avec n’importe quelle app, terminal ou outil d’IA depuis le menu contextuel et Ctrl+K.',
    bento2Title: 'Fonctions essentielles du quotidien',
    bento2Desc:
      'Onglets dans la barre supérieure, 5 modes d’affichage avec zoom et miniatures, recherche et filtrage instantanés, aperçu, navigation dans les fichiers .zip, renommage par lot et corbeille intégrée.',
    bento3Title: 'Palette rapide Ctrl+K',
    bento3Desc:
      'Appuyez sur Ctrl+K pour lancer des actions sur le fichier ou dossier actuel, ouvrir un terminal, changer de vue ou de thème, ou exécuter l’une de vos intégrations sans quitter le clavier.',
    pillStartup: 'Démarrage instantané',
    pillIdle: '0 % CPU au repos',
    pillNetwork: 'Dossiers réseau',
    pillLangs: '7 langues',
    pillTelemetry: '0 télémétrie',
    pillOpenSource: 'Open source',
    bento4Title: 'Léger, rapide et privé',
    bento4Desc:
      '~6 Mo, démarrage instantané, 0 % de CPU au repos, dossiers réseau, 7 langues, open source et zéro télémétrie.',
    ctaTitle: 'Changez d’explorateur en 10 secondes.',
    ctaDownload: 'Télécharger yex (.exe)',
    ctaPortable: 'Portable (.zip)',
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
    pageTitle: 'yex — Ein schneller, anpassbarer Datei-Explorer in Rust',
    pageDesc:
      'yex ist ein schneller, anpassbarer Datei-Explorer, geschrieben in Rust. Eine leichte Alternative zum Windows-Explorer mit Integrationen für Ihre Apps.',
    brandAria: 'yex, Startseite',
    navAria: 'Hauptnavigation',
    langSelectAria: 'Sprache',
    navSpeed: 'Tempo',
    navSteps: 'Schritte',
    navExperience: 'Erlebnis',
    navDownload: 'Download',
    menuOpenAria: 'Menü öffnen',
    menuCloseAria: 'Menü schließen',
    themeToLight: 'Zum hellen Modus wechseln',
    themeToDark: 'Zum dunklen Modus wechseln',
    themeLightLabel: 'Hell',
    themeDarkLabel: 'Dunkel',
    heroTitle: 'Ein schneller, anpassbarer Datei-Explorer, geschrieben in Rust.',
    heroSubtitle:
      'Eine leichte Alternative zum Windows-Explorer – für schnelleres Arbeiten und die nahtlose Integration in Ihre Apps.',
    heroDownload: 'Kostenlos laden',
    copyWingetAria: 'Befehl winget install hmsoft.yex kopieren',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert ✓',
    copyErrBtn: 'Fehler',
    copySuccessLive: 'Befehl in die Zwischenablage kopiert.',
    copyErrLive: 'Befehl konnte nicht kopiert werden.',
    heroDarkAlt: 'yex im Dunkelmodus unter Windows',
    heroLightAlt: 'yex im Hellmodus unter Windows',
    ogImageAlt: 'Screenshot von yex im Dunkelmodus',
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
    stepsEyebrow: 'Strg+K & Integrationen',
    stepsTitle: 'Drei Schritte für schnelleres Arbeiten.',
    stepsTabsAria: 'Bedienungsschritte',
    step1Label: 'Schritt 1',
    step1Title: 'Durchsuchen und auswählen',
    step1Desc:
      'Navigieren Sie mit Tabs und schnellen Ansichten durch Ihre Ordner und wählen Sie eine beliebige Datei oder einen Ordner aus.',
    step1Alt: 'yex im Dunkelmodus mit Ordnern und Dateien',
    step2Label: 'Schritt 2',
    step2Title: 'Strg+K drücken und tippen',
    step2Desc:
      'Filtern Sie Befehle, Terminals und Ihre integrierten Apps für das ausgewählte Element sofort.',
    step2Alt: 'Strg+K-Palette filtert Befehle und Integrationen in yex',
    step3Label: 'Schritt 3',
    step3Title: 'Integrationen anpassen',
    step3Desc:
      'Aktivieren oder fügen Sie eigene Tools hinzu (Editoren, Terminals oder KI-Assistenten) – über die Einstellungen oder config.toml.',
    step3Alt: 'Integrationseinstellungen von yex',
    viewDetails: 'Details',
    viewList: 'Liste',
    viewSmall: 'Kleine Symbole',
    viewLarge: 'Große Symbole',
    viewExtra: 'Sehr große Symbole',
    basicsTab1: 'Downloads',
    basicsTab2: 'Projekte',
    basicsSearch: 'Ordner durchsuchen…',
    appChipMore: '+ Ihre Apps',
    paletteKbd: 'Strg+K',
    paletteSearch: 'Befehl eingeben…',
    cmdOpenTerminal: 'Terminal hier öffnen',
    cmdChangeView: 'Ansicht wechseln',
    cmdChangeTheme: 'Design wechseln',
    cmdRunIntegration: 'Integration ausführen',
    bento1Title: 'Integration mit Ihren Apps',
    bento1Desc:
      'Erkennt Ihre gewohnten Tools automatisch (VS Code, 7-Zip, VLC, Notepad++, Terminal, Google Drive) und fügt eigene Integrationen hinzu, um Ordner oder Dateien mit jeder App, jedem Terminal oder KI-Tool über das Kontextmenü und Strg+K zu öffnen.',
    bento2Title: 'Wichtige Grundfunktionen für jeden Tag',
    bento2Desc:
      'Tabs in der oberen Leiste, 5 Ansichten mit Zoom und Miniaturansichten, sofortige Suche und Filterung, Vorschau, Navigation in .zip-Dateien, Batch-Umbenennen und integrierter Papierkorb.',
    bento3Title: 'Schnellpalette Strg+K',
    bento3Desc:
      'Drücken Sie Strg+K, um Aktionen für die aktuelle Datei oder den aktuellen Ordner auszuführen, ein Terminal zu öffnen, Ansicht oder Design zu wechseln oder eine Ihrer Integrationen zu starten – ohne die Tastatur zu verlassen.',
    pillStartup: 'Sofortstart',
    pillIdle: '0 % CPU im Leerlauf',
    pillNetwork: 'Netzwerkordner',
    pillLangs: '7 Sprachen',
    pillTelemetry: '0 Telemetrie',
    pillOpenSource: 'Open Source',
    bento4Title: 'Leicht, schnell & privat',
    bento4Desc:
      '~6 MB, Sofortstart, 0 % CPU im Leerlauf, Netzwerkordner, 7 Sprachen, Open Source und null Telemetrie.',
    ctaTitle: 'Wechseln Sie den Explorer in 10 Sekunden.',
    ctaDownload: 'yex herunterladen (.exe)',
    ctaPortable: 'Portable (.zip)',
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
    pageTitle: 'yex — Um explorador de ficheiros rápido e personalizável em Rust',
    pageDesc:
      'yex é um explorador de ficheiros rápido e personalizável escrito em Rust. Uma alternativa leve ao Explorador do Windows, com integrações para as suas aplicações.',
    brandAria: 'yex, início',
    navAria: 'Navegação principal',
    langSelectAria: 'Idioma',
    navSpeed: 'Velocidade',
    navSteps: 'Passos',
    navExperience: 'Experiência',
    navDownload: 'Transferir',
    menuOpenAria: 'Abrir menu',
    menuCloseAria: 'Fechar menu',
    themeToLight: 'Mudar para modo claro',
    themeToDark: 'Mudar para modo escuro',
    themeLightLabel: 'Claro',
    themeDarkLabel: 'Escuro',
    heroTitle: 'Um explorador de ficheiros rápido e personalizável, escrito em Rust.',
    heroSubtitle:
      'Uma alternativa leve ao Explorador do Windows, feita para trabalhar mais depressa e integrar-se com as suas aplicações.',
    heroDownload: 'Transferir grátis',
    copyWingetAria: 'Copiar comando winget install hmsoft.yex',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado ✓',
    copyErrBtn: 'Erro',
    copySuccessLive: 'Comando copiado para a área de transferência.',
    copyErrLive: 'Não foi possível copiar o comando.',
    heroDarkAlt: 'Interface do yex em modo escuro no Windows',
    heroLightAlt: 'Interface do yex em modo claro no Windows',
    ogImageAlt: 'Captura do yex em modo escuro',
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
    stepsEyebrow: 'Ctrl+K e integrações',
    stepsTitle: 'Três passos para trabalhar mais depressa.',
    stepsTabsAria: 'Passos de utilização',
    step1Label: 'Passo 1',
    step1Title: 'Explorar e selecionar',
    step1Desc:
      'Navegue pelas suas pastas com separadores e vistas rápidas e selecione qualquer ficheiro ou pasta.',
    step1Alt: 'yex em modo escuro a mostrar pastas e ficheiros',
    step2Label: 'Passo 2',
    step2Title: 'Prima Ctrl+K e escreva',
    step2Desc:
      'Filtre instantaneamente comandos, terminais e as suas aplicações integradas para o item selecionado.',
    step2Alt: 'Paleta Ctrl+K a filtrar comandos e integrações no yex',
    step3Label: 'Passo 3',
    step3Title: 'Personalize as suas integrações',
    step3Desc:
      'Ative ou adicione as suas próprias ferramentas (editores, terminais ou assistentes de IA) nas Definições ou em config.toml.',
    step3Alt: 'Definições de integrações do yex',
    viewDetails: 'Detalhes',
    viewList: 'Lista',
    viewSmall: 'Ícones pequenos',
    viewLarge: 'Ícones grandes',
    viewExtra: 'Ícones gigantes',
    basicsTab1: 'Transferências',
    basicsTab2: 'Projetos',
    basicsSearch: 'Pesquisar nesta pasta…',
    appChipMore: '+ as suas apps',
    paletteKbd: 'Ctrl+K',
    paletteSearch: 'Escreva um comando…',
    cmdOpenTerminal: 'Abrir terminal aqui',
    cmdChangeView: 'Mudar de vista',
    cmdChangeTheme: 'Mudar de tema',
    cmdRunIntegration: 'Executar integração',
    bento1Title: 'Integração com as suas aplicações',
    bento1Desc:
      'Deteta automaticamente as suas ferramentas habituais (VS Code, 7-Zip, VLC, Notepad++, Terminal, Google Drive) e adiciona integrações personalizadas para abrir pastas ou ficheiros com qualquer aplicação, terminal ou ferramenta de IA a partir do menu de contexto e Ctrl+K.',
    bento2Title: 'Funcionalidades básicas do dia a dia',
    bento2Desc:
      'Separadores na barra superior, 5 modos de vista com zoom e miniaturas, pesquisa e filtragem instantâneas, pré-visualização, navegação em ficheiros .zip, renomeação em lote e reciclagem integrada.',
    bento3Title: 'Paleta rápida Ctrl+K',
    bento3Desc:
      'Prima Ctrl+K para executar ações no ficheiro ou pasta atual, abrir um terminal, mudar de vista ou de tema, ou executar qualquer uma das suas integrações sem largar o teclado.',
    pillStartup: 'Arranque instantâneo',
    pillIdle: '0 % CPU em repouso',
    pillNetwork: 'Pastas de rede',
    pillLangs: '7 idiomas',
    pillTelemetry: '0 telemetria',
    pillOpenSource: 'Código aberto',
    bento4Title: 'Leve, rápido e privado',
    bento4Desc:
      '~6 MB, arranque instantâneo, 0 % de CPU em repouso, pastas de rede, 7 idiomas, código aberto e zero telemetria.',
    ctaTitle: 'Mude de explorador em 10 segundos.',
    ctaDownload: 'Transferir yex (.exe)',
    ctaPortable: 'Portátil (.zip)',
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
    pageTitle: 'yex — Un esplora file veloce e personalizzabile scritto in Rust',
    pageDesc:
      'yex è un esplora file veloce e personalizzabile scritto in Rust. Un’alternativa leggera a Esplora file di Windows, con integrazioni per le tue app.',
    brandAria: 'yex, inizio',
    navAria: 'Navigazione principale',
    langSelectAria: 'Lingua',
    navSpeed: 'Velocità',
    navSteps: 'Passi',
    navExperience: 'Esperienza',
    navDownload: 'Scarica',
    menuOpenAria: 'Apri menu',
    menuCloseAria: 'Chiudi menu',
    themeToLight: 'Passa alla modalità chiara',
    themeToDark: 'Passa alla modalità scura',
    themeLightLabel: 'Chiaro',
    themeDarkLabel: 'Scuro',
    heroTitle: 'Un esplora file veloce e personalizzabile, scritto in Rust.',
    heroSubtitle:
      'Un’alternativa leggera a Esplora file di Windows, pensata per lavorare più velocemente e integrarsi con le tue app.',
    heroDownload: 'Scarica gratis',
    copyWingetAria: 'Copia comando winget install hmsoft.yex',
    copyBtn: 'Copia',
    copiedBtn: 'Copiato ✓',
    copyErrBtn: 'Errore',
    copySuccessLive: 'Comando copiato negli appunti.',
    copyErrLive: 'Impossibile copiare il comando.',
    heroDarkAlt: 'Interfaccia di yex in modalità scura su Windows',
    heroLightAlt: 'Interfaccia di yex in modalità chiara su Windows',
    ogImageAlt: 'Schermata di yex in modalità scura',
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
    stepsEyebrow: 'Ctrl+K e integrazioni',
    stepsTitle: 'Tre passi per lavorare più velocemente.',
    stepsTabsAria: 'Passi di utilizzo',
    step1Label: 'Passo 1',
    step1Title: 'Esplora e seleziona',
    step1Desc:
      'Naviga le tue cartelle con schede e viste rapide e seleziona qualsiasi file o cartella.',
    step1Alt: 'yex in modalità scura con cartelle e file',
    step2Label: 'Passo 2',
    step2Title: 'Premi Ctrl+K e scrivi',
    step2Desc:
      'Filtra istantaneamente comandi, terminali e le tue app integrate per l’elemento selezionato.',
    step2Alt: 'Palette Ctrl+K che filtra comandi e integrazioni in yex',
    step3Label: 'Passo 3',
    step3Title: 'Personalizza le tue integrazioni',
    step3Desc:
      'Attiva o aggiungi i tuoi strumenti (editor, terminali o assistenti IA) dalle Impostazioni o da config.toml.',
    step3Alt: 'Impostazioni delle integrazioni di yex',
    viewDetails: 'Dettagli',
    viewList: 'Elenco',
    viewSmall: 'Icone piccole',
    viewLarge: 'Icone grandi',
    viewExtra: 'Icone giganti',
    basicsTab1: 'Download',
    basicsTab2: 'Progetti',
    basicsSearch: 'Cerca nella cartella…',
    appChipMore: '+ le tue app',
    paletteKbd: 'Ctrl+K',
    paletteSearch: 'Scrivi un comando…',
    cmdOpenTerminal: 'Apri terminale qui',
    cmdChangeView: 'Cambia vista',
    cmdChangeTheme: 'Cambia tema',
    cmdRunIntegration: 'Esegui integrazione',
    bento1Title: 'Integrazione con le tue app',
    bento1Desc:
      'Rileva automaticamente i tuoi strumenti abituali (VS Code, 7-Zip, VLC, Notepad++, Terminale, Google Drive) e aggiunge integrazioni personalizzate per aprire cartelle o file con qualsiasi app, terminale o strumento di IA dal menu contestuale e Ctrl+K.',
    bento2Title: 'Funzioni essenziali di ogni giorno',
    bento2Desc:
      'Schede nella barra superiore, 5 modalità di visualizzazione con zoom e anteprime, ricerca e filtro istantanei, anteprima, navigazione nei file .zip, rinomina in blocco e cestino integrato.',
    bento3Title: 'Palette rapida Ctrl+K',
    bento3Desc:
      'Premi Ctrl+K per avviare azioni sul file o sulla cartella corrente, aprire un terminale, cambiare vista o tema o eseguire una delle tue integrazioni senza lasciare la tastiera.',
    pillStartup: 'Avvio istantaneo',
    pillIdle: '0 % di CPU a riposo',
    pillNetwork: 'Cartelle di rete',
    pillLangs: '7 lingue',
    pillTelemetry: '0 telemetria',
    pillOpenSource: 'Open source',
    bento4Title: 'Leggero, veloce e privato',
    bento4Desc:
      '~6 MB, avvio istantaneo, 0 % di CPU a riposo, cartelle di rete, 7 lingue, open source e zero telemetria.',
    ctaTitle: 'Cambia esplora file in 10 secondi.',
    ctaDownload: 'Scarica yex (.exe)',
    ctaPortable: 'Portable (.zip)',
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

  const metaBindings = [
    ['meta[name="description"]', 'pageDesc'],
    ['meta[property="og:title"]', 'pageTitle'],
    ['meta[property="og:description"]', 'pageDesc'],
    ['meta[property="og:image:alt"]', 'ogImageAlt'],
    ['meta[name="twitter:title"]', 'pageTitle'],
    ['meta[name="twitter:description"]', 'pageDesc'],
    ['meta[name="twitter:image:alt"]', 'ogImageAlt']
  ]
  for (const [selector, key] of metaBindings) {
    const el = document.querySelector(selector)
    if (el) el.setAttribute('content', t(key))
  }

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

function initSteps() {
  const shell = document.querySelector('[data-steps]')
  if (!shell) return

  const tabs = Array.from(shell.querySelectorAll('[role="tab"]'))
  const panels = Array.from(shell.querySelectorAll('[role="tabpanel"]'))
  if (!tabs.length || !panels.length) return

  const activate = (index, focusTab) => {
    const next = ((index % tabs.length) + tabs.length) % tabs.length
    tabs.forEach((tab, i) => {
      const active = i === next
      tab.classList.toggle('is-active', active)
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
      if (active && focusTab) tab.focus()
    })
    panels.forEach((panel, i) => {
      const active = i === next
      panel.classList.toggle('is-active', active)
      panel.hidden = !active
    })
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index, false))
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault()
        activate(index + 1, true)
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault()
        activate(index - 1, true)
      } else if (event.key === 'Home') {
        event.preventDefault()
        activate(0, true)
      } else if (event.key === 'End') {
        event.preventDefault()
        activate(tabs.length - 1, true)
      }
    })
  })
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

    const release = { assets }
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
  initSteps()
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
