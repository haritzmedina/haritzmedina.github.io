import type { Locale } from './i18n'

export type LangId =
  | 'dart'
  | 'glsl'
  | 'rust'
  | 'go'
  | 'typescript'
  | 'kotlin'
  | 'javascript'
  | 'html'
  | 'css'
  | 'php'
  | 'python'

export const PROJECT_LANGUAGES: Record<string, LangId[]> = {
  'eplayer-nova': ['dart', 'glsl'],
  yex: ['rust'],
  novasync: ['go', 'typescript'],
  'simple-btc': ['kotlin'],
  'hypothesis-api-client': ['javascript'],
  'zeroclaw-config': ['html', 'css', 'javascript'],
  'dca-kraken': ['javascript'],
  'crypto-tax': ['javascript'],
  eplayer: ['javascript', 'html', 'css'],
  dbusbot: ['javascript'],
  radio: ['php', 'javascript', 'html'],
  'kaixo-mundua': ['python']
}

export const LANG_ICONS: Record<LangId, { label: string; svg: string }> = {
  dart: {
    label: 'Dart / Flutter',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13 13 5h5l-8 8 5 5-3 3-7-7z"/><path d="M13 13l5-5v5l-2.5 2.5"/></svg>'
  },
  glsl: {
    label: 'GLSL (3D Shaders)',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3z"/><path d="M12 12 4 7.5"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/></svg>'
  },
  rust: {
    label: 'Rust',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/><path d="M9.5 15.5v-7h3.2a2.1 2.1 0 0 1 0 4.2H9.5"/><path d="m12.7 12.7 2.1 2.8"/></svg>'
  },
  go: {
    label: 'Go',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 9.2A3.7 3.7 0 0 0 7.2 7.5C5 7.5 3.5 9.4 3.5 12s1.5 4.5 3.7 4.5c2 0 3.3-1.4 3.3-3.5H7.6"/><ellipse cx="16.8" cy="12" rx="3.7" ry="4.5"/></svg>'
  },
  typescript: {
    label: 'TypeScript',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M7.2 10h4.6M9.5 10v6.5"/><path d="M17.2 11.1c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.6-1.9 1.5 0 2.1 4 1.1 4 3.4 0 1-.9 1.7-2.1 1.7-1.1 0-1.9-.5-2.3-1.3"/></svg>'
  },
  kotlin: {
    label: 'Kotlin',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 4.5h15L12 12l7.5 7.5h-15z"/><path d="M4.5 12 12 4.5"/></svg>'
  },
  javascript: {
    label: 'JavaScript',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M10.8 10v4.8c0 1.1-.6 1.8-1.7 1.8-.8 0-1.4-.4-1.7-1"/><path d="M17.1 11.1c-.4-.7-1-1.1-1.9-1.1-1.1 0-1.8.6-1.8 1.5 0 2 3.8 1.1 3.8 3.4 0 1-.8 1.7-2 1.7-1 0-1.8-.5-2.2-1.3"/></svg>'
  },
  html: {
    label: 'HTML',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13.5 6-3 12"/></svg>'
  },
  css: {
    label: 'CSS',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5c-1.5 0-2 .8-2 2v3c0 1.2-.6 2-1.8 2 1.2 0 1.8.8 1.8 2v3c0 1.2.5 2 2 2"/><path d="M15 5c1.5 0 2 .8 2 2v3c0 1.2.6 2 1.8 2-1.2 0-1.8.8-1.8 2v3c0 1.2-.5 2-2 2"/></svg>'
  },
  php: {
    label: 'PHP',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="9.5" ry="6"/><path d="M6.8 14.5v-5h1.8a1.4 1.4 0 0 1 0 2.8H6.8"/><path d="M11.1 14.5v-5m0 2.5h2.2m0-2.5v5"/><path d="M15.6 14.5v-5h1.8a1.4 1.4 0 0 1 0 2.8h-1.8"/></svg>'
  },
  python: {
    label: 'Python',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5c-3 0-3.5 1.3-3.5 2.7v2h4.5v.8H7.5c-1.8 0-3 1.2-3 3.2s1.1 3.3 2.8 3.3h1.2v-2c0-1.6 1.2-2.7 2.8-2.7h3.2c1.2 0 2-.9 2-2.1V7.2c0-1.5-1.1-2.7-4.5-2.7z"/><path d="M12 19.5c3 0 3.5-1.3 3.5-2.7v-2H11V14h5.5c1.8 0 3-1.2 3-3.2s-1.1-3.3-2.8-3.3h-1.2v2c0 1.6-1.2 2.7-2.8 2.7H9.5c-1.2 0-2 .9-2 2.1v2.5c0 1.5 1.1 2.7 4.5 2.7z"/><circle cx="10.2" cy="7" r=".6" fill="currentColor" stroke="none"/><circle cx="13.8" cy="17" r=".6" fill="currentColor" stroke="none"/></svg>'
  }
}

