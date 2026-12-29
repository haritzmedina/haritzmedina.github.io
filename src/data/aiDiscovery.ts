import { getAboutContent } from './about'
import { getProjects, type Project } from './projects'
import { getContributions, type Contribution } from './contributions'
import { LANG_ICONS, PROJECT_LANGUAGES, TRAJECTORY } from './portfolioIcons'
import {
  getLocalizedPath,
  getTranslations,
  LOCALES,
  type Locale,
  type PageKey
} from './i18n'
import {
  CONTACT_EMAIL,
  ORCID_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS
} from './site'
import { EP_LINKS, EP_TRANSLATIONS } from './apps/eplayerNova'
import { YEX_LINKS, YEX_TRANSLATIONS } from './apps/yex'
import { NOVASYNC_LINKS, NOVASYNC_TRANSLATIONS } from './apps/novasync'
import { SIMPLE_BTC_TRANSLATIONS } from './apps/simpleBtc'

export const AI_SCHEMA_VERSION = '1.0'

export const SITE_RESOURCES = {
  llmsTxt: `${SITE_URL}/llms.txt`,
  llmsFullTxt: `${SITE_URL}/llms-full.txt`,
  agentIndex: `${SITE_URL}/api/index.json`,
  wellKnownAgentIndex: `${SITE_URL}/.well-known/ai-index.json`,
  sitemapXml: `${SITE_URL}/sitemap-index.xml`,
  publicationsBib: `${SITE_URL}/research/publications.bib`
} as const

export const PROFILE_EMAIL = `mailto:${CONTACT_EMAIL}`

export const PROFILE_WORKS_FOR = {
  '@type': 'Organization',
  name: 'Elecnor',
  url: 'https://www.elecnor.com/'
}

export const PROFILE_ALUMNI_OF = {
  '@type': 'CollegeOrUniversity',
  name: 'University of the Basque Country (UPV/EHU)',
  url: 'https://www.ehu.eus/en'
}

export const PROFILE_KNOWS_ABOUT = [
  'Web Development',
  'Distributed Systems',
  'W3C Web Annotation',
  'Software Product Lines',
  'Rust',
  'Flutter'
]

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&apos;/gi, "'")
    .replace(/&#x27;/gi, "'")
}

function removeHtmlTags(value: string): string {
  return value.replace(/<\/?[a-zA-Z][^>]*>/g, ' ')
}

export function stripHtml(value: string): string {
  return decodeHtmlEntities(removeHtmlTags(value))
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim()
}

export function htmlToMarkdown(value: string): string {
  let output = value
  output = output.replace(
    /<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi,
    (_match, href: string, label: string) =>
      `[${removeHtmlTags(label).trim()}](${href})`
  )
  output = output.replace(
    /<code\b[^>]*>([\s\S]*?)<\/code>/gi,
    (_match, code: string) => `\`${removeHtmlTags(code).trim()}\``
  )
  output = output.replace(
    /<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi,
    (_match, _tag: string, content: string) =>
      `**${removeHtmlTags(content).trim()}**`
  )
  output = output.replace(
    /<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi,
    (_match, _tag: string, content: string) =>
      `*${removeHtmlTags(content).trim()}*`
  )
  return decodeHtmlEntities(removeHtmlTags(output))
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim()
}

function toAbsoluteUrl(value: string): string {
  if (value.startsWith('http://') || value.startsWith('https://')) return value
  return `${SITE_URL}${value.startsWith('/') ? value : `/${value}`}`
}

function yamlQuote(value: string): string {
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\s+/g, ' ')}"`
}

function frontmatter({
  title,
  canonical,
  llmsTxt,
  jsonApi
}: {
  title: string
  canonical: string
  llmsTxt: string
  jsonApi: string
}): string {
  return [
    '---',
    `title: ${yamlQuote(title)}`,
    `canonical: ${yamlQuote(canonical)}`,
    `llms_txt: ${yamlQuote(llmsTxt)}`,
    `json_api: ${yamlQuote(jsonApi)}`,
    '---',
    ''
  ].join('\n')
}

export interface AppFaqItem {
  question: string
  answer: string
}

export interface AppFeatureItem {
  title: string
  description: string
}

export interface AppPrivacyItem {
  title: string
  description: string
}

export interface AppLink {
  label: string
  url: string
}

export const APP_IDS = [
  'eplayer-nova',
  'yex',
  'novasync',
  'simple-btc'
] as const

export type AppId = (typeof APP_IDS)[number]

export interface AppDiscoveryData {
  id: AppId
  name: string
  tagline: string
  description: string
  platforms: string[]
  features: AppFeatureItem[]
  privacy: AppPrivacyItem[]
  installation: string[]
  faqs: AppFaqItem[]
  links: AppLink[]
  codeRepository?: string
  downloadUrl?: string
  license?: string
  softwareVersion?: string
  upstreamLlmsTxt?: string
}

const EP_FAQS: AppFaqItem[] = [
  {
    question: 'Is EPlayer Nova free and open source?',
    answer:
      'Yes. EPlayer Nova is an open-source music player. The Windows build is distributed on the Microsoft Store and the source code and releases are available on GitHub at https://github.com/haritzmedina/EPlayerNova.'
  },
  {
    question: 'Does EPlayer Nova upload my music files to Google Drive?',
    answer:
      'No. Your MP3/FLAC files stay local. Only metadata, playlists, lyrics and visualizer timelines are synced as delta files in your private Google Drive app folder (spaces=appDataFolder). EPlayer Nova requests only the drive.appdata and drive.file scopes.'
  },
  {
    question: 'Can I use EPlayer Nova on Wear OS without my phone?',
    answer:
      'Yes. EPlayer Nova is designed for ubiquitous playback across PC, mobile, web and Wear OS, including standalone offline playback on Wear OS so you can go for a run without your phone.'
  },
  {
    question: 'Which audio formats and features does EPlayer Nova support?',
    answer:
      'It plays MP3, FLAC, WAV, OGG, M4A, AAC, OPUS, WMA and AIFF with native media controls, and includes 8 real-time 3D/GLSL visualizers, Lyrics Studio with synced LRC karaoke, an ID3/Vorbis tag editor, Windows SMTC and optional Last.fm scrobbling.'
  },
  {
    question: 'Where can I download EPlayer Nova?',
    answer:
      'Windows 10/11 is available now on the Microsoft Store at https://apps.microsoft.com/detail/9mv5tdlxszx7. Android and Wear OS are coming soon to Google Play, and Web and Linux builds are available from GitHub at https://github.com/haritzmedina/EPlayerNova.'
  }
]

const YEX_FAQS: AppFaqItem[] = [
  {
    question: 'Does yex support long file paths?',
    answer:
      'Yes. yex supports paths longer than 260 characters and handles junctions and symlinks safely.'
  },
  {
    question: 'What are yex idle CPU usage and startup time?',
    answer:
      'yex has a cold start under 400 ms and uses 0.000 % CPU when idle. It also offers instant search across folders with 10,000+ files.'
  },
  {
    question: 'How do I add custom integrations in yex?',
    answer:
      'yex auto-detects installed tools such as VS Code, 7-Zip, VLC, Notepad++, Windows Defender, Terminal and Google Drive, and lets you declare custom integrations in config.toml to launch any app, CLI, URI or AI agent by folder or file type. See https://github.com/haritzmedina/yex/blob/main/docs/custom-integrations.md and the config.toml llms.txt at https://raw.githubusercontent.com/haritzmedina/yex/main/llms.txt.'
  },
  {
    question: 'Is yex open source and does it collect telemetry?',
    answer:
      'Yes, yex is open source under the MIT license, written in Rust, and collects zero telemetry. It supports 7 languages and the source code is at https://github.com/haritzmedina/yex.'
  },
  {
    question: 'How do I install yex?',
    answer:
      'Download the .exe or portable .zip from https://github.com/haritzmedina/yex/releases/latest, install it from the Microsoft Store at https://apps.microsoft.com/detail/9p3xm8bprh5q, or run winget install hmsoft.yex.'
  }
]

