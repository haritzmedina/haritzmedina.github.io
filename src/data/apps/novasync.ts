export const NOVASYNC_LANGS = ['en', 'es', 'eu'] as const

export type NovasyncLang = (typeof NOVASYNC_LANGS)[number]

export const NOVASYNC_DEFAULT_LANG: NovasyncLang = 'en'

export const NOVASYNC_LANG_OPTIONS: Array<{
  value: NovasyncLang
  label: string
}> = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'eu', label: 'Euskara' }
]

export const NOVASYNC_LINKS = {
  store: 'https://apps.microsoft.com/detail/9PBMXK37RLGM',
  releasesLatest: 'https://github.com/haritzmedina/novasync/releases/latest',
  github: 'https://github.com/haritzmedina/novasync',
  apiLatest:
    'https://api.github.com/repos/haritzmedina/novasync/releases/latest',
  privacy: '/novasync/privacy/'
} as const

export const NOVASYNC_FEATURE_ICONS = ['🔄', '🗂️', '⏱️', '🛡️'] as const

export interface NovasyncGalleryItem {
  tab: string
  title: string
  desc: string
  alt: string
}

export interface NovasyncFeatureItem {
  title: string
  desc: string
  chips: string[]
}

export interface NovasyncSecurityItem {
  title: string
  desc: string
}

export interface NovasyncDownloadCard {
  statusLabel: string
  title: string
  desc: string
  cta: string
}

export interface NovasyncTranslation {
  pageTitle: string
  pageDescription: string
  ogImageAlt: string
  brandAria: string
  navAria: string
  navProjects: string
  navShowcase: string
  navFeatures: string
  navSecurity: string
  navDownload: string
  navPrivacy: string
  navStore: string
  menuOpenAria: string
  menuCloseAria: string
  langSelectAria: string
  footerNavAria: string
  footerPrivacy: string
  footerProjects: string
  footerContact: string
  footerAiNote: string
  lightboxClose: string
  carouselPrev: string
  carouselNext: string
  hero: {
    title: string
    subtitle: string
    storeCta: string
    installerCta: string
    githubCta: string
    techLine: string
  }
  showcase: {
    kicker: string
    title: string
    subtitle: string
    items: NovasyncGalleryItem[]
  }
  features: {
    kicker: string
    title: string
    subtitle: string
    items: NovasyncFeatureItem[]
  }
  security: {
    kicker: string
    title: string
    intro: string
    items: NovasyncSecurityItem[]
    linkLabel: string
  }
  download: {
    kicker: string
    title: string
    subtitle: string
    store: NovasyncDownloadCard
    github: NovasyncDownloadCard
  }
}

