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

export const EP_FEATURE_ICONS = ['✨', '🎤', '🎵', '🏷️', '☁️'] as const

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
      pageTitle: 'EPlayer Nova — Local-First Cross-Platform Music Player',
      pageDescription:
        'EPlayer Nova is an open-source, local-first cross-platform music player for Windows, Android, Wear OS, Linux, and Web featuring 3D audio visualizers, Lyrics Studio, metadata editing, and Google Drive sync.',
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
      hero: {
        title1: 'Your music library,',
        title2: 'fast and simple',
        subtitle:
          'A high-performance, privacy-first music player built with Flutter. Pair your local FLAC & MP3 collection with 3D audio-reactive visualizers, Lyrics Studio, built-in tag editing, and optional Google Drive sync.',
        storeCta: 'Get it from Microsoft Store',
        githubCta: 'View on GitHub',
        stats: [
          { value: '9+ Formats', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 Visualizers', label: 'GLSL & 3D Voxel' },
          { value: '11 Languages', label: '& 8 Material 3 Themes' }
        ]
      },
      showcase: {
        aria: 'Application Screenshots',
        zoomHint: 'Click image to zoom',
        items: [
          {
            tab: 'Library',
            title: 'Library',
            desc: 'Fast paginated local library with instant search, smart suggestions, and album art caching.',
            alt: 'EPlayer Nova Library view with thousands of local tracks and instant search'
          },
          {
            tab: 'Now Playing',
            title: 'Now Playing',
            desc: 'Distraction-free Now Playing stage with dynamic queues, keyboard shortcuts, and native Windows SMTC.',
            alt: 'EPlayer Nova Now Playing screen with album cover art and playback controls'
          },
          {
            tab: 'Synced Lyrics',
            title: 'Synced Lyrics Visualizer',
            desc: 'Karaoke-style synchronized LRC lyrics powered by Lyrics Studio with interactive timing editor and multi-source fetch.',
            alt: 'EPlayer Nova Synced Lyrics karaoke visualizer'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City Visualizer',
            desc: 'Neon synthwave streetscape reacting to bass, beats, and frequency bands in real time.',
            alt: 'EPlayer Nova Cyberpunk City 3D audio-reactive visualizer'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: 'Real-time 3D voxel terrain generator with cubes, rivers, trees, and atmospheric lighting synced to your music.',
            alt: 'EPlayer Nova Procedural World 3D voxel audio visualizer'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Library',
          title: 'Library',
          desc: 'Your local music collection in a clean, fast mobile layout with instant search and album artwork.',
          alt: 'EPlayer Nova Android Library screen showing local tracks'
        },
        {
          tab: 'Now Playing',
          title: 'Now Playing',
          desc: 'Album art, playback controls, and queue access in a focused mobile player.',
          alt: 'EPlayer Nova Android Now Playing screen with album art and controls'
        },
        {
          tab: 'Synced Lyrics',
          title: 'Synced Lyrics',
          desc: 'Karaoke-style synchronized lyrics that follow every line on your phone.',
          alt: 'EPlayer Nova Android Synced Lyrics screen'
        }
      ],
      features: {
        kicker: 'Built for Music Lovers',
        title: 'Everything your local library deserves',
        subtitle:
          'Engineered for speed on large collections without compromising visual polish or privacy.',
        items: [
          {
            title: '8 Real-Time Audio Visualizers',
            desc: 'Switch on the fly between Procedural World 3D (voxel terrain), Cyberpunk City, Audio Surf 3D, Synced Lyrics, GLSL Audio Tunnel, Particle Pulse, and precision frequency spectrums driven by cached acoustic timelines.',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL Shaders'
            ]
          },
          {
            title: 'Lyrics Studio & Synced LRC',
            desc: 'Read karaoke-style synced lyrics, fine-tune line timestamps interactively, preview matches across sources, or bulk-download missing lyrics for your entire library with smart throttling.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Timing Editor']
          },
          {
            title: 'Native Audio Engine',
            desc: 'Play MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA, and AIFF with Windows Explorer file associations, SMTC lock-screen controls, Android MediaSession, and Bluetooth AVRCP.',
            chips: []
          },
          {
            title: 'ID3 / Vorbis Tag Editor',
            desc: 'Fix titles, artists, albums, and metadata right inside the app, with optional online lookup powered by MusicBrainz, Discogs, and AcoustID fingerprinting.',
            chips: []
          },
          {
            title: 'Drive Sync & Last.fm',
            desc: 'Sync playlists, favorites, play counts, lyrics, and settings across devices via Google Drive App Data, export portable <code>.epbak</code> archives, and enable optional Last.fm scrobbling.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacy-First & Google Drive Transparency',
        intro:
          'EPlayer Nova is engineered so your music files and listening history stay under your control. There are no ads, no analytics SDKs, and no developer-owned cloud servers.',
        items: [
          {
            title: 'Isolated App Data Storage',
            desc: 'Optional Google Drive sync stores delta files exclusively in your private Application Data folder (<code>spaces=appDataFolder</code>), hidden from other apps.'
          },
          {
            title: 'Strict Scope Boundaries',
            desc: 'Requests only <code>drive.appdata</code> and <code>drive.file</code>. EPlayer Nova cannot view, scan, or modify any of your personal Google Drive documents or photos.'
          },
          {
            title: 'Audio Stays Local',
            desc: 'Your MP3/FLAC files are never uploaded. Only portable metadata, playlists, lyrics, and compressed visualizer timelines sync when enabled.'
          },
          {
            title: 'Full Control',
            desc: 'Disconnect Google Drive or Last.fm anytime in Settings, or revoke access directly in your Google Account security settings.'
          }
        ]
      },
      download: {
        kicker: 'Availability',
        title: 'Available on Windows today, expanding everywhere',
        subtitle:
          'Install the official Windows release now from the Microsoft Store. Android, Wear OS, and Linux store releases are in progress.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Available Now',
            title: 'Windows 10 / 11',
            desc: 'Official MSIX package on Microsoft Store with native SMTC, file associations, and automatic updates.',
            cta: 'Download on Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Coming Soon',
            title: 'Android & Wear OS',
            desc: 'Currently completing Google Play testing. Includes native MediaSession, Bluetooth AVRCP, and standalone offline Wear OS playback.',
            cta: 'Google Play — Soon'
          },
          {
            status: 'soon',
            statusLabel: 'Coming Soon',
            title: 'Linux Desktop',
            desc: 'Native GTK build with MPRIS media controls, hardware keys, and Snap packaging in preparation.',
            cta: 'Source on GitHub'
          }
        ]
      }
    },
    es: {
      pageTitle:
        'EPlayer Nova — Reproductor de música local-first multiplataforma',
      pageDescription:
        'EPlayer Nova es un reproductor de música multiplataforma, de código abierto y local-first para Windows, Android, Wear OS, Linux y Web, con visualizadores de audio 3D, Lyrics Studio, edición de metadatos y sincronización privada con Google Drive.',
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
      hero: {
        title1: 'Tu música local,',
        title2: 'rápida y sin distracciones',
        subtitle:
          'Un reproductor de música de alto rendimiento y centrado en la privacidad, creado con Flutter. Combina tu colección local de FLAC y MP3 con visualizadores 3D reactivos al audio, Lyrics Studio, edición de etiquetas integrada y sincronización opcional con Google Drive.',
        storeCta: 'Obtener en Microsoft Store',
        githubCta: 'Ver en GitHub',
        stats: [
          { value: '9+ formatos', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 visualizadores', label: 'GLSL y Voxel 3D' },
          { value: '11 idiomas', label: 'y 8 temas Material 3' }
        ]
      },
      showcase: {
        aria: 'Capturas de la aplicación',
        zoomHint: 'Haz clic en la imagen para ampliar',
        items: [
          {
            tab: 'Biblioteca',
            title: 'Biblioteca',
            desc: 'Biblioteca local rápida y paginada con búsqueda instantánea, sugerencias inteligentes y caché de carátulas de álbum.',
            alt: 'Vista de Biblioteca de EPlayer Nova con miles de pistas locales y búsqueda instantánea'
          },
          {
            tab: 'Reproduciendo',
            title: 'Reproduciendo ahora',
            desc: 'Escenario de reproducción sin distracciones con colas dinámicas, atajos de teclado y SMTC nativo de Windows.',
            alt: 'Pantalla Reproduciendo ahora de EPlayer Nova con carátula de álbum y controles de reproducción'
          },
          {
            tab: 'Letras sincronizadas',
            title: 'Visualizador de letras sincronizadas',
            desc: 'Letras LRC sincronizadas al estilo karaoke con Lyrics Studio, editor interactivo de tiempos y búsqueda en múltiples fuentes.',
            alt: 'Visualizador de letras sincronizadas estilo karaoke de EPlayer Nova'
          },
          {
            tab: 'Ciudad Cyberpunk',
            title: 'Visualizador Ciudad Cyberpunk',
            desc: 'Paisaje urbano synthwave de neón que reacciona en tiempo real a graves, ritmos y bandas de frecuencia.',
            alt: 'Visualizador 3D Ciudad Cyberpunk de EPlayer Nova reactivo al audio'
          },
          {
            tab: 'Mundo procedural 3D',
            title: 'Mundo procedural 3D',
            desc: 'Generador de terreno voxel 3D en tiempo real con cubos, ríos, árboles e iluminación atmosférica sincronizado con tu música.',
            alt: 'Visualizador de audio voxel Mundo procedural 3D de EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Biblioteca',
          title: 'Biblioteca',
          desc: 'Tu colección local de música en una interfaz móvil limpia y rápida, con búsqueda instantánea y carátulas.',
          alt: 'Pantalla Biblioteca de EPlayer Nova en Android con pistas locales'
        },
        {
          tab: 'Reproduciendo',
          title: 'Reproduciendo ahora',
          desc: 'Carátula, controles de reproducción y cola en un reproductor móvil enfocado.',
          alt: 'Pantalla Reproduciendo ahora de EPlayer Nova en Android con carátula y controles'
        },
        {
          tab: 'Letras sincronizadas',
          title: 'Letras sincronizadas',
          desc: 'Letras sincronizadas al estilo karaoke que siguen cada línea en tu teléfono.',
          alt: 'Pantalla de letras sincronizadas de EPlayer Nova en Android'
        }
      ],
      features: {
        kicker: 'Hecho para amantes de la música',
        title: 'Todo lo que tu biblioteca local merece',
        subtitle:
          'Diseñado para funcionar con rapidez en colecciones grandes sin renunciar al acabado visual ni a la privacidad.',
        items: [
          {
            title: '8 visualizadores de audio en tiempo real',
            desc: 'Cambia al instante entre Mundo procedural 3D (terreno voxel), Ciudad Cyberpunk, Audio Surf 3D, Letras sincronizadas, Túnel de audio GLSL, Pulso de partículas y espectros de frecuencia de precisión impulsados por líneas de tiempo acústicas en caché.',
            chips: [
              'Mundo procedural 3D',
              'Ciudad Cyberpunk',
              'Audio Surf 3D',
              'Shaders GLSL'
            ]
          },
          {
            title: 'Lyrics Studio y LRC sincronizado',
            desc: 'Lee letras sincronizadas al estilo karaoke, ajusta los tiempos de cada línea de forma interactiva, previsualiza coincidencias entre fuentes o descarga en bloque las letras que faltan para toda tu biblioteca con límites inteligentes.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Editor de tiempos']
          },
          {
            title: 'Motor de audio nativo',
            desc: 'Reproduce MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA y AIFF con asociaciones de archivos del Explorador de Windows, controles de pantalla de bloqueo SMTC, Android MediaSession y Bluetooth AVRCP.',
            chips: []
          },
          {
            title: 'Editor de etiquetas ID3 / Vorbis',
            desc: 'Corrige títulos, artistas, álbumes y metadatos directamente en la aplicación, con búsqueda opcional en línea impulsada por MusicBrainz, Discogs y huellas AcoustID.',
            chips: []
          },
          {
            title: 'Sincronización con Drive y Last.fm',
            desc: 'Sincroniza listas de reproducción, favoritos, contadores de reproducción, letras y ajustes entre dispositivos mediante Google Drive App Data, exporta archivos portables <code>.epbak</code> y activa opcionalmente el scrobbling de Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacidad ante todo y transparencia con Google Drive',
        intro:
          'EPlayer Nova está diseñado para que tus archivos de música y tu historial de escucha permanezcan bajo tu control. Sin anuncios, sin SDK de analítica y sin servidores en la nube del desarrollador.',
        items: [
          {
            title: 'Almacenamiento aislado de datos de la app',
            desc: 'La sincronización opcional con Google Drive guarda los archivos delta exclusivamente en tu carpeta privada de datos de la aplicación (<code>spaces=appDataFolder</code>), oculta para otras aplicaciones.'
          },
          {
            title: 'Límites estrictos de permisos',
            desc: 'Solo solicita <code>drive.appdata</code> y <code>drive.file</code>. EPlayer Nova no puede ver, escanear ni modificar ninguno de tus documentos o fotos personales de Google Drive.'
          },
          {
            title: 'El audio permanece en local',
            desc: 'Tus archivos MP3/FLAC nunca se suben. Solo se sincronizan metadatos portables, listas de reproducción, letras y líneas de tiempo comprimidas de visualizadores cuando se activa.'
          },
          {
            title: 'Control total',
            desc: 'Desconecta Google Drive o Last.fm en cualquier momento desde Ajustes, o revoca el acceso directamente en la configuración de seguridad de tu cuenta de Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilidad',
        title: 'Disponible hoy en Windows, expandiéndose a todas partes',
        subtitle:
          'Instala ya la versión oficial para Windows desde Microsoft Store. Las versiones para Android, Wear OS y Linux están en camino.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponible ahora',
            title: 'Windows 10 / 11',
            desc: 'Paquete MSIX oficial en Microsoft Store con SMTC nativo, asociaciones de archivos y actualizaciones automáticas.',
            cta: 'Descargar en Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Próximamente',
            title: 'Android y Wear OS',
            desc: 'Actualmente completando las pruebas de Google Play. Incluye MediaSession nativo, Bluetooth AVRCP y reproducción offline independiente en Wear OS.',
            cta: 'Google Play — Próximamente'
          },
          {
            status: 'soon',
            statusLabel: 'Próximamente',
            title: 'Linux de escritorio',
            desc: 'Compilación nativa GTK con controles multimedia MPRIS, teclas de hardware y empaquetado Snap en preparación.',
            cta: 'Código en GitHub'
          }
        ]
      }
    },
    eu: {
      pageTitle:
        'EPlayer Nova — Local-first musika-erreproduzitzaile multiplataforma',
      pageDescription:
        'EPlayer Nova kode irekiko eta local-first ikuspegiko musika-erreproduzitzaile multiplataforma da Windows, Android, Wear OS, Linux eta Web plataformetarako, 3D audio-bisualizatzaileekin, Lyrics Studio-rekin, metadatuen edizioarekin eta Google Drive sinkronizazio pribatuarekin.',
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
      hero: {
        title1: 'Zure musika lokala,',
        title2: 'azkarra eta distrakziorik gabea',
        subtitle:
          'Flutterrekin egindako errendimendu handiko eta pribatutasuna lehenesten duen musika-erreproduzitzailea. Lotu zure tokiko FLAC eta MP3 bilduma audioarekin bizi diren 3D bisualizatzaileekin, Lyrics Studio-rekin, etiketa-edizio integratuarekin eta aukerako Google Drive sinkronizazioarekin.',
        storeCta: 'Lortu Microsoft Store-n',
        githubCta: 'Ikusi GitHub-en',
        stats: [
          { value: '9+ formatu', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 bisualizatzaile', label: 'GLSL eta 3D Voxel' },
          { value: '11 hizkuntza', label: 'eta 8 Material 3 gaia' }
        ]
      },
      showcase: {
        aria: 'Aplikazioaren pantaila-argazkiak',
        zoomHint: 'Egin klik irudian handiagotzeko',
        items: [
          {
            tab: 'Liburutegia',
            title: 'Liburutegia',
            desc: 'Tokiko liburutegi azkarra eta orrikatua, berehalako bilaketarekin, iradokizun adimentsuekin eta album-azalen cachearekin.',
            alt: 'EPlayer Nova-ren Liburutegia ikuspegia tokiko milaka pistekin eta berehalako bilaketarekin'
          },
          {
            tab: 'Joaten',
            title: 'Une honetan jotzen',
            desc: 'Kontzentrazioa galarazten ez duen erreprodukzio-atala, ilara dinamikoekin, teklatuko lasterbideekin eta Windows-eko SMTC natiboarekin.',
            alt: 'EPlayer Nova-ren Une honetan jotzen pantaila album-azalarekin eta erreprodukzio-kontrolekin'
          },
          {
            tab: 'Letra sinkronizatuak',
            title: 'Letra sinkronizatuen bisualizatzailea',
            desc: 'Karaoke estiloko LRC letra sinkronizatuak Lyrics Studiorekin, denbora-marken editore interaktiboarekin eta hainbat iturritako bilaketarekin.',
            alt: 'EPlayer Nova-ren karaoke estiloko letra sinkronizatuen bisualizatzailea'
          },
          {
            tab: 'Cyberpunk hiria',
            title: 'Cyberpunk hiria bisualizatzailea',
            desc: 'Neon synthwave kale-eszena, baxu, erritmo eta maiztasun-bandei denbora errealean erantzuten diena.',
            alt: 'EPlayer Nova-ren Cyberpunk hiria 3D audio-bisualizatzaile erreaktiboa'
          },
          {
            tab: '3D mundu prozedurala',
            title: '3D mundu prozedurala',
            desc: 'Denbora errealeko 3D voxel-lurraren sortzailea, kubo, ibai, zuhaitz eta argiztapen atmosferikoekin zure musikarekin sinkronizatuta.',
            alt: 'EPlayer Nova-ren 3D mundu prozedurala voxel audio-bisualizatzailea'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Liburutegia',
          title: 'Liburutegia',
          desc: 'Zure tokiko musika-bilduma mugikorreko interfaze argi eta azkarrean, berehalako bilaketarekin eta azalekin.',
          alt: 'EPlayer Nova-ren Liburutegia pantaila Android-en tokiko pistekin'
        },
        {
          tab: 'Joaten',
          title: 'Une honetan jotzen',
          desc: 'Azala, erreprodukzio-kontrolak eta ilara erreproduzitzaile mugikor kontzentratu batean.',
          alt: 'EPlayer Nova-ren Une honetan jotzen pantaila Android-en azalarekin eta kontrolarekin'
        },
        {
          tab: 'Letra sinkronizatuak',
          title: 'Letra sinkronizatuak',
          desc: 'Karaoke estiloko letra sinkronizatuak, lerro bakoitza zure telefonoan jarraitzen dutenak.',
          alt: 'EPlayer Nova-ren letra sinkronizatuen pantaila Android-en'
        }
      ],
      features: {
        kicker: 'Musika-zaleentzat egina',
        title: 'Zure tokiko liburutegiak merezi duen guztia',
        subtitle:
          'Bilduma handietan azkar ibiltzeko diseinatua, ikusmen-kalitateari eta pribatutasunari uko egin gabe.',
        items: [
          {
            title: '8 denbora errealeko audio-bisualizatzaile',
            desc: 'Txandakatu berehala 3D mundu prozeduralaren (voxel-lurra), Cyberpunk hiria, Audio Surf 3D, Letra sinkronizatuak, GLSL audio-tunela, Partikula-pultsua eta zehaztasun-maiztasun-espektroen artean, cachean gordetako akustika-denboralerei esker.',
            chips: [
              '3D mundu prozedurala',
              'Cyberpunk hiria',
              'Audio Surf 3D',
              'GLSL shaderrak'
            ]
          },
          {
            title: 'Lyrics Studio eta LRC sinkronizatua',
            desc: 'Irakurri karaoke estiloko letra sinkronizatuak, doitzen ilarako denbora-markak modu interaktiboan, aurreikusi iturrien arteko bat-etortzeak edo deskargatu blokeka falta diren letrak zure liburutegi osorako, muga adimentsuekin.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Denbora-editorea']
          },
          {
            title: 'Audio-motor natiboa',
            desc: 'Erreproduzitu MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA eta AIFF fitxategiak Windows Explorer-en fitxategi-elkartzeekin, SMTC blokeo-pantailako kontrolekin, Android MediaSession-ekin eta Bluetooth AVRCP-rekin.',
            chips: []
          },
          {
            title: 'ID3 / Vorbis etiketa-editorea',
            desc: 'Konpondu izenburuak, artistak, albumak eta metadatuak aplikazioaren barruan, MusicBrainz, Discogs eta AcoustID hatz-markekin lagundutako aukerako lineako bilaketarekin.',
            chips: []
          },
          {
            title: 'Drive sinkronizazioa eta Last.fm',
            desc: 'Sinkronizatu erreprodukzio-zerrendak, gogokoak, erreprodukzio-kontagailuak, letrak eta ezarpenak gailuen artean Google Drive App Data bidez, esportatu <code>.epbak</code> artxibo eramangarriak eta aktibatu aukerako Last.fm scrobblinga.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Pribatutasuna lehenik eta Google Drive gardentasuna',
        intro:
          'EPlayer Nova zure musika-fitxategiak eta entzute-historia zure kontrolpean mantentzeko diseinatuta dago. Iragarkirik ez, analitika SDKrik ez eta garatzailearen zerbitzaririk ez.',
        items: [
          {
            title: 'Aplikazio-datuen biltegi isolatua',
            desc: 'Aukerako Google Drive sinkronizazioak delta-fitxategiak zure aplikazio-datuen karpeta pribatuan baino ez ditu gordetzen (<code>spaces=appDataFolder</code>), beste aplikazioetatik ezkutatuta.'
          },
          {
            title: 'Baimen-muga zorrotzak',
            desc: 'Bakarrik eskatzen ditu <code>drive.appdata</code> eta <code>drive.file</code>. EPlayer Nova-k ezin ditu ikusi, eskaneatu edo aldatu zure Google Drive-ko dokumentu edo argazki pertsonalak.'
          },
          {
            title: 'Audioa lokalean geratzen da',
            desc: 'Zure MP3/FLAC fitxategiak ez dira inoiz igotzen. Aktibatzean, metadatu eramangarriak, erreprodukzio-zerrendak, letrak eta bisualizatzaileen denbora-lerro konprimituak baino ez dira sinkronizatzen.'
          },
          {
            title: 'Kontrol osoa',
            desc: 'Deskonektatu Google Drive edo Last.fm edozein momentuan Ezarpenetatik, edo baliogabetu sarbidea zuzenean zure Google kontuaren segurtasun-ezarpenetan.'
          }
        ]
      },
      download: {
        kicker: 'Eskuragarritasuna',
        title: 'Gaur Windows-en eskuragarri, nonahi zabaltzen',
        subtitle:
          'Instalatu orain Windows-erako bertsio ofiziala Microsoft Store-tik. Android, Wear OS eta Linux bertsioak prestatzen ari dira.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Orain eskuragarri',
            title: 'Windows 10 / 11',
            desc: 'MSIX pakete ofiziala Microsoft Store-n, SMTC natiboarekin, fitxategi-elkartzeekin eta eguneratze automatikoekin.',
            cta: 'Deskargatu Microsoft Store-tik'
          },
          {
            status: 'soon',
            statusLabel: 'Laster',
            title: 'Android eta Wear OS',
            desc: 'Google Play-ko probak osatzen ari da. MediaSession natiboa, Bluetooth AVRCP eta Wear OS-ko lineaz kanpoko erreprodukzio autonomoa barne hartzen ditu.',
            cta: 'Google Play — Laster'
          },
          {
            status: 'soon',
            statusLabel: 'Laster',
            title: 'Linux mahaigaina',
            desc: 'GTK bertsio natiboa, MPRIS multimedia-kontrolekin, hardware-teklekin eta Snap paketatzearekin, prestatzen ari da.',
            cta: 'Iturburu-kodea GitHub-en'
          }
        ]
      }
    },
    fr: {
      pageTitle:
        'EPlayer Nova — Lecteur de musique local-first multiplateforme',
      pageDescription:
        'EPlayer Nova est un lecteur de musique multiplateforme, open source et local-first pour Windows, Android, Wear OS, Linux et le Web, doté de visualiseurs audio 3D, de Lyrics Studio, d’un éditeur de métadonnées et d’une synchronisation privée avec Google Drive.',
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
      hero: {
        title1: 'Votre musique locale,',
        title2: 'rapide et sans distraction',
        subtitle:
          'Un lecteur de musique performant et soucieux de la confidentialité, développé avec Flutter. Associez votre collection locale de FLAC et MP3 à des visualiseurs 3D réactifs à l’audio, à Lyrics Studio, à l’édition intégrée des balises et à une synchronisation facultative avec Google Drive.',
        storeCta: 'Obtenir sur Microsoft Store',
        githubCta: 'Voir sur GitHub',
        stats: [
          { value: '9+ formats', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 visualiseurs', label: 'GLSL et Voxel 3D' },
          { value: '11 langues', label: 'et 8 thèmes Material 3' }
        ]
      },
      showcase: {
        aria: 'Captures d’écran de l’application',
        zoomHint: 'Cliquez sur l’image pour zoomer',
        items: [
          {
            tab: 'Bibliothèque',
            title: 'Bibliothèque',
            desc: 'Bibliothèque locale paginée et rapide avec recherche instantanée, suggestions intelligentes et mise en cache des pochettes d’album.',
            alt: 'Vue Bibliothèque d’EPlayer Nova avec des milliers de pistes locales et une recherche instantanée'
          },
          {
            tab: 'Lecture en cours',
            title: 'Lecture en cours',
            desc: 'Scène de lecture sans distraction avec files dynamiques, raccourcis clavier et SMTC natif de Windows.',
            alt: 'Écran Lecture en cours d’EPlayer Nova avec pochette d’album et commandes de lecture'
          },
          {
            tab: 'Paroles synchronisées',
            title: 'Visualiseur de paroles synchronisées',
            desc: 'Paroles LRC synchronisées façon karaoké grâce à Lyrics Studio, avec éditeur de minutage interactif et recherche multi-sources.',
            alt: 'Visualiseur de paroles synchronisées façon karaoké d’EPlayer Nova'
          },
          {
            tab: 'Ville cyberpunk',
            title: 'Visualiseur Ville cyberpunk',
            desc: 'Rue néon synthwave réagissant en temps réel aux basses, aux battements et aux bandes de fréquences.',
            alt: 'Visualiseur 3D Ville cyberpunk d’EPlayer Nova réactif à l’audio'
          },
          {
            tab: 'Monde procédural 3D',
            title: 'Monde procédural 3D',
            desc: 'Générateur de terrain voxel 3D en temps réel avec cubes, rivières, arbres et éclairage atmosphérique synchronisé sur votre musique.',
            alt: 'Visualiseur audio voxel Monde procédural 3D d’EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Bibliothèque',
          title: 'Bibliothèque',
          desc: 'Votre collection musicale locale dans une interface mobile claire et rapide, avec recherche instantanée et pochettes.',
          alt: 'Écran Bibliothèque d’EPlayer Nova sur Android avec les pistes locales'
        },
        {
          tab: 'Lecture en cours',
          title: 'Lecture en cours',
          desc: 'Pochette, commandes de lecture et file d’attente dans un lecteur mobile épuré.',
          alt: 'Écran Lecture en cours d’EPlayer Nova sur Android avec pochette et commandes'
        },
        {
          tab: 'Paroles synchronisées',
          title: 'Paroles synchronisées',
          desc: 'Des paroles synchronisées façon karaoké qui suivent chaque ligne sur votre téléphone.',
          alt: 'Écran de paroles synchronisées d’EPlayer Nova sur Android'
        }
      ],
      features: {
        kicker: 'Pensé pour les amateurs de musique',
        title: 'Tout ce que votre bibliothèque locale mérite',
        subtitle:
          'Conçu pour être rapide sur les grandes collections, sans compromis sur le rendu visuel ni sur la confidentialité.',
        items: [
          {
            title: '8 visualiseurs audio en temps réel',
            desc: 'Passez instantanément du Monde procédural 3D (terrain voxel) à Ville cyberpunk, Audio Surf 3D, Paroles synchronisées, Tunnel audio GLSL, Pouls de particules et spectres de fréquences de précision, pilotés par des chronologies acoustiques en cache.',
            chips: [
              'Monde procédural 3D',
              'Ville cyberpunk',
              'Audio Surf 3D',
              'Shaders GLSL'
            ]
          },
          {
            title: 'Lyrics Studio et LRC synchronisé',
            desc: 'Lisez des paroles synchronisées façon karaoké, ajustez les minutages ligne par ligne, prévisualisez les correspondances entre sources ou téléchargez en masse les paroles manquantes de toute votre bibliothèque grâce à une limitation intelligente.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Éditeur de minutage']
          },
          {
            title: 'Moteur audio natif',
            desc: 'Lisez les fichiers MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA et AIFF avec les associations de fichiers de l’Explorateur Windows, les commandes d’écran de verrouillage SMTC, Android MediaSession et Bluetooth AVRCP.',
            chips: []
          },
          {
            title: 'Éditeur de balises ID3 / Vorbis',
            desc: 'Corrigez titres, artistes, albums et métadonnées directement dans l’application, avec recherche en ligne facultative via MusicBrainz, Discogs et l’empreinte AcoustID.',
            chips: []
          },
          {
            title: 'Synchronisation Drive et Last.fm',
            desc: 'Synchronisez playlists, favoris, compteurs d’écoute, paroles et réglages entre appareils via Google Drive App Data, exportez des archives portables <code>.epbak</code> et activez éventuellement le scrobbling Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Confidentialité d’abord et transparence Google Drive',
        intro:
          'EPlayer Nova est conçu pour que vos fichiers musicaux et votre historique d’écoute restent sous votre contrôle. Aucune publicité, aucun SDK d’analyse et aucun serveur cloud appartenant au développeur.',
        items: [
          {
            title: 'Stockage isolé des données de l’application',
            desc: 'La synchronisation facultative avec Google Drive stocke les fichiers delta exclusivement dans votre dossier privé de données d’application (<code>spaces=appDataFolder</code>), invisible pour les autres applications.'
          },
          {
            title: 'Limites de portée strictes',
            desc: 'Ne demande que <code>drive.appdata</code> et <code>drive.file</code>. EPlayer Nova ne peut ni consulter, ni analyser, ni modifier vos documents ou photos personnels sur Google Drive.'
          },
          {
            title: 'L’audio reste en local',
            desc: 'Vos fichiers MP3/FLAC ne sont jamais envoyés. Seuls les métadonnées portables, playlists, paroles et chronologies compressées des visualiseurs sont synchronisés lorsqu’activé.'
          },
          {
            title: 'Contrôle total',
            desc: 'Déconnectez Google Drive ou Last.fm à tout moment dans les Paramètres, ou révoquez l’accès directement dans les paramètres de sécurité de votre compte Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilité',
        title: 'Disponible dès aujourd’hui sur Windows, bientôt partout',
        subtitle:
          'Installez dès maintenant la version officielle Windows depuis le Microsoft Store. Les versions Android, Wear OS et Linux sont en cours de préparation.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponible maintenant',
            title: 'Windows 10 / 11',
            desc: 'Paquet MSIX officiel sur le Microsoft Store avec SMTC natif, associations de fichiers et mises à jour automatiques.',
            cta: 'Télécharger sur le Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Bientôt disponible',
            title: 'Android et Wear OS',
            desc: 'Finalisation des tests Google Play en cours. Inclut MediaSession natif, Bluetooth AVRCP et lecture hors ligne autonome sur Wear OS.',
            cta: 'Google Play — Bientôt'
          },
          {
            status: 'soon',
            statusLabel: 'Bientôt disponible',
            title: 'Linux Desktop',
            desc: 'Version GTK native avec commandes multimédias MPRIS, touches matérielles et empaquetage Snap en préparation.',
            cta: 'Code source sur GitHub'
          }
        ]
      }
    },
    de: {
      pageTitle: 'EPlayer Nova — Local-First-Musikplayer für alle Plattformen',
      pageDescription:
        'EPlayer Nova ist ein quelloffener, lokal arbeitender Musikplayer für Windows, Android, Wear OS, Linux und Web mit 3D-Audiovisualisierern, Lyrics Studio, Metadatenbearbeitung und privater Google-Drive-Synchronisierung.',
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
      hero: {
        title1: 'Deine lokale Musik,',
        title2: 'schnell und ohne Ablenkung',
        subtitle:
          'Ein leistungsstarker, datenschutzorientierter Musikplayer auf Basis von Flutter. Verbinde deine lokale FLAC- und MP3-Sammlung mit 3D-Audio-Visualisierern, Lyrics Studio, integrierter Tag-Bearbeitung und optionaler Google-Drive-Synchronisierung.',
        storeCta: 'Im Microsoft Store erhältlich',
        githubCta: 'Auf GitHub ansehen',
        stats: [
          { value: '9+ Formate', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 Visualizer', label: 'GLSL & 3D-Voxel' },
          { value: '11 Sprachen', label: '& 8 Material-3-Designs' }
        ]
      },
      showcase: {
        aria: 'Anwendungs-Screenshots',
        zoomHint: 'Zum Vergrößern auf das Bild klicken',
        items: [
          {
            tab: 'Bibliothek',
            title: 'Bibliothek',
            desc: 'Schnelle, paginierte lokale Bibliothek mit Sofortsuche, intelligenten Vorschlägen und Album-Cover-Cache.',
            alt: 'EPlayer-Nova-Bibliotheksansicht mit tausenden lokalen Titeln und Sofortsuche'
          },
          {
            tab: 'Aktuelle Wiedergabe',
            title: 'Aktuelle Wiedergabe',
            desc: 'Ablenkungsfreie Wiedergabeansicht mit dynamischen Warteschlangen, Tastaturkürzeln und nativem Windows-SMTC.',
            alt: 'EPlayer-Nova-Ansicht „Aktuelle Wiedergabe“ mit Albumcover und Wiedergabesteuerung'
          },
          {
            tab: 'Synchronisierte Lyrics',
            title: 'Visualizer für synchronisierte Lyrics',
            desc: 'Karaoke-artige synchronisierte LRC-Lyrics mit Lyrics Studio, interaktivem Timing-Editor und Multi-Quellen-Suche.',
            alt: 'EPlayer-Nova-Visualizer für synchronisierte Lyrics im Karaoke-Stil'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk-City-Visualizer',
            desc: 'Neon-Synthwave-Straßenszene, die in Echtzeit auf Bässe, Beats und Frequenzbänder reagiert.',
            alt: 'Audio-reaktiver 3D-Visualizer Cyberpunk City von EPlayer Nova'
          },
          {
            tab: 'Prozedurale 3D-Welt',
            title: 'Prozedurale 3D-Welt',
            desc: 'Echtzeit-3D-Voxel-Terrain-Generator mit Würfeln, Flüssen, Bäumen und atmosphärischem Licht, synchronisiert mit deiner Musik.',
            alt: 'EPlayer-Nova-Voxel-Audiovisualizer Prozedurale 3D-Welt'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Bibliothek',
          title: 'Bibliothek',
          desc: 'Deine lokale Musiksammlung in einer klaren, schnellen mobilen Oberfläche mit Sofortsuche und Albumcovern.',
          alt: 'EPlayer-Nova-Bibliotheksansicht auf Android mit lokalen Titeln'
        },
        {
          tab: 'Aktuelle Wiedergabe',
          title: 'Aktuelle Wiedergabe',
          desc: 'Albumcover, Wiedergabesteuerung und Warteschlange in einem fokussierten mobilen Player.',
          alt: 'EPlayer-Nova-Ansicht „Aktuelle Wiedergabe“ auf Android mit Albumcover und Steuerung'
        },
        {
          tab: 'Synchronisierte Lyrics',
          title: 'Synchronisierte Lyrics',
          desc: 'Karaoke-artige synchronisierte Lyrics, die jeder Zeile auf deinem Smartphone folgen.',
          alt: 'EPlayer-Nova-Ansicht für synchronisierte Lyrics auf Android'
        }
      ],
      features: {
        kicker: 'Für Musikliebhaber gemacht',
        title: 'Alles, was deine lokale Bibliothek verdient',
        subtitle:
          'Für Geschwindigkeit bei großen Sammlungen entwickelt – ohne Kompromisse bei Optik oder Datenschutz.',
        items: [
          {
            title: '8 Echtzeit-Audiovisualisierer',
            desc: 'Wechsle spontan zwischen Prozedurale 3D-Welt (Voxel-Terrain), Cyberpunk City, Audio Surf 3D, synchronisierten Lyrics, GLSL-Audiotunnel, Partikelpuls und präzisen Frequenzspektren – gesteuert durch zwischengespeicherte akustische Zeitlinien.',
            chips: [
              'Prozedurale 3D-Welt',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL-Shader'
            ]
          },
          {
            title: 'Lyrics Studio & synchronisierte LRC',
            desc: 'Lies karaoke-artige synchronisierte Lyrics, passe Zeilen-Zeitstempel interaktiv an, sieh dir Treffer aus verschiedenen Quellen in der Vorschau an oder lade fehlende Lyrics für deine gesamte Bibliothek mit intelligentem Drosseln gesammelt herunter.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Timing-Editor']
          },
          {
            title: 'Nativer Audio-Engine',
            desc: 'Spiele MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA und AIFF mit Windows-Explorer-Dateizuordnungen, SMTC-Sperrbildschirmsteuerung, Android MediaSession und Bluetooth AVRCP ab.',
            chips: []
          },
          {
            title: 'ID3-/Vorbis-Tag-Editor',
            desc: 'Korrigiere Titel, Interpreten, Alben und Metadaten direkt in der App – mit optionaler Online-Suche über MusicBrainz, Discogs und AcoustID-Fingerprinting.',
            chips: []
          },
          {
            title: 'Drive-Sync & Last.fm',
            desc: 'Synchronisiere Playlists, Favoriten, Wiedergabezähler, Lyrics und Einstellungen geräteübergreifend über Google Drive App Data, exportiere portable <code>.epbak</code>-Archive und aktiviere optionales Last.fm-Scrobbling.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Datenschutz zuerst & Google-Drive-Transparenz',
        intro:
          'EPlayer Nova ist so entwickelt, dass deine Musikdateien und dein Hörverlauf unter deiner Kontrolle bleiben. Keine Werbung, keine Analytics-SDKs und keine Cloud-Server des Entwicklers.',
        items: [
          {
            title: 'Isolierter App-Datenspeicher',
            desc: 'Die optionale Google-Drive-Synchronisierung speichert Delta-Dateien ausschließlich in deinem privaten Anwendungsdatenordner (<code>spaces=appDataFolder</code>), verborgen vor anderen Apps.'
          },
          {
            title: 'Strikte Berechtigungsgrenzen',
            desc: 'Fordert nur <code>drive.appdata</code> und <code>drive.file</code> an. EPlayer Nova kann keine persönlichen Google-Drive-Dokumente oder -Fotos anzeigen, scannen oder ändern.'
          },
          {
            title: 'Audio bleibt lokal',
            desc: 'Deine MP3-/FLAC-Dateien werden niemals hochgeladen. Nur portable Metadaten, Playlists, Lyrics und komprimierte Visualizer-Zeitlinien werden bei Aktivierung synchronisiert.'
          },
          {
            title: 'Volle Kontrolle',
            desc: 'Trenne Google Drive oder Last.fm jederzeit in den Einstellungen oder widerrufe den Zugriff direkt in den Sicherheitseinstellungen deines Google-Kontos.'
          }
        ]
      },
      download: {
        kicker: 'Verfügbarkeit',
        title: 'Heute für Windows verfügbar, bald überall',
        subtitle:
          'Installiere jetzt die offizielle Windows-Version aus dem Microsoft Store. Versionen für Android, Wear OS und Linux sind in Arbeit.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Jetzt verfügbar',
            title: 'Windows 10 / 11',
            desc: 'Offizielles MSIX-Paket im Microsoft Store mit nativem SMTC, Dateizuordnungen und automatischen Updates.',
            cta: 'Im Microsoft Store herunterladen'
          },
          {
            status: 'soon',
            statusLabel: 'Demnächst',
            title: 'Android & Wear OS',
            desc: 'Die Google-Play-Tests werden derzeit abgeschlossen. Enthält natives MediaSession, Bluetooth AVRCP und eigenständige Offline-Wiedergabe auf Wear OS.',
            cta: 'Google Play — Demnächst'
          },
          {
            status: 'soon',
            statusLabel: 'Demnächst',
            title: 'Linux-Desktop',
            desc: 'Native GTK-Version mit MPRIS-Mediensteuerung, Hardware-Tasten und Snap-Paketierung in Vorbereitung.',
            cta: 'Quellcode auf GitHub'
          }
        ]
      }
    },
    pt: {
      pageTitle: 'EPlayer Nova — Leitor de música local-first multiplataforma',
      pageDescription:
        'EPlayer Nova é um leitor de música multiplataforma, de código aberto e local-first para Windows, Android, Wear OS, Linux e Web, com visualizadores de áudio 3D, Lyrics Studio, edição de metadados e sincronização privada com o Google Drive.',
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
      hero: {
        title1: 'A sua música local,',
        title2: 'rápida e sem distrações',
        subtitle:
          'Um leitor de música de elevado desempenho e focado na privacidade, criado com Flutter. Combine a sua coleção local de FLAC e MP3 com visualizadores 3D reativos ao áudio, Lyrics Studio, edição de etiquetas integrada e sincronização opcional com o Google Drive.',
        storeCta: 'Obter na Microsoft Store',
        githubCta: 'Ver no GitHub',
        stats: [
          { value: '9+ formatos', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 visualizadores', label: 'GLSL e Voxel 3D' },
          { value: '11 idiomas', label: 'e 8 temas Material 3' }
        ]
      },
      showcase: {
        aria: 'Capturas de ecrã da aplicação',
        zoomHint: 'Clique na imagem para ampliar',
        items: [
          {
            tab: 'Biblioteca',
            title: 'Biblioteca',
            desc: 'Biblioteca local rápida e paginada com pesquisa instantânea, sugestões inteligentes e cache de capas de álbum.',
            alt: 'Vista da Biblioteca do EPlayer Nova com milhares de faixas locais e pesquisa instantânea'
          },
          {
            tab: 'A reproduzir',
            title: 'A reproduzir agora',
            desc: 'Ecrã de reprodução sem distrações com filas dinâmicas, atalhos de teclado e SMTC nativo do Windows.',
            alt: 'Ecrã A reproduzir agora do EPlayer Nova com capa de álbum e controlos de reprodução'
          },
          {
            tab: 'Letras sincronizadas',
            title: 'Visualizador de letras sincronizadas',
            desc: 'Letras LRC sincronizadas ao estilo karaoke com Lyrics Studio, editor interativo de tempos e pesquisa em várias fontes.',
            alt: 'Visualizador de letras sincronizadas ao estilo karaoke do EPlayer Nova'
          },
          {
            tab: 'Cidade Cyberpunk',
            title: 'Visualizador Cidade Cyberpunk',
            desc: 'Cenário urbano synthwave de néon que reage em tempo real a graves, batidas e bandas de frequência.',
            alt: 'Visualizador 3D Cidade Cyberpunk do EPlayer Nova reativo ao áudio'
          },
          {
            tab: 'Mundo procedural 3D',
            title: 'Mundo procedural 3D',
            desc: 'Gerador de terreno voxel 3D em tempo real com cubos, rios, árvores e iluminação atmosférica sincronizado com a sua música.',
            alt: 'Visualizador de áudio voxel Mundo procedural 3D do EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Biblioteca',
          title: 'Biblioteca',
          desc: 'A sua coleção local de música numa interface móvel limpa e rápida, com pesquisa instantânea e capas.',
          alt: 'Ecrã Biblioteca do EPlayer Nova no Android com faixas locais'
        },
        {
          tab: 'A reproduzir',
          title: 'A reproduzir agora',
          desc: 'Capa, controlos de reprodução e fila num leitor móvel focado.',
          alt: 'Ecrã A reproduzir agora do EPlayer Nova no Android com capa e controlos'
        },
        {
          tab: 'Letras sincronizadas',
          title: 'Letras sincronizadas',
          desc: 'Letras sincronizadas ao estilo karaoke que acompanham cada linha no seu telemóvel.',
          alt: 'Ecrã de letras sincronizadas do EPlayer Nova no Android'
        }
      ],
      features: {
        kicker: 'Feito para amantes de música',
        title: 'Tudo o que a sua biblioteca local merece',
        subtitle:
          'Concebido para ser rápido em coleções grandes sem comprometer o acabamento visual nem a privacidade.',
        items: [
          {
            title: '8 visualizadores de áudio em tempo real',
            desc: 'Alterne instantaneamente entre Mundo procedural 3D (terreno voxel), Cidade Cyberpunk, Audio Surf 3D, Letras sincronizadas, Túnel de áudio GLSL, Pulso de partículas e espetros de frequência de precisão baseados em linhas temporais acústicas em cache.',
            chips: [
              'Mundo procedural 3D',
              'Cidade Cyberpunk',
              'Audio Surf 3D',
              'Shaders GLSL'
            ]
          },
          {
            title: 'Lyrics Studio e LRC sincronizado',
            desc: 'Leia letras sincronizadas ao estilo karaoke, ajuste os tempos de cada linha de forma interativa, pré-visualize correspondências entre fontes ou transfira em bloco as letras em falta para toda a biblioteca com limites inteligentes.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Editor de tempos']
          },
          {
            title: 'Motor de áudio nativo',
            desc: 'Reproduza MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA e AIFF com associações de ficheiros do Explorador do Windows, controlos de ecrã de bloqueio SMTC, Android MediaSession e Bluetooth AVRCP.',
            chips: []
          },
          {
            title: 'Editor de etiquetas ID3 / Vorbis',
            desc: 'Corrija títulos, artistas, álbuns e metadados diretamente na aplicação, com pesquisa opcional online através do MusicBrainz, Discogs e impressão digital AcoustID.',
            chips: []
          },
          {
            title: 'Sincronização com Drive e Last.fm',
            desc: 'Sincronize listas de reprodução, favoritos, contadores de reprodução, letras e definições entre dispositivos via Google Drive App Data, exporte arquivos portáteis <code>.epbak</code> e ative opcionalmente o scrobbling do Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacidade em primeiro lugar e transparência no Google Drive',
        intro:
          'O EPlayer Nova foi concebido para que os seus ficheiros de música e o histórico de audição permaneçam sob o seu controlo. Sem anúncios, sem SDKs de análise e sem servidores na nuvem do programador.',
        items: [
          {
            title: 'Armazenamento isolado de dados da aplicação',
            desc: 'A sincronização opcional com o Google Drive guarda os ficheiros delta exclusivamente na sua pasta privada de dados da aplicação (<code>spaces=appDataFolder</code>), oculta para outras aplicações.'
          },
          {
            title: 'Limites rigorosos de âmbito',
            desc: 'Solicita apenas <code>drive.appdata</code> e <code>drive.file</code>. O EPlayer Nova não pode ver, analisar nem modificar quaisquer documentos ou fotos pessoais do seu Google Drive.'
          },
          {
            title: 'O áudio fica local',
            desc: 'Os seus ficheiros MP3/FLAC nunca são enviados. Apenas metadados portáteis, listas de reprodução, letras e linhas temporais comprimidas dos visualizadores são sincronizados quando ativado.'
          },
          {
            title: 'Controlo total',
            desc: 'Desligue o Google Drive ou o Last.fm a qualquer momento nas Definições, ou revogue o acesso diretamente nas definições de segurança da sua conta Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilidade',
        title: 'Disponível hoje no Windows, a expandir para todo o lado',
        subtitle:
          'Instale já a versão oficial para Windows a partir da Microsoft Store. As versões para Android, Wear OS e Linux estão em preparação.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponível agora',
            title: 'Windows 10 / 11',
            desc: 'Pacote MSIX oficial na Microsoft Store com SMTC nativo, associações de ficheiros e atualizações automáticas.',
            cta: 'Transferir na Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Em breve',
            title: 'Android e Wear OS',
            desc: 'A concluir os testes na Google Play. Inclui MediaSession nativo, Bluetooth AVRCP e reprodução offline autónoma no Wear OS.',
            cta: 'Google Play — Em breve'
          },
          {
            status: 'soon',
            statusLabel: 'Em breve',
            title: 'Linux Desktop',
            desc: 'Compilação nativa GTK com controlos multimédia MPRIS, teclas de hardware e empacotamento Snap em preparação.',
            cta: 'Código-fonte no GitHub'
          }
        ]
      }
    },
    it: {
      pageTitle: 'EPlayer Nova — Lettore musicale local-first multipiattaforma',
      pageDescription:
        'EPlayer Nova è un lettore musicale multipiattaforma, open source e local-first per Windows, Android, Wear OS, Linux e Web, con visualizzatori audio 3D, Lyrics Studio, editor di metadati e sincronizzazione privata con Google Drive.',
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
      hero: {
        title1: 'La tua musica locale,',
        title2: 'veloce e senza distrazioni',
        subtitle:
          'Un lettore musicale ad alte prestazioni e attento alla privacy, realizzato con Flutter. Abbina la tua collezione locale di FLAC e MP3 a visualizzatori 3D reattivi all’audio, Lyrics Studio, modifica integrata dei tag e sincronizzazione opzionale con Google Drive.',
        storeCta: 'Scarica da Microsoft Store',
        githubCta: 'Vedi su GitHub',
        stats: [
          { value: '9+ formati', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 visualizzatori', label: 'GLSL e Voxel 3D' },
          { value: '11 lingue', label: 'e 8 temi Material 3' }
        ]
      },
      showcase: {
        aria: 'Schermate dell’applicazione',
        zoomHint: 'Fai clic sull’immagine per ingrandire',
        items: [
          {
            tab: 'Libreria',
            title: 'Libreria',
            desc: 'Libreria locale veloce e paginata con ricerca istantanea, suggerimenti intelligenti e cache delle copertine degli album.',
            alt: 'Vista Libreria di EPlayer Nova con migliaia di brani locali e ricerca istantanea'
          },
          {
            tab: 'In riproduzione',
            title: 'In riproduzione',
            desc: 'Schermata di riproduzione senza distrazioni con code dinamiche, scorciatoie da tastiera e SMTC nativo di Windows.',
            alt: 'Schermata In riproduzione di EPlayer Nova con copertina dell’album e controlli di riproduzione'
          },
          {
            tab: 'Testi sincronizzati',
            title: 'Visualizzatore di testi sincronizzati',
            desc: 'Testi LRC sincronizzati in stile karaoke con Lyrics Studio, editor interattivo dei tempi e ricerca da più fonti.',
            alt: 'Visualizzatore di testi sincronizzati in stile karaoke di EPlayer Nova'
          },
          {
            tab: 'Città cyberpunk',
            title: 'Visualizzatore Città cyberpunk',
            desc: 'Strada neon synthwave che reagisce in tempo reale a bassi, battiti e bande di frequenza.',
            alt: 'Visualizzatore 3D Città cyberpunk di EPlayer Nova reattivo all’audio'
          },
          {
            tab: 'Mondo procedurale 3D',
            title: 'Mondo procedurale 3D',
            desc: 'Generatore di terreno voxel 3D in tempo reale con cubi, fiumi, alberi e illuminazione atmosferica sincronizzato con la tua musica.',
            alt: 'Visualizzatore audio voxel Mondo procedurale 3D di EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Libreria',
          title: 'Libreria',
          desc: 'La tua collezione musicale locale in un’interfaccia mobile pulita e veloce, con ricerca istantanea e copertine.',
          alt: 'Schermata Libreria di EPlayer Nova su Android con brani locali'
        },
        {
          tab: 'In riproduzione',
          title: 'In riproduzione',
          desc: 'Copertina, controlli di riproduzione e coda in un lettore mobile essenziale.',
          alt: 'Schermata In riproduzione di EPlayer Nova su Android con copertina e controlli'
        },
        {
          tab: 'Testi sincronizzati',
          title: 'Testi sincronizzati',
          desc: 'Testi sincronizzati in stile karaoke che seguono ogni riga sul tuo telefono.',
          alt: 'Schermata dei testi sincronizzati di EPlayer Nova su Android'
        }
      ],
      features: {
        kicker: 'Pensato per gli amanti della musica',
        title: 'Tutto ciò che la tua libreria locale merita',
        subtitle:
          'Progettato per essere veloce su collezioni numerose senza compromessi su resa visiva o privacy.',
        items: [
          {
            title: '8 visualizzatori audio in tempo reale',
            desc: 'Passa al volo tra Mondo procedurale 3D (terreno voxel), Città cyberpunk, Audio Surf 3D, Testi sincronizzati, Tunnel audio GLSL, Impulso di particelle e spettri di frequenza di precisione guidati da timeline acustiche in cache.',
            chips: [
              'Mondo procedurale 3D',
              'Città cyberpunk',
              'Audio Surf 3D',
              'Shader GLSL'
            ]
          },
          {
            title: 'Lyrics Studio e LRC sincronizzati',
            desc: 'Leggi testi sincronizzati in stile karaoke, regola i tempi delle righe in modo interattivo, visualizza in anteprima le corrispondenze tra più fonti o scarica in blocco i testi mancanti per l’intera libreria con limitazione intelligente.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Editor dei tempi']
          },
          {
            title: 'Motore audio nativo',
            desc: 'Riproduci MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA e AIFF con associazioni file di Esplora file di Windows, controlli schermata di blocco SMTC, Android MediaSession e Bluetooth AVRCP.',
            chips: []
          },
          {
            title: 'Editor di tag ID3 / Vorbis',
            desc: 'Correggi titoli, artisti, album e metadati direttamente nell’app, con ricerca online opzionale tramite MusicBrainz, Discogs e impronta digitale AcoustID.',
            chips: []
          },
          {
            title: 'Sincronizzazione Drive e Last.fm',
            desc: 'Sincronizza playlist, preferiti, conteggi di riproduzione, testi e impostazioni tra dispositivi tramite Google Drive App Data, esporta archivi portatili <code>.epbak</code> e abilita facoltativamente lo scrobbling Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Privacy al primo posto e trasparenza Google Drive',
        intro:
          'EPlayer Nova è progettato affinché i tuoi file musicali e la cronologia di ascolto restino sotto il tuo controllo. Nessuna pubblicità, nessun SDK di analisi e nessun server cloud di proprietà dello sviluppatore.',
        items: [
          {
            title: 'Archiviazione isolata dei dati dell’app',
            desc: 'La sincronizzazione opzionale con Google Drive archivia i file delta esclusivamente nella tua cartella privata dei dati dell’app (<code>spaces=appDataFolder</code>), nascosta alle altre app.'
          },
          {
            title: 'Limiti rigorosi di autorizzazione',
            desc: 'Richiede solo <code>drive.appdata</code> e <code>drive.file</code>. EPlayer Nova non può visualizzare, analizzare o modificare alcun documento o foto personale su Google Drive.'
          },
          {
            title: 'L’audio resta locale',
            desc: 'I tuoi file MP3/FLAC non vengono mai caricati. Quando abilitato, vengono sincronizzati solo metadati portatili, playlist, testi e timeline compresse dei visualizzatori.'
          },
          {
            title: 'Controllo completo',
            desc: 'Scollega Google Drive o Last.fm in qualsiasi momento dalle Impostazioni, oppure revoca l’accesso direttamente nelle impostazioni di sicurezza del tuo account Google.'
          }
        ]
      },
      download: {
        kicker: 'Disponibilità',
        title: 'Disponibile oggi su Windows, in arrivo ovunque',
        subtitle:
          'Installa ora la versione ufficiale per Windows dal Microsoft Store. Le versioni per Android, Wear OS e Linux sono in preparazione.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Disponibile ora',
            title: 'Windows 10 / 11',
            desc: 'Pacchetto MSIX ufficiale su Microsoft Store con SMTC nativo, associazioni file e aggiornamenti automatici.',
            cta: 'Scarica da Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'In arrivo',
            title: 'Android e Wear OS',
            desc: 'Test su Google Play in fase di completamento. Include MediaSession nativo, Bluetooth AVRCP e riproduzione offline autonoma su Wear OS.',
            cta: 'Google Play — In arrivo'
          },
          {
            status: 'soon',
            statusLabel: 'In arrivo',
            title: 'Linux Desktop',
            desc: 'Build nativa GTK con controlli multimediali MPRIS, tasti hardware e pacchettizzazione Snap in preparazione.',
            cta: 'Codice sorgente su GitHub'
          }
        ]
      }
    },
    ja: {
      pageTitle:
        'EPlayer Nova — ローカルファーストのクロスプラットフォーム音楽プレーヤー',
      pageDescription:
        'EPlayer Nova は、Windows、Android、Wear OS、Linux、Web に対応するオープンソースのローカルファースト音楽プレーヤーです。3D オーディオビジュアライザー、Lyrics Studio、メタデータ編集、Google Drive 同期を備えています。',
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
      hero: {
        title1: 'あなたの音楽ライブラリを、',
        title2: 'もっと速く、シンプルに',
        subtitle:
          'Flutter で作られた、プライバシーを重視した高性能な音楽プレーヤー。ローカルの FLAC や MP3 コレクションを、3D オーディオビジュアライザー、Lyrics Studio、タグ編集、Google Drive とのオプション同期と組み合わせられます。',
        storeCta: 'Microsoft Store で入手',
        githubCta: 'GitHub で見る',
        stats: [
          {
            value: '9+ フォーマット',
            label: 'FLAC, MP3, WAV, OPUS, M4A, OGG'
          },
          { value: '8 ビジュアライザー', label: 'GLSL & 3D Voxel' },
          { value: '11 言語', label: '& 8 つの Material 3 テーマ' }
        ]
      },
      showcase: {
        aria: 'アプリのスクリーンショット',
        zoomHint: '画像をクリックすると拡大します',
        items: [
          {
            tab: 'ライブラリ',
            title: 'ライブラリ',
            desc: 'ページ分割された高速なローカルライブラリ。瞬時の検索、スマートな候補、アルバムアートのキャッシュを備えています。',
            alt: '数千のローカルトラックと瞬時検索を表示した EPlayer Nova のライブラリ画面'
          },
          {
            tab: '再生中',
            title: '再生中',
            desc: '動的なキュー、キーボードショートカット、Windows ネイティブの SMTC を備えた、集中できる再生画面。',
            alt: 'アルバムアートと再生コントロールを表示した EPlayer Nova の再生中画面'
          },
          {
            tab: '同期歌詞',
            title: '同期歌詞ビジュアライザー',
            desc: 'Lyrics Studio によるカラオケ風の同期 LRC 歌詞。タイミングの対話的編集と複数ソース検索に対応します。',
            alt: 'EPlayer Nova のカラオケ風同期歌詞ビジュアライザー'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City ビジュアライザー',
            desc: '低音、ビート、周波数帯にリアルタイムで反応するネオン風の街並み。',
            alt: 'EPlayer Nova の Cyberpunk City 3D オーディオリアクティブビジュアライザー'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: 'キューブ、川、木々、雰囲気のあるライティングを備え、音楽に同期するリアルタイム 3D ボクセル地形ジェネレーター。',
            alt: 'EPlayer Nova の Procedural World 3D ボクセルオーディオビジュアライザー'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'ライブラリ',
          title: 'ライブラリ',
          desc: 'ローカルの音楽コレクションを、瞬時検索とアルバムアートを備えた見やすく軽快なモバイルレイアウトで。',
          alt: 'ローカルトラックを表示した Android 版 EPlayer Nova のライブラリ画面'
        },
        {
          tab: '再生中',
          title: '再生中',
          desc: 'アルバムアート、再生コントロール、キューへのアクセスをまとめたシンプルなモバイルプレーヤー。',
          alt: 'アルバムアートとコントロールを表示した Android 版 EPlayer Nova の再生中画面'
        },
        {
          tab: '同期歌詞',
          title: '同期歌詞',
          desc: 'スマートフォンで一行ずつ追いかけるカラオケ風の同期歌詞。',
          alt: 'Android 版 EPlayer Nova の同期歌詞画面'
        }
      ],
      features: {
        kicker: '音楽が好きな人のために',
        title: 'ローカルライブラリにふさわしいすべてを',
        subtitle:
          '大きなコレクションでもすばやく動作しながら、見た目の美しさとプライバシーを両立。',
        items: [
          {
            title: '8 種類のリアルタイムオーディオビジュアライザー',
            desc: 'キャッシュされた音響タイムラインを基に、Procedural World 3D（ボクセル地形）、Cyberpunk City、Audio Surf 3D、同期歌詞、GLSL Audio Tunnel、Particle Pulse、高精度スペクトラムを即座に切り替えられます。',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL シェーダー'
            ]
          },
          {
            title: 'Lyrics Studio と同期 LRC',
            desc: 'カラオケ風の同期歌詞を読み、行のタイムスタンプを対話的に微調整し、複数ソースの一致をプレビューしたり、スマートなスロットリングでライブラリ全体の不足歌詞を一括ダウンロードできます。',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'タイミングエディター']
          },
          {
            title: 'ネイティブオーディオエンジン',
            desc: 'MP3、FLAC、WAV、OGG、M4A、AAC、OPUS、WMA、AIFF の再生に対応。Windows エクスプローラーのファイル関連付け、SMTC ロック画面コントロール、Android MediaSession、Bluetooth AVRCP も利用できます。',
            chips: []
          },
          {
            title: 'ID3 / Vorbis タグエディター',
            desc: 'タイトル、アーティスト、アルバム、メタデータをアプリ内で修正でき、MusicBrainz、Discogs、AcoustID フィンガープリントによるオンライン検索もオプションで利用できます。',
            chips: []
          },
          {
            title: 'Drive 同期と Last.fm',
            desc: 'Google Drive App Data でプレイリスト、お気に入り、再生回数、歌詞、設定をデバイス間で同期し、ポータブルな <code>.epbak</code> アーカイブをエクスポート、Last.fm スクロブルも任意で有効にできます。',
            chips: []
          }
        ]
      },
      trust: {
        title: 'プライバシー優先と Google Drive の透明性',
        intro:
          'EPlayer Nova は、音楽ファイルと再生履歴をあなたの管理下に保つよう設計されています。広告、分析 SDK、開発者のクラウドサーバーはありません。',
        items: [
          {
            title: '分離されたアプリデータストレージ',
            desc: 'オプションの Google Drive 同期は、差分ファイルをアプリ専用のプライベートデータフォルダー（<code>spaces=appDataFolder</code>）にのみ保存し、他のアプリからは隠されます。'
          },
          {
            title: '厳格なスコープ境界',
            desc: '<code>drive.appdata</code> と <code>drive.file</code> のみを要求します。EPlayer Nova は Google Drive 上の個人的なドキュメントや写真を閲覧、スキャン、変更することはできません。'
          },
          {
            title: 'オーディオはローカルに',
            desc: 'MP3/FLAC ファイルがアップロードされることはありません。有効にした場合でも、ポータブルなメタデータ、プレイリスト、歌詞、圧縮されたビジュアライザータイムラインのみが同期されます。'
          },
          {
            title: '完全なコントロール',
            desc: '設定からいつでも Google Drive や Last.fm の接続を解除するか、Google アカウントのセキュリティ設定で直接アクセスを取り消せます。'
          }
        ]
      },
      download: {
        kicker: '提供状況',
        title: 'Windows で本日公開中、対応プラットフォームを拡大中',
        subtitle:
          'Microsoft Store から公式の Windows 版を今すぐインストールできます。Android、Wear OS、Linux 版は準備中です。',
        platforms: [
          {
            status: 'live',
            statusLabel: '提供中',
            title: 'Windows 10 / 11',
            desc: 'Microsoft Store の公式 MSIX パッケージ。ネイティブ SMTC、ファイル関連付け、自動更新に対応。',
            cta: 'Microsoft Store でダウンロード'
          },
          {
            status: 'soon',
            statusLabel: '近日公開',
            title: 'Android & Wear OS',
            desc: 'Google Play のテストを完了中。ネイティブ MediaSession、Bluetooth AVRCP、Wear OS でのオフライン再生に対応します。',
            cta: 'Google Play — 近日公開'
          },
          {
            status: 'soon',
            statusLabel: '近日公開',
            title: 'Linux デスクトップ',
            desc: 'MPRIS メディアコントロール、ハードウェアキー、Snap パッケージングを備えたネイティブ GTK ビルドを準備中。',
            cta: 'GitHub のソースコード'
          }
        ]
      }
    },
    ko: {
      pageTitle: 'EPlayer Nova — 로컬 우선 크로스 플랫폼 음악 플레이어',
      pageDescription:
        'EPlayer Nova는 Windows, Android, Wear OS, Linux, Web을 지원하는 오픈 소스 로컬 우선 음악 플레이어로, 3D 오디오 비주얼라이저, Lyrics Studio, 메타데이터 편집, Google Drive 동기화를 제공합니다.',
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
      hero: {
        title1: '내 음악 라이브러리,',
        title2: '빠르고 간편하게',
        subtitle:
          'Flutter로 만든 고성능 개인정보 우선 음악 플레이어입니다. 로컬 FLAC 및 MP3 컬렉션을 3D 오디오 반응형 비주얼라이저, Lyrics Studio, 태그 편집, Google Drive 선택 동기화와 함께 즐기세요.',
        storeCta: 'Microsoft Store에서 받기',
        githubCta: 'GitHub에서 보기',
        stats: [
          { value: '9+ 포맷', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 비주얼라이저', label: 'GLSL & 3D Voxel' },
          { value: '11개 언어', label: '& 8가지 Material 3 테마' }
        ]
      },
      showcase: {
        aria: '앱 스크린샷',
        zoomHint: '이미지를 클릭하면 확대됩니다',
        items: [
          {
            tab: '라이브러리',
            title: '라이브러리',
            desc: '빠른 페이지형 로컬 라이브러리. 즉시 검색, 스마트 추천, 앨범 아트 캐시를 제공합니다.',
            alt: '수천 개의 로컬 트랙과 즉시 검색이 보이는 EPlayer Nova 라이브러리 화면'
          },
          {
            tab: '재생 중',
            title: '재생 중',
            desc: '동적 대기열, 키보드 단축키, Windows 네이티브 SMTC를 갖춘 방해 없는 재생 화면.',
            alt: '앨범 아트와 재생 컨트롤이 보이는 EPlayer Nova 재생 중 화면'
          },
          {
            tab: '동기화 가사',
            title: '동기화 가사 비주얼라이저',
            desc: 'Lyrics Studio가 지원하는 노래방 스타일 동기화 LRC 가사. 대화형 타이밍 편집과 다중 소스 검색을 제공합니다.',
            alt: 'EPlayer Nova 노래방 스타일 동기화 가사 비주얼라이저'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City 비주얼라이저',
            desc: '저음, 비트, 주파수 대역에 실시간으로 반응하는 네온 신스웨이브 거리 풍경.',
            alt: 'EPlayer Nova Cyberpunk City 3D 오디오 반응형 비주얼라이저'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: '큐브, 강, 나무, 분위기 있는 조명을 갖춘 실시간 3D 복셀 지형 생성기가 음악에 맞춰 움직입니다.',
            alt: 'EPlayer Nova Procedural World 3D 복셀 오디오 비주얼라이저'
          }
        ]
      },
      androidShowcase: [
        {
          tab: '라이브러리',
          title: '라이브러리',
          desc: '즉시 검색과 앨범 아트를 갖춘 깔끔하고 빠른 모바일 레이아웃의 로컬 음악 컬렉션.',
          alt: '로컬 트랙이 보이는 Android용 EPlayer Nova 라이브러리 화면'
        },
        {
          tab: '재생 중',
          title: '재생 중',
          desc: '앨범 아트, 재생 컨트롤, 대기열을 한눈에 볼 수 있는 집중형 모바일 플레이어.',
          alt: '앨범 아트와 컨트롤이 보이는 Android용 EPlayer Nova 재생 중 화면'
        },
        {
          tab: '동기화 가사',
          title: '동기화 가사',
          desc: '휴대폰에서 한 줄씩 따라가는 노래방 스타일 동기화 가사.',
          alt: 'Android용 EPlayer Nova 동기화 가사 화면'
        }
      ],
      features: {
        kicker: '음악을 사랑하는 사람을 위해',
        title: '로컬 라이브러리에 필요한 모든 것',
        subtitle:
          '큰 라이브러리에서도 빠르게 동작하면서 시각적 완성도와 개인정보를 타협하지 않습니다.',
        items: [
          {
            title: '실시간 오디오 비주얼라이저 8종',
            desc: '캐시된 음향 타임라인을 기반으로 Procedural World 3D(복셀 지형), Cyberpunk City, Audio Surf 3D, 동기화 가사, GLSL 오디오 터널, Particle Pulse, 정밀 주파수 스펙트럼을 즉시 전환할 수 있습니다.',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL 셰이더'
            ]
          },
          {
            title: 'Lyrics Studio & 동기화 LRC',
            desc: '노래방 스타일 동기화 가사를 읽고, 줄별 타임스탬프를 대화형으로 조정하며, 여러 소스의 일치 항목을 미리 보고, 스마트 제한으로 라이브러리 전체의 누락된 가사를 일괄 다운로드합니다.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', '타이밍 편집기']
          },
          {
            title: '네이티브 오디오 엔진',
            desc: 'MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA, AIFF 재생을 지원하며 Windows 탐색기 파일 연결, SMTC 잠금 화면 컨트롤, Android MediaSession, Bluetooth AVRCP를 제공합니다.',
            chips: []
          },
          {
            title: 'ID3 / Vorbis 태그 편집기',
            desc: '앱 안에서 제목, 아티스트, 앨범, 메타데이터를 수정하고 MusicBrainz, Discogs, AcoustID 지문 기반 온라인 조회를 선택적으로 사용할 수 있습니다.',
            chips: []
          },
          {
            title: 'Drive 동기화 & Last.fm',
            desc: 'Google Drive App Data로 재생목록, 즐겨찾기, 재생 횟수, 가사, 설정을 기기 간 동기화하고 휴대용 <code>.epbak</code> 아카이브를 내보내며 Last.fm 스크로블을 선택적으로 켤 수 있습니다.',
            chips: []
          }
        ]
      },
      trust: {
        title: '개인정보 우선 & Google Drive 투명성',
        intro:
          'EPlayer Nova는 음악 파일과 청취 기록을 사용자의 통제 아래에 두도록 설계되었습니다. 광고, 분석 SDK, 개발자 소유 클라우드 서버가 없습니다.',
        items: [
          {
            title: '격리된 앱 데이터 저장소',
            desc: '선택적 Google Drive 동기화는 델타 파일을 앱 전용 비공개 데이터 폴더(<code>spaces=appDataFolder</code>)에만 저장하며 다른 앱에서는 볼 수 없습니다.'
          },
          {
            title: '엄격한 범위 경계',
            desc: '<code>drive.appdata</code>와 <code>drive.file</code>만 요청합니다. EPlayer Nova는 Google Drive의 개인 문서나 사진을 보거나 검사하거나 수정할 수 없습니다.'
          },
          {
            title: '오디오는 로컬에 유지',
            desc: 'MP3/FLAC 파일은 업로드되지 않습니다. 활성화하면 휴대용 메타데이터, 재생목록, 가사, 압축된 비주얼라이저 타임라인만 동기화됩니다.'
          },
          {
            title: '완전한 제어',
            desc: '설정에서 언제든지 Google Drive 또는 Last.fm 연결을 해제하거나 Google 계정 보안 설정에서 직접 액세스를 취소할 수 있습니다.'
          }
        ]
      },
      download: {
        kicker: '이용 가능',
        title: '지금 Windows에서 사용 가능, 지원 플랫폼 확장 중',
        subtitle:
          'Microsoft Store에서 공식 Windows 버전을 지금 설치하세요. Android, Wear OS, Linux 버전은 준비 중입니다.',
        platforms: [
          {
            status: 'live',
            statusLabel: '지금 이용 가능',
            title: 'Windows 10 / 11',
            desc: '네이티브 SMTC, 파일 연결, 자동 업데이트를 갖춘 Microsoft Store 공식 MSIX 패키지.',
            cta: 'Microsoft Store에서 다운로드'
          },
          {
            status: 'soon',
            statusLabel: '출시 예정',
            title: 'Android & Wear OS',
            desc: '현재 Google Play 테스트 마무리 중. 네이티브 MediaSession, Bluetooth AVRCP, Wear OS 오프라인 재생을 포함합니다.',
            cta: 'Google Play — 출시 예정'
          },
          {
            status: 'soon',
            statusLabel: '출시 예정',
            title: 'Linux 데스크톱',
            desc: 'MPRIS 미디어 컨트롤, 하드웨어 키, Snap 패키징을 갖춘 네이티브 GTK 빌드 준비 중.',
            cta: 'GitHub에서 소스 보기'
          }
        ]
      }
    },
    ru: {
      pageTitle:
        'EPlayer Nova — локальный кросс-платформенный музыкальный плеер',
      pageDescription:
        'EPlayer Nova — музыкальный плеер с открытым исходным кодом и приоритетом локальных данных для Windows, Android, Wear OS, Linux и Web: 3D-визуализаторы аудио, Lyrics Studio, редактор метаданных и синхронизация с Google Drive.',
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
      hero: {
        title1: 'Ваша музыкальная библиотека —',
        title2: 'быстро и просто',
        subtitle:
          'Высокопроизводительный музыкальный плеер на Flutter, заботящийся о приватности. Сочетайте локальную коллекцию FLAC и MP3 с 3D-визуализаторами, реагирующими на звук, Lyrics Studio, встроенным редактором тегов и необязательной синхронизацией с Google Drive.',
        storeCta: 'Получить в Microsoft Store',
        githubCta: 'Открыть на GitHub',
        stats: [
          { value: '9+ форматов', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 визуализаторов', label: 'GLSL и 3D Voxel' },
          { value: '11 языков', label: 'и 8 тем Material 3' }
        ]
      },
      showcase: {
        aria: 'Скриншоты приложения',
        zoomHint: 'Нажмите на изображение, чтобы увеличить',
        items: [
          {
            tab: 'Библиотека',
            title: 'Библиотека',
            desc: 'Быстрая локальная библиотека с постраничной прокруткой, мгновенным поиском, умными подсказками и кешем обложек альбомов.',
            alt: 'Библиотека EPlayer Nova с тысячами локальных треков и мгновенным поиском'
          },
          {
            tab: 'Сейчас играет',
            title: 'Сейчас играет',
            desc: 'Экран воспроизведения без отвлекающих элементов: динамические очереди, горячие клавиши и нативный SMTC Windows.',
            alt: 'Экран «Сейчас играет» в EPlayer Nova с обложкой альбома и элементами управления'
          },
          {
            tab: 'Синхронные тексты',
            title: 'Визуализатор синхронных текстов',
            desc: 'Синхронные тексты LRC в стиле караоке на базе Lyrics Studio с интерактивным редактором таймингов и поиском по нескольким источникам.',
            alt: 'Визуализатор синхронных текстов в стиле караоке в EPlayer Nova'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Визуализатор Cyberpunk City',
            desc: 'Неоновый синтвейв-город, реагирующий в реальном времени на басы, ритм и частотные диапазоны.',
            alt: '3D-визуализатор Cyberpunk City в EPlayer Nova, реагирующий на звук'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: 'Генератор 3D-воксельного ландшафта в реальном времени с кубами, реками, деревьями и атмосферным освещением, синхронизированный с музыкой.',
            alt: 'Воксельный аудиовизуализатор Procedural World 3D в EPlayer Nova'
          }
        ]
      },
      androidShowcase: [
        {
          tab: 'Библиотека',
          title: 'Библиотека',
          desc: 'Ваша локальная музыкальная коллекция в чистом и быстром мобильном интерфейсе с мгновенным поиском и обложками.',
          alt: 'Экран библиотеки EPlayer Nova на Android с локальными треками'
        },
        {
          tab: 'Сейчас играет',
          title: 'Сейчас играет',
          desc: 'Обложка альбома, элементы управления воспроизведением и очередь в лаконичном мобильном плеере.',
          alt: 'Экран «Сейчас играет» в EPlayer Nova на Android с обложкой и управлением'
        },
        {
          tab: 'Синхронные тексты',
          title: 'Синхронные тексты',
          desc: 'Синхронные тексты в стиле караоке, которые следуют за каждой строкой на телефоне.',
          alt: 'Экран синхронных текстов EPlayer Nova на Android'
        }
      ],
      features: {
        kicker: 'Для любителей музыки',
        title: 'Всё, что заслуживает ваша локальная библиотека',
        subtitle:
          'Создан для быстрой работы с большими коллекциями без компромиссов в визуальной красоте и приватности.',
        items: [
          {
            title: '8 визуализаторов аудио в реальном времени',
            desc: 'Мгновенно переключайтесь между Procedural World 3D (воксельный ландшафт), Cyberpunk City, Audio Surf 3D, синхронными текстами, GLSL-туннелем, Particle Pulse и точными частотными спектрами на основе кешированных акустических таймлайнов.',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL-шейдеры'
            ]
          },
          {
            title: 'Lyrics Studio и синхронный LRC',
            desc: 'Читайте синхронные тексты в стиле караоке, интерактивно настраивайте время строк, просматривайте совпадения из разных источников или массово загружайте недостающие тексты для всей библиотеки с умным ограничением запросов.',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', 'Редактор таймингов']
          },
          {
            title: 'Нативный аудиодвижок',
            desc: 'Воспроизводит MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA и AIFF с ассоциациями файлов Проводника Windows, управлением с экрана блокировки SMTC, Android MediaSession и Bluetooth AVRCP.',
            chips: []
          },
          {
            title: 'Редактор тегов ID3 / Vorbis',
            desc: 'Исправляйте названия, исполнителей, альбомы и метаданные прямо в приложении с необязательным онлайн-поиском через MusicBrainz, Discogs и акустические отпечатки AcoustID.',
            chips: []
          },
          {
            title: 'Синхронизация с Drive и Last.fm',
            desc: 'Синхронизируйте плейлисты, избранное, счётчики прослушиваний, тексты и настройки между устройствами через Google Drive App Data, экспортируйте переносимые архивы <code>.epbak</code> и при желании включите скробблинг Last.fm.',
            chips: []
          }
        ]
      },
      trust: {
        title: 'Приватность прежде всего и прозрачность Google Drive',
        intro:
          'EPlayer Nova разработан так, чтобы ваши музыкальные файлы и история прослушивания оставались под вашим контролем. Здесь нет рекламы, аналитических SDK и серверов разработчика.',
        items: [
          {
            title: 'Изолированное хранилище данных приложения',
            desc: 'Необязательная синхронизация с Google Drive сохраняет дельта-файлы исключительно в вашей приватной папке данных приложения (<code>spaces=appDataFolder</code>), скрытой от других приложений.'
          },
          {
            title: 'Строгие границы разрешений',
            desc: 'Запрашивает только <code>drive.appdata</code> и <code>drive.file</code>. EPlayer Nova не может просматривать, сканировать или изменять ваши личные документы и фотографии в Google Drive.'
          },
          {
            title: 'Аудио остаётся локально',
            desc: 'Ваши файлы MP3/FLAC никогда не загружаются. При включении синхронизируются только переносимые метаданные, плейлисты, тексты и сжатые таймлайны визуализаторов.'
          },
          {
            title: 'Полный контроль',
            desc: 'Отключите Google Drive или Last.fm в любой момент в настройках или отзовите доступ напрямую в настройках безопасности вашего аккаунта Google.'
          }
        ]
      },
      download: {
        kicker: 'Доступность',
        title: 'Уже доступно на Windows, скоро на других платформах',
        subtitle:
          'Установите официальную версию для Windows из Microsoft Store. Версии для Android, Wear OS и Linux находятся в разработке.',
        platforms: [
          {
            status: 'live',
            statusLabel: 'Доступно сейчас',
            title: 'Windows 10 / 11',
            desc: 'Официальный пакет MSIX в Microsoft Store с нативным SMTC, ассоциациями файлов и автоматическими обновлениями.',
            cta: 'Скачать в Microsoft Store'
          },
          {
            status: 'soon',
            statusLabel: 'Скоро',
            title: 'Android и Wear OS',
            desc: 'Завершается тестирование в Google Play. Включает нативный MediaSession, Bluetooth AVRCP и автономное воспроизведение офлайн на Wear OS.',
            cta: 'Google Play — скоро'
          },
          {
            status: 'soon',
            statusLabel: 'Скоро',
            title: 'Linux Desktop',
            desc: 'Готовится нативная сборка GTK с медиауправлением MPRIS, аппаратными клавишами и пакетированием Snap.',
            cta: 'Исходный код на GitHub'
          }
        ]
      }
    },
    zh: {
      pageTitle: 'EPlayer Nova — 本地优先的跨平台音乐播放器',
      pageDescription:
        'EPlayer Nova 是一款开源、本地优先的跨平台音乐播放器，支持 Windows、Android、Wear OS、Linux 和 Web，提供 3D 音频可视化、Lyrics Studio、元数据编辑和 Google Drive 同步。',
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
      hero: {
        title1: '你的音乐库，',
        title2: '快速而简单',
        subtitle:
          '使用 Flutter 打造的高性能、隐私优先音乐播放器。将本地 FLAC 和 MP3 收藏与 3D 音频响应可视化、Lyrics Studio、内置标签编辑以及可选的 Google Drive 同步相结合。',
        storeCta: '从 Microsoft Store 获取',
        githubCta: '在 GitHub 查看',
        stats: [
          { value: '9+ 种格式', label: 'FLAC, MP3, WAV, OPUS, M4A, OGG' },
          { value: '8 种可视化', label: 'GLSL 与 3D Voxel' },
          { value: '11 种语言', label: '与 8 套 Material 3 主题' }
        ]
      },
      showcase: {
        aria: '应用截图',
        zoomHint: '点击图片放大',
        items: [
          {
            tab: '音乐库',
            title: '音乐库',
            desc: '快速分页的本地音乐库，支持即时搜索、智能建议和专辑封面缓存。',
            alt: 'EPlayer Nova 音乐库界面，显示数千首本地曲目和即时搜索'
          },
          {
            tab: '正在播放',
            title: '正在播放',
            desc: '专注的正在播放界面，支持动态队列、键盘快捷键和 Windows 原生 SMTC。',
            alt: 'EPlayer Nova 正在播放界面，显示专辑封面和播放控制'
          },
          {
            tab: '同步歌词',
            title: '同步歌词可视化',
            desc: '由 Lyrics Studio 驱动的卡拉 OK 风格同步 LRC 歌词，支持交互式时间编辑和多来源搜索。',
            alt: 'EPlayer Nova 卡拉 OK 风格同步歌词可视化'
          },
          {
            tab: 'Cyberpunk City',
            title: 'Cyberpunk City 可视化',
            desc: '随低音、节拍和频段实时变化的霓虹合成波街景。',
            alt: 'EPlayer Nova Cyberpunk City 3D 音频响应可视化'
          },
          {
            tab: 'Procedural World 3D',
            title: 'Procedural World 3D',
            desc: '实时 3D 体素地形生成器，包含方块、河流、树木和氛围光照，并与你的音乐同步。',
            alt: 'EPlayer Nova Procedural World 3D 体素音频可视化'
          }
        ]
      },
      androidShowcase: [
        {
          tab: '音乐库',
          title: '音乐库',
          desc: '在简洁流畅的移动端布局中浏览本地音乐收藏，支持即时搜索和专辑封面。',
          alt: 'Android 版 EPlayer Nova 音乐库界面，显示本地曲目'
        },
        {
          tab: '正在播放',
          title: '正在播放',
          desc: '专注的移动播放器，集专辑封面、播放控制和队列访问于一体。',
          alt: 'Android 版 EPlayer Nova 正在播放界面，显示专辑封面和控制'
        },
        {
          tab: '同步歌词',
          title: '同步歌词',
          desc: '卡拉 OK 风格的同步歌词，在手机上逐行跟随。',
          alt: 'Android 版 EPlayer Nova 同步歌词界面'
        }
      ],
      features: {
        kicker: '为音乐爱好者打造',
        title: '本地音乐库应得的一切',
        subtitle: '专为大型收藏快速运行而设计，同时兼顾视觉质感与隐私。',
        items: [
          {
            title: '8 种实时音频可视化',
            desc: '基于缓存的声学时间线，可随时在 Procedural World 3D（体素地形）、Cyberpunk City、Audio Surf 3D、同步歌词、GLSL 音频隧道、粒子脉冲和高精度频谱之间切换。',
            chips: [
              'Procedural World 3D',
              'Cyberpunk City',
              'Audio Surf 3D',
              'GLSL 着色器'
            ]
          },
          {
            title: 'Lyrics Studio 与同步 LRC',
            desc: '阅读卡拉 OK 风格同步歌词，交互式微调每行时间戳，预览多来源匹配结果，或通过智能限流批量下载整个音乐库缺失的歌词。',
            chips: ['LRCLIB', 'NetEase', 'lyrics.ovh', '时间编辑器']
          },
          {
            title: '原生音频引擎',
            desc: '播放 MP3、FLAC、WAV、OGG、M4A、AAC、OPUS、WMA 和 AIFF，支持 Windows 资源管理器文件关联、SMTC 锁屏控制、Android MediaSession 和蓝牙 AVRCP。',
            chips: []
          },
          {
            title: 'ID3 / Vorbis 标签编辑器',
            desc: '直接在应用内修正标题、艺术家、专辑和元数据，并可选用 MusicBrainz、Discogs 和 AcoustID 指纹进行在线查询。',
            chips: []
          },
          {
            title: 'Drive 同步与 Last.fm',
            desc: '通过 Google Drive App Data 在设备间同步播放列表、收藏、播放次数、歌词和设置，导出便携式 <code>.epbak</code> 归档，并可选用 Last.fm 记录播放。',
            chips: []
          }
        ]
      },
      trust: {
        title: '隐私优先与 Google Drive 透明度',
        intro:
          'EPlayer Nova 的设计让你的音乐文件和收听历史始终处于你的掌控之中。没有广告、没有分析 SDK，也没有开发者自有的云服务器。',
        items: [
          {
            title: '隔离的应用数据存储',
            desc: '可选的 Google Drive 同步仅将增量文件保存在你的私有应用数据文件夹（<code>spaces=appDataFolder</code>）中，其他应用无法看到。'
          },
          {
            title: '严格的权限范围',
            desc: '仅请求 <code>drive.appdata</code> 和 <code>drive.file</code>。EPlayer Nova 无法查看、扫描或修改你在 Google Drive 中的任何个人文档或照片。'
          },
          {
            title: '音频保留在本地',
            desc: '你的 MP3/FLAC 文件永远不会被上传。启用后仅同步便携式元数据、播放列表、歌词和压缩后的可视化时间线。'
          },
          {
            title: '完全掌控',
            desc: '可随时在设置中断开 Google Drive 或 Last.fm，或直接在 Google 账号安全设置中撤销访问权限。'
          }
        ]
      },
      download: {
        kicker: '可用性',
        title: '现已在 Windows 上线，并逐步扩展到更多平台',
        subtitle:
          '立即从 Microsoft Store 安装官方 Windows 版本。Android、Wear OS 和 Linux 版本正在准备中。',
        platforms: [
          {
            status: 'live',
            statusLabel: '现已可用',
            title: 'Windows 10 / 11',
            desc: 'Microsoft Store 官方 MSIX 包，支持原生 SMTC、文件关联和自动更新。',
            cta: '从 Microsoft Store 下载'
          },
          {
            status: 'soon',
            statusLabel: '即将推出',
            title: 'Android 与 Wear OS',
            desc: '正在完成 Google Play 测试。包含原生 MediaSession、蓝牙 AVRCP 和 Wear OS 独立离线播放。',
            cta: 'Google Play — 即将推出'
          },
          {
            status: 'soon',
            statusLabel: '即将推出',
            title: 'Linux 桌面版',
            desc: '正在准备原生 GTK 版本，支持 MPRIS 媒体控制、硬件按键和 Snap 打包。',
            cta: 'GitHub 上的源代码'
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