const NOVASYNC_FAQS: AppFaqItem[] = [
  {
    question: 'Does NovaSync stay running in the background?',
    answer:
      'No. Scheduled runs are delegated to Windows Task Scheduler, so nothing stays resident in the background and no RAM is in use at idle. You can still run jobs on demand from the GUI or CLI.'
  },
  {
    question: 'Which protocols and destinations does NovaSync support?',
    answer:
      'NovaSync supports local folders, SMB/NAS shares, SSH/SFTP, NFS, FTP/FTPS and S3-compatible storage.'
  },
  {
    question: 'How does NovaSync protect my credentials?',
    answer:
      'Saved passwords, tokens and keys are encrypted with the Windows Data Protection API (DPAPI) and tied to your Windows user account.'
  },
  {
    question: 'Which sync engines and safety features does NovaSync use?',
    answer:
      'NovaSync runs rclone bisync, rclone sync, rclone copy or native Windows robocopy jobs, with dry-run previews, deletion policies, endpoint reachability checks, a configurable --max-delete safety brake and conflict resolution in the GUI.'
  },
  {
    question: 'Is NovaSync open source and where can I download it?',
    answer:
      'Yes, NovaSync is open source under the MIT license. Install it from the Microsoft Store at https://apps.microsoft.com/detail/9PBMXK37RLGM or download the latest installer from https://github.com/haritzmedina/novasync/releases/latest.'
  }
]

const SIMPLE_BTC_FAQS: AppFaqItem[] = [
  {
    question: 'Is SimpleBTC non-custodial?',
    answer:
      'Yes. SimpleBTC is a 100% non-custodial Bitcoin and Lightning wallet. Private keys are generated locally, guarded by hardware-backed Android Keystore and biometric authentication, with BIP-39 backup.'
  },
  {
    question: 'Does SimpleBTC support Lightning Network and on-chain Bitcoin?',
    answer:
      'Yes. It supports Lightning payments (BOLT-11, BOLT-12 and Lightning Address) as well as on-chain SegWit/Taproot addresses. Its parser discriminates each payment type from QR codes, pasted addresses or NFC contactless cards.'
  },
  {
    question: 'What currencies and balances does SimpleBTC show?',
    answer:
      'SimpleBTC shows a clean unified balance in euros (€) with a one-tap toggle to satoshis, abstracting technical complexities such as channel balancing.'
  },
  {
    question: 'Which platforms does SimpleBTC support?',
    answer:
      'SimpleBTC is designed for Android. The first public release is coming soon to Google Play; the Google Play listing is not public yet.'
  }
]

function epFeatures(): AppFeatureItem[] {
  return EP_TRANSLATIONS.en.features.items.map((item) => ({
    title: stripHtml(item.title),
    description: stripHtml(item.desc)
  }))
}

function yexFeatures(): AppFeatureItem[] {
  const t = YEX_TRANSLATIONS.en
  return [
    { title: t.bento1Title, description: stripHtml(t.bento1Desc) },
    { title: t.bento2Title, description: stripHtml(t.bento2Desc) },
    { title: t.bento3Title, description: stripHtml(t.bento3Desc) },
    { title: t.bento4Title, description: stripHtml(t.bento4Desc) },
    { title: t.whatsNew1Title, description: stripHtml(t.whatsNew1Desc) },
    { title: t.whatsNew2Title, description: stripHtml(t.whatsNew2Desc) },
    { title: t.whatsNew3Title, description: stripHtml(t.whatsNew3Desc) }
  ]
}

function novasyncFeatures(): AppFeatureItem[] {
  return NOVASYNC_TRANSLATIONS.en.features.items.map((item) => ({
    title: stripHtml(item.title),
    description: stripHtml(item.desc)
  }))
}

function simpleBtcFeatures(): AppFeatureItem[] {
  return SIMPLE_BTC_TRANSLATIONS.en.features.items.map((item) => ({
    title: stripHtml(item.title),
    description: stripHtml(item.desc)
  }))
}

