export const EP_LANGS = [
  'en',
  'es',
  'eu',
  'de',
  'fr',
  'it',
  'pt',
  'ja',
  'ko',
  'ru',
  'zh'
] as const

export type EplayerNovaLang = (typeof EP_LANGS)[number]

export const EP_DEFAULT_LANG: EplayerNovaLang = 'en'

export const EP_LANG_OPTIONS: Array<{
  value: EplayerNovaLang
  label: string
}> = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'eu', label: 'Euskara' },
  { value: 'de', label: 'Deutsch' },
  { value: 'fr', label: 'Français' },
  { value: 'it', label: 'Italiano' },
  { value: 'pt', label: 'Português' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'ru', label: 'Русский' },
  { value: 'zh', label: '中文' }
]

export const EP_LINKS = {
  microsoftStore:
    'https://apps.microsoft.com/detail/9mv5tdlxszx7?hl=es-ES&gl=ES',
  github: 'https://github.com/haritzmedina/EPlayerNova'
} as const

export interface EpTheme {
  id:
    | 'midnight'
    | 'full_black'
    | 'neon_drive'
    | 'terminal'
    | 'daylight'
    | 'arctic'
    | 'cloud'
    | 'pearl'
  name: string
  mode: 'dark' | 'light'
  accent: string
  bg: string
  surface: string
  text: string
}

export const EP_THEMES: EpTheme[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    mode: 'dark',
    accent: '#6750A4',
    bg: '#141218',
    surface: '#1D1B20',
    text: '#E6E0E9'
  },
  {
    id: 'full_black',
    name: 'Full Black',
    mode: 'dark',
    accent: '#FFFFFF',
    bg: '#000000',
    surface: '#1A1A1A',
    text: '#FFFFFF'
  },
  {
    id: 'neon_drive',
    name: 'Neon Drive',
    mode: 'dark',
    accent: '#FF007F',
    bg: '#0A0A1A',
    surface: '#1A1A2E',
    text: '#FFF0FF'
  },
  {
    id: 'terminal',
    name: 'Terminal',
    mode: 'dark',
    accent: '#00FF41',
    bg: '#0C0C0C',
    surface: '#1A1A1A',
    text: '#00FF41'
  },
  {
    id: 'daylight',
    name: 'Daylight',
    mode: 'light',
    accent: '#5C4B3A',
    bg: '#FAF6F0',
    surface: '#F0E9DF',
    text: '#231C16'
  },
  {
    id: 'arctic',
    name: 'Arctic',
    mode: 'light',
    accent: '#1565C0',
    bg: '#F5F9FF',
    surface: '#E3EDFA',
    text: '#0D1B2A'
  },
  {
    id: 'cloud',
    name: 'Cloud',
    mode: 'light',
    accent: '#7B9EBF',
    bg: '#F8F8FA',
    surface: '#EEEEF0',
    text: '#2C2C2E'
  },
  {
    id: 'pearl',
    name: 'Pearl',
    mode: 'light',
    accent: '#5C5C5E',
    bg: '#FBFBFD',
    surface: '#F2F2F7',
    text: '#1C1C1E'
  }
]

export type EpThemeId = EpTheme['id']

export const EP_FEATURE_ICONS = ['🌐', '✨', '🎤', '🎵', '🏷️'] as const

export interface EpGalleryItem {
  tab: string
  title: string
  desc: string
  alt: string
}

export interface EpFeatureItem {
  title: string
  desc: string
  chips: string[]
}

export interface EpPlatformItem {
  status: 'live' | 'soon'
  statusLabel: string
  title: string
  desc: string
  cta: string
}

export interface EpTrustItem {
  title: string
  desc: string
}

export interface EplayerNovaTranslation {
  pageTitle: string
  pageDescription: string
  ogImageAlt: string
  brandAria: string
  navAria: string
  navProjects: string
  navShowcase: string
  navFeatures: string
  navDownload: string
  navPrivacy: string
  navTerms: string
  navStore: string
  menuOpenAria: string
  menuCloseAria: string
  langSelectAria: string
  footerNavAria: string
  footerPrivacy: string
  footerTerms: string
  footerProjects: string
  footerContact: string
  footerAiNote: string
  lightboxClose: string
  showcaseThumbAria: string
  carouselPrev: string
  carouselNext: string
  showcaseThemeLabel: string
  showcasePlatformLabel: string
  platformPc: string
  platformMobile: string
  hero: {
    title1: string
    title2: string
    subtitle: string
    storeCta: string
    githubCta: string
    stats: Array<{ value: string; label: string }>
  }
  showcase: {
    aria: string
    zoomHint: string
    items: EpGalleryItem[]
  }
  androidShowcase: EpGalleryItem[]
  features: {
    kicker: string
    title: string
    subtitle: string
    items: EpFeatureItem[]
  }
  trust: {
    title: string
    intro: string
    items: EpTrustItem[]
  }
  download: {
    kicker: string
    title: string
    subtitle: string
    platforms: EpPlatformItem[]
  }
}