export const NOVASYNC_TRANSLATIONS: Record<NovasyncLang, NovasyncTranslation> =
  {
    en: {
      pageTitle: 'NovaSync — Lightweight file sync for Windows',
      pageDescription:
        'NovaSync is a lightweight Windows file synchronizer with a clean interface, rclone and robocopy engines, and zero-RAM scheduled runs via Windows Task Scheduler. Supports local folders, SMB/NAS, SSH/SFTP, NFS, FTP/FTPS and S3.',
      ogImageAlt: 'NovaSync desktop app showing the Overview screen',
      brandAria: 'NovaSync, home',
      navAria: 'Main navigation',
      navProjects: 'Projects',
      navShowcase: 'Screenshots',
      navFeatures: 'Features',
      navSecurity: 'Security',
      navDownload: 'Download',
      navPrivacy: 'Privacy',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Open menu',
      menuCloseAria: 'Close menu',
      langSelectAria: 'Language',
      footerNavAria: 'Footer navigation',
      footerPrivacy: 'Privacy Policy',
      footerProjects: 'More projects by the developer',
      footerContact: 'Contact',
      footerAiNote: 'Translations made with AI.',
      lightboxClose: 'Close preview',
      carouselPrev: 'Previous screenshot',
      carouselNext: 'Next screenshot',
      hero: {
        title: 'Keep your folders in sync on Windows, quietly',
        subtitle:
          'NovaSync is a lightweight file synchronizer for Windows: a clean desktop interface, real rclone and robocopy engines, and scheduled runs handled by Windows Task Scheduler — with no background process and no RAM in use at idle.',
        storeCta: 'Get it from Microsoft Store',
        installerCta: 'GitHub installer',
        githubCta: 'Source on GitHub',
        techLine: 'rclone · robocopy · Windows Task Scheduler'
      },
      showcase: {
        kicker: 'Screenshots',
        title: 'A clean, focused Windows app',
        subtitle:
          'Four main views: status at a glance, sync jobs, connections and run history.',
        items: [
          {
            tab: 'Overview',
            title: 'Overview',
            desc: 'Status at a glance: connections, jobs, scheduled tasks, active errors, conflicts, quick manual runs and recent sync results.',
            alt: 'NovaSync Overview screen showing connections, jobs, schedules and recent runs'
          },
          {
            tab: 'Sync Jobs',
            title: 'Sync Jobs',
            desc: 'Create bidirectional or one-way jobs with dry-run previews, deletion policies, conflict rules, rclone or robocopy, and native Windows schedules.',
            alt: 'NovaSync Sync Jobs screen with bidirectional and one-way jobs and dry-run buttons'
          },
          {
            tab: 'Connections',
            title: 'Connections',
            desc: 'Manage local folders, SMB/NAS shares, SSH/SFTP, NFS, FTP/FTPS and S3 endpoints, test reachability and keep credentials encrypted with DPAPI.',
            alt: 'NovaSync Connections screen with local folder, SMB, SFTP and S3 connections'
          },
          {
            tab: 'Run History',
            title: 'Run History',
            desc: 'Auditable log of transfers, deletions, errors and detailed events, filterable by status and job.',
            alt: 'NovaSync History screen with a log of transfers and deletions'
          }
        ]
      },
      features: {
        kicker: 'Core features',
        title: 'Your folders in sync, on your terms',
        subtitle:
          'Straightforward sync engineering: real engines, broad destination support and lightweight Windows scheduling.',
        items: [
          {
            title: 'Bidirectional & one-way sync',
            desc: 'Run <code>rclone bisync</code>, <code>rclone sync</code>, <code>rclone copy</code> or native <code>robocopy</code> jobs — with a dry-run preview before anything is changed.',
            chips: ['rclone bisync', 'sync', 'copy', 'robocopy', 'Dry-run']
          },
          {
            title: 'Every destination in one place',
            desc: 'Local folders, SMB/NAS shares, SSH/SFTP, NFS, FTP/FTPS and S3-compatible storage, configured from a single clean interface.',
            chips: ['Local', 'SMB/NAS', 'SSH/SFTP', 'NFS', 'FTP/FTPS', 'S3']
          },
          {
            title: 'Zero-RAM scheduled runs',
            desc: 'Schedules are delegated to native Windows Task Scheduler: nothing stays resident in the background. Run jobs on demand from the GUI or CLI whenever you want.',
            chips: ['Windows Task Scheduler', 'GUI', 'CLI']
          },
          {
            title: 'Safety first',
            desc: 'Endpoint reachability checks, a <code>--max-delete</code> safety brake, conflict resolution in the GUI and Windows DPAPI credential encryption keep your data protected.',
            chips: [
              'Reachability checks',
              '--max-delete',
              'Conflict resolution',
              'DPAPI'
            ]
          }
        ]
      },
      security: {
        kicker: 'Security',
        title: 'Built to protect your files',
        intro:
          'NovaSync gives you explicit checks and brakes before touching your data. Your credentials never leave your Windows account.',
        items: [
          {
            title: 'Endpoint reachability checks',
            desc: 'Before running a job, NovaSync verifies that the source and destination endpoints are reachable so an unreachable NAS or server fails cleanly.'
          },
          {
            title: 'Deletion safety brake',
            desc: 'A configurable <code>--max-delete</code> limit stops a sync if too many files would be removed, preventing accidental mass deletion.'
          },
          {
            title: 'Conflict resolution in the GUI',
            desc: 'When both sides change, conflicts are surfaced in the app so you can review and decide instead of guessing.'
          },
          {
            title: 'Windows DPAPI encryption',
            desc: 'Saved passwords, tokens and keys are encrypted with Windows Data Protection API (DPAPI) and tied to your Windows user account.'
          }
        ],
        linkLabel: 'Read the privacy policy'
      },
      download: {
        kicker: 'Download',
        title: 'Get NovaSync for Windows',
        subtitle:
          'Install from Microsoft Store for automatic updates, or grab the latest installer from GitHub Releases. Open source under MIT.',
        store: {
          statusLabel: 'Microsoft Store',
          title: 'Windows 10 / 11',
          desc: 'Recommended install with automatic updates through the Microsoft Store.',
          cta: 'Open Microsoft Store'
        },
        github: {
          statusLabel: 'GitHub Releases',
          title: 'Installer',
          desc: 'Download the latest release directly from GitHub Releases. Also available as CLI.',
          cta: 'Download installer'
        }
      }
    },
    es: {
      pageTitle: 'NovaSync — Sincronizador de archivos ligero para Windows',
      pageDescription:
        'NovaSync es un sincronizador de archivos ligero para Windows con interfaz limpia, motores rclone y robocopy y ejecuciones programadas sin consumo de RAM mediante el Programador de tareas de Windows. Compatible con carpetas locales, SMB/NAS, SSH/SFTP, NFS, FTP/FTPS y S3.',
      ogImageAlt:
        'Aplicación de escritorio NovaSync mostrando la pantalla Resumen',
      brandAria: 'NovaSync, inicio',
      navAria: 'Navegación principal',
      navProjects: 'Proyectos',
      navShowcase: 'Capturas',
      navFeatures: 'Funciones',
      navSecurity: 'Seguridad',
      navDownload: 'Descarga',
      navPrivacy: 'Privacidad',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Abrir menú',
      menuCloseAria: 'Cerrar menú',
      langSelectAria: 'Idioma',
      footerNavAria: 'Pie de página',
      footerPrivacy: 'Política de privacidad',
      footerProjects: 'Más proyectos del desarrollador',
      footerContact: 'Contacto',
      footerAiNote: 'Traducciones realizadas con IA.',
      lightboxClose: 'Cerrar vista previa',
      carouselPrev: 'Captura anterior',
      carouselNext: 'Captura siguiente',
      hero: {
        title: 'Mantén tus carpetas sincronizadas en Windows, sin ruido',
        subtitle:
          'NovaSync es un sincronizador de archivos ligero para Windows: una interfaz de escritorio limpia, motores reales rclone y robocopy y ejecuciones programadas mediante el Programador de tareas de Windows, sin proceso en segundo plano ni consumo de RAM en reposo.',
        storeCta: 'Obtener en Microsoft Store',
        installerCta: 'Instalador de GitHub',
        githubCta: 'Código en GitHub',
        techLine: 'rclone · robocopy · Programador de tareas de Windows'
      },
      showcase: {
        kicker: 'Capturas',
        title: 'Una app de Windows limpia y enfocada',
        subtitle:
          'Cuatro vistas principales: estado de un vistazo, tareas de sincronización, conexiones e historial de ejecuciones.',
        items: [
          {
            tab: 'Resumen',
            title: 'Resumen',
            desc: 'Estado de un vistazo: conexiones, tareas, programaciones, errores activos, conflictos, ejecuciones manuales rápidas y resultados recientes.',
            alt: 'Pantalla Resumen de NovaSync con conexiones, tareas, programaciones y ejecuciones recientes'
          },
          {
            tab: 'Tareas',
            title: 'Tareas de sincronización',
            desc: 'Crea tareas bidireccionales o unidireccionales con vista previa dry-run, políticas de borrado, reglas de conflicto, rclone o robocopy y programaciones nativas de Windows.',
            alt: 'Pantalla Tareas de sincronización de NovaSync con tareas bidireccionales y unidireccionales y botones dry-run'
          },
          {
            tab: 'Conexiones',
            title: 'Conexiones',
            desc: 'Gestiona carpetas locales, recursos SMB/NAS, SSH/SFTP, NFS, FTP/FTPS y endpoints S3, prueba la conectividad y mantén las credenciales cifradas con DPAPI.',
            alt: 'Pantalla Conexiones de NovaSync con conexiones a carpeta local, SMB, SFTP y S3'
          },
          {
            tab: 'Historial',
            title: 'Historial de ejecuciones',
            desc: 'Registro auditable de transferencias, borrados, errores y eventos detallados, filtrable por estado y tarea.',
            alt: 'Pantalla Historial de NovaSync con un registro de transferencias y borrados'
          }
        ]
      },
      features: {
        kicker: 'Funciones principales',
        title: 'Tus carpetas sincronizadas, a tu manera',
        subtitle:
          'Sincronización directa y práctica: motores reales, amplio soporte de destinos y programación ligera en Windows.',
        items: [
          {
            title: 'Sincronización bidireccional y unidireccional',
            desc: 'Ejecuta tareas de <code>rclone bisync</code>, <code>rclone sync</code>, <code>rclone copy</code> o <code>robocopy</code> nativo, con una vista previa dry-run antes de cambiar nada.',
            chips: ['rclone bisync', 'sync', 'copy', 'robocopy', 'Dry-run']
          },
          {
            title: 'Todos los destinos en un solo lugar',
            desc: 'Carpetas locales, recursos SMB/NAS, SSH/SFTP, NFS, FTP/FTPS y almacenamiento compatible con S3, configurados desde una única interfaz limpia.',
            chips: ['Local', 'SMB/NAS', 'SSH/SFTP', 'NFS', 'FTP/FTPS', 'S3']
          },
          {
            title: 'Ejecuciones programadas sin RAM',
            desc: 'Las programaciones se delegan en el Programador de tareas nativo de Windows: nada queda residente en segundo plano. Lanza las tareas bajo demanda desde la GUI o la CLI.',
            chips: ['Programador de tareas', 'GUI', 'CLI']
          },
          {
            title: 'Seguridad ante todo',
            desc: 'Comprobaciones de accesibilidad de los extremos, freno de seguridad <code>--max-delete</code>, resolución de conflictos en la GUI y cifrado de credenciales con Windows DPAPI para proteger tus datos.',
            chips: [
              'Comprobación de extremos',
              '--max-delete',
              'Conflictos',
              'DPAPI'
            ]
          }
        ]
      },
      security: {
        kicker: 'Seguridad',
        title: 'Diseñado para proteger tus archivos',
        intro:
          'NovaSync te da comprobaciones y frenos explícitos antes de tocar tus datos. Tus credenciales nunca salen de tu cuenta de Windows.',
        items: [
          {
            title: 'Comprobación de accesibilidad de extremos',
            desc: 'Antes de ejecutar una tarea, NovaSync verifica que el origen y el destino sean accesibles para que un NAS o servidor caído falle de forma limpia.'
          },
          {
            title: 'Freno de seguridad ante borrados',
            desc: 'Un límite <code>--max-delete</code> configurable detiene la sincronización si se fueran a eliminar demasiados archivos, evitando borrados masivos accidentales.'
          },
          {
            title: 'Resolución de conflictos en la GUI',
            desc: 'Cuando ambos lados cambian, los conflictos se muestran en la aplicación para que puedas revisarlos y decidir en lugar de adivinar.'
          },
          {
            title: 'Cifrado con Windows DPAPI',
            desc: 'Las contraseñas, tokens y claves guardados se cifran con la Windows Data Protection API (DPAPI) y se vinculan a tu cuenta de usuario de Windows.'
          }
        ],
        linkLabel: 'Leer la política de privacidad'
      },
      download: {
        kicker: 'Descarga',
        title: 'Consigue NovaSync para Windows',
        subtitle:
          'Instálalo desde Microsoft Store para recibir actualizaciones automáticas o descarga el último instalador desde GitHub Releases. Código abierto bajo licencia MIT.',
        store: {
          statusLabel: 'Microsoft Store',
          title: 'Windows 10 / 11',
          desc: 'Instalación recomendada con actualizaciones automáticas a través de Microsoft Store.',
          cta: 'Abrir Microsoft Store'
        },
        github: {
          statusLabel: 'GitHub Releases',
          title: 'Instalador',
          desc: 'Descarga la última versión directamente desde GitHub Releases. También disponible como CLI.',
          cta: 'Descargar instalador'
        }
      }
    },
    eu: {
      pageTitle: 'NovaSync — Windows-erako fitxategi-sinkronizatzaile arina',
      pageDescription:
        'NovaSync Windows-erako fitxategi-sinkronizatzaile arina da, interfaze garbiarekin, rclone eta robocopy motoreekin eta Windows Task Scheduler bidez atsedenean RAM kontsumorik gabeko exekuzio programatuekin. Karpeta lokalak, SMB/NAS, SSH/SFTP, NFS, FTP/FTPS eta S3-rekin bateragarria.',
      ogImageAlt:
        'NovaSync mahaigaineko aplikazioa, Ikuspegi orokorra pantailarekin',
      brandAria: 'NovaSync, hasiera',
      navAria: 'Nabigazio nagusia',
      navProjects: 'Proiektuak',
      navShowcase: 'Pantaila-argazkiak',
      navFeatures: 'Funtzioak',
      navSecurity: 'Segurtasuna',
      navDownload: 'Deskarga',
      navPrivacy: 'Pribatutasuna',
      navStore: 'Microsoft Store',
      menuOpenAria: 'Ireki menua',
      menuCloseAria: 'Itxi menua',
      langSelectAria: 'Hizkuntza',
      footerNavAria: 'Orri-oina',
      footerPrivacy: 'Pribatutasun-politika',
      footerProjects: 'Garatzailearen beste proiektu batzuk',
      footerContact: 'Kontaktua',
      footerAiNote: 'Itzulpenak AA bidez eginak.',
      lightboxClose: 'Itxi aurrebista',
      carouselPrev: 'Aurreko pantaila-argazkia',
      carouselNext: 'Hurrengo pantaila-argazkia',
      hero: {
        title:
          'Mantendu zure karpetak Windows-en sinkronizatuta, zaratarik gabe',
        subtitle:
          'NovaSync Windows-erako fitxategi-sinkronizatzaile arina da: mahaigaineko interfaze garbia, rclone eta robocopy benetako motorrak, eta Windows Task Scheduler bidez programatutako exekuzioak — atzeko prozesurik gabe eta atsedenean RAM kontsumorik gabe.',
        storeCta: 'Lortu Microsoft Store-n',
        installerCta: 'GitHub instalatzailea',
        githubCta: 'Kodea GitHub-en',
        techLine: 'rclone · robocopy · Windows Task Scheduler'
      },
      showcase: {
        kicker: 'Pantaila-argazkiak',
        title: 'Windows aplikazio garbi eta fokuduna',
        subtitle:
          'Lau ikuspegi nagusiak: egoera begirada batean, sinkronizazio-lanak, konexioak eta exekuzio-historia.',
        items: [
          {
            tab: 'Ikuspegi orokorra',
            title: 'Ikuspegi orokorra',
            desc: 'Egoera begirada batean: konexioak, lanak, programazioak, errore aktiboak, gatazkak, eskuzko exekuzio azkarrak eta azken sinkronizazio-emaitzak.',
            alt: 'NovaSync-ren Ikuspegi orokorra pantaila, konexio, lan, programazio eta azken exekuzioekin'
          },
          {
            tab: 'Sinkronizazio-lanak',
            title: 'Sinkronizazio-lanak',
            desc: 'Sortu norabide biko edo norabide bakarreko lanak, dry-run aurrebistekin, ezabatze-politikekin, gatazka-arauekin, rclone edo robocopy-rekin eta Windows-en programazio natiboekin.',
            alt: 'NovaSync-ren Sinkronizazio-lanak pantaila, lan bidirekzional eta unidirekzionalekin eta dry-run botoiekin'
          },
          {
            tab: 'Konexioak',
            title: 'Konexioak',
            desc: 'Kudeatu karpeta lokalak, SMB/NAS partekatzeak, SSH/SFTP, NFS, FTP/FTPS eta S3 muturrak, probatu konexioa eta gorde kredentzialak DPAPI bidez zifratuta.',
            alt: 'NovaSync-ren Konexioak pantaila tokiko karpeta, SMB, SFTP eta S3 konexioekin'
          },
          {
            tab: 'Exekuzio-historia',
            title: 'Exekuzio-historia',
            desc: 'Transferentzien, ezabatzeen, erroreen eta xehetasun-ekitaldien erregistro auditagarria, egoeraren eta lanaren arabera iragazteko.',
            alt: 'NovaSync-ren Historia pantaila, transferentzia eta ezabatzeen erregistroarekin'
          }
        ]
      },
      features: {
        kicker: 'Funtzio nagusiak',
        title: 'Zure karpetak sinkronizatuta, zure arauen arabera',
        subtitle:
          'Sinkronizazio-ingeniaritza sinplea: benetako motorrak, helmuga ugari eta Windows-en programazio arina.',
        items: [
          {
            title: 'Sinkronizazio bidirekzionala eta unidirekzionala',
            desc: 'Exekutatu <code>rclone bisync</code>, <code>rclone sync</code>, <code>rclone copy</code> edo <code>robocopy</code> lan natiboak, dry-run aurrebista batekin ezer aldatu aurretik.',
            chips: ['rclone bisync', 'sync', 'copy', 'robocopy', 'Dry-run']
          },
          {
            title: 'Helmuga guztiak leku bakar batean',
            desc: 'Karpeta lokalak, SMB/NAS partekatzeak, SSH/SFTP, NFS, FTP/FTPS eta S3 biltegiratzea, interfaze garbi bakarrean konfiguratuta.',
            chips: ['Lokala', 'SMB/NAS', 'SSH/SFTP', 'NFS', 'FTP/FTPS', 'S3']
          },
          {
            title: 'Programatutako exekuzioak RAM-rik gabe',
            desc: 'Programazioak Windows Task Scheduler natiboari eskatzen zaizkio: ez da ezer atzeko planoan geratzen. Exekutatu lanak eskatu bezain laster GUI edo CLI bidez.',
            chips: ['Windows Task Scheduler', 'GUI', 'CLI']
          },
          {
            title: 'Segurtasuna lehenik',
            desc: 'Muturren eskuragarritasun-egiaztapenak, <code>--max-delete</code> segurtasun-frenoa, gatazkak GUI-n ebaztea eta Windows DPAPI bidezko kredentzialen zifratzea, zure datuak babesteko.',
            chips: ['Egiaztapenak', '--max-delete', 'Gatazkak', 'DPAPI']
          }
        ]
      },
      security: {
        kicker: 'Segurtasuna',
        title: 'Zure fitxategiak babesteko diseinatuta',
        intro:
          'NovaSync-ek egiaztapen eta freno esplizituak ematen dizkizu datuak ukitu aurretik. Zure kredentzialak ez dira inoiz zure Windows kontutik ateratzen.',
        items: [
          {
            title: 'Muturren eskuragarritasun-egiaztapenak',
            desc: 'Lan bat exekutatu aurretik, NovaSync-ek egiaztatzen du iturburu eta helmuga muturrak eskuragarri daudela, NAS edo zerbitzari bat eskuragarri ez dagoenean garbi huts egiteko.'
          },
          {
            title: 'Ezabatze-freno segurua',
            desc: 'Konfigura daitekeen <code>--max-delete</code> mugak sinkronizazioa gelditzen du fitxategi gehiegi ezabatuko balira, nahi gabeko ezabatze masiboa saihesteko.'
          },
          {
            title: 'Gatazkak GUI-n ebaztea',
            desc: 'Bi aldeek aldaketak egiten dituztenean, gatazkak aplikazioan bertan erakusten dira berrikusteko eta erabakitzeko, itsu-itsuan ez jarraitzeko.'
          },
          {
            title: 'Windows DPAPI zifratzea',
            desc: 'Gordetako pasahitzak, tokenak eta gakoak Windows Data Protection API (DPAPI) bidez zifratzen dira eta zure Windows erabiltzaile-kontuari lotzen zaizkio.'
          }
        ],
        linkLabel: 'Irakurri pribatutasun-politika'
      },
      download: {
        kicker: 'Deskarga',
        title: 'Lortu NovaSync Windows-erako',
        subtitle:
          'Instalatu Microsoft Store-tik eguneratze automatikoko, edo hartu azken instalatzailea GitHub Releases-etik. Kode irekia MIT lizentziarekin.',
        store: {
          statusLabel: 'Microsoft Store',
          title: 'Windows 10 / 11',
          desc: 'Gomendatutako instalazioa, Microsoft Store bidezko eguneratze automatikoekin.',
          cta: 'Ireki Microsoft Store'
        },
        github: {
          statusLabel: 'GitHub Releases',
          title: 'Instalatzailea',
          desc: 'Deskargatu azken bertsioa zuzenean GitHub Releases-etik. CLI bezala ere eskuragarri dago.',
          cta: 'Deskargatu instalatzailea'
        }
      }
    }
  }

export function getNovasyncTranslation(
  lang: NovasyncLang
): NovasyncTranslation {
  return NOVASYNC_TRANSLATIONS[lang]
}