export const APP_DISCOVERY: Record<AppId, AppDiscoveryData> = {
  'eplayer-nova': {
    id: 'eplayer-nova',
    name: 'EPlayer Nova',
    tagline:
      'Open-source, local-first, ubiquitous music player with private Google Drive sync',
    description: EP_TRANSLATIONS.en.pageDescription,
    platforms: ['Windows', 'Android', 'Wear OS', 'Linux', 'Web'],
    features: epFeatures(),
    privacy: EP_TRANSLATIONS.en.trust.items.map((item) => ({
      title: stripHtml(item.title),
      description: stripHtml(item.desc)
    })),
    installation: [
      `Windows 10/11: Microsoft Store — ${EP_LINKS.microsoftStore}`,
      `Source code and releases: ${EP_LINKS.github}`,
      'Android & Wear OS: Google Play (coming soon)',
      'Web & Linux: available from GitHub'
    ],
    faqs: EP_FAQS,
    links: [
      { label: 'Website', url: `${SITE_URL}/eplayer-nova/` },
      { label: 'Markdown mirror', url: `${SITE_URL}/eplayer-nova/index.md` },
      { label: 'llms.txt', url: `${SITE_URL}/eplayer-nova/llms.txt` },
      {
        label: 'JSON API',
        url: `${SITE_URL}/api/apps/eplayer-nova.json`
      },
      { label: 'Microsoft Store', url: EP_LINKS.microsoftStore },
      { label: 'GitHub', url: EP_LINKS.github },
      {
        label: 'Privacy Policy',
        url: `${SITE_URL}/eplayer-nova/privacy/`
      },
      { label: 'Terms of Service', url: `${SITE_URL}/eplayer-nova/terms/` }
    ],
    codeRepository: EP_LINKS.github,
    downloadUrl: EP_LINKS.microsoftStore
  },
  yex: {
    id: 'yex',
    name: 'yex',
    tagline:
      'Fast, customizable Windows file explorer written in Rust (v1.4.2)',
    description: YEX_TRANSLATIONS.en.pageDesc,
    platforms: ['Windows 10', 'Windows 11'],
    features: yexFeatures(),
    privacy: [
      {
        title: 'Zero telemetry',
        description: 'yex collects no telemetry data.'
      },
      {
        title: 'Local-first',
        description:
          'yex runs locally on Windows; your files, paths and settings stay on your machine.'
      },
      {
        title: 'Open source under MIT',
        description: `The source code is available at ${YEX_LINKS.github}.`
      },
      {
        title: 'Safe file handling',
        description:
          'Handles junctions and symlinks safely and supports long paths over 260 characters.'
      }
    ],
    installation: [
      `Microsoft Store — ${YEX_LINKS.store}`,
      `Direct download (.exe) and portable (.zip) — ${YEX_LINKS.releasesLatest}`,
      `winget — winget install ${YEX_LINKS.wingetId}`,
      `Source code — ${YEX_LINKS.github}`
    ],
    faqs: YEX_FAQS,
    links: [
      { label: 'Website', url: `${SITE_URL}/yex/` },
      { label: 'Markdown mirror', url: `${SITE_URL}/yex/index.md` },
      { label: 'llms.txt', url: `${SITE_URL}/yex/llms.txt` },
      { label: 'JSON API', url: `${SITE_URL}/api/apps/yex.json` },
      { label: 'GitHub', url: YEX_LINKS.github },
      { label: 'GitHub Releases', url: YEX_LINKS.releasesLatest },
      { label: 'Microsoft Store', url: YEX_LINKS.store },
      { label: 'User guide', url: YEX_LINKS.guide },
      {
        label: 'Custom integrations',
        url: YEX_LINKS.customIntegrations
      },
      { label: 'Privacy', url: YEX_LINKS.privacy },
      {
        label: 'config.toml llms.txt',
        url: YEX_LINKS.llms
      }
    ],
    codeRepository: YEX_LINKS.github,
    downloadUrl: YEX_LINKS.releasesLatest,
    license: 'MIT',
    softwareVersion: '1.4.2',
    upstreamLlmsTxt: YEX_LINKS.llms
  },
  novasync: {
    id: 'novasync',
    name: 'NovaSync',
    tagline:
      'Lightweight Windows file synchronizer with zero-RAM scheduled runs',
    description: NOVASYNC_TRANSLATIONS.en.pageDescription,
    platforms: ['Windows 10', 'Windows 11'],
    features: novasyncFeatures(),
    privacy: NOVASYNC_TRANSLATIONS.en.security.items.map((item) => ({
      title: stripHtml(item.title),
      description: stripHtml(item.desc)
    })),
    installation: [
      `Microsoft Store — ${NOVASYNC_LINKS.store}`,
      `GitHub Releases installer — ${NOVASYNC_LINKS.releasesLatest}`,
      `Source code — ${NOVASYNC_LINKS.github}`,
      'Also available as a CLI'
    ],
    faqs: NOVASYNC_FAQS,
    links: [
      { label: 'Website', url: `${SITE_URL}/novasync/` },
      { label: 'Markdown mirror', url: `${SITE_URL}/novasync/index.md` },
      { label: 'llms.txt', url: `${SITE_URL}/novasync/llms.txt` },
      {
        label: 'JSON API',
        url: `${SITE_URL}/api/apps/novasync.json`
      },
      { label: 'Microsoft Store', url: NOVASYNC_LINKS.store },
      { label: 'GitHub', url: NOVASYNC_LINKS.github },
      { label: 'GitHub Releases', url: NOVASYNC_LINKS.releasesLatest },
      { label: 'Privacy Policy', url: `${SITE_URL}/novasync/privacy/` }
    ],
    codeRepository: NOVASYNC_LINKS.github,
    downloadUrl: NOVASYNC_LINKS.releasesLatest,
    license: 'MIT'
  },
  'simple-btc': {
    id: 'simple-btc',
    name: 'SimpleBTC',
    tagline: 'Minimalist, non-custodial Bitcoin and Lightning Network wallet',
    description: SIMPLE_BTC_TRANSLATIONS.en.pageDescription,
    platforms: ['Android'],
    features: simpleBtcFeatures(),
    privacy: [
      {
        title: 'Non-custodial keys',
        description:
          'Private keys are generated locally and guarded by hardware-backed Android Keystore and biometric authentication.'
      },
      {
        title: 'Self-custody backup',
        description: 'You keep complete self-custody with BIP-39 backup.'
      },
      {
        title: 'No custody',
        description:
          'SimpleBTC is 100% non-custodial and never holds your funds.'
      }
    ],
    installation: [
      'Android · Google Play (coming soon)',
      'The Google Play listing is not public yet.'
    ],
    faqs: SIMPLE_BTC_FAQS,
    links: [
      { label: 'Website', url: `${SITE_URL}/simple-btc/` },
      { label: 'Markdown mirror', url: `${SITE_URL}/simple-btc/index.md` },
      { label: 'llms.txt', url: `${SITE_URL}/simple-btc/llms.txt` },
      {
        label: 'JSON API',
        url: `${SITE_URL}/api/apps/simple-btc.json`
      },
      { label: 'Privacy Policy', url: `${SITE_URL}/simple-btc/privacy/` }
    ]
  }
}

export function isAppId(value: string): value is AppId {
  return (APP_IDS as readonly string[]).includes(value)
}

export function getAppLandingDiscovery(id: AppId): {
  appId: AppId
  markdownPath: string
  llmsPath: string
  apiPath: string
  featureList: string[]
  codeRepository?: string
  downloadUrl?: string
  softwareVersion?: string
  faqItems: AppFaqItem[]
} {
  const app = APP_DISCOVERY[id]
  return {
    appId: id,
    markdownPath: `/${id}/index.md`,
    llmsPath: `/${id}/llms.txt`,
    apiPath: `/api/apps/${id}.json`,
    featureList: app.features.map((feature) => feature.title),
    codeRepository: app.codeRepository,
    downloadUrl: app.downloadUrl,
    softwareVersion: app.softwareVersion,
    faqItems: app.faqs
  }
}

export interface AcademicDocument {
  id: string
  title: string
  type: 'thesis' | 'presentation'
  language: string
  pdf_url: string
  markdown_summary_url?: string
  markdown_full_url: string
  slides_markdown_url?: string
}

export const THESIS_DOCUMENTS_BY_ID: Record<string, AcademicDocument> = {
  'phd-thesis': {
    id: 'phd-thesis',
    title:
      'Harnessing customization in Web Annotation: A Software Product Line approach',
    type: 'thesis',
    language: 'en',
    pdf_url: `${SITE_URL}/assets/PhD_Thesis.pdf`,
    markdown_summary_url: `${SITE_URL}/assets/docs/phd-thesis-summary.md`,
    markdown_full_url: `${SITE_URL}/assets/docs/phd-thesis.md`,
    slides_markdown_url: `${SITE_URL}/assets/docs/phd-dissertation-slides.md`
  },
  'master-thesis': {
    id: 'master-thesis',
    title: 'SheetChat — Generación de chatbots a partir de hojas de cálculo',
    type: 'thesis',
    language: 'es',
    pdf_url: `${SITE_URL}/assets/MasterThesis.pdf`,
    markdown_summary_url: `${SITE_URL}/assets/docs/master-thesis-summary.md`,
    markdown_full_url: `${SITE_URL}/assets/docs/master-thesis.md`,
    slides_markdown_url: `${SITE_URL}/assets/docs/master-slides.md`
  },
  'bachelor-thesis': {
    id: 'bachelor-thesis',
    title: 'Editor específico para extensiones de aumentación web',
    type: 'thesis',
    language: 'es',
    pdf_url: `${SITE_URL}/assets/BachelorThesis.pdf`,
    markdown_summary_url: `${SITE_URL}/assets/docs/bachelor-thesis-summary.md`,
    markdown_full_url: `${SITE_URL}/assets/docs/bachelor-thesis.md`,
    slides_markdown_url: `${SITE_URL}/assets/docs/bachelor-slides.md`
  }
}