export const PLATFORM_ICONS: Record<string, string> = {
  webpage:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18z"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
  store:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 11.5v5M9.5 14h5"/></svg>',
  npm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h17v8h-9.5v2H8v-2H3.5V8z"/><path d="M8 8v8M13.5 8v8M17 11v5"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
  powerpoint:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/><path d="M8 10h8M8 13h5"/></svg>',
  youtube:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="3.5"/><path d="m10.5 9.5 4.8 2.5-4.8 2.5z" fill="currentColor" stroke="none"/></svg>',
  chromeStore:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5h8.3M8.9 13.7 4.7 6.5M15.1 13.7 10.9 21"/></svg>',
  telegram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4 3 11.2l6.2 2.2L18 7l-6.4 7.7.2 4.8 3.2-3.1 4.4 2.8z"/></svg>',
  copyClipboard:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a1 1 0 0 1 1 1v6c0 3-1.5 5-4 6"/><path d="M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a1 1 0 0 1 1 1v6c0 3-1.5 5-4 6"/></svg>',
  cookies:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-5-5 4 4 0 0 1-4-4z"/><circle cx="8.5" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="10.5" cy="15.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="14.5" r="1" fill="currentColor" stroke="none"/></svg>',
  llms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m9 13 2 2-2 2"/><path d="M13 17h2.5"/></svg>',
  twitter:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.5v.1"/><path d="M12 16.5v-6m0 2c.5-1.3 1.5-2 2.7-2 1.5 0 2.3 1 2.3 2.7v3.3"/></svg>',
  email:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
  orcid:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.8 10v5.5M8.8 7.7v.1"/><path d="M12 15.5V9.8h2.2a2.85 2.85 0 0 1 0 5.7H12z"/></svg>'
}

export interface ProjectBentoGroup {
  id: 'apps' | 'tools' | 'archived'
  label: Record<Locale, string>
  items: Array<{ id: string; span: 4 | 5 | 6 | 7 | 12 }>
}

export const PROJECT_BENTO_GROUPS: ProjectBentoGroup[] = [
  {
    id: 'apps',
    label: {
      en: 'Applications',
      es: 'Aplicaciones',
      eu: 'Aplikazioak'
    },
    items: [
      { id: 'eplayer-nova', span: 7 },
      { id: 'yex', span: 5 },
      { id: 'novasync', span: 5 },
      { id: 'simple-btc', span: 7 }
    ]
  },
  {
    id: 'tools',
    label: {
      en: 'Libraries & Tools',
      es: 'Librerías y herramientas',
      eu: 'Liburutegiak eta tresnak'
    },
    items: [
      { id: 'zeroclaw-config', span: 6 },
      { id: 'dca-kraken', span: 6 },
      { id: 'hypothesis-api-client', span: 12 }
    ]
  },
  {
    id: 'archived',
    label: {
      en: 'Archived Projects',
      es: 'Proyectos archivados',
      eu: 'Proiektu artxibatuak'
    },
    items: [
      { id: 'crypto-tax', span: 6 },
      { id: 'eplayer', span: 6 },
      { id: 'dbusbot', span: 4 },
      { id: 'radio', span: 4 },
      { id: 'kaixo-mundua', span: 4 }
    ]
  }
]

export const PROJECT_FILTERS: Array<{
  id: 'all' | 'apps' | 'tools' | 'archived'
  label: Record<Locale, string>
}> = [
  { id: 'all', label: { en: 'All', es: 'Todos', eu: 'Guztiak' } },
  { id: 'apps', label: { en: 'Apps', es: 'Apps', eu: 'Apps' } },
  {
    id: 'tools',
    label: { en: 'Libs / Tools', es: 'Libs / Tools', eu: 'Libs / Tools' }
  },
  {
    id: 'archived',
    label: { en: 'Archived', es: 'Archivados', eu: 'Artxibatuak' }
  }
]

export const RESEARCH_BENTO_META: Record<
  string,
  { tag: Record<Locale, string>; year: string; span: 4 | 5 | 6 | 7 | 12 }
