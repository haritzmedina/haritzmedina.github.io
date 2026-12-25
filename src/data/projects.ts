import type { LinkType, Locale } from './i18n'

export interface ProjectLink {
  type: LinkType
  href: string
}

export interface Project {
  id: string
  name: string
  archived?: boolean
  description: Record<Locale, string>
  links: ProjectLink[]
}

export const PROJECTS: Project[] = [
  {
    id: 'eplayer-nova',
    name: 'EPlayer Nova',
    description: {
      en: `Open-source, local-first cross-platform music player for Windows, Android,
  Wear OS, Linux, and Web featuring 3D audio visualizers (GLSL &amp; Voxel),
  Lyrics Studio, ID3/Vorbis metadata editing, and private Google Drive sync.`,
      es: `Reproductor de música multiplataforma de código abierto y enfoque
  local-first para Windows, Android, Wear OS, Linux y Web, con
  visualizadores 3D (GLSL y Voxel), Lyrics Studio, editor de metadatos
  ID3/Vorbis y sincronización privada con Google Drive.`,
      eu: `Kode irekiko eta local-first ikuspegiko musika-erreproduzitzaile
  multiplataforma (Windows, Android, Wear OS, Linux eta Web), 3D audio
  bisualizatzaileekin (GLSL eta Voxel), Lyrics Studio, ID3/Vorbis metadatuen
  editorearekin eta Google Drive sinkronizazio pribatuarekin.`
    },
    links: [
      { type: 'webpage', href: '/eplayer-nova/' },
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/EPlayerNova'
      }
    ]
  },
  {
    id: 'yex',
    name: 'yex',
    description: {
      en: `<strong>yex v1.4.2</strong> — Fast, customizable Windows file explorer written in Rust with native Win32 OLE drag &amp; drop, Explorer-style keyboard and mouse control with unified undo/redo, &lt; 400 ms cold start, long-path support and 0.000 % idle CPU.`,
      es: `<strong>yex v1.4.2</strong> — Explorador de archivos para Windows escrito en Rust con Drag &amp; Drop nativo Win32 OLE, teclado y ratón estilo Explorador con Deshacer/Rehacer unificado, arranque en frío &lt; 400 ms, rutas largas (&gt; 260 caracteres) y 0.000 % de CPU en reposo.`,
      eu: `<strong>yex v1.4.2</strong> — Rust-en idatzitako Windows-erako fitxategi-esploratzaile azkarra eta pertsonalizagarria, Win32 OLE Drag &amp; Drop natiboarekin, Exploratzaile estiloko teklatu eta sagu kontrolarekin eta Desegin/Berregin bateratuarekin, &lt; 400 ms abiarazte hotzarekin, bide luzeen sostenguarekin eta 0.000 % CPU atsedenean.`
    },
    links: [
      { type: 'webpage', href: '/yex/' },
      { type: 'github', href: 'https://github.com/haritzmedina/yex' },
      {
        type: 'store',
        href: 'https://apps.microsoft.com/detail/9p3xm8bprh5q'
      }
    ]
  },
  {
    id: 'novasync',
    name: 'NovaSync',
    description: {
      en: `Lightweight Windows file synchronizer with a clean interface and
  zero-RAM scheduled runs using rclone, robocopy and Windows Task Scheduler.
  Supports local folders, SMB/NAS, SSH/SFTP, NFS, FTP/FTPS and S3.`,
      es: `Sincronizador de archivos ligero para Windows con interfaz limpia y
  ejecuciones programadas sin consumo de RAM mediante rclone, robocopy y el
  Programador de tareas de Windows. Compatible con carpetas locales, SMB/NAS,
  SSH/SFTP, NFS, FTP/FTPS y S3.`,
      eu: `Windows-erako fitxategi-sinkronizatzaile arina, interfaze garbiarekin
  eta atsedenean RAM kontsumorik gabeko exekuzio programatuekin, rclone,
  robocopy eta Windows Task Scheduler erabilita. Karpeta lokalak, SMB/NAS,
  SSH/SFTP, NFS, FTP/FTPS eta S3-rekin bateragarria.`
    },
    links: [
      { type: 'webpage', href: '/novasync/' },
      { type: 'github', href: 'https://github.com/haritzmedina/novasync' },
      {
        type: 'store',
        href: 'https://apps.microsoft.com/detail/9PBMXK37RLGM'
      }
    ]
  },
  {
    id: 'simple-btc',
    name: 'SimpleBTC',
    description: {
      en: `Minimalist, non-custodial Bitcoin and Lightning Network wallet designed
  with the ease and simplicity of everyday mobile payment apps.`,
      es: `Cartera minimalista y sin custodia (non-custodial) para Bitcoin y
  Lightning Network diseñada con la facilidad y sencillez de las apps de
  pago móvil cotidianas.`,
      eu: `Zaintzarik gabeko (non-custodial) Bitcoin eta Lightning Network zorro
  minimalista, eguneroko mugikorreko ordainketa-aplikazioen sinpletasunarekin
  diseinatua.`
    },
    links: [{ type: 'webpage', href: '/simple-btc/' }]
  },
  {
    id: 'hypothesis-api-client',
    name: 'hypothesis-api-client',
    description: {
      en: `A tiny npm module to simplify operations over the methods of
  <a href="https://hypothes.is/users/haritzmedina" target="_blank" rel="noopener noreferrer">Hypothes.is</a>
  API in JavaScript, which is an awesome service for web annotation.`,
      es: `Una pequeña librería para simplificar el uso de la API de
  <a href="https://hypothes.is/users/haritzmedina" target="_blank" rel="noopener noreferrer">Hypothes.is</a>
  en JavaScript, que es un gran servicio de anotaciones web.`,
      eu: `<a href="https://hypothes.is/users/haritzmedina" target="_blank" rel="noopener noreferrer">Hypothes.is</a>
  APIa erabiltzea sinplifikatzeko JavaScript-eko liburutegi txiki bat; web-eko
  anotazio zerbitzu bikaina.`
    },
    links: [
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/hypothesis-api-client'
      },
      {
        type: 'npm',
        href: 'https://www.npmjs.com/package/hypothesis-api-client'
      }
    ]
  },
  {
    id: 'zeroclaw-config',
    name: 'zeroclaw_config',
    description: {
      en: `Pure HTML/CSS/JS builder for
  <a href="https://github.com/zeroclaw-labs/zeroclaw" target="_blank" rel="noopener noreferrer">ZeroClaw</a>
  <code>config.toml</code> — no build step, no dependencies. Auto-generates its
  form from the official JSON Schemas (0.6.9 → 0.8.4), with live preview, draft
  save/load, TOML import with compatibility report, multilingual UI and
  full-text search. 100% client-side; your keys never leave the browser.`,
      es: `Generador web puro (HTML/CSS/JS sin dependencias) para el
  <code>config.toml</code> de
  <a href="https://github.com/zeroclaw-labs/zeroclaw" target="_blank" rel="noopener noreferrer">ZeroClaw</a>.
  Construye el formulario desde los JSON Schema oficiales (versiones 0.6.9 →
  0.8.4), con previsualización en vivo, guardado de borradores, importación de
  TOML con informe de compatibilidad, interfaz multiidioma y búsqueda. 100% en
  el navegador, tus claves no salen de tu equipo.`,
      eu: `<a href="https://github.com/zeroclaw-labs/zeroclaw" target="_blank" rel="noopener noreferrer">ZeroClaw</a>-ren
  <code>config.toml</code> fitxategirako web eraikitzaile hutsa (HTML/CSS/JS,
  dependentziarik gabe). JSON Schema ofizialetatik (0.6.9 → 0.8.4) sortzen du
  formularioa automatikoki, aurrebista zuzenekoa, zirriborroak gordetzea eta
  kargatzea, TOML inportazioa bateragarritasun-txostenarekin, hizkuntza anitzeko
  interfazea eta bilaketa osoa. %100 nabigatzailean, zure gakoak ez dira zure
  gailutik irteten.`
    },
    links: [
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/zeroclaw_config'
      },
      {
        type: 'webpage',
        href: 'https://haritzmedina.com/zeroclaw_config/'
      }
    ]
  },
  {
    id: 'dca-kraken',
    name: 'dca-kraken',
    description: {
      en: `Node.js DCA automation for
  <a href="https://www.kraken.com/" target="_blank" rel="noopener noreferrer">Kraken</a>
  — two modes: <strong>SIMPLE</strong> (buy on every run) and
  <strong>SMART</strong> (buy when price drops X% or at period fallback).
  Supports multiple price strategies (current, lowest, VWAP, close average),
  multiple thresholds per period (e.g. <code>1:25,3:25,5:25,10:25</code>),
  Binance price comparison and Telegram notifications. Cron-ready with
  simulator and persistent state.`,
      es: `Script Node.js para DCA automático en
  <a href="https://www.kraken.com/" target="_blank" rel="noopener noreferrer">Kraken</a>
  con dos modos: <strong>SIMPLE</strong> (compra en cada ejecución) y
  <strong>SMART</strong> (compra cuando el precio cae X% o al cierre del
  periodo). Soporta múltiples estrategias de precio (actual, mínimo, VWAP,
  media), umbrales múltiples por periodo (ej.
  <code>1:25,3:25,5:25,10:25</code>), comparación con Binance y notificaciones
  Telegram. Listo para cron con simulador y estado persistente.`,
      eu: `<a href="https://www.kraken.com/" target="_blank" rel="noopener noreferrer">Kraken</a>-en
  kriptomonetak erosteko DCA automatikoa — bi modu:
  <strong>SIMPLE</strong> (exekuzio bakoitzean erosi) eta
  <strong>SMART</strong> (prezioa X% jaisten denean edo periodo amaieran).
  Prezio estrategia ugari (egungoa, minimoa, VWAP, batez bestekoa), aldi
  bakoitzeko atalase anitzak (adib. <code>1:25,3:25,5:25,10:25</code>),
  Binance-rekin konparaketa eta Telegram jakinarazpenak. Cron-erako prest,
  simulagailu eta egoera iraunkorrarekin.`
    },
    links: [
      { type: 'github', href: 'https://github.com/haritzmedina/dca-kraken' }
    ]
  },
  {
    id: 'crypto-tax',
    name: 'crypto-tax',
    archived: true,
    description: {
      en: `Exchanges' ledgers parser to facilitate tax calculation in multiple crypto
  platforms (archived — no longer maintained).`,
      es: `Parseador en Node de movimientos y ledgers de criptomonedas y exchanges
  para facilitar el cálculo de impuestos en múltiples plataformas (archivado — sin
  mantenimiento).`,
      eu: `Node-n egindako parser bat kriptomoneten mugimenduak eta ledgerak lantzeko
  eta hainbat plataformatan zerga kalkuluak errazteko (artxibatua — mantentzerik
  gabe).`
    },
    links: [
      { type: 'github', href: 'https://github.com/haritzmedina/crypto-tax' }
    ]
  },
  {
    id: 'eplayer',
    name: 'EPlayer',
    archived: true,
    description: {
      en: `An
  <a href="https://www.electronjs.org/" target="_blank" rel="noopener noreferrer">Electron</a>-based
  multiplatform music player. Written in pure JavaScript, HTML and CSS, extensible
  and lightweight. Archived — superseded by
  <a href="/eplayer-nova/">EPlayer Nova</a>. Previously known as
  <a href="https://chrome.google.com/webstore/detail/google-chrome-player/ffnjciodacoancibabjncalfkgfbadmo?hl=en" target="_blank" rel="noopener noreferrer">GCPlayer</a>.`,
      es: `Un reproductor de música multiplataforma desarrollado utilizando
  <a href="https://www.electronjs.org/" target="_blank" rel="noopener noreferrer">Electron</a>.
  Escrito en JavaScript, HTML y CSS, extensible y ligero. Archivado — sustituido
  por <a href="/eplayer-nova/">EPlayer Nova</a>. Conocido previamente como
  <a href="https://chrome.google.com/webstore/detail/google-chrome-player/ffnjciodacoancibabjncalfkgfbadmo?hl=en" target="_blank" rel="noopener noreferrer">GCPlayer</a>.`,
      eu: `Plataforma anitzeko musika erreproduzitzaile bat,
  <a href="https://www.electronjs.org/" target="_blank" rel="noopener noreferrer">Electron</a>
  erabilita garatua. JavaScript, HTML eta CSS-an idatzita, hedagarria eta arina.
  Artxibatua — <a href="/eplayer-nova/">EPlayer Nova</a>k ordezkatua. Aurretik
  <a href="https://chrome.google.com/webstore/detail/google-chrome-player/ffnjciodacoancibabjncalfkgfbadmo?hl=en" target="_blank" rel="noopener noreferrer">GCPlayer</a>
  izenez ezaguna.`
    },
    links: [{ type: 'github', href: 'https://github.com/haritzmedina/EPlayer' }]
  },
  {
    id: 'dbusbot',
    name: 'DBusBot',
    archived: true,
    description: {
      en: `<a href="https://www.dbus.eus/" target="_blank" rel="noopener noreferrer">DBus</a>
  bus arrival times chatbot built with
  <a href="https://dev.botframework.com" target="_blank" rel="noopener noreferrer">Microsoft Bot Framework</a>.
  Archived and no longer available due to changes in Microsoft Bot Framework
  service policies.`,
      es: `Chatbot para consultar los tiempos de llegada de los autobuses de
  <a href="https://www.dbus.eus/" target="_blank" rel="noopener noreferrer">DBus</a>,
  escrito con
  <a href="https://dev.botframework.com" target="_blank" rel="noopener noreferrer">Microsoft Bot Framework</a>.
  Archivado y fuera de servicio debido a cambios en las políticas de Microsoft
  Bot Framework.`,
      eu: `<a href="https://www.dbus.eus/" target="_blank" rel="noopener noreferrer">DBus</a>
  autobus zerbitzuaren iritsiera denborak ikusteko chatbot bat,
  <a href="https://dev.botframework.com" target="_blank" rel="noopener noreferrer">Microsoft Bot Framework</a>
  erabilita idatzita. Artxibatua eta zerbitzutik kanpo Microsoft Bot
  Framework-en politika aldaketengatik.`
    },
    links: [
      { type: 'telegram', href: 'https://telegram.me/dbusbot' },
      { type: 'github', href: 'https://github.com/haritzmedina/dbusbot' }
    ]
  },
  {
    id: 'radio',
    name: 'Radio',
    archived: true,
    description: {
      en: `A radio station player written in PHP, JavaScript, HTML and CSS
  (archived).`,
      es: `Un reproductor de radios online escrito en PHP, HTML, CSS y JavaScript
  (archivado).`,
      eu: `Lineako irrati erreproduzitzaile bat, PHP, HTML, CSS eta JavaScript
  erabilita idatzia (artxibatua).`
    },
    links: [{ type: 'github', href: 'https://github.com/haritzmedina/radio' }]
  },
  {
    id: 'kaixo-mundua',
    name: 'Kaixo Mundua',
    archived: true,
    description: {
      en: `A web portal to upload and share your own photos written in Python and
  managed by Google App Engine (archived).`,
      es: `Un portal web para subir y compartir tus fotos escrito en Python sobre la
  plataforma Google App Engine (archivado).`,
      eu: `Argazkiak igo eta partekatzeko web atari bat, Python-en idatzia Google App
  Engine plataforman (artxibatua).`
    },
    links: [
      {
        type: 'github',
        href: 'https://github.com/haritzmedina/DSSWKaixoMundua'
      }
    ]
  }
]

export function getProjects(): Project[] {
  return PROJECTS
}