export const ACADEMIC_DOCUMENTS: AcademicDocument[] = [
  THESIS_DOCUMENTS_BY_ID['phd-thesis'],
  {
    id: 'phd-dissertation-slides',
    title:
      'Harnessing customization in Web Annotation: A Software Product Line approach — PhD Dissertation Slides',
    type: 'presentation',
    language: 'en',
    pdf_url: `${SITE_URL}/assets/PhD_Dissertation_ppt.pdf`,
    markdown_full_url: `${SITE_URL}/assets/docs/phd-dissertation-slides.md`,
    slides_markdown_url: `${SITE_URL}/assets/docs/phd-dissertation-slides.md`
  },
  THESIS_DOCUMENTS_BY_ID['master-thesis'],
  {
    id: 'master-slides',
    title:
      "SheetChat - Generación de chatbots a partir de hojas de cálculo — Master's Thesis Slides",
    type: 'presentation',
    language: 'es',
    pdf_url: `${SITE_URL}/assets/MasterPPT.pdf`,
    markdown_full_url: `${SITE_URL}/assets/docs/master-slides.md`,
    slides_markdown_url: `${SITE_URL}/assets/docs/master-slides.md`
  },
  THESIS_DOCUMENTS_BY_ID['bachelor-thesis'],
  {
    id: 'bachelor-slides',
    title:
      "Editor específico para extensiones de aumentación web — Bachelor's Thesis Slides",
    type: 'presentation',
    language: 'es',
    pdf_url: `${SITE_URL}/assets/BachelorPPT.pdf`,
    markdown_full_url: `${SITE_URL}/assets/docs/bachelor-slides.md`,
    slides_markdown_url: `${SITE_URL}/assets/docs/bachelor-slides.md`
  }
]

const MAIN_PAGES: Array<{
  id: string
  name: string
  pageKey: PageKey
  markdownPath: string
  apiPath: string
}> = [
  {
    id: 'home',
    name: 'Home',
    pageKey: 'home',
    markdownPath: '/index.md',
    apiPath: '/api/index.json'
  },
  {
    id: 'about',
    name: 'About',
    pageKey: 'about',
    markdownPath: '/about.md',
    apiPath: '/api/profile.json'
  },
  {
    id: 'projects',
    name: 'Projects',
    pageKey: 'projects',
    markdownPath: '/projects.md',
    apiPath: '/api/projects.json'
  },
  {
    id: 'research',
    name: 'Research',
    pageKey: 'research',
    markdownPath: '/research.md',
    apiPath: '/api/research.json'
  }
]

export function getPageAgentLinks(page: string): {
  markdownHref?: string
  apiHref?: string
} {
  const entry = MAIN_PAGES.find((candidate) => candidate.id === page)
  if (!entry) return {}
  return { markdownHref: entry.markdownPath, apiHref: entry.apiPath }
}

export function getAgentIndex() {
  return {
    schema_version: AI_SCHEMA_VERSION,
    site: {
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      author: 'Haritz Medina',
      languages: [...LOCALES],
      llms_txt: SITE_RESOURCES.llmsTxt,
      llms_full_txt: SITE_RESOURCES.llmsFullTxt,
      sitemap_xml: SITE_RESOURCES.sitemapXml,
      publications_bib: SITE_RESOURCES.publicationsBib
    },
    pages: MAIN_PAGES.map((page) => ({
      id: page.id,
      name: page.name,
      html_url: `${SITE_URL}${getLocalizedPath('en', page.pageKey)}`,
      markdown_url: `${SITE_URL}${page.markdownPath}`,
      json_url: `${SITE_URL}${page.apiPath}`,
      locales: [...LOCALES],
      locale_urls: Object.fromEntries(
        LOCALES.map((locale) => [
          locale,
          `${SITE_URL}${getLocalizedPath(locale, page.pageKey)}`
        ])
      )
    })),
    apps: APP_IDS.map((id) => {
      const app = APP_DISCOVERY[id]
      return {
        id: app.id,
        name: app.name,
        tagline: app.tagline,
        platforms: app.platforms,
        html_url: `${SITE_URL}/${app.id}/`,
        markdown_url: `${SITE_URL}/${app.id}/index.md`,
        llms_txt_url: `${SITE_URL}/${app.id}/llms.txt`,
        json_url: `${SITE_URL}/api/apps/${app.id}.json`,
        ...(app.upstreamLlmsTxt
          ? { upstream_llms_txt: app.upstreamLlmsTxt }
          : {})
      }
    }),
    academic_documents: ACADEMIC_DOCUMENTS.map((doc) => ({
      id: doc.id,
      title: doc.title,
      type: doc.type,
      language: doc.language,
      pdf_url: doc.pdf_url,
      ...(doc.markdown_summary_url
        ? { markdown_summary_url: doc.markdown_summary_url }
        : {}),
      markdown_full_url: doc.markdown_full_url,
      ...(doc.slides_markdown_url
        ? { slides_markdown_url: doc.slides_markdown_url }
        : {})
    }))
  }
}