> = {
  'phd-thesis': {
    tag: {
      en: 'PhD Thesis',
      es: 'Tesis doctoral',
      eu: 'Doktoretza tesia'
    },
    year: '2022',
    span: 7
  },
  'softwarex-wacline': {
    tag: { en: 'SoftwareX', es: 'SoftwareX', eu: 'SoftwareX' },
    year: '2022',
    span: 5
  },
  'hicss-21': {
    tag: { en: 'HICSS', es: 'HICSS', eu: 'HICSS' },
    year: '2021',
    span: 6
  },
  'peere-20': {
    tag: { en: 'PEERE', es: 'PEERE', eu: 'PEERE' },
    year: '2020',
    span: 6
  },
  'ease-19': {
    tag: { en: 'EASE', es: 'EASE', eu: 'EASE' },
    year: '2019',
    span: 6
  },
  'desrist-19': {
    tag: { en: 'DESRIST', es: 'DESRIST', eu: 'DESRIST' },
    year: '2019',
    span: 6
  },
  'iannotate-19': {
    tag: { en: 'IAnnotate', es: 'IAnnotate', eu: 'IAnnotate' },
    year: '2019',
    span: 4
  },
  'jisbd-18': {
    tag: { en: 'JISBD', es: 'JISBD', eu: 'JISBD' },
    year: '2018',
    span: 4
  },
  'iannotate-18': {
    tag: { en: 'IAnnotate', es: 'IAnnotate', eu: 'IAnnotate' },
    year: '2018',
    span: 4
  },
  'master-thesis': {
    tag: {
      en: "Master's Thesis",
      es: 'Tesis de Máster',
      eu: 'Master Amaierako Lana'
    },
    year: '2016',
    span: 6
  },
  'bachelor-thesis': {
    tag: {
      en: "Bachelor's Thesis",
      es: 'Tesis de Grado',
      eu: 'Gradu Amaierako Lana'
    },
    year: '2014',
    span: 6
  }
}

export interface TrajectoryEntry {
  period: Record<Locale, string>
  title: Record<Locale, string>
  place: Record<Locale, string>
  detail: Record<Locale, string>
  kind: 'work' | 'edu'
}

export const TRAJECTORY_TITLE: Record<Locale, string> = {
  en: 'Experience & Education',
  es: 'Trayectoria',
  eu: 'Ibilbidea'
}