export const EP_TRANSLATIONS: Record<EplayerNovaLang, EplayerNovaTranslation> =
  {
    en: {
      pageTitle: 'EPlayer Nova — Ubiquitous Local-First Music Player',
      pageDescription:
        'EPlayer Nova is an open-source, local-first music player with private Google Drive sync across Windows, Android, Wear OS, Linux and web, plus 3D visualizers, synced lyrics and tag editing.',
      ogImageAlt: 'EPlayer Nova screenshot with the Cyberpunk City visualizer',
      brandAria: 'EPlayer Nova, home',
      navAria: 'Main navigation',
      navProjects: 'Projects',
      navShowcase: 'Showcase',
      navFeatures: 'Features',
      navDownload: 'Download',
      navPrivacy: 'Privacy',
      navTerms: 'Terms',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Open menu',
      menuCloseAria: 'Close menu',
      langSelectAria: 'Language',
      footerNavAria: 'Footer navigation',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerProjects: 'More projects by the developer',
      footerContact: 'Contact',
      footerAiNote: 'Translations made with AI.',
      lightboxClose: 'Close preview',
      showcaseThumbAria: 'Show {tab} screenshot',
      carouselPrev: 'Previous screenshot',
      carouselNext: 'Next screenshot',
      showcaseThemeLabel: 'Theme',
      showcasePlatformLabel: 'Preview platform',
      platformPc: 'PC',
      platformMobile: 'Mobile',
      hero: {
        title1: 'Your music library,',
        title2: 'everywhere you go',
        subtitle:
          'Your ubiquitous music player: resume your library and playback across PC, mobile, web and Wear OS — even on a run without your phone — privately synced with Google Drive.',
        storeCta: 'Get it from Microsoft Store',
        githubCta: 'View on GitHub',
        stats: [
          { value: 'PC · Mobile · Web · Wear OS', label: 'One library' },
          { value: '8 Visualizers & Lyrics', label: '3D & karaoke' },
          { value: 'Google Drive Sync', label: 'Private & local-first' }
        ]
      },
      showcase: {
        aria: 'Application Screenshots',
        zoomHint: 'Click image to zoom',
        items: [
          {
            tab: 'Library',
            title: 'Library',
            desc: 'Fast local library with instant search and album art cache.',
            alt: 'EPlayer Nova Library view with local tracks and instant search'
          },
          {
            tab: 'Now Playing',
            title: 'Now Playing',
            desc: 'Focused player with queue, shortcuts and Windows SMTC.',
            alt: 'EPlayer Nova Now Playing screen with album art and controls'
          },
          {
            tab: 'Synced Lyrics',
            title: 'Synced Lyrics Visualizer',
            desc: 'Karaoke-style synced LRC lyrics with an interactive timing editor.',
            alt: 'EPlayer Nova synced lyrics karaoke visualizer'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City Visualizer',
            desc: 'Neon synthwave city reacting to bass and beats in real time.',
            alt: 'EPlayer Nova Cyberpunk City 3D audio visualizer'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: 'Voxel terrain with rivers, trees and music-synced lighting.',
            alt: 'EPlayer Nova Procedural World 3D voxel visualizer'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Library',
          title: 'Library',
          desc: 'Local music in a clean, fast mobile layout.',
          alt: 'EPlayer Nova mobile Library screen'
        },
        {
          tab: 'Now Playing',
          title: 'Now Playing',
          desc: 'Album art, playback controls and queue on mobile.',
          alt: 'EPlayer Nova mobile Now Playing screen'
        },
        {
          tab: 'Synced Lyrics',
          title: 'Synced Lyrics',
          desc: 'Karaoke-style lyrics following every line on your phone.',
          alt: 'EPlayer Nova mobile synced lyrics screen'
        }
      ],
      features: {
        kicker: 'Built for Music Lovers',
        title: 'Everything your local library deserves',
        subtitle:
          'Fast on large collections, private by design and polished everywhere.',
        items: [
          {
            title: 'Ubiquitous Playback & Drive Sync',
            desc: 'Resume your library and playback across PC, mobile, web and Wear OS — even on a run without your phone — privately synced with Google Drive.',
            chips: ['PC', 'Mobile', 'Web', 'Wear OS']
          },
          {
            title: '8 Real-Time Visualizers',
            desc: 'Switch between Procedural World 3D, Cyberpunk City, Audio Surf 3D, synced lyrics and GLSL shaders.',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio & Synced LRC',
            desc: 'Read karaoke lyrics, edit timestamps and bulk-fetch missing lyrics.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Native Audio Engine',
            desc: 'Plays MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA and AIFF with native media controls.',
            chips: []
          },
          {
            title: 'Tag Editor & Last.fm',
            desc: 'Fix ID3/Vorbis tags in-app and optionally scrobble to Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacy-First & Google Drive Transparency',
        intro:
          'Your music and history stay yours — no ads, analytics SDKs or developer servers.',
        items: [
          {
            title: 'Isolated App Data',
            desc: 'Drive sync stores delta files only in your private app folder (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Minimal Scopes',
            desc: 'Requests only <code>drive.appdata</code> and <code>drive.file</code>, never your personal files.'
          },
          {
            title: 'Audio Stays Local',
            desc: 'MP3/FLAC files are never uploaded; only metadata, playlists, lyrics and visualizer timelines sync.'
          },
          {
            title: 'Full Control',
            desc: 'Disconnect Drive or Last.fm anytime in Settings, or revoke access in Google.'
          }
        ]
      },
      download: {
        kicker: 'Availability',
        title: 'Available today on Windows, everywhere soon',
        subtitle:
          'Install on Windows today; Android & Wear OS are coming soon, and Web & Linux are on GitHub.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Available Now',
            title: 'Windows 10 / 11',
            desc: 'Official MSIX on Microsoft Store with native SMTC and auto-updates.',
            cta: 'Download on Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Coming Soon',
            title: 'Android & Wear OS',
            desc: 'Google Play — soon, with standalone offline playback on Wear OS.',
            cta: 'Google Play — Soon'
          },
          {
            status: 'soon',
            statusLabel: 'Coming Soon',
            title: 'Web & Linux',
            desc: 'Web access and native Linux build from GitHub.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    es: {
      pageTitle: 'EPlayer Nova — Reproductor de música ubicuo local-first',
      pageDescription:
        'EPlayer Nova es un reproductor de música de código abierto y local-first con sincronización privada en Google Drive para Windows, Android, Wear OS, Linux y web, visualizadores 3D, letras sincronizadas y edición de etiquetas.',
      ogImageAlt: 'Captura de EPlayer Nova con el visualizador Cyberpunk City',
      brandAria: 'EPlayer Nova, inicio',
      navAria: 'Navegación principal',
      navProjects: 'Proyectos',
      navShowcase: 'Galería',
      navFeatures: 'Funciones',
      navDownload: 'Descarga',
      navPrivacy: 'Privacidad',
      navTerms: 'Términos',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Abrir menú',
      menuCloseAria: 'Cerrar menú',
      langSelectAria: 'Idioma',
      footerNavAria: 'Pie de página',
      footerPrivacy: 'Política de privacidad',
      footerTerms: 'Términos del servicio',
      footerProjects: 'Más proyectos del desarrollador',
      footerContact: 'Contacto',
      footerAiNote: 'Traducciones realizadas con IA.',
      lightboxClose: 'Cerrar vista previa',
      showcaseThumbAria: 'Mostrar captura de {tab}',
      carouselPrev: 'Captura anterior',
      carouselNext: 'Captura siguiente',
      showcaseThemeLabel: 'Tema',
      showcasePlatformLabel: 'Plataforma de vista previa',
      platformPc: 'PC',
      platformMobile: 'Móvil',
      hero: {
        title1: 'Tu música local,',
        title2: 'en todas partes',
        subtitle:
          'Tu reproductor de música ubicuo: retoma tu biblioteca y tu reproducción en PC, móvil, web y Wear OS —incluso saliendo a correr sin el móvil— con sincronización privada en Google Drive.',
        storeCta: 'Obtener en Microsoft Store',
        githubCta: 'Ver en GitHub',
        stats: [
          { value: 'PC · Móvil · Web · Wear OS', label: 'Una biblioteca' },
          { value: '8 visualizadores y letras', label: '3D y karaoke' },
          {
            value: 'Sincronización con Drive',
            label: 'Privada y local-first'
          }
        ]
      },
      showcase: {
        aria: 'Capturas de la aplicación',
        zoomHint: 'Haz clic en la imagen para ampliar',
        items: [
          {
            tab: 'Biblioteca',
            title: 'Biblioteca',
            desc: 'Biblioteca local rápida con búsqueda instantánea y caché de carátulas.',
            alt: 'Vista de Biblioteca de EPlayer Nova con pistas locales y búsqueda instantánea'
          },
          {
            tab: 'Reproduciendo',
            title: 'Reproduciendo ahora',
            desc: 'Reproductor enfocado con cola, atajos y SMTC de Windows.',
            alt: 'Pantalla Reproduciendo ahora de EPlayer Nova con carátula y controles'
          },
          {
            tab: 'Letras sincronizadas',
            title: 'Visualizador de letras sincronizadas',
            desc: 'Letras LRC sincronizadas estilo karaoke con editor de tiempos interactivo.',
            alt: 'Visualizador de letras sincronizadas estilo karaoke de EPlayer Nova'
          },
          {
            tab: 'Ciudad Cyberpunk',
            title: 'Visualizador Ciudad Cyberpunk',
            desc: 'Ciudad synthwave de neón que reacciona a graves y ritmos en tiempo real.',
            alt: 'Visualizador 3D Ciudad Cyberpunk de EPlayer Nova reactivo al audio'
          },
          {
            tab: 'Mundo procedural 3D',
            title: 'Mundo procedural 3D',
            desc: 'Terreno voxel con ríos, árboles e iluminación sincronizada con tu música.',
            alt: 'Visualizador voxel Mundo procedural 3D de EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Biblioteca',
          title: 'Biblioteca',
          desc: 'Tu música local en una interfaz móvil limpia y rápida.',
          alt: 'Pantalla Biblioteca de EPlayer Nova en móvil'
        },
        {
          tab: 'Reproduciendo',
          title: 'Reproduciendo ahora',
          desc: 'Carátula, controles y cola en un reproductor móvil enfocado.',
          alt: 'Pantalla Reproduciendo ahora de EPlayer Nova en móvil'
        },
        {
          tab: 'Letras sincronizadas',
          title: 'Letras sincronizadas',
          desc: 'Letras estilo karaoke que siguen cada línea en tu teléfono.',
          alt: 'Pantalla de letras sincronizadas de EPlayer Nova en móvil'
        }
      ],
      features: {
        kicker: 'Hecho para amantes de la música',
        title: 'Todo lo que tu biblioteca local merece',
        subtitle:
          'Rápido con colecciones grandes, privado por diseño y cuidado en todas partes.',
        items: [
          {
            title: 'Reproducción ubicua y sincronización con Drive',
            desc: 'Retoma tu biblioteca y tu reproducción en PC, móvil, web y Wear OS —incluso corriendo sin el móvil— con sincronización privada en Google Drive.',
            chips: ['PC', 'Móvil', 'Web', 'Wear OS']
          },
          {
            title: '8 visualizadores en tiempo real',
            desc: 'Cambia entre Mundo procedural 3D, Ciudad Cyberpunk, Audio Surf 3D, letras sincronizadas y shaders GLSL.',
            chips: [
              'Mundo procedural 3D',
              'Ciudad Cyberpunk',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio y LRC sincronizado',
            desc: 'Lee letras karaoke, ajusta tiempos y descarga en bloque las que falten.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Motor de audio nativo',
            desc: 'Reproduce MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA y AIFF con controles multimedia nativos.',
            chips: []
          },
          {
            title: 'Editor de etiquetas y Last.fm',
            desc: 'Corrige etiquetas ID3/Vorbis en la app y activa Last.fm si quieres.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacidad ante todo y transparencia con Google Drive',
        intro:
          'Tu música y tu historial son tuyos: sin anuncios, sin SDK de analítica y sin servidores del desarrollador.',
        items: [
          {
            title: 'Datos aislados de la app',
            desc: 'La sincronización guarda los delta solo en tu carpeta privada (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Permisos mínimos',
            desc: 'Solo solicita <code>drive.appdata</code> y <code>drive.file</code>, nunca tus archivos personales.'
          },
          {
            title: 'El audio es local',
            desc: 'Los MP3/FLAC nunca se suben; solo se sincronizan metadatos, listas, letras y líneas de visualizadores.'
          },
          {
            title: 'Control total',
            desc: 'Desconecta Drive o Last.fm en Ajustes o revoca el acceso desde Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilidad',
        title: 'Disponible hoy en Windows, pronto en todas partes',
        subtitle:
          'Instala hoy en Windows; Android y Wear OS llegan pronto, y Web y Linux están en GitHub.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponible ahora',
            title: 'Windows 10 / 11',
            desc: 'MSIX oficial en Microsoft Store con SMTC nativo y actualizaciones automáticas.',
            cta: 'Descargar en Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Próximamente',
            title: 'Android y Wear OS',
            desc: 'Google Play — pronto, con reproducción offline autónoma en Wear OS.',
            cta: 'Google Play — Próximamente'
          },
          {
            status: 'soon',
            statusLabel: 'Próximamente',
            title: 'Web y Linux',
            desc: 'Acceso web y compilación nativa para Linux desde GitHub.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    eu: {
      pageTitle: 'EPlayer Nova — Local-first musika-erreproduzitzaile ubikoa',
      pageDescription:
        'EPlayer Nova kode irekiko eta local-first musika-erreproduzitzailea da, Google Drive sinkronizazio pribatuarekin Windows, Android, Wear OS, Linux eta web plataformetarako, 3D bisualizatzaileak, letra sinkronizatuak eta etiketa-edizioa barne.',
      ogImageAlt:
        'EPlayer Nova-ren pantaila-argazkia Cyberpunk City bisualizatzailearekin',
      brandAria: 'EPlayer Nova, hasiera',
      navAria: 'Nabigazio nagusia',
      navProjects: 'Proiektuak',
      navShowcase: 'Galeria',
      navFeatures: 'Funtzioak',
      navDownload: 'Deskarga',
      navPrivacy: 'Pribatutasuna',
      navTerms: 'Baldintzak',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Ireki menua',
      menuCloseAria: 'Itxi menua',
      langSelectAria: 'Hizkuntza',
      footerNavAria: 'Orri-oina',
      footerPrivacy: 'Pribatutasun-politika',
      footerTerms: 'Zerbitzu-baldintzak',
      footerProjects: 'Garatzailearen beste proiektu batzuk',
      footerContact: 'Kontaktua',
      footerAiNote: 'Itzulpenak AA bidez eginak.',
      lightboxClose: 'Itxi aurrebista',
      showcaseThumbAria: 'Erakutsi {tab} pantaila-argazkia',
      carouselPrev: 'Aurreko pantaila-argazkia',
      carouselNext: 'Hurrengo pantaila-argazkia',
      showcaseThemeLabel: 'Gaia',
      showcasePlatformLabel: 'Aurrebistako plataforma',
      platformPc: 'PC',
      platformMobile: 'Mugikorra',
      hero: {
        title1: 'Zure musika lokala,',
        title2: 'nonahi zurekin',
        subtitle:
          'Zure musika-erreproduzitzaile ubikoa: berreskuratu liburutegia eta erreprodukzioa PC, mugikor, web eta Wear OS plataformetan —korrika egitera mugikorrik gabe atera arren ere— Google Drive-rekin modu pribatuan sinkronizatuta.',
        storeCta: 'Lortu Microsoft Store-n',
        githubCta: 'Ikusi GitHub-en',
        stats: [
          {
            value: 'PC · Mugikorra · Web · Wear OS',
            label: 'Liburutegi bakarra'
          },
          { value: '8 bisualizatzaile eta letra', label: '3D eta karaoke' },
          {
            value: 'Google Drive sinkronizazioa',
            label: 'Pribatua eta local-first'
          }
        ]
      },
      showcase: {
        aria: 'Aplikazioaren pantaila-argazkiak',
        zoomHint: 'Egin klik irudian handiagotzeko',
        items: [
          {
            tab: 'Liburutegia',
            title: 'Liburutegia',
            desc: 'Tokiko liburutegi azkarra, berehalako bilaketarekin eta azalen cachearekin.',
            alt: 'EPlayer Nova-ren Liburutegia ikuspegia tokiko pistekin eta berehalako bilaketarekin'
          },
          {
            tab: 'Joaten',
            title: 'Une honetan jotzen',
            desc: 'Erreproduzitzaile kontzentratua ilararekin, lasterbideekin eta Windows SMTC-rekin.',
            alt: 'EPlayer Nova-ren Une honetan jotzen pantaila azalarekin eta kontrolarekin'
          },
          {
            tab: 'Letra sinkronizatuak',
            title: 'Letra sinkronizatuen bisualizatzailea',
            desc: 'Karaoke estiloko LRC letra sinkronizatuak denbora-editore interaktiboarekin.',
            alt: 'EPlayer Nova-ren karaoke estiloko letra sinkronizatuen bisualizatzailea'
          },
          {
            tab: 'Cyberpunk hiria',
            title: 'Cyberpunk hiria bisualizatzailea',
            desc: 'Neon synthwave hiria, baxuei eta erritmoei denbora errealean erantzuten diena.',
            alt: 'EPlayer Nova-ren Cyberpunk hiria 3D audio-bisualizatzailea'
          },
          {
            tab: '3D mundu prozedurala',
            title: '3D mundu prozedurala',
            desc: 'Voxel-lurra ibai, zuhaitz eta musikarekin sinkronizatutako argiztapenarekin.',
            alt: 'EPlayer Nova-ren 3D mundu prozedurala voxel bisualizatzailea'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Liburutegia',
          title: 'Liburutegia',
          desc: 'Zure musika lokala mugikorreko interfaze argi eta azkarrean.',
          alt: 'EPlayer Nova-ren Liburutegia pantaila mugikorrean'
        },
        {
          tab: 'Joaten',
          title: 'Une honetan jotzen',
          desc: 'Azala, kontrolak eta ilara mugikorreko erreproduzitzaile kontzentratu batean.',
          alt: 'EPlayer Nova-ren Une honetan jotzen pantaila mugikorrean'
        },
        {
          tab: 'Letra sinkronizatuak',
          title: 'Letra sinkronizatuak',
          desc: 'Karaoke estiloko letrak, telefonoan lerro bakoitza jarraitzen dutenak.',
          alt: 'EPlayer Nova-ren letra sinkronizatuen pantaila mugikorrean'
        }
      ],
      features: {
        kicker: 'Musika-zaleentzat egina',
        title: 'Zure tokiko liburutegiak merezi duen guztia',
        subtitle:
          'Azkarra bilduma handietan, pribatua diseinuz eta zainduta nonahi.',
        items: [
          {
            title: 'Erreprodukzio ubikoa eta Drive sinkronizazioa',
            desc: 'Berreskuratu liburutegia eta erreprodukzioa PC, mugikor, web eta Wear OS plataformetan —korrika egitera mugikorrik gabe atera arren ere— Google Drive-rekin modu pribatuan sinkronizatuta.',
            chips: ['PC', 'Mugikorra', 'Web', 'Wear OS']
          },
          {
            title: '8 denbora errealeko bisualizatzaile',
            desc: 'Txandakatu 3D mundu prozedurala, Cyberpunk hiria, Audio Surf 3D, letra sinkronizatuak eta GLSL shaderren artean.',
            chips: [
              '3D mundu prozedurala',
              'Cyberpunk hiria',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio eta LRC sinkronizatua',
            desc: 'Irakurri letra karaoke, doitzen denborak eta deskargatu faltan direnak blokeka.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Audio-motor natiboa',
            desc: 'MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA eta AIFF erreproduzitzen ditu multimedia-kontrol natiboekin.',
            chips: []
          },
          {
            title: 'Etiketa-editorea eta Last.fm',
            desc: 'Konpondu ID3/Vorbis etiketak aplikazioan eta aktibatu Last.fm nahi izanez gero.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Pribatutasuna lehenik eta Google Drive gardentasuna',
        intro:
          'Zure musika eta historia zureak dira: iragarkirik ez, analitika SDKrik ez eta garatzailearen zerbitzaririk ez.',
        items: [
          {
            title: 'Aplikazio-datu isolatuak',
            desc: 'Sinkronizazioak delta-fitxategiak zure karpeta pribatuan baino ez ditu gordetzen (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Baimen-minimoak',
            desc: 'Bakarrik eskatzen ditu <code>drive.appdata</code> eta <code>drive.file</code>, ez zure fitxategi pertsonalak.'
          },
          {
            title: 'Audioa lokalean',
            desc: 'MP3/FLAC fitxategiak ez dira inoiz igotzen; metadatu, ilara, letra eta bisualizatzaileen denbora-lerroak baino ez.'
          },
          {
            title: 'Kontrol osoa',
            desc: 'Deskonektatu Drive edo Last.fm Ezarpenetatik, edo baliogabetu sarbidea Google-n.'
          }
        ]
      },
      download: {
        kicker: 'Eskuragarritasuna',
        title: 'Gaur Windows-en eskuragarri, laster nonahi',
        subtitle:
          'Instalatu gaur Windows-en; Android eta Wear OS laster iritsiko dira, eta Web eta Linux GitHub-en daude.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Orain eskuragarri',
            title: 'Windows 10 / 11',
            desc: 'MSIX ofiziala Microsoft Store-n, SMTC natiboarekin eta eguneratze automatikoekin.',
            cta: 'Deskargatu Microsoft Store-tik'
          },
          {
            status: 'soon',
            statusLabel: 'Laster',
            title: 'Android eta Wear OS',
            desc: 'Google Play — laster, Wear OS-n lineaz kanpoko erreprodukzio autonomoarekin.',
            cta: 'Google Play — Laster'
          },
          {
            status: 'soon',
            statusLabel: 'Laster',
            title: 'Web eta Linux',
            desc: 'Web sarbidea eta Linux bertsio natiboa GitHub-etik.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    de: {
      pageTitle: 'EPlayer Nova — Lokaler Musikplayer für überall',
      pageDescription:
        'EPlayer Nova ist ein quelloffener, lokal arbeitender Musikplayer mit privater Google-Drive-Synchronisierung für Windows, Android, Wear OS, Linux und Web, inklusive 3D-Visualisierern, synchronisierten Lyrics und Tag-Bearbeitung.',
      ogImageAlt:
        'Screenshot von EPlayer Nova mit dem Cyberpunk-City-Visualizer',
      brandAria: 'EPlayer Nova, Startseite',
      navAria: 'Hauptnavigation',
      navProjects: 'Projekte',
      navShowcase: 'Galerie',
      navFeatures: 'Funktionen',
      navDownload: 'Download',
      navPrivacy: 'Datenschutz',
      navTerms: 'Nutzungsbedingungen',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Menü öffnen',
      menuCloseAria: 'Menü schließen',
      langSelectAria: 'Sprache',
      footerNavAria: 'Fußzeile',
      footerPrivacy: 'Datenschutzerklärung',
      footerTerms: 'Nutzungsbedingungen',
      footerProjects: 'Weitere Projekte des Entwicklers',
      footerContact: 'Kontakt',
      footerAiNote: 'Übersetzungen mit KI erstellt.',
      lightboxClose: 'Vorschau schließen',
      showcaseThumbAria: 'Screenshot {tab} anzeigen',
      carouselPrev: 'Vorheriger Screenshot',
      carouselNext: 'Nächster Screenshot',
      showcaseThemeLabel: 'Design',
      showcasePlatformLabel: 'Vorschau-Plattform',
      platformPc: 'PC',
      platformMobile: 'Mobil',
      hero: {
        title1: 'Deine lokale Musik,',
        title2: 'überall dabei',
        subtitle:
          'Dein allgegenwärtiger Musikplayer: Setze Bibliothek und Wiedergabe auf PC, Mobilgerät, Web und Wear OS fort — sogar beim Laufen ohne Smartphone — privat über Google Drive synchronisiert.',
        storeCta: 'Im Microsoft Store erhältlich',
        githubCta: 'Auf GitHub ansehen',
        stats: [
          { value: 'PC · Mobil · Web · Wear OS', label: 'Eine Bibliothek' },
          { value: '8 Visualizer & Lyrics', label: '3D & Karaoke' },
          { value: 'Google-Drive-Sync', label: 'Privat & lokal' }
        ]
      },
      showcase: {
        aria: 'Anwendungs-Screenshots',
        zoomHint: 'Zum Vergrößern auf das Bild klicken',
        items: [
          {
            tab: 'Bibliothek',
            title: 'Bibliothek',
            desc: 'Schnelle lokale Bibliothek mit Sofortsuche und Album-Cover-Cache.',
            alt: 'EPlayer-Nova-Bibliothek mit lokalen Titeln und Sofortsuche'
          },
          {
            tab: 'Aktuelle Wiedergabe',
            title: 'Aktuelle Wiedergabe',
            desc: 'Fokussierter Player mit Warteschlange, Shortcuts und Windows-SMTC.',
            alt: 'EPlayer-Nova-Ansicht Aktuelle Wiedergabe mit Cover und Steuerung'
          },
          {
            tab: 'Synchronisierte Lyrics',
            title: 'Visualizer für synchronisierte Lyrics',
            desc: 'Karaoke-LRC-Lyrics mit interaktivem Timing-Editor.',
            alt: 'EPlayer-Nova-Visualizer für synchronisierte Lyrics'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk-City-Visualizer',
            desc: 'Neon-Synthwave-Stadt, die in Echtzeit auf Bässe und Beats reagiert.',
            alt: 'EPlayer-Nova-Visualizer Cyberpunk City'
          },
          {
            tab: 'Prozedurale 3D-Welt',
            title: 'Prozedurale 3D-Welt',
            desc: 'Voxel-Terrain mit Flüssen, Bäumen und musikgesteuertem Licht.',
            alt: 'EPlayer-Nova-Voxel-Visualizer Prozedurale 3D-Welt'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Bibliothek',
          title: 'Bibliothek',
          desc: 'Deine lokale Musik in einer klaren, schnellen mobilen Oberfläche.',
          alt: 'EPlayer-Nova-Bibliothek auf dem Smartphone'
        },
        {
          tab: 'Aktuelle Wiedergabe',
          title: 'Aktuelle Wiedergabe',
          desc: 'Cover, Wiedergabesteuerung und Warteschlange mobil.',
          alt: 'EPlayer-Nova Aktuelle Wiedergabe auf dem Smartphone'
        },
        {
          tab: 'Synchronisierte Lyrics',
          title: 'Synchronisierte Lyrics',
          desc: 'Karaoke-Lyrics, die jeder Zeile auf dem Smartphone folgen.',
          alt: 'EPlayer-Nova synchronisierte Lyrics auf dem Smartphone'
        }
      ],
      features: {
        kicker: 'Für Musikliebhaber gemacht',
        title: 'Alles, was deine lokale Bibliothek verdient',
        subtitle:
          'Schnell bei großen Sammlungen, privat von Grund auf und überall poliert.',
        items: [
          {
            title: 'Wiedergabe überall & Drive-Sync',
            desc: 'Setze Bibliothek und Wiedergabe auf PC, Mobilgerät, Web und Wear OS fort — sogar beim Laufen ohne Smartphone — privat über Google Drive synchronisiert.',
            chips: ['PC', 'Mobil', 'Web', 'Wear OS']
          },
          {
            title: '8 Echtzeit-Visualisierer',
            desc: 'Wechsle zwischen Prozedurale 3D-Welt, Cyberpunk City, Audio Surf 3D, synchronisierten Lyrics und GLSL-Shadern.',
            chips: [
              'Prozedurale 3D-Welt',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio & synchronisierte LRC',
            desc: 'Lies Karaoke-Lyrics, passe Zeitstempel an und lade fehlende Lyrics gesammelt herunter.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Nativer Audio-Engine',
            desc: 'Spielt MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA und AIFF mit nativer Mediensteuerung.',
            chips: []
          },
          {
            title: 'Tag-Editor & Last.fm',
            desc: 'Korrigiere ID3-/Vorbis-Tags in der App und aktiviere optional Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Datenschutz zuerst & Google-Drive-Transparenz',
        intro:
          'Deine Musik und dein Verlauf bleiben deine — ohne Werbung, Analytics-SDKs oder Entwickler-Server.',
        items: [
          {
            title: 'Isolierte App-Daten',
            desc: 'Drive-Sync speichert Delta-Dateien nur in deinem privaten App-Ordner (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Minimale Berechtigungen',
            desc: 'Fordert nur <code>drive.appdata</code> und <code>drive.file</code>, niemals deine persönlichen Dateien.'
          },
          {
            title: 'Audio bleibt lokal',
            desc: 'MP3/FLAC-Dateien werden nie hochgeladen; nur Metadaten, Playlists, Lyrics und Visualizer-Zeitlinien synchronisieren.'
          },
          {
            title: 'Volle Kontrolle',
            desc: 'Trenne Drive oder Last.fm jederzeit in den Einstellungen oder widerrufe den Zugriff in Google.'
          }
        ]
      },
      download: {
        kicker: 'Verfügbarkeit',
        title: 'Heute für Windows verfügbar, bald überall',
        subtitle:
          'Heute für Windows installieren; Android & Wear OS kommen bald, Web & Linux gibt es auf GitHub.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Jetzt verfügbar',
            title: 'Windows 10 / 11',
            desc: 'Offizielles MSIX im Microsoft Store mit nativem SMTC und automatischen Updates.',
            cta: 'Im Microsoft Store herunterladen'
          },
          {
            status: 'soon',
            statusLabel: 'Demnächst',
            title: 'Android & Wear OS',
            desc: 'Google Play — demnächst, mit eigenständiger Offline-Wiedergabe auf Wear OS.',
            cta: 'Google Play — Demnächst'
          },
          {
            status: 'soon',
            statusLabel: 'Demnächst',
            title: 'Web & Linux',
            desc: 'Web-Zugriff und natives Linux-Build von GitHub.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    fr: {
      pageTitle: 'EPlayer Nova — Lecteur de musique local-first ubiquitaire',
      pageDescription:
        'EPlayer Nova est un lecteur de musique open source et local-first avec synchronisation privée Google Drive sur Windows, Android, Wear OS, Linux et le Web, des visualiseurs 3D, des paroles synchronisées et l’édition des balises.',
      ogImageAlt:
        'Capture d’écran d’EPlayer Nova avec le visualiseur Cyberpunk City',
      brandAria: 'EPlayer Nova, accueil',
      navAria: 'Navigation principale',
      navProjects: 'Projets',
      navShowcase: 'Galerie',
      navFeatures: 'Fonctionnalités',
      navDownload: 'Téléchargement',
      navPrivacy: 'Confidentialité',
      navTerms: 'Conditions',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Ouvrir le menu',
      menuCloseAria: 'Fermer le menu',
      langSelectAria: 'Langue',
      footerNavAria: 'Pied de page',
      footerPrivacy: 'Politique de confidentialité',
      footerTerms: 'Conditions d’utilisation',
      footerProjects: 'Autres projets du développeur',
      footerContact: 'Contact',
      footerAiNote: 'Traductions réalisées avec l’IA.',
      lightboxClose: 'Fermer l’aperçu',
      showcaseThumbAria: 'Afficher la capture {tab}',
      carouselPrev: 'Capture précédente',
      carouselNext: 'Capture suivante',
      showcaseThemeLabel: 'Thème',
      showcasePlatformLabel: 'Plateforme d’aperçu',
      platformPc: 'PC',
      platformMobile: 'Mobile',
      hero: {
        title1: 'Votre musique locale,',
        title2: 'partout avec vous',
        subtitle:
          'Votre lecteur de musique ubiquitaire : reprenez votre bibliothèque et votre lecture sur PC, mobile, web et Wear OS — même en courant sans votre téléphone — synchronisé en privé avec Google Drive.',
        storeCta: 'Obtenir sur Microsoft Store',
        githubCta: 'Voir sur GitHub',
        stats: [
          { value: 'PC · Mobile · Web · Wear OS', label: 'Une bibliothèque' },
          { value: '8 visualiseurs et paroles', label: '3D et karaoké' },
          { value: 'Synchro Google Drive', label: 'Privée et locale' }
        ]
      },
      showcase: {
        aria: 'Captures d’écran de l’application',
        zoomHint: 'Cliquez sur l’image pour zoomer',
        items: [
          {
            tab: 'Bibliothèque',
            title: 'Bibliothèque',
            desc: 'Bibliothèque locale rapide avec recherche instantanée et cache des pochettes.',
            alt: 'Vue Bibliothèque d’EPlayer Nova avec pistes locales et recherche instantanée'
          },
          {
            tab: 'Lecture en cours',
            title: 'Lecture en cours',
            desc: 'Lecteur épuré avec file d’attente, raccourcis et SMTC Windows.',
            alt: 'Écran Lecture en cours d’EPlayer Nova avec pochette et commandes'
          },
          {
            tab: 'Paroles synchronisées',
            title: 'Visualiseur de paroles synchronisées',
            desc: 'Paroles LRC synchronisées façon karaoké avec éditeur de minutage.',
            alt: 'Visualiseur de paroles synchronisées d’EPlayer Nova'
          },
          {
            tab: 'Ville cyberpunk',
            title: 'Visualiseur Ville cyberpunk',
            desc: 'Ville synthwave néon réagissant aux basses et aux rythmes en temps réel.',
            alt: 'Visualiseur 3D Ville cyberpunk d’EPlayer Nova'
          },
          {
            tab: 'Monde procédural 3D',
            title: 'Monde procédural 3D',
            desc: 'Terrain voxel avec rivières, arbres et éclairage synchronisé sur votre musique.',
            alt: 'Visualiseur voxel Monde procédural 3D d’EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Bibliothèque',
          title: 'Bibliothèque',
          desc: 'Votre musique locale dans une interface mobile claire et rapide.',
          alt: 'Écran Bibliothèque d’EPlayer Nova sur mobile'
        },
        {
          tab: 'Lecture en cours',
          title: 'Lecture en cours',
          desc: 'Pochette, commandes et file d’attente sur mobile.',
          alt: 'Écran Lecture en cours d’EPlayer Nova sur mobile'
        },
        {
          tab: 'Paroles synchronisées',
          title: 'Paroles synchronisées',
          desc: 'Paroles façon karaoké qui suivent chaque ligne sur votre téléphone.',
          alt: 'Écran de paroles synchronisées d’EPlayer Nova sur mobile'
        }
      ],
      features: {
        kicker: 'Pensé pour les amateurs de musique',
        title: 'Tout ce que votre bibliothèque locale mérite',
        subtitle:
          'Rapide sur les grandes collections, privé par conception et soigné partout.',
        items: [
          {
            title: 'Lecture ubiquitaire et synchro Drive',
            desc: 'Reprenez votre bibliothèque et votre lecture sur PC, mobile, web et Wear OS — même en courant sans votre téléphone — synchronisé en privé avec Google Drive.',
            chips: ['PC', 'Mobile', 'Web', 'Wear OS']
          },
          {
            title: '8 visualiseurs en temps réel',
            desc: 'Passez du Monde procédural 3D à Ville cyberpunk, Audio Surf 3D, paroles synchronisées et shaders GLSL.',
            chips: [
              'Monde procédural 3D',
              'Ville cyberpunk',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio et LRC synchronisé',
            desc: 'Lisez des paroles karaoké, ajustez les minutages et téléchargez les paroles manquantes en masse.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Moteur audio natif',
            desc: 'Lit MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA et AIFF avec les commandes multimédias natives.',
            chips: []
          },
          {
            title: 'Éditeur de balises et Last.fm',
            desc: 'Corrigez les balises ID3/Vorbis dans l’app et activez Last.fm en option.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Confidentialité d’abord et transparence Google Drive',
        intro:
          'Votre musique et votre historique restent les vôtres : sans publicité, SDK d’analyse ni serveurs du développeur.',
        items: [
          {
            title: 'Données d’app isolées',
            desc: 'La synchro stocke les fichiers delta uniquement dans votre dossier privé (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Permissions minimales',
            desc: 'Ne demande que <code>drive.appdata</code> et <code>drive.file</code>, jamais vos fichiers personnels.'
          },
          {
            title: 'L’audio reste local',
            desc: 'Vos MP3/FLAC ne sont jamais envoyés ; seuls métadonnées, playlists, paroles et chronologies de visualiseurs se synchronisent.'
          },
          {
            title: 'Contrôle total',
            desc: 'Déconnectez Drive ou Last.fm dans les Paramètres ou révoquez l’accès dans Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilité',
        title: 'Disponible aujourd’hui sur Windows, bientôt partout',
        subtitle:
          'Installez dès aujourd’hui sur Windows ; Android et Wear OS arrivent bientôt, et Web et Linux sont sur GitHub.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponible maintenant',
            title: 'Windows 10 / 11',
            desc: 'MSIX officiel sur le Microsoft Store avec SMTC natif et mises à jour automatiques.',
            cta: 'Télécharger sur le Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Bientôt disponible',
            title: 'Android et Wear OS',
            desc: 'Google Play — bientôt, avec lecture hors ligne autonome sur Wear OS.',
            cta: 'Google Play — Bientôt'
          },
          {
            status: 'soon',
            statusLabel: 'Bientôt disponible',
            title: 'Web et Linux',
            desc: 'Accès web et version Linux native depuis GitHub.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    it: {
      pageTitle: 'EPlayer Nova — Lettore musicale local-first ubiquo',
      pageDescription:
        'EPlayer Nova è un lettore musicale open source e local-first con sincronizzazione privata su Google Drive per Windows, Android, Wear OS, Linux e Web, visualizzatori 3D, testi sincronizzati ed editor di tag.',
      ogImageAlt:
        'Schermata di EPlayer Nova con il visualizzatore Cyberpunk City',
      brandAria: 'EPlayer Nova, home',
      navAria: 'Navigazione principale',
      navProjects: 'Progetti',
      navShowcase: 'Galleria',
      navFeatures: 'Funzionalità',
      navDownload: 'Download',
      navPrivacy: 'Privacy',
      navTerms: 'Termini',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Apri menu',
      menuCloseAria: 'Chiudi menu',
      langSelectAria: 'Lingua',
      footerNavAria: 'Piè di pagina',
      footerPrivacy: 'Informativa sulla privacy',
      footerTerms: 'Termini di servizio',
      footerProjects: 'Altri progetti dello sviluppatore',
      footerContact: 'Contatti',
      footerAiNote: 'Traduzioni realizzate con IA.',
      lightboxClose: 'Chiudi anteprima',
      showcaseThumbAria: 'Mostra schermata {tab}',
      carouselPrev: 'Schermata precedente',
      carouselNext: 'Schermata successiva',
      showcaseThemeLabel: 'Tema',
      showcasePlatformLabel: 'Piattaforma di anteprima',
      platformPc: 'PC',
      platformMobile: 'Mobile',
      hero: {
        title1: 'La tua musica locale,',
        title2: 'sempre con te',
        subtitle:
          'Il tuo lettore musicale ubiquo: riprendi libreria e riproduzione tra PC, mobile, web e Wear OS — anche correndo senza telefono — sincronizzato in privato con Google Drive.',
        storeCta: 'Scarica da Microsoft Store',
        githubCta: 'Vedi su GitHub',
        stats: [
          { value: 'PC · Mobile · Web · Wear OS', label: 'Una libreria' },
          { value: '8 visualizzatori e testi', label: '3D e karaoke' },
          { value: 'Sync Google Drive', label: 'Privata e locale' }
        ]
      },
      showcase: {
        aria: 'Schermate dell’applicazione',
        zoomHint: 'Fai clic sull’immagine per ingrandire',
        items: [
          {
            tab: 'Libreria',
            title: 'Libreria',
            desc: 'Libreria locale veloce con ricerca istantanea e cache delle copertine.',
            alt: 'Vista Libreria di EPlayer Nova con brani locali e ricerca istantanea'
          },
          {
            tab: 'In riproduzione',
            title: 'In riproduzione',
            desc: 'Player essenziale con coda, scorciatoie e SMTC di Windows.',
            alt: 'Schermata In riproduzione di EPlayer Nova con copertina e controlli'
          },
          {
            tab: 'Testi sincronizzati',
            title: 'Visualizzatore di testi sincronizzati',
            desc: 'Testi LRC sincronizzati in stile karaoke con editor dei tempi interattivo.',
            alt: 'Visualizzatore di testi sincronizzati di EPlayer Nova'
          },
          {
            tab: 'Città cyberpunk',
            title: 'Visualizzatore Città cyberpunk',
            desc: 'Città synthwave al neon che reagisce a bassi e battiti in tempo reale.',
            alt: 'Visualizzatore 3D Città cyberpunk di EPlayer Nova'
          },
          {
            tab: 'Mondo procedurale 3D',
            title: 'Mondo procedurale 3D',
            desc: 'Terreno voxel con fiumi, alberi e luci sincronizzate con la musica.',
            alt: 'Visualizzatore voxel Mondo procedurale 3D di EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Libreria',
          title: 'Libreria',
          desc: 'La tua musica locale in un’interfaccia mobile pulita e veloce.',
          alt: 'Schermata Libreria di EPlayer Nova su mobile'
        },
        {
          tab: 'In riproduzione',
          title: 'In riproduzione',
          desc: 'Copertina, controlli e coda in un lettore mobile essenziale.',
          alt: 'Schermata In riproduzione di EPlayer Nova su mobile'
        },
        {
          tab: 'Testi sincronizzati',
          title: 'Testi sincronizzati',
          desc: 'Testi in stile karaoke che seguono ogni riga sul telefono.',
          alt: 'Schermata dei testi sincronizzati di EPlayer Nova su mobile'
        }
      ],
      features: {
        kicker: 'Pensato per gli amanti della musica',
        title: 'Tutto ciò che la tua libreria locale merita',
        subtitle:
          'Veloce su collezioni numerose, privato per design e curato ovunque.',
        items: [
          {
            title: 'Riproduzione ubiqua e sync Drive',
            desc: 'Riprendi libreria e riproduzione tra PC, mobile, web e Wear OS — anche correndo senza telefono — sincronizzate in privato con Google Drive.',
            chips: ['PC', 'Mobile', 'Web', 'Wear OS']
          },
          {
            title: '8 visualizzatori in tempo reale',
            desc: 'Passa tra Mondo procedurale 3D, Città cyberpunk, Audio Surf 3D, testi sincronizzati e shader GLSL.',
            chips: [
              'Mondo procedurale 3D',
              'Città cyberpunk',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio e LRC sincronizzati',
            desc: 'Leggi testi karaoke, regola i tempi e scarica in blocco quelli mancanti.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Motore audio nativo',
            desc: 'Riproduce MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA e AIFF con controlli multimediali nativi.',
            chips: []
          },
          {
            title: 'Editor di tag e Last.fm',
            desc: 'Correggi i tag ID3/Vorbis nell’app e attiva Last.fm se vuoi.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacy al primo posto e trasparenza Google Drive',
        intro:
          'Musica e cronologia restano tue: nessuna pubblicità, SDK di analisi o server dello sviluppatore.',
        items: [
          {
            title: 'Dati dell’app isolati',
            desc: 'La sincronizzazione salva i delta solo nella tua cartella privata (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Permessi minimi',
            desc: 'Richiede solo <code>drive.appdata</code> e <code>drive.file</code>, mai i tuoi file personali.'
          },
          {
            title: 'L’audio resta locale',
            desc: 'I file MP3/FLAC non vengono mai caricati; sincronizzano solo metadati, playlist, testi e timeline dei visualizzatori.'
          },
          {
            title: 'Controllo completo',
            desc: 'Scollega Drive o Last.fm dalle Impostazioni o revoca l’accesso in Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilità',
        title: 'Disponibile oggi su Windows, presto ovunque',
        subtitle:
          'Installa oggi su Windows; Android e Wear OS arrivano presto, Web e Linux sono su GitHub.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponibile ora',
            title: 'Windows 10 / 11',
            desc: 'MSIX ufficiale su Microsoft Store con SMTC nativo e aggiornamenti automatici.',
            cta: 'Scarica da Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'In arrivo',
            title: 'Android e Wear OS',
            desc: 'Google Play — in arrivo, con riproduzione offline autonoma su Wear OS.',
            cta: 'Google Play — In arrivo'
          },
          {
            status: 'soon',
            statusLabel: 'In arrivo',
            title: 'Web e Linux',
            desc: 'Accesso web e build Linux nativa da GitHub.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    pt: {
      pageTitle: 'EPlayer Nova — Leitor de música local-first ubíquo',
      pageDescription:
        'EPlayer Nova é um leitor de música open source e local-first com sincronização privada no Google Drive para Windows, Android, Wear OS, Linux e Web, visualizadores 3D, letras sincronizadas e edição de etiquetas.',
      ogImageAlt:
        'Captura de ecrã do EPlayer Nova com o visualizador Cyberpunk City',
      brandAria: 'EPlayer Nova, início',
      navAria: 'Navegação principal',
      navProjects: 'Projetos',
      navShowcase: 'Galeria',
      navFeatures: 'Funcionalidades',
      navDownload: 'Transferir',
      navPrivacy: 'Privacidade',
      navTerms: 'Termos',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Abrir menu',
      menuCloseAria: 'Fechar menu',
      langSelectAria: 'Idioma',
      footerNavAria: 'Rodapé',
      footerPrivacy: 'Política de privacidade',
      footerTerms: 'Termos de serviço',
      footerProjects: 'Outros projetos do programador',
      footerContact: 'Contacto',
      footerAiNote: 'Traduções feitas com IA.',
      lightboxClose: 'Fechar pré-visualização',
      showcaseThumbAria: 'Mostrar captura {tab}',
      carouselPrev: 'Captura anterior',
      carouselNext: 'Captura seguinte',
      showcaseThemeLabel: 'Tema',
      showcasePlatformLabel: 'Plataforma de pré-visualização',
      platformPc: 'PC',
      platformMobile: 'Móvel',
      hero: {
        title1: 'A sua música local,',
        title2: 'em todo o lado',
        subtitle:
          'O seu leitor de música ubíquo: retome a biblioteca e a reprodução em PC, telemóvel, web e Wear OS — mesmo a correr sem o telemóvel — sincronizado de forma privada com o Google Drive.',
        storeCta: 'Obter na Microsoft Store',
        githubCta: 'Ver no GitHub',
        stats: [
          { value: 'PC · Móvel · Web · Wear OS', label: 'Uma biblioteca' },
          { value: '8 visualizadores e letras', label: '3D e karaoke' },
          { value: 'Sincronização Drive', label: 'Privada e local' }
        ]
      },
      showcase: {
        aria: 'Capturas de ecrã da aplicação',
        zoomHint: 'Clique na imagem para ampliar',
        items: [
          {
            tab: 'Biblioteca',
            title: 'Biblioteca',
            desc: 'Biblioteca local rápida com pesquisa instantânea e cache de capas.',
            alt: 'Vista Biblioteca do EPlayer Nova com faixas locais e pesquisa instantânea'
          },
          {
            tab: 'A reproduzir',
            title: 'A reproduzir agora',
            desc: 'Leitor focado com fila, atalhos e SMTC do Windows.',
            alt: 'Ecrã A reproduzir agora do EPlayer Nova com capa e controlos'
          },
          {
            tab: 'Letras sincronizadas',
            title: 'Visualizador de letras sincronizadas',
            desc: 'Letras LRC sincronizadas ao estilo karaoke com editor de tempos.',
            alt: 'Visualizador de letras sincronizadas do EPlayer Nova'
          },
          {
            tab: 'Cidade Cyberpunk',
            title: 'Visualizador Cidade Cyberpunk',
            desc: 'Cidade synthwave de néon que reage a graves e batidas em tempo real.',
            alt: 'Visualizador 3D Cidade Cyberpunk do EPlayer Nova'
          },
          {
            tab: 'Mundo procedural 3D',
            title: 'Mundo procedural 3D',
            desc: 'Terreno voxel com rios, árvores e iluminação sincronizada com a música.',
            alt: 'Visualizador voxel Mundo procedural 3D do EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Biblioteca',
          title: 'Biblioteca',
          desc: 'A sua música local numa interface móvel limpa e rápida.',
          alt: 'Ecrã Biblioteca do EPlayer Nova no telemóvel'
        },
        {
          tab: 'A reproduzir',
          title: 'A reproduzir agora',
          desc: 'Capa, controlos e fila num leitor móvel focado.',
          alt: 'Ecrã A reproduzir agora do EPlayer Nova no telemóvel'
        },
        {
          tab: 'Letras sincronizadas',
          title: 'Letras sincronizadas',
          desc: 'Letras ao estilo karaoke que seguem cada linha no telemóvel.',
          alt: 'Ecrã de letras sincronizadas do EPlayer Nova no telemóvel'
        }
      ],
      features: {
        kicker: 'Feito para amantes de música',
        title: 'Tudo o que a sua biblioteca local merece',
        subtitle:
          'Rápido em coleções grandes, privado por conceção e cuidado em todo o lado.',
        items: [
          {
            title: 'Reprodução ubíqua e sincronização Drive',
            desc: 'Retome a biblioteca e a reprodução em PC, telemóvel, web e Wear OS — mesmo a correr sem o telemóvel — sincronizado de forma privada com o Google Drive.',
            chips: ['PC', 'Móvel', 'Web', 'Wear OS']
          },
          {
            title: '8 visualizadores em tempo real',
            desc: 'Alterne entre Mundo procedural 3D, Cidade Cyberpunk, Audio Surf 3D, letras sincronizadas e shaders GLSL.',
            chips: [
              'Mundo procedural 3D',
              'Cidade Cyberpunk',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio e LRC sincronizado',
            desc: 'Leia letras karaoke, ajuste tempos e transfira em bloco as que faltam.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Motor de áudio nativo',
            desc: 'Reproduz MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA e AIFF com controlos multimédia nativos.',
            chips: []
          },
          {
            title: 'Editor de etiquetas e Last.fm',
            desc: 'Corrija etiquetas ID3/Vorbis na app e ative o Last.fm se quiser.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacidade em primeiro lugar e transparência Drive',
        intro:
          'A sua música e histórico são seus — sem anúncios, SDKs de análise ou servidores do programador.',
        items: [
          {
            title: 'Dados da app isolados',
            desc: 'A sincronização guarda os delta apenas na sua pasta privada (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Permissões mínimas',
            desc: 'Solicita apenas <code>drive.appdata</code> e <code>drive.file</code>, nunca os seus ficheiros pessoais.'
          },
          {
            title: 'O áudio fica local',
            desc: 'Os MP3/FLAC nunca são enviados; só metadados, listas, letras e linhas de visualizadores sincronizam.'
          },
          {
            title: 'Controlo total',
            desc: 'Desligue Drive ou Last.fm nas Definições ou revogue o acesso na Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilidade',
        title: 'Disponível hoje no Windows, em breve em todo o lado',
        subtitle:
          'Instale hoje no Windows; Android e Wear OS chegam em breve, e Web e Linux estão no GitHub.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponível agora',
            title: 'Windows 10 / 11',
            desc: 'MSIX oficial na Microsoft Store com SMTC nativo e atualizações automáticas.',
            cta: 'Transferir na Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Em breve',
            title: 'Android e Wear OS',
            desc: 'Google Play — em breve, com reprodução offline autónoma no Wear OS.',
            cta: 'Google Play — Em breve'
          },
          {
            status: 'soon',
            statusLabel: 'Em breve',
            title: 'Web e Linux',
            desc: 'Acesso web e compilação Linux nativa no GitHub.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    ja: {
      pageTitle:
        'EPlayer Nova — どこでも聴けるローカルファースト音楽プレーヤー',
      pageDescription:
        'EPlayer Nova は、Windows、Android、Wear OS、Linux、Web で使えるオープンソースのローカルファースト音楽プレーヤーです。Google Drive のプライベート同期、3D ビジュアライザー、同期歌詞、タグ編集を備えています。',
      ogImageAlt:
        'Cyberpunk City ビジュアライザーを表示した EPlayer Nova のスクリーンショット',
      brandAria: 'EPlayer Nova、ホーム',
      navAria: 'メインナビゲーション',
      navProjects: 'プロジェクト',
      navShowcase: 'ギャラリー',
      navFeatures: '機能',
      navDownload: 'ダウンロード',
      navPrivacy: 'プライバシー',
      navTerms: '利用規約',
      navStore: 'Microsoft Store',
      menuOpenAria: 'メニューを開く',
      menuCloseAria: 'メニューを閉じる',
      langSelectAria: '言語',
      footerNavAria: 'フッターナビゲーション',
      footerPrivacy: 'プライバシーポリシー',
      footerTerms: '利用規約',
      footerProjects: '開発者の他のプロジェクト',
      footerContact: 'お問い合わせ',
      footerAiNote: '翻訳は AI で作成されています。',
      lightboxClose: 'プレビューを閉じる',
      showcaseThumbAria: '{tab} のスクリーンショットを表示',
      carouselPrev: '前のスクリーンショット',
      carouselNext: '次のスクリーンショット',
      showcaseThemeLabel: 'テーマ',
      showcasePlatformLabel: 'プレビューのプラットフォーム',
      platformPc: 'PC',
      platformMobile: 'モバイル',
      hero: {
        title1: 'あなたの音楽ライブラリを、',
        title2: 'どこへでも',
        subtitle:
          'どこでも聴ける音楽プレーヤー。PC、モバイル、Web、Wear OS でライブラリと再生を引き継ぎ、スマホなしのランニングにも対応。Google Drive とプライベートに同期します。',
        storeCta: 'Microsoft Store で入手',
        githubCta: 'GitHub で見る',
        stats: [
          {
            value: 'PC · モバイル · Web · Wear OS',
            label: 'ひとつのライブラリ'
          },
          { value: '8 ビジュアライザー & 歌詞', label: '3D & カラオケ' },
          {
            value: 'Google Drive 同期',
            label: 'プライベート & ローカル'
          }
        ]
      },
      showcase: {
        aria: 'アプリのスクリーンショット',
        zoomHint: '画像をクリックすると拡大します',
        items: [
          {
            tab: 'ライブラリ',
            title: 'ライブラリ',
            desc: '瞬時検索とアルバムアートキャッシュを備えた高速ローカルライブラリ。',
            alt: 'ローカルトラックと瞬時検索を表示した EPlayer Nova のライブラリ画面'
          },
          {
            tab: '再生中',
            title: '再生中',
            desc: 'キュー、ショートカット、Windows SMTC を備えた集中型プレーヤー。',
            alt: 'アルバムアートとコントロールを表示した EPlayer Nova の再生中画面'
          },
          {
            tab: '同期歌詞',
            title: '同期歌詞ビジュアライザー',
            desc: 'タイミングエディター付きのカラオケ風同期 LRC 歌詞。',
            alt: 'EPlayer Nova のカラオケ風同期歌詞ビジュアライザー'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City ビジュアライザー',
            desc: '低音とビートにリアルタイムで反応するネオン街。',
            alt: 'EPlayer Nova の Cyberpunk City 3D ビジュアライザー'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: '川、木々、音楽に同期した光を持つボクセル地形。',
            alt: 'EPlayer Nova の Procedural World 3D ボクセルビジュアライザー'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'ライブラリ',
          title: 'ライブラリ',
          desc: '見やすく軽快なモバイル画面のローカル音楽。',
          alt: 'モバイル版 EPlayer Nova のライブラリ画面'
        },
        {
          tab: '再生中',
          title: '再生中',
          desc: 'アルバムアート、再生コントロール、キューをモバイルで。',
          alt: 'モバイル版 EPlayer Nova の再生中画面'
        },
        {
          tab: '同期歌詞',
          title: '同期歌詞',
          desc: 'スマートフォンで一行ずつ追うカラオケ風歌詞。',
          alt: 'モバイル版 EPlayer Nova の同期歌詞画面'
        }
      ],
      features: {
        kicker: '音楽が好きな人のために',
        title: 'ローカルライブラリにふさわしいすべてを',
        subtitle:
          '大きなコレクションでも速く、プライバシー重視で、どこでも洗練。',
        items: [
          {
            title: 'どこでも再生 & Drive 同期',
            desc: 'PC、モバイル、Web、Wear OS でライブラリと再生を引き継ぎ、スマホなしのランニングにも対応。Google Drive でプライベートに同期します。',
            chips: ['PC', 'モバイル', 'Web', 'Wear OS']
          },
          {
            title: '8 種類のリアルタイムビジュアライザー',
            desc: 'Procedural World 3D、Cyberpunk City、Audio Surf 3D、同期歌詞、GLSL シェーダーを切り替え。',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio & 同期 LRC',
            desc: 'カラオケ歌詞を読み、タイミングを編集し、不足歌詞を一括取得。',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'ネイティブオーディオエンジン',
            desc: 'MP3、FLAC、WAV、OGG、M4A、AAC、OPUS、WMA、AIFF をネイティブメディアコントロールで再生。',
            chips: []
          },
          {
            title: 'タグエディター & Last.fm',
            desc: 'アプリ内で ID3/Vorbis タグを修正し、必要なら Last.fm 連携も。',
            chips: []
          }
        ]
      },
      trust: {
        title: 'プライバシー優先と Google Drive の透明性',
        intro:
          '音楽と履歴はあなたのもの。広告、分析 SDK、開発者のサーバーはありません。',
        items: [
          {
            title: '分離されたアプリデータ',
            desc: 'Drive 同期は差分を専用のプライベートフォルダー（<code>spaces=appDataFolder</code>）にのみ保存。'
          },
          {
            title: '最小限の権限',
            desc: '<code>drive.appdata</code> と <code>drive.file</code> のみを要求し、個人ファイルには触れません。'
          },
          {
            title: 'オーディオはローカル',
            desc: 'MP3/FLAC はアップロードされず、メタデータ、プレイリスト、歌詞、ビジュアライザー情報のみ同期。'
          },
          {
            title: '完全なコントロール',
            desc: '設定で Drive や Last.fm を解除、または Google でアクセスを取り消せます。'
          }
        ]
      },
      download: {
        kicker: '提供状況',
        title: '本日 Windows で公開中、まもなくどこでも',
        subtitle:
          'Windows は本日インストール可能。Android & Wear OS は近日公開、Web & Linux は GitHub で。',
        platforms: [
          {
            status: 'live',
            statusLabel: '提供中',
            title: 'Windows 10 / 11',
            desc: 'Microsoft Store の公式 MSIX。ネイティブ SMTC と自動更新に対応。',
            cta: 'Microsoft Store でダウンロード'
          },
          {
            status: 'soon',
            statusLabel: '近日公開',
            title: 'Android & Wear OS',
            desc: 'Google Play — 近日公開。Wear OS のオフライン再生に対応。',
            cta: 'Google Play — 近日公開'
          },
          {
            status: 'soon',
            statusLabel: '近日公開',
            title: 'Web & Linux',
            desc: 'Web アクセスと GitHub からのネイティブ Linux ビルド。',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    ko: {
      pageTitle: 'EPlayer Nova — 어디서나 쓰는 로컬 우선 음악 플레이어',
      pageDescription:
        'EPlayer Nova는 Windows, Android, Wear OS, Linux, Web을 지원하는 오픈 소스 로컬 우선 음악 플레이어로, Google Drive 비공개 동기화, 3D 비주얼라이저, 동기화 가사, 태그 편집을 제공합니다.',
      ogImageAlt: 'Cyberpunk City 비주얼라이저가 보이는 EPlayer Nova 스크린샷',
      brandAria: 'EPlayer Nova, 홈',
      navAria: '기본 내비게이션',
      navProjects: '프로젝트',
      navShowcase: '갤러리',
      navFeatures: '기능',
      navDownload: '다운로드',
      navPrivacy: '개인정보',
      navTerms: '약관',
      navStore: 'Microsoft Store',
      menuOpenAria: '메뉴 열기',
      menuCloseAria: '메뉴 닫기',
      langSelectAria: '언어',
      footerNavAria: '바닥글 내비게이션',
      footerPrivacy: '개인정보 처리방침',
      footerTerms: '서비스 이용약관',
      footerProjects: '개발자의 다른 프로젝트',
      footerContact: '문의',
      footerAiNote: 'AI로 번역되었습니다.',
      lightboxClose: '미리보기 닫기',
      showcaseThumbAria: '{tab} 스크린샷 보기',
      carouselPrev: '이전 스크린샷',
      carouselNext: '다음 스크린샷',
      showcaseThemeLabel: '테마',
      showcasePlatformLabel: '미리보기 플랫폼',
      platformPc: 'PC',
      platformMobile: '모바일',
      hero: {
        title1: '내 음악 라이브러리,',
        title2: '어디서나 함께',
        subtitle:
          '어디서나 듣는 음악 플레이어: PC, 모바일, Web, Wear OS에서 라이브러리와 재생을 이어가고, 휴대폰 없이 달리기도 지원합니다. Google Drive와 비공개로 동기화됩니다.',
        storeCta: 'Microsoft Store에서 받기',
        githubCta: 'GitHub에서 보기',
        stats: [
          {
            value: 'PC · 모바일 · Web · Wear OS',
            label: '하나의 라이브러리'
          },
          { value: '비주얼라이저 8종 & 가사', label: '3D & 노래방' },
          { value: 'Google Drive 동기화', label: '비공개 & 로컬 우선' }
        ]
      },
      showcase: {
        aria: '앱 스크린샷',
        zoomHint: '이미지를 클릭하면 확대됩니다',
        items: [
          {
            tab: '라이브러리',
            title: '라이브러리',
            desc: '즉시 검색과 앨범 아트 캐시를 갖춘 빠른 로컬 라이브러리.',
            alt: '로컬 트랙과 즉시 검색이 보이는 EPlayer Nova 라이브러리 화면'
          },
          {
            tab: '재생 중',
            title: '재생 중',
            desc: '대기열, 단축키, Windows SMTC를 갖춘 집중형 플레이어.',
            alt: '앨범 아트와 컨트롤이 보이는 EPlayer Nova 재생 중 화면'
          },
          {
            tab: '동기화 가사',
            title: '동기화 가사 비주얼라이저',
            desc: '대화형 타이밍 편집기를 갖춘 노래방식 동기화 LRC 가사.',
            alt: 'EPlayer Nova 노래방식 동기화 가사 비주얼라이저'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City 비주얼라이저',
            desc: '저음과 비트에 실시간으로 반응하는 네온 도시.',
            alt: 'EPlayer Nova Cyberpunk City 3D 비주얼라이저'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: '강, 나무, 음악에 맞춘 조명이 있는 복셀 지형.',
            alt: 'EPlayer Nova Procedural World 3D 복셀 비주얼라이저'
          }
        ]
      },
      androidShowcase: [
        {
          tab: '라이브러리',
          title: '라이브러리',
          desc: '깔끔하고 빠른 모바일 화면의 로컬 음악.',
          alt: '모바일용 EPlayer Nova 라이브러리 화면'
        },
        {
          tab: '재생 중',
          title: '재생 중',
          desc: '앨범 아트, 재생 컨트롤, 대기열을 모바일에서.',
          alt: '모바일용 EPlayer Nova 재생 중 화면'
        },
        {
          tab: '동기화 가사',
          title: '동기화 가사',
          desc: '휴대폰에서 한 줄씩 따라가는 노래방식 가사.',
          alt: '모바일용 EPlayer Nova 동기화 가사 화면'
        }
      ],
      features: {
        kicker: '음악을 사랑하는 사람을 위해',
        title: '로컬 라이브러리에 필요한 모든 것',
        subtitle:
          '큰 라이브러리에서도 빠르고, 설계부터 비공개이며, 어디서나 매끄럽습니다.',
        items: [
          {
            title: '어디서나 재생 & Drive 동기화',
            desc: 'PC, 모바일, Web, Wear OS에서 라이브러리와 재생을 이어가고, 휴대폰 없이 달리기도 지원합니다. Google Drive와 비공개로 동기화됩니다.',
            chips: ['PC', '모바일', 'Web', 'Wear OS']
          },
          {
            title: '실시간 비주얼라이저 8종',
            desc: 'Procedural World 3D, Cyberpunk City, Audio Surf 3D, 동기화 가사, GLSL 셰이더를 전환하세요.',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio & 동기화 LRC',
            desc: '노래방 가사를 읽고, 타이밍을 편집하고, 누락된 가사를 일괄 다운로드하세요.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: '네이티브 오디오 엔진',
            desc: 'MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA, AIFF를 네이티브 미디어 컨트롤로 재생합니다.',
            chips: []
          },
          {
            title: '태그 편집기 & Last.fm',
            desc: '앱에서 ID3/Vorbis 태그를 수정하고 원하면 Last.fm을 활성화하세요.',
            chips: []
          }
        ]
      },
      trust: {
        title: '개인정보 우선 & Google Drive 투명성',
        intro:
          '음악과 기록은 당신의 것 — 광고, 분석 SDK, 개발자 서버가 없습니다.',
        items: [
          {
            title: '격리된 앱 데이터',
            desc: 'Drive 동기화는 델타 파일을 전용 비공개 폴더(<code>spaces=appDataFolder</code>)에만 저장합니다.'
          },
          {
            title: '최소 권한',
            desc: '<code>drive.appdata</code>와 <code>drive.file</code>만 요청하며 개인 파일은 건드리지 않습니다.'
          },
          {
            title: '오디오는 로컬에',
            desc: 'MP3/FLAC은 업로드되지 않으며 메타데이터, 재생목록, 가사, 비주얼라이저 정보만 동기화됩니다.'
          },
          {
            title: '완전한 제어',
            desc: '설정에서 Drive나 Last.fm을 해제하거나 Google에서 액세스를 취소하세요.'
          }
        ]
      },
      download: {
        kicker: '이용 가능',
        title: '지금 Windows에서, 곧 모든 곳에서',
        subtitle:
          'Windows는 지금 설치 가능; Android & Wear OS는 곧 출시, Web & Linux는 GitHub에 있습니다.',
        platforms: [
          {
            status: 'live',
            statusLabel: '지금 이용 가능',
            title: 'Windows 10 / 11',
            desc: '네이티브 SMTC와 자동 업데이트를 갖춘 Microsoft Store 공식 MSIX.',
            cta: 'Microsoft Store에서 다운로드'
          },
          {
            status: 'soon',
            statusLabel: '출시 예정',
            title: 'Android & Wear OS',
            desc: 'Google Play — 출시 예정, Wear OS 오프라인 재생 지원.',
            cta: 'Google Play — 출시 예정'
          },
          {
            status: 'soon',
            statusLabel: '출시 예정',
            title: 'Web & Linux',
            desc: 'GitHub에서 웹 액세스와 네이티브 Linux 빌드 제공.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    ru: {
      pageTitle:
        'EPlayer Nova — локальный музыкальный плеер для любых устройств',
      pageDescription:
        'EPlayer Nova — открытый музыкальный плеер с приоритетом локальных данных и приватной синхронизацией Google Drive для Windows, Android, Wear OS, Linux и Web, 3D-визуализаторами, синхронными текстами и редактором тегов.',
      ogImageAlt: 'Скриншот EPlayer Nova с визуализатором Cyberpunk City',
      brandAria: 'EPlayer Nova, главная',
      navAria: 'Основная навигация',
      navProjects: 'Проекты',
      navShowcase: 'Галерея',
      navFeatures: 'Возможности',
      navDownload: 'Скачать',
      navPrivacy: 'Конфиденциальность',
      navTerms: 'Условия',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Открыть меню',
      menuCloseAria: 'Закрыть меню',
      langSelectAria: 'Язык',
      footerNavAria: 'Навигация в подвале',
      footerPrivacy: 'Политика конфиденциальности',
      footerTerms: 'Условия обслуживания',
      footerProjects: 'Другие проекты разработчика',
      footerContact: 'Контакты',
      footerAiNote: 'Переводы выполнены с помощью ИИ.',
      lightboxClose: 'Закрыть просмотр',
      showcaseThumbAria: 'Показать скриншот {tab}',
      carouselPrev: 'Предыдущий скриншот',
      carouselNext: 'Следующий скриншот',
      showcaseThemeLabel: 'Тема',
      showcasePlatformLabel: 'Платформа предпросмотра',
      platformPc: 'PC',
      platformMobile: 'Мобильный',
      hero: {
        title1: 'Ваша музыкальная библиотека —',
        title2: 'везде с вами',
        subtitle:
          'Музыкальный плеер для любых устройств: продолжайте библиотеку и воспроизведение на PC, мобильном, в Web и Wear OS — даже на пробежке без телефона — с приватной синхронизацией через Google Drive.',
        storeCta: 'Получить в Microsoft Store',
        githubCta: 'Открыть на GitHub',
        stats: [
          {
            value: 'PC · Мобильный · Web · Wear OS',
            label: 'Одна библиотека'
          },
          { value: '8 визуализаторов и тексты', label: '3D и караоке' },
          { value: 'Синхронизация Drive', label: 'Приватно и локально' }
        ]
      },
      showcase: {
        aria: 'Скриншоты приложения',
        zoomHint: 'Нажмите на изображение, чтобы увеличить',
        items: [
          {
            tab: 'Библиотека',
            title: 'Библиотека',
            desc: 'Быстрая локальная библиотека с мгновенным поиском и кешем обложек.',
            alt: 'Библиотека EPlayer Nova с локальными треками и мгновенным поиском'
          },
          {
            tab: 'Сейчас играет',
            title: 'Сейчас играет',
            desc: 'Сосредоточенный плеер с очередью, горячими клавишами и Windows SMTC.',
            alt: 'Экран «Сейчас играет» EPlayer Nova с обложкой и управлением'
          },
          {
            tab: 'Синхронные тексты',
            title: 'Визуализатор синхронных текстов',
            desc: 'Синхронные тексты LRC в стиле караоке с интерактивным редактором таймингов.',
            alt: 'Визуализатор синхронных текстов EPlayer Nova'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Визуализатор Cyberpunk City',
            desc: 'Неоновый синтвейв-город, реагирующий на басы и ритм в реальном времени.',
            alt: '3D-визуализатор Cyberpunk City в EPlayer Nova'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: 'Воксельный ландшафт с реками, деревьями и освещением под музыку.',
            alt: 'Воксельный визуализатор Procedural World 3D в EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Библиотека',
          title: 'Библиотека',
          desc: 'Локальная музыка в чистом и быстром мобильном интерфейсе.',
          alt: 'Мобильный экран библиотеки EPlayer Nova'
        },
        {
          tab: 'Сейчас играет',
          title: 'Сейчас играет',
          desc: 'Обложка, управление и очередь на мобильном.',
          alt: 'Мобильный экран «Сейчас играет» EPlayer Nova'
        },
        {
          tab: 'Синхронные тексты',
          title: 'Синхронные тексты',
          desc: 'Караоке-тексты, следующие за каждой строкой на телефоне.',
          alt: 'Мобильный экран синхронных текстов EPlayer Nova'
        }
      ],
      features: {
        kicker: 'Для любителей музыки',
        title: 'Всё, что заслуживает ваша локальная библиотека',
        subtitle:
          'Быстро на больших библиотеках, приватно по дизайну и отточено везде.',
        items: [
          {
            title: 'Музыка везде и синхронизация Drive',
            desc: 'Продолжайте библиотеку и воспроизведение на PC, мобильном, в Web и Wear OS — даже на пробежке без телефона — с приватной синхронизацией Google Drive.',
            chips: ['PC', 'Мобильный', 'Web', 'Wear OS']
          },
          {
            title: '8 визуализаторов в реальном времени',
            desc: 'Переключайтесь между Procedural World 3D, Cyberpunk City, Audio Surf 3D, текстами и GLSL-шейдерами.',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio и синхронный LRC',
            desc: 'Читайте караоке-тексты, правьте тайминги и массово скачивайте недостающие.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: 'Нативный аудиодвижок',
            desc: 'Воспроизводит MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA и AIFF с нативным медиауправлением.',
            chips: []
          },
          {
            title: 'Редактор тегов и Last.fm',
            desc: 'Правьте теги ID3/Vorbis в приложении и при желании включите Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Приватность прежде всего и прозрачность Google Drive',
        intro:
          'Музыка и история остаются вашими — без рекламы, аналитики и серверов разработчика.',
        items: [
          {
            title: 'Изолированные данные',
            desc: 'Синхронизация хранит дельты только в вашей приватной папке (<code>spaces=appDataFolder</code>).'
          },
          {
            title: 'Минимум разрешений',
            desc: 'Запрашивает только <code>drive.appdata</code> и <code>drive.file</code>, не ваши личные файлы.'
          },
          {
            title: 'Аудио остаётся локально',
            desc: 'MP3/FLAC не загружаются; синхронизируются только метаданные, плейлисты, тексты и таймлайны визуализаторов.'
          },
          {
            title: 'Полный контроль',
            desc: 'Отключите Drive или Last.fm в настройках или отзовите доступ в Google.'
          }
        ]
      },
      download: {
        kicker: 'Доступность',
        title: 'Уже на Windows, скоро везде',
        subtitle:
          'Установите сегодня на Windows; Android и Wear OS скоро, а Web и Linux — на GitHub.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Доступно сейчас',
            title: 'Windows 10 / 11',
            desc: 'Официальный MSIX в Microsoft Store с нативным SMTC и автообновлением.',
            cta: 'Скачать в Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Скоро',
            title: 'Android и Wear OS',
            desc: 'Google Play — скоро, с автономным офлайн-воспроизведением на Wear OS.',
            cta: 'Google Play — скоро'
          },
          {
            status: 'soon',
            statusLabel: 'Скоро',
            title: 'Web и Linux',
            desc: 'Веб-доступ и нативная сборка Linux на GitHub.',
            cta: 'GitHub / Web'
          }
        ]
      }
    },
    zh: {
      pageTitle: 'EPlayer Nova — 随处可听的本地优先音乐播放器',
      pageDescription:
        'EPlayer Nova 是一款开源、本地优先的音乐播放器，支持 Windows、Android、Wear OS、Linux 和 Web，提供 Google Drive 私密同步、3D 可视化、同步歌词和标签编辑。',
      ogImageAlt: '显示 Cyberpunk City 可视化效果的 EPlayer Nova 截图',
      brandAria: 'EPlayer Nova，首页',
      navAria: '主导航',
      navProjects: '项目',
      navShowcase: '图库',
      navFeatures: '功能',
      navDownload: '下载',
      navPrivacy: '隐私',
      navTerms: '条款',
      navStore: 'Microsoft Store',
      menuOpenAria: '打开菜单',
      menuCloseAria: '关闭菜单',
      langSelectAria: '语言',
      footerNavAria: '页脚导航',
      footerPrivacy: '隐私政策',
      footerTerms: '服务条款',
      footerProjects: '开发者的其他项目',
      footerContact: '联系',
      footerAiNote: '翻译由 AI 完成。',
      lightboxClose: '关闭预览',
      showcaseThumbAria: '显示 {tab} 截图',
      carouselPrev: '上一张截图',
      carouselNext: '下一张截图',
      showcaseThemeLabel: '主题',
      showcasePlatformLabel: '预览平台',
      platformPc: 'PC',
      platformMobile: '移动端',
      hero: {
        title1: '你的音乐库，',
        title2: '随时随地',
        subtitle:
          '随处可听的音乐播放器：在 PC、移动端、Web 和 Wear OS 间续播音乐库与播放进度，跑步不带手机也能听，并通过 Google Drive 私密同步。',
        storeCta: '从 Microsoft Store 获取',
        githubCta: '在 GitHub 查看',
        stats: [
          { value: 'PC · 移动端 · Web · Wear OS', label: '一个音乐库' },
          { value: '8 种可视化与歌词', label: '3D 与卡拉 OK' },
          { value: 'Google Drive 同步', label: '私密且本地优先' }
        ]
      },
      showcase: {
        aria: '应用截图',
        zoomHint: '点击图片放大',
        items: [
          {
            tab: '音乐库',
            title: '音乐库',
            desc: '快速本地音乐库，支持即时搜索和专辑封面缓存。',
            alt: 'EPlayer Nova 音乐库界面，显示本地曲目和即时搜索'
          },
          {
            tab: '正在播放',
            title: '正在播放',
            desc: '专注播放器，支持队列、快捷键和 Windows SMTC。',
            alt: 'EPlayer Nova 正在播放界面，显示专辑封面和控制'
          },
          {
            tab: '同步歌词',
            title: '同步歌词可视化',
            desc: '卡拉 OK 风格同步 LRC 歌词，带交互式时间编辑器。',
            alt: 'EPlayer Nova 同步歌词可视化'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City 可视化',
            desc: '随低音和节拍实时变化的霓虹合成波城市。',
            alt: 'EPlayer Nova Cyberpunk City 3D 可视化'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: '带河流、树木和音乐同步光照的体素地形。',
            alt: 'EPlayer Nova Procedural World 3D 体素可视化'
          }
        ]
      },
      androidShowcase: [
        {
          tab: '音乐库',
          title: '音乐库',
          desc: '简洁流畅的移动界面中的本地音乐。',
          alt: '移动版 EPlayer Nova 音乐库界面'
        },
        {
          tab: '正在播放',
          title: '正在播放',
          desc: '在移动端查看专辑封面、播放控制和队列。',
          alt: '移动版 EPlayer Nova 正在播放界面'
        },
        {
          tab: '同步歌词',
          title: '同步歌词',
          desc: '在手机上逐行跟随的卡拉 OK 风格歌词。',
          alt: '移动版 EPlayer Nova 同步歌词界面'
        }
      ],
      features: {
        kicker: '为音乐爱好者打造',
        title: '本地音乐库应得的一切',
        subtitle: '大型收藏依然快速，设计上注重隐私，处处精致。',
        items: [
          {
            title: '随处播放与 Drive 同步',
            desc: '在 PC、移动端、Web 和 Wear OS 间续播音乐库与进度，跑步不带手机也能听，并通过 Google Drive 私密同步。',
            chips: ['PC', '移动端', 'Web', 'Wear OS']
          },
          {
            title: '8 种实时可视化',
            desc: '在 Procedural World 3D、Cyberpunk City、Audio Surf 3D、同步歌词与 GLSL 着色器间切换。',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL'
            ]
          },
          {
            title: 'Lyrics Studio 与同步 LRC',
            desc: '阅读卡拉 OK 歌词、编辑时间戳并批量下载缺失歌词。',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh']
          },
          {
            title: '原生音频引擎',
            desc: '播放 MP3、FLAC、WAV、OGG、M4A、AAC、OPUS、WMA 和 AIFF，支持原生媒体控制。',
            chips: []
          },
          {
            title: '标签编辑器与 Last.fm',
            desc: '在应用内修正 ID3/Vorbis 标签，并可选用 Last.fm。',
            chips: []
          }
        ]
      },
      trust: {
        title: '隐私优先与 Google Drive 透明度',
        intro:
          '你的音乐和收听历史始终属于你——无广告、无分析 SDK、无开发者服务器。',
        items: [
          {
            title: '隔离的应用数据',
            desc: 'Drive 同步仅将增量文件存入你的私有应用文件夹（<code>spaces=appDataFolder</code>）。'
          },
          {
            title: '最小权限',
            desc: '仅请求 <code>drive.appdata</code> 和 <code>drive.file</code>，绝不访问个人文件。'
          },
          {
            title: '音频保留本地',
            desc: 'MP3/FLAC 永不上传；仅同步元数据、播放列表、歌词和可视化时间线。'
          },
          {
            title: '完全掌控',
            desc: '可随时在设置中断开 Drive 或 Last.fm，或在 Google 撤销访问权限。'
          }
        ]
      },
      download: {
        kicker: '可用性',
        title: '现已在 Windows 上线，即将登陆更多平台',
        subtitle:
          'Windows 今天即可安装；Android 与 Wear OS 即将推出，Web 与 Linux 已在 GitHub。',
        platforms: [
          {
            status: 'live',
            statusLabel: '现已可用',
            title: 'Windows 10 / 11',
            desc: 'Microsoft Store 官方 MSIX，支持原生 SMTC 和自动更新。',
            cta: '从 Microsoft Store 下载'
          },
          {
            status: 'soon',
            statusLabel: '即将推出',
            title: 'Android 与 Wear OS',
            desc: 'Google Play — 即将推出，Wear OS 支持独立离线播放。',
            cta: 'Google Play — 即将推出'
          },
          {
            status: 'soon',
            statusLabel: '即将推出',
            title: 'Web 与 Linux',
            desc: 'Web 访问与 GitHub 上的原生 Linux 版本。',
            cta: 'GitHub / Web'
          }
        ]
      }
    }
  }

export type EplayerNovaTranslationKey = string

export function getEplayerNovaTranslation(
  lang: EplayerNovaLang
): EplayerNovaTranslation {
  return EP_TRANSLATIONS[lang]
}