export function getProfileData() {
  const about = getAboutContent('en')
  return {
    schema_version: AI_SCHEMA_VERSION,
    name: SITE_NAME,
    jobTitle: 'Software Engineer',
    email: CONTACT_EMAIL,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/icons/info.png`,
    sameAs: SOCIAL_LINKS.filter((social) => social.id !== 'email').map(
      (social) => social.href
    ),
    worksFor: PROFILE_WORKS_FOR,
    alumniOf: PROFILE_ALUMNI_OF,
    knowsAbout: PROFILE_KNOWS_ABOUT,
    languages: [...LOCALES],
    bio: about.paragraphs.map((paragraph) => stripHtml(paragraph)),
    trajectory: TRAJECTORY.map((entry) => ({
      period: entry.period.en,
      title: entry.title.en,
      place: entry.place.en,
      detail: entry.detail.en,
      kind: entry.kind
    })),
    social_links: SOCIAL_LINKS.map((social) => ({
      id: social.id,
      label: social.label,
      url: social.href
    })),
    orcid: ORCID_URL,
    about: {
      html_url: `${SITE_URL}/about/`,
      markdown_url: `${SITE_URL}/about.md`,
      json_url: `${SITE_URL}/api/profile.json`
    },
    llms_txt: SITE_RESOURCES.llmsTxt,
    llms_full_txt: SITE_RESOURCES.llmsFullTxt
  }
}

function primaryProjectUrl(project: Project): string {
  const website = project.links.find((link) => link.type === 'webpage')
  if (website) return toAbsoluteUrl(website.href)
  const github = project.links.find((link) => link.type === 'github')
  if (github) return toAbsoluteUrl(github.href)
  return toAbsoluteUrl(project.links[0]?.href ?? '/projects/')
}

export function getProjectsData() {
  const projects = getProjects()
  return {
    schema_version: AI_SCHEMA_VERSION,
    site: {
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      projects_markdown: `${SITE_URL}/projects.md`
    },
    count: projects.length,
    projects: projects.map((project) => {
      const repo = project.links.find((link) => link.type === 'github')
      return {
        id: project.id,
        name: project.name,
        archived: Boolean(project.archived),
        languages: (PROJECT_LANGUAGES[project.id] ?? []).map(
          (lang) => LANG_ICONS[lang].label
        ),
        description: stripHtml(project.description.en),
        descriptions: {
          en: stripHtml(project.description.en),
          es: stripHtml(project.description.es),
          eu: stripHtml(project.description.eu)
        },
        url: primaryProjectUrl(project),
        ...(repo ? { code_repository: toAbsoluteUrl(repo.href) } : {}),
        links: project.links.map((link) => ({
          type: link.type,
          url: toAbsoluteUrl(link.href)
        }))
      }
    })
  }
}

export function getAppData(id: AppId) {
  const app = APP_DISCOVERY[id]
  return {
    schema_version: AI_SCHEMA_VERSION,
    site: {
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      llms_txt: SITE_RESOURCES.llmsTxt
    },
    id: app.id,
    name: app.name,
    tagline: app.tagline,
    description: app.description,
    platforms: app.platforms,
    html_url: `${SITE_URL}/${app.id}/`,
    markdown_url: `${SITE_URL}/${app.id}/index.md`,
    llms_txt_url: `${SITE_URL}/${app.id}/llms.txt`,
    json_url: `${SITE_URL}/api/apps/${app.id}.json`,
    ...(app.upstreamLlmsTxt ? { upstream_llms_txt: app.upstreamLlmsTxt } : {}),
    ...(app.codeRepository ? { code_repository: app.codeRepository } : {}),
    ...(app.downloadUrl ? { download_url: app.downloadUrl } : {}),
    ...(app.license ? { license: app.license } : {}),
    ...(app.softwareVersion ? { software_version: app.softwareVersion } : {}),
    feature_list: app.features.map((feature) => feature.title),
    features: app.features.map((feature) => ({
      title: feature.title,
      description: feature.description
    })),
    privacy: app.privacy,
    installation: app.installation,
    faqs: app.faqs,
    links: app.links
  }
}

interface ContributionMeta {
  title?: string
  year: number
  venue: string
  authors: string[]
  language: 'en' | 'es'
}

const CONTRIBUTION_META: Record<string, ContributionMeta> = {
  'phd-thesis': {
    year: 2022,
    venue: 'University of the Basque Country (UPV/EHU)',
    authors: ['Haritz Medina'],
    language: 'en'
  },
  'softwarex-wacline': {
    title:
      'WACline: A Software Product Line to Harness Heterogeneity in Web Annotation',
    year: 2022,
    venue: 'SoftwareX',
    authors: ['Haritz Medina', 'Oscar Díaz', 'Xabier Garmendia'],
    language: 'en'
  },
  'hicss-21': {
    title:
      'Promoting Design Knowledge Accumulation Through Systematic Reuse: The Case for Product Line Engineering',
    year: 2021,
    venue: 'HICSS 2021',
    authors: ['Oscar Díaz', 'Haritz Medina', 'Jeremías P. Contell'],
    language: 'en'
  },
  'peere-20': {
    title: 'Software scaffolds for quality feedback in peer review',
    year: 2020,
    venue: 'PEERE 2020',
    authors: ['Oscar Díaz', 'Jeremías P. Contell', 'Haritz Medina'],
    language: 'en'
  },
  'ease-19': {
    title:
      "Coding-Data Portability in Systematic Literature Reviews: a W3C's Open Annotation Approach",
    year: 2019,
    venue: 'EASE 2019',
    authors: ['Oscar Díaz', 'Haritz Medina', 'Felipe I. Anfurrutia'],
    language: 'en'
  },
  'desrist-19': {
    title:
      'Performant Peer Review for Design Science Manuscripts: A Pilot Study on Dedicated Highlighters',
    year: 2019,
    venue: 'DESRIST 2019',
    authors: ['Oscar Díaz', 'Jeremías P. Contell', 'Haritz Medina'],
    language: 'en'
  },
  'iannotate-19': {
    title: 'Web annotations for assignments marking',
    year: 2019,
    venue: 'IAnnotate 2019',
    authors: ['Haritz Medina', 'Oscar Díaz'],
    language: 'en'
  },
  'jisbd-18': {
    title:
      'Highlight&Go: una extensión para automatizar la extracción de datos en revisiones sistemáticas de la literatura utilizando Google Sheets',
    year: 2018,
    venue: 'JISBD 2018',
    authors: ['Haritz Medina', 'Oscar Díaz', 'Felipe I. Anfurrutia'],
    language: 'es'
  },
  'iannotate-18': {
    title:
      'The Cold-star Challenge: Introducing Annotation at the University of the Basque Country',
    year: 2018,
    venue: 'IAnnotate 2018',
    authors: ['Haritz Medina', 'Oscar Díaz', 'Jeremías P. Contell'],
    language: 'en'
  },
  'master-thesis': {
    year: 2016,
    venue: 'University of the Basque Country (UPV/EHU)',
    authors: ['Haritz Medina'],
    language: 'es'
  },
  'bachelor-thesis': {
    year: 2014,
    venue: 'University of the Basque Country (UPV/EHU)',
    authors: ['Haritz Medina'],
    language: 'es'
  }
}

const THESIS_IDS = new Set(['phd-thesis', 'master-thesis', 'bachelor-thesis'])

function contributionTitle(
  contribution: Contribution,
  locale: Locale,
  doc?: AcademicDocument
): string {
  if (doc) return doc.title
  const meta = CONTRIBUTION_META[contribution.id]
  if (meta?.title) return meta.title
  const body = stripHtml(contribution.body[locale])
  const match = body.match(/"([^"]+)"/)
  return match ? match[1] : body
}

function contributionLinks(contribution: Contribution) {
  return contribution.links.map((link) => ({
    type: link.type,
    url: toAbsoluteUrl(link.href)
  }))
}

function primaryContributionUrl(
  contribution: Contribution,
  doc?: AcademicDocument
): string {
  if (doc) return doc.pdf_url
  const doi = contribution.links.find((link) => link.href.includes('doi.org'))
  if (doi) return toAbsoluteUrl(doi.href)
  const website = contribution.links.find((link) => link.type === 'webpage')
  if (website) return toAbsoluteUrl(website.href)
  const first = contribution.links[0]
  return first ? toAbsoluteUrl(first.href) : `${SITE_URL}/research/`
}

export function getResearchData() {
  const contributions = getContributions()
  const publications = contributions
    .filter((contribution) => !THESIS_IDS.has(contribution.id))
    .map((contribution) => {
      const meta = CONTRIBUTION_META[contribution.id]
      const doiLink = contribution.links.find((link) =>
        link.href.includes('doi.org')
      )
      return {
        id: contribution.id,
        title: contributionTitle(contribution, 'en'),
        authors: meta?.authors ?? [],
        year: meta?.year,
        venue: meta?.venue,
        language: meta?.language ?? 'en',
        citation: contribution.citation ?? stripHtml(contribution.body.en),
        summary: stripHtml(contribution.body.en),
        ...(doiLink
          ? { doi: doiLink.href.replace(/^https?:\/\/doi\.org\//, '') }
          : {}),
        url: primaryContributionUrl(contribution),
        links: contributionLinks(contribution)
      }
    })

  const theses = contributions
    .filter((contribution) => THESIS_IDS.has(contribution.id))
    .map((contribution) => {
      const doc = THESIS_DOCUMENTS_BY_ID[contribution.id]
      const meta = CONTRIBUTION_META[contribution.id]
      return {
        id: contribution.id,
        title: doc.title,
        authors: meta?.authors ?? ['Haritz Medina'],
        year: meta?.year,
        venue: meta?.venue,
        language: doc.language,
        citation: stripHtml(contribution.body.en),
        ...doc,
        links: contributionLinks(contribution)
      }
    })

  return {
    schema_version: AI_SCHEMA_VERSION,
    site: {
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      research_page: `${SITE_URL}/research/`
    },
    research_url: `${SITE_URL}/research/`,
    research_markdown_url: `${SITE_URL}/research.md`,
    research_json_url: `${SITE_URL}/api/research.json`,
    publications_bib: SITE_RESOURCES.publicationsBib,
    publications,
    theses,
    presentations: ACADEMIC_DOCUMENTS.filter(
      (doc) => doc.type === 'presentation'
    ),
    academic_documents: ACADEMIC_DOCUMENTS
  }
}

function appLlmsLinkLine(link: AppLink): string {
  return `- [${link.label}](${link.url})`
}

export function getAppLlmsTxt(id: AppId): string {
  const app = APP_DISCOVERY[id]
  const lines: string[] = [
    `# ${app.name}`,
    '',
    `> ${app.tagline}. ${app.description}`,
    '',
    '## Summary',
    '',
    app.description,
    '',
    '## Platforms',
    '',
    ...app.platforms.map((platform) => `- ${platform}`),
    '',
    '## Installation & Download',
    '',
    ...app.installation.map((item) => `- ${item}`),
    '',
    '## Key Features',
    '',
    ...app.features.map(
      (feature) => `- **${feature.title}:** ${feature.description}`
    ),
    '',
    '## Privacy & Architecture',
    '',
    ...app.privacy.map((item) => `- **${item.title}:** ${item.description}`),
    '',
    '## FAQ',
    ''
  ]

  for (const faq of app.faqs) {
    lines.push(`### ${faq.question}`, '', faq.answer, '')
  }

  if (app.upstreamLlmsTxt) {
    lines.push(
      '## Configuration LLM Context (config.toml)',
      '',
      `The upstream repository publishes a dedicated llms.txt for config.toml integrations: ${app.upstreamLlmsTxt}`,
      ''
    )
  }

  lines.push(
    '## Official Links',
    '',
    ...app.links.map(appLlmsLinkLine),
    '',
    '## Agent Resources',
    '',
    `- [Main LLM context index](${SITE_RESOURCES.llmsTxt})`,
    `- [Full site context](${SITE_RESOURCES.llmsFullTxt})`,
    `- [Agent index](${SITE_RESOURCES.agentIndex})`,
    ''
  )

  return lines.join('\n')
}

