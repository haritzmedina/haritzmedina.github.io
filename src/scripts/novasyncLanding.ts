import {
  NOVASYNC_DEFAULT_LANG,
  NOVASYNC_LANGS,
  NOVASYNC_LINKS,
  NOVASYNC_TRANSLATIONS,
  type NovasyncLang
} from '../data/apps/novasync'
import {
  applyTranslations,
  detectInitialLang,
  initCarousel,
  initFooterYear,
  initLightboxTriggers,
  initMobileMenu,
  initScrollReveal,
  normalizeLang,
  translate,
  updateMetaContent,
  type MobileMenuController
} from './appLanding'

const LANG_STORAGE_KEY = 'novasync-lang'
const RELEASE_CACHE_KEY = 'novasync_latest_release_v1'
const RELEASE_CACHE_TTL_MS = 30 * 60 * 1000

let currentLang: NovasyncLang = NOVASYNC_DEFAULT_LANG
let menuController: MobileMenuController | null = null

function t(key: string): string {
  return (
    translate(NOVASYNC_TRANSLATIONS[currentLang], key) ||
    translate(NOVASYNC_TRANSLATIONS[NOVASYNC_DEFAULT_LANG], key)
  )
}

function applyLanguage(lang: string): void {
  currentLang = normalizeLang(lang, NOVASYNC_LANGS) ?? NOVASYNC_DEFAULT_LANG
  const translation = NOVASYNC_TRANSLATIONS[currentLang]
  document.documentElement.lang = currentLang
  document.title = translation.pageTitle

  updateMetaContent(document, translation, [
    ['meta[name="description"]', 'pageDescription'],
    ['meta[property="og:title"]', 'pageTitle'],
    ['meta[property="og:description"]', 'pageDescription'],
    ['meta[property="og:image:alt"]', 'ogImageAlt'],
    ['meta[name="twitter:title"]', 'pageTitle'],
    ['meta[name="twitter:description"]', 'pageDescription'],
    ['meta[name="twitter:image:alt"]', 'ogImageAlt']
  ])

  applyTranslations(translation, document)

  const select = document.getElementById(
    'langSelect'
  ) as HTMLSelectElement | null
  if (select && select.value !== currentLang) {
    select.value = currentLang
  }

  menuController?.refreshLabels()
}

function initLanguage(): void {
  const select = document.getElementById(
    'langSelect'
  ) as HTMLSelectElement | null
  applyLanguage(
    detectInitialLang({
      supported: NOVASYNC_LANGS,
      defaultLang: NOVASYNC_DEFAULT_LANG,
      storageKey: LANG_STORAGE_KEY
    })
  )

  select?.addEventListener('change', () => {
    const next =
      normalizeLang(select.value, NOVASYNC_LANGS) ?? NOVASYNC_DEFAULT_LANG
    applyLanguage(next)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  })
}

function readReleaseVersion(): string | null {
  try {
    const raw = window.sessionStorage.getItem(RELEASE_CACHE_KEY)
    if (!raw) return null
    const cached = JSON.parse(raw) as {
      timestamp?: unknown
      version?: unknown
    } | null
    if (
      !cached ||
      typeof cached.timestamp !== 'number' ||
      Date.now() - cached.timestamp > RELEASE_CACHE_TTL_MS ||
      typeof cached.version !== 'string' ||
      !cached.version
    ) {
      return null
    }
    return cached.version
  } catch {
    return null
  }
}

function writeReleaseVersion(version: string): void {
  try {
    window.sessionStorage.setItem(
      RELEASE_CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        version
      })
    )
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function applyReleaseVersion(version: string | null): void {
  document
    .querySelectorAll<HTMLElement>('[data-release-version]')
    .forEach((element) => {
      if (version) {
        element.textContent = version
        element.hidden = false
      } else {
        element.textContent = ''
        element.hidden = true
      }
    })
}

async function loadLatestVersion(): Promise<void> {
  const cached = readReleaseVersion()
  if (cached) {
    applyReleaseVersion(cached)
    return
  }

  try {
    const response = await fetch(NOVASYNC_LINKS.apiLatest, {
      headers: { Accept: 'application/vnd.github+json' }
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const data = (await response.json()) as { tag_name?: unknown }
    const version =
      typeof data.tag_name === 'string' && data.tag_name.trim()
        ? data.tag_name.trim()
        : null
    if (version) {
      writeReleaseVersion(version)
      applyReleaseVersion(version)
    } else {
      applyReleaseVersion(null)
    }
  } catch {
    applyReleaseVersion(null)
  }
}

function init(): void {
  menuController = initMobileMenu(() => ({
    open: t('menuOpenAria'),
    close: t('menuCloseAria')
  }))
  const carousel = document.querySelector<HTMLElement>('[data-carousel]')
  if (carousel) initCarousel(carousel)
  initLightboxTriggers(() => t('lightboxClose'))
  initLanguage()
  initScrollReveal()
  initFooterYear()
  void loadLatestVersion()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