export const TRAJECTORY: TrajectoryEntry[] = [
  {
    period: { en: '2022 – present', es: '2022 – act.', eu: '2022 – gaur' },
    title: {
      en: 'Software Engineer · Grupo Elecnor',
      es: 'Ingeniero informático · Grupo Elecnor',
      eu: 'Ingeniari informatikoa · Grupo Elecnor'
    },
    place: {
      en: 'Bilbao · Hybrid',
      es: 'Bilbao · Híbrido',
      eu: 'Bilbo · Hibridoa'
    },
    detail: {
      en: 'Systems and software development for electrical engineering, automation, and energy projects (Kubernetes, Kafka, ELK, Flink, Python, Node.js, C# .NET, AWS).',
      es: 'Sistemas y desarrollo software en proyectos de electricidad, automatismos y energía (Kubernetes, Kafka, ELK, Flink, Python, Node.js, C# .NET, AWS).',
      eu: 'Sistema eta software garapena elektrizitate, automatismo eta energia proiektuetan (Kubernetes, Kafka, ELK, Flink, Python, Node.js, C# .NET, AWS).'
    },
    kind: 'work'
  },
  {
    period: {
      en: 'May – Jul 2022',
      es: 'May – Jul 2022',
      eu: '2022 mai – uzt'
    },
    title: {
      en: 'Software Engineer · Business Insights Spain',
      es: 'Ingeniero de software · Business Insights Spain',
      eu: 'Software ingeniaria · Business Insights Spain'
    },
    place: { en: 'Remote', es: 'Remoto', eu: 'Urrunekoa' },
    detail: {
      en: '.NET and web software development.',
      es: 'Desarrollo de software .NET y web.',
      eu: '.NET eta web software garapena.'
    },
    kind: 'work'
  },
  {
    period: { en: '2016 – 2022', es: '2016 – 2022', eu: '2016 – 2022' },
    title: {
      en: 'Research Staff & PhD · UPV/EHU',
      es: 'Personal de investigación y Doctorado · UPV/EHU',
      eu: 'Ikertzailea eta Doktoretza · UPV/EHU'
    },
    place: { en: 'San Sebastián', es: 'Donostia', eu: 'Donostia' },
    detail: {
      en: 'PhD in Computer Science. Thesis: "Harnessing heterogeneity in Web Annotation: A Software Product Line Approach".',
      es: 'Doctorado en Ingeniería Informática. Tesis: "Harnessing heterogeneity in Web Annotation: A Software Product Line Approach".',
      eu: 'Ingeniaritza Informatikako doktoretza. Tesia: "Harnessing heterogeneity in Web Annotation: A Software Product Line Approach".'
    },
    kind: 'edu'
  },
  {
    period: {
      en: 'Feb – May 2020',
      es: 'Feb – May 2020',
      eu: '2020 ots – mai'
    },
    title: {
      en: 'Visiting Researcher · Freie Universität Berlin',
      es: 'Investigador visitante · Freie Universität Berlin',
      eu: 'Ikertzaile bisitaria · Freie Universität Berlin'
    },
    place: {
      en: 'Berlin, Germany',
      es: 'Berlín, Alemania',
      eu: 'Berlin, Alemania'
    },
    detail: {
      en: 'Doctoral research stay at the Human-Centered Computing (HCC) group: refactoring and evaluating the WACline software product line.',
      es: 'Estancia doctoral en el grupo Human-Centered Computing (HCC): refactorización y evaluación de la línea de producto WACline.',
      eu: 'Doktoretza egonaldia Human-Centered Computing (HCC) taldean: WACline produktu-lerroaren berregituraketa eta ebaluazioa.'
    },
    kind: 'work'
  },
  {
    period: { en: '2015 – 2016', es: '2015 – 2016', eu: '2015 – 2016' },
    title: {
      en: "Master's in Advanced Computer Systems · UPV/EHU",
      es: 'Máster en Sistemas Informáticos Avanzados · UPV/EHU',
      eu: 'Sistema Informatiko Aurreratuen Masterra · UPV/EHU'
    },
    place: { en: 'San Sebastián', es: 'Donostia', eu: 'Donostia' },
    detail: {
      en: 'Thesis: SheetChat — generating chatbots from spreadsheets.',
      es: 'Tesis: SheetChat — generación de chatbots a partir de hojas de cálculo.',
      eu: 'Tesia: SheetChat — kalkulu-orrietatik txatbotak sortzea.'
    },
    kind: 'edu'
  },
  {
    period: {
      en: 'Aug 2014 – Apr 2015',
      es: 'Ago 2014 – Abr 2015',
      eu: '2014 abu – 2015 api'
    },
    title: {
      en: 'Software Engineer · IK4-Ikerlan',
      es: 'Ingeniero de software · IK4-Ikerlan',
      eu: 'Software ingeniaria · IK4-Ikerlan'
    },
    place: {
      en: 'Arrasate-Mondragón',
      es: 'Arrasate-Mondragón',
      eu: 'Arrasate'
    },
    detail: {
      en: 'Real-time big data processing on a distributed Industrial IoT monitoring platform (Apache Spark, Kafka, ELK, Vagrant, Puppet).',
      es: 'Procesamiento de datos masivos en tiempo real para entorno industrial IIoT (Apache Spark, Kafka, ELK, Vagrant, Puppet).',
      eu: 'Datu masiboen denbora errealeko prozesamendua IIoT ingurune industrialean (Apache Spark, Kafka, ELK, Vagrant, Puppet).'
    },
    kind: 'work'
  },
  {
    period: {
      en: 'Feb – Jun 2014',
      es: 'Feb – Jun 2014',
      eu: '2014 ots – eka'
    },
    title: {
      en: 'Audiovisual Control & Automation Developer · Telesonic S.A.',
      es: 'Desarrollo de automatismos y control audiovisual · Telesonic S.A.',
      eu: 'Automatismo eta ikus-entzunezko kontrol garapena · Telesonic S.A.'
    },
    place: { en: 'Lasarte-Oria', es: 'Lasarte-Oria', eu: 'Lasarte-Oria' },
    detail: {
      en: 'Applications for controlling audiovisual equipment (JSP, Android, HTML5, CSS3).',
      es: 'Aplicaciones orientadas al control de dispositivos audiovisuales (JSP, Android, HTML5, CSS3).',
      eu: 'Ikus-entzunezko gailuak kontrolatzeko aplikazioak (JSP, Android, HTML5, CSS3).'
    },
    kind: 'work'
  },
  {
    period: { en: '2010 – 2014', es: '2010 – 2014', eu: '2010 – 2014' },
    title: {
      en: "Bachelor's in Computer Science · UPV/EHU",
      es: 'Grado en Ingeniería Informática · UPV/EHU',
      eu: 'Ingeniaritza Informatikako Gradua · UPV/EHU'
    },
    place: { en: 'San Sebastián', es: 'Donostia', eu: 'Donostia' },
    detail: {
      en: 'Software Engineering specialization. Thesis: Domain-specific editor for web augmentation extensions.',
      es: 'Especialización en Ingeniería del Software. TFG: Editor específico para extensiones de aumentación web.',
      eu: 'Software Ingeniaritzan espezializatua. GAL: Web-eko gehigarri eta luzapenen editore espezifikoa.'
    },
    kind: 'edu'
  },
  {
    period: {
      en: 'Mar – Jun 2010',
      es: 'Mar – Jun 2010',
      eu: '2010 mar – eka'
    },
    title: {
      en: 'Web Developer · Tekniker-IK4',
      es: 'Desarrollo Web · Tekniker-IK4',
      eu: 'Web Garapena · Tekniker-IK4'
    },
    place: { en: 'Eibar', es: 'Eibar', eu: 'Eibar' },
    detail: {
      en: 'Web development using nuSoap, XML, JavaScript, AJAX, and HTML5 Canvas.',
      es: 'Desarrollo de sitios web con nuSoap, XML, JavaScript, AJAX y HTML5 Canvas.',
      eu: 'Webguneen garapena nuSoap, XML, JavaScript, AJAX eta HTML5 Canvas erabiliz.'
    },
    kind: 'work'
  },
  {
    period: { en: '2008 – 2010', es: '2008 – 2010', eu: '2008 – 2010' },
    title: {
      en: 'Higher Vocational Degree in Software Development · Uni Eibar-Ermua',
      es: 'Ciclo Superior de Desarrollo de Software · Uni Eibar-Ermua',
      eu: 'Software Garapeneko Goi-Mailako Zikloa · Uni Eibar-Ermua'
    },
    place: { en: 'Eibar', es: 'Eibar', eu: 'Eibar' },
    detail: {
      en: 'Technical foundation in software development.',
      es: 'Formación técnica en desarrollo de aplicaciones.',
      eu: 'Aplikazioen garapenean oinarri teknikoa.'
    },
    kind: 'edu'
  }
]