function projectLinksMarkdown(project: Project): string {
  return project.links
    .map((link) => `[${link.type}](${toAbsoluteUrl(link.href)})`)
    .join(' · ')
}

function otherProjectsByArchive(archived: boolean): Project[] {
  const appIds = new Set<string>(APP_IDS)
  return getProjects().filter(
    (project) =>
      !appIds.has(project.id) && Boolean(project.archived) === archived
  )
}

export function getLlmsTxt(): string {
  const home = getTranslations('en').pages.home
  const contributions = getContributions()
  const lines: string[] = [
    '# Haritz Medina',
    '',
    '> Haritz Medina is a software engineer at Elecnor and a researcher focused on web development, distributed systems, and W3C Web Annotation. He holds a PhD in Computer Science from the University of the Basque Country (UPV/EHU).',
    '',
    '## Agent Index',
    '',
    `- [Agent index (JSON)](${SITE_RESOURCES.agentIndex}): machine-readable sitemap for agents with pages, apps, and academic documents.`,
    `- [Agent index (.well-known)](${SITE_RESOURCES.wellKnownAgentIndex}): same agent catalog at the standard .well-known path.`,
    `- [Full LLM context](${SITE_RESOURCES.llmsFullTxt}): complete biography, projects, app technical sheets, FAQs, publications, and thesis summaries.`,
    `- [XML sitemap](${SITE_RESOURCES.sitemapXml})`,
    `- [BibTeX publications](${SITE_RESOURCES.publicationsBib})`,
    '',
    '## Main Pages',
    '',
    `- [Home (Markdown)](${SITE_URL}/index.md) · [HTML](${SITE_URL}/) — ${home.description}`,
    `- [About (Markdown)](${SITE_URL}/about.md) · [HTML](${SITE_URL}/about/) · [JSON](${SITE_URL}/api/profile.json)`,
    `- [Projects (Markdown)](${SITE_URL}/projects.md) · [HTML](${SITE_URL}/projects/) · [JSON](${SITE_URL}/api/projects.json)`,
    `- [Research (Markdown)](${SITE_URL}/research.md) · [HTML](${SITE_URL}/research/) · [JSON](${SITE_URL}/api/research.json)`,
    `- Localized pages: [Español](${SITE_URL}/es/) · [Euskara](${SITE_URL}/eu/)`,
    '',
    '## Applications & Tools',
    '',
    '### Applications',
    ''
  ]

  for (const id of APP_IDS) {
    const app = APP_DISCOVERY[id]
    lines.push(
      `- **${app.name}** — ${app.tagline}. [Website](${SITE_URL}/${id}/) · [llms.txt](${SITE_URL}/${id}/llms.txt) · [Markdown](${SITE_URL}/${id}/index.md) · [JSON](${SITE_URL}/api/apps/${id}.json)`,
      `  - Platforms: ${app.platforms.join(', ')}`,
      ...(app.codeRepository ? [`  - Source: ${app.codeRepository}`] : []),
      ...(app.downloadUrl ? [`  - Download: ${app.downloadUrl}`] : [])
    )
  }

  lines.push('', '### Open-source tools', '')
  for (const project of otherProjectsByArchive(false)) {
    lines.push(
      `- **${project.name}** — ${stripHtml(project.description.en)} Links: ${projectLinksMarkdown(project)}`
    )
  }

  lines.push('', '### Archived projects', '')
  for (const project of otherProjectsByArchive(true)) {
    lines.push(
      `- **${project.name}** (archived) — ${stripHtml(project.description.en)} Links: ${projectLinksMarkdown(project)}`
    )
  }

  lines.push(
    '',
    '## Research, Theses & Presentations',
    '',
    `- [Research page](${SITE_URL}/research/) · [Markdown](${SITE_URL}/research.md) · [JSON](${SITE_URL}/api/research.json) · [BibTeX](${SITE_RESOURCES.publicationsBib})`,
    '',
    '### Theses and slides (Markdown available)',
    ''
  )

  for (const id of [
    'phd-thesis',
    'master-thesis',
    'bachelor-thesis'
  ] as const) {
    const doc = THESIS_DOCUMENTS_BY_ID[id]
    const links = [
      doc.markdown_summary_url
        ? `[Summary](${doc.markdown_summary_url})`
        : null,
      `[Full text (Markdown)](${doc.markdown_full_url})`,
      `[PDF](${doc.pdf_url})`,
      doc.slides_markdown_url
        ? `[Slides (Markdown)](${doc.slides_markdown_url})`
        : null
    ]
      .filter(Boolean)
      .join(' · ')
    lines.push(`- **${doc.title}** (${doc.language}) — ${links}`)
  }

  lines.push('', '### Publications', '')
  for (const contribution of contributions) {
    if (THESIS_IDS.has(contribution.id)) continue
    const meta = CONTRIBUTION_META[contribution.id]
    const links = contribution.links
      .map((link) => `[${link.type}](${toAbsoluteUrl(link.href)})`)
      .join(' · ')
    const citation = contribution.citation ?? stripHtml(contribution.body.en)
    lines.push(
      `- ${citation}${meta ? ` (${meta.venue}, ${meta.year})` : ''} Links: ${links}`
    )
  }

  lines.push(
    '',
    '## Site',
    '',
    `- Author: Haritz Medina · Contact: ${CONTACT_EMAIL} · ORCID: ${ORCID_URL}`,
    `- GitHub: https://github.com/haritzmedina · LinkedIn: https://www.linkedin.com/in/haritzmedina · X: https://x.com/haritzmedina`,
    `- Languages: English (default), Español (/es/), Euskara (/eu/)`,
    ''
  )

  return lines.join('\n')
}

export function getLlmsFullTxt(summaries: {
  phd: string
  master: string
  bachelor: string
}): string {
  const about = getAboutContent('en')
  const aboutMarkdown = about.paragraphs
    .map((paragraph) => htmlToMarkdown(paragraph))
    .join('\n\n')
  const projects = getProjects()
  const contributions = getContributions()
  const lines: string[] = [
    '# Haritz Medina — Full Context',
    '',
    '> Complete machine-readable context for Haritz Medina: biography, projects, application technical sheets and FAQs, scientific publications, theses, and presentations.',
    '',
    '## Machine-Readable Resources',
    '',
    `- [LLM context index](${SITE_RESOURCES.llmsTxt})`,
    `- [Agent index](${SITE_RESOURCES.agentIndex})`,
    `- [Agent index (.well-known)](${SITE_RESOURCES.wellKnownAgentIndex})`,
    `- [XML sitemap](${SITE_RESOURCES.sitemapXml})`,
    `- [BibTeX publications](${SITE_RESOURCES.publicationsBib})`,
    '',
    '## Full Biography',
    '',
    aboutMarkdown,
    '',
    '### Experience & Education',
    '',
    ...TRAJECTORY.map(
      (entry) =>
        `- **${entry.period.en} — ${entry.title.en}** (${entry.place.en}): ${entry.detail.en}`
    ),
    '',
    `${about.contactIntro} ${CONTACT_EMAIL} · GitHub: https://github.com/haritzmedina · LinkedIn: https://www.linkedin.com/in/haritzmedina · X: https://x.com/haritzmedina · ORCID: ${ORCID_URL}`,
    '',
    '## Projects',
    ''
  ]

  for (const project of projects) {
    lines.push(
      `### ${project.name}${project.archived ? ' (archived)' : ''}`,
      '',
      htmlToMarkdown(project.description.en),
      '',
      `Links: ${projectLinksMarkdown(project)}`,
      ''
    )
  }

  lines.push('## Applications: Complete Technical Sheets & FAQs', '')

  for (const id of APP_IDS) {
    lines.push(getAppLlmsTxt(id), '---', '')
  }

  lines.push(
    '## Scientific Publications, Theses & Presentations',
    '',
    '### Publications',
    ''
  )

  for (const contribution of contributions) {
    if (THESIS_IDS.has(contribution.id)) continue
    const meta = CONTRIBUTION_META[contribution.id]
    const links = contribution.links
      .map((link) => `[${link.type}](${toAbsoluteUrl(link.href)})`)
      .join(' · ')
    lines.push(
      `- **${contributionTitle(contribution, 'en')}** — ${stripHtml(contribution.body.en)}${meta ? ` (${meta.venue}, ${meta.year})` : ''}`,
      `  - Links: ${links}`,
      ...(contribution.citation
        ? [`  - Citation: ${contribution.citation}`]
        : [])
    )
  }

  lines.push('', '### Theses & Presentations', '')
  for (const doc of ACADEMIC_DOCUMENTS) {
    const links = [
      `[PDF](${doc.pdf_url})`,
      ...(doc.markdown_summary_url
        ? [`[Summary (Markdown)](${doc.markdown_summary_url})`]
        : []),
      `[Full text (Markdown)](${doc.markdown_full_url})`,
      ...(doc.slides_markdown_url
        ? [`[Slides (Markdown)](${doc.slides_markdown_url})`]
        : [])
    ].join(' · ')
    lines.push(
      `- **${doc.title}** — ${doc.type === 'thesis' ? 'Thesis' : 'Presentation'} (${doc.language}) · ${links}`
    )
  }

  lines.push(
    '',
    '## Thesis Abstracts & Executive Summaries',
    '',
    '### PhD Thesis Summary — Harnessing customization in Web Annotation: A Software Product Line approach',
    '',
    summaries.phd.trim(),
    '',
    '### Master Thesis Summary — SheetChat',
    '',
    summaries.master.trim(),
    '',
    '### Bachelor Thesis Summary — Editor específico para extensiones de aumentación web',
    '',
    summaries.bachelor.trim(),
    ''
  )

  return lines.join('\n')
}

function markdownPageFrontmatter(
  title: string,
  path: string,
  jsonApiPath: string
): string {
  return frontmatter({
    title,
    canonical: `${SITE_URL}${path}`,
    llmsTxt: SITE_RESOURCES.llmsTxt,
    jsonApi: `${SITE_URL}${jsonApiPath}`
  })
}

function renderHomeMarkdown(): string {
  const t = getTranslations('en')
  const about = getAboutContent('en')
  return [
    markdownPageFrontmatter(t.pages.home.title, '/', '/api/index.json'),
    `# ${SITE_NAME}`,
    '',
    `> ${t.pages.home.description}`,
    '',
    '## Welcome',
    '',
    htmlToMarkdown(t.home.html),
    '',
    '## About',
    '',
    htmlToMarkdown(about.paragraphs[0]),
    '',
    '## Main Pages',
    '',
    `- [About](${SITE_URL}/about/) · [Markdown](${SITE_URL}/about.md)`,
    `- [Projects](${SITE_URL}/projects/) · [Markdown](${SITE_URL}/projects.md)`,
    `- [Research](${SITE_URL}/research/) · [Markdown](${SITE_URL}/research.md)`,
    `- [LLM context index](${SITE_RESOURCES.llmsTxt})`,
    `- [Full LLM context](${SITE_RESOURCES.llmsFullTxt})`,
    `- [Agent index](${SITE_RESOURCES.agentIndex})`,
    ''
  ].join('\n')
}

function renderAboutMarkdown(): string {
  const t = getTranslations('en')
  const about = getAboutContent('en')
  const paragraphs = about.paragraphs
    .map((paragraph) => htmlToMarkdown(paragraph))
    .join('\n\n')
  const socials = SOCIAL_LINKS.map(
    (social) => `- [${social.label}](${social.href})`
  ).join('\n')
  return [
    markdownPageFrontmatter(
      t.pages.about.title,
      '/about/',
      '/api/profile.json'
    ),
    '# About me',
    '',
    paragraphs,
    '',
    '## Experience & Education',
    '',
    ...TRAJECTORY.map(
      (entry) =>
        `- **${entry.period.en} — ${entry.title.en}** (${entry.place.en}): ${entry.detail.en}`
    ),
    '',
    about.contactIntro,
    '',
    socials,
    '',
    `- Email: ${CONTACT_EMAIL}`,
    `- ORCID: ${ORCID_URL}`,
    `- JSON profile: ${SITE_URL}/api/profile.json`,
    ''
  ].join('\n')
}

function renderProjectsMarkdown(): string {
  const t = getTranslations('en')
  const projects = getProjects()
  const lines = [
    markdownPageFrontmatter(
      t.pages.projects.title,
      '/projects/',
      '/api/projects.json'
    ),
    '# Development projects',
    '',
    t.pages.projects.description,
    ''
  ]

  for (const project of projects) {
    lines.push(
      `## ${project.name}${project.archived ? ' (archived)' : ''}`,
      '',
      htmlToMarkdown(project.description.en),
      '',
      ...project.links.map(
        (link) => `- ${link.type}: ${toAbsoluteUrl(link.href)}`
      ),
      ''
    )
  }

  lines.push(
    `- Machine-readable project list: ${SITE_URL}/api/projects.json`,
    ''
  )
  return lines.join('\n')
}