export const ABOUT_SUMMARY: Record<Locale, string[]> = {
  en: [
    `I enjoy web development and user interfaces the most, while working across front-end, back-end, and systems. In research, my focus has been on W3C <a href="https://www.w3.org/annotation/" target="_blank" rel="noopener noreferrer">Web Annotation</a> adoption and software product lines.`,
    `JavaScript, HTML, and CSS are the tools I use most — powering my Bachelor's, Master's, and PhD theses — alongside Rust, Go, Flutter, and Python in personal projects.`
  ],
  es: [
    `Disfruto especialmente del desarrollo web y las interfaces de usuario, aunque trabajo habitualmente entre front-end, back-end y sistemas. En investigación me he centrado en la adopción de las <a href="https://www.w3.org/annotation/" target="_blank" rel="noopener noreferrer">anotaciones web</a> del W3C y las líneas de producto software.`,
    `JavaScript, HTML y CSS son las herramientas que más utilizo —base de mis tesis de Grado, Máster y Doctorado—, combinándolas en proyectos personales con Rust, Go, Flutter y Python.`
  ],
  eu: [
    `Web garapena eta erabiltzaile-interfazeak ditut gustukoen, front-end, back-end eta sistemen artean aritzen naizen arren. Ikerketan W3C-ren <a href="https://www.w3.org/annotation/" target="_blank" rel="noopener noreferrer">web anotazioak</a> eta software produktu-lerroak landu ditut.`,
    `JavaScript, HTML eta CSS dira gehien erabiltzen ditudan tresnak —Graduko, Masterreko eta Doktoretzako tesien oinarria—, eta proiektu pertsonaletan Rust, Go, Flutter eta Python ere erabiltzen ditut.`
  ]
}

export const NAV_MONO_LABELS: Record<
  Locale,
  { about: string; projects: string; research: string; contact: string }
> = {
  en: {
    about: './about',
    projects: './projects',
    research: './research',
    contact: './contact'
  },
  es: {
    about: './sobre_mi',
    projects: './proyectos',
    research: './investigacion',
    contact: './contacto'
  },
  eu: {
    about: './niri_buruz',
    projects: './proiektuak',
    research: './ikerketa',
    contact: './kontaktua'
  }
}

export const LANG_LIST_ARIA: Record<Locale, string> = {
  en: 'Primary languages',
  es: 'Lenguajes principales',
  eu: 'Hizkuntza nagusiak'
}

export const FILTER_ARIA: Record<Locale, string> = {
  en: 'Filter projects',
  es: 'Filtrar proyectos',
  eu: 'Proiektuak iragazi'
}

export const SOCIAL_NAV_ARIA: Record<Locale, string> = {
  en: 'Social links',
  es: 'Redes sociales',
  eu: 'Sare sozialak'
}