function renderResearchMarkdown(): string {
  const t = getTranslations('en')
  const contributions = getContributions()
  const lines = [
    markdownPageFrontmatter(
      t.pages.research.title,
      '/research/',
      '/api/research.json'
    ),
    '# Scientific Contributions and Theses',
    '',
    t.pages.research.description,
    '',
    `- [BibTeX publications](${SITE_RESOURCES.publicationsBib})`,
    `- [Research JSON API](${SITE_URL}/api/research.json)`,
    ''
  ]

  for (const contribution of contributions) {
    lines.push(
      `## ${htmlToMarkdown(contribution.header.en)}`,
      '',
      htmlToMarkdown(contribution.body.en),
      ''
    )
    if (contribution.citation) {
      lines.push(`Citation: ${contribution.citation}`, '')
    }
    lines.push(
      ...contribution.links.map(
        (link) => `- ${link.type}: ${toAbsoluteUrl(link.href)}`
      ),
      ''
    )
    if (THESIS_IDS.has(contribution.id)) {
      const doc = THESIS_DOCUMENTS_BY_ID[contribution.id]
      if (doc.markdown_summary_url) {
        lines.push(
          `- Markdown summary: ${doc.markdown_summary_url}`,
          `- Markdown full text: ${doc.markdown_full_url}`,
          `- PDF: ${doc.pdf_url}`
        )
        if (doc.slides_markdown_url) {
          lines.push(`- Slides (Markdown): ${doc.slides_markdown_url}`)
        }
        lines.push('')
      }
    }
  }

  lines.push('## Presentations', '')
  for (const doc of ACADEMIC_DOCUMENTS.filter(
    (item) => item.type === 'presentation'
  )) {
    lines.push(
      `- ${doc.title} (${doc.language}) — PDF: ${doc.pdf_url} · Markdown: ${doc.markdown_full_url}`
    )
  }
  lines.push('')
  return lines.join('\n')
}

export function getMarkdownPage(
  page: 'home' | 'about' | 'projects' | 'research'
): string {
  if (page === 'home') return renderHomeMarkdown()
  if (page === 'about') return renderAboutMarkdown()
  if (page === 'projects') return renderProjectsMarkdown()
  return renderResearchMarkdown()
}

export function getAppMarkdown(id: AppId): string {
  const app = APP_DISCOVERY[id]
  const lines = [
    frontmatter({
      title: `${app.name} — ${app.tagline}`,
      canonical: `${SITE_URL}/${id}/`,
      llmsTxt: `${SITE_URL}/${id}/llms.txt`,
      jsonApi: `${SITE_URL}/api/apps/${id}.json`
    }),
    `# ${app.name}`,
    '',
    `> ${app.tagline}`,
    '',
    app.description,
    '',
    '## Platforms',
    '',
    ...app.platforms.map((platform) => `- ${platform}`),
    '',
    '## Features',
    '',
    ...app.features.map(
      (feature) => `- **${feature.title}:** ${feature.description}`
    ),
    '',
    '## Privacy & Architecture',
    '',
    ...app.privacy.map((item) => `- **${item.title}:** ${item.description}`),
    '',
    '## Installation & Download',
    '',
    ...app.installation.map((item) => `- ${item}`),
    '',
    '## FAQ',
    ''
  ]

  for (const faq of app.faqs) {
    lines.push(`### ${faq.question}`, '', faq.answer, '')
  }

  if (app.upstreamLlmsTxt) {
    lines.push(
      '## Configuration LLM Context',
      '',
      `- config.toml llms.txt: ${app.upstreamLlmsTxt}`,
      ''
    )
  }

  lines.push(
    '## Links',
    '',
    ...app.links.map((link) => `- [${link.label}](${link.url})`),
    '',
    '## Agent Resources',
    '',
    `- [llms.txt for ${app.name}](${SITE_URL}/${id}/llms.txt)`,
    `- [JSON API for ${app.name}](${SITE_URL}/api/apps/${id}.json)`,
    `- [Main LLM context index](${SITE_RESOURCES.llmsTxt})`,
    `- [Full site context](${SITE_RESOURCES.llmsFullTxt})`,
    ''
  )

  return lines.join('\n')
}

export function getProjectsJsonLd(locale: Locale = 'en') {
  const t = getTranslations(locale)
  const projects = getProjects()
  const path = getLocalizedPath(locale, 'projects')
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.pages.projects.title,
    description: t.pages.projects.description,
    url: `${SITE_URL}${path}`,
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`
    },
    about: {
      '@type': 'Person',
      name: 'Haritz Medina',
      url: `${SITE_URL}/`
    },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Software projects by Haritz Medina',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => {
        const repo = project.links.find((link) => link.type === 'github')
        return {
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.name,
            description: stripHtml(project.description[locale]),
            url: primaryProjectUrl(project),
            ...(project.archived ? { creativeWorkStatus: 'Archived' } : {}),
            ...(repo ? { codeRepository: toAbsoluteUrl(repo.href) } : {}),
            sameAs: project.links.map((link) => toAbsoluteUrl(link.href))
          }
        }
      })
    }
  }
}

export function getResearchJsonLd(locale: Locale = 'en') {
  const t = getTranslations(locale)
  const contributions = getContributions()
  const path = getLocalizedPath(locale, 'research')
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.pages.research.title,
    description: t.pages.research.description,
    url: `${SITE_URL}${path}`,
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`
    },
    about: {
      '@type': 'Person',
      name: 'Haritz Medina',
      url: `${SITE_URL}/`
    },
    hasPart: {
      '@type': 'DigitalDocument',
      name: 'BibTeX publications file',
      encodingFormat: 'application/x-bibtex',
      url: SITE_RESOURCES.publicationsBib
    },
    citation: SITE_RESOURCES.publicationsBib,
    mainEntity: {
      '@type': 'ItemList',
      name: 'Scientific contributions and theses by Haritz Medina',
      numberOfItems: contributions.length,
      itemListElement: contributions.map((contribution, index) => {
        const doc = THESIS_DOCUMENTS_BY_ID[contribution.id]
        const meta = CONTRIBUTION_META[contribution.id]
        const isThesis = Boolean(doc)
        const encodings: Array<Record<string, string>> = []
        if (doc) {
          encodings.push({
            '@type': 'MediaObject',
            name: 'PDF',
            contentUrl: doc.pdf_url,
            encodingFormat: 'application/pdf'
          })
          if (doc.markdown_summary_url) {
            encodings.push({
              '@type': 'MediaObject',
              name: 'Markdown summary',
              contentUrl: doc.markdown_summary_url,
              encodingFormat: 'text/markdown'
            })
          }
          encodings.push({
            '@type': 'MediaObject',
            name: 'Full text (Markdown)',
            contentUrl: doc.markdown_full_url,
            encodingFormat: 'text/markdown'
          })
          if (doc.slides_markdown_url) {
            encodings.push({
              '@type': 'MediaObject',
              name: 'Slides (Markdown)',
              contentUrl: doc.slides_markdown_url,
              encodingFormat: 'text/markdown'
            })
          }
        }
        for (const link of contribution.links) {
          if (!doc && (link.type === 'pdf' || link.type === 'powerpoint')) {
            encodings.push({
              '@type': 'MediaObject',
              name: link.type === 'pdf' ? 'PDF' : 'Slides (PDF)',
              contentUrl: toAbsoluteUrl(link.href),
              encodingFormat: 'application/pdf'
            })
          }
        }
        return {
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': isThesis ? 'Thesis' : 'ScholarlyArticle',
            name: contributionTitle(contribution, locale, doc),
            description: stripHtml(contribution.body[locale]),
            url: primaryContributionUrl(contribution, doc),
            inLanguage: doc?.language ?? meta?.language ?? 'en',
            ...(meta?.year ? { datePublished: String(meta.year) } : {}),
            author: {
              '@type': 'Person',
              name: 'Haritz Medina',
              url: `${SITE_URL}/`
            },
            sameAs: contribution.links.map((link) => toAbsoluteUrl(link.href)),
            ...(encodings.length > 0 ? { encoding: encodings } : {})
          }
        }
      })
    }
  }
}
