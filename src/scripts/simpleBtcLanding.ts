import {
  SIMPLE_BTC_DEFAULT_LANG,
  SIMPLE_BTC_LANGS,
  SIMPLE_BTC_TRANSLATIONS,
  type SimpleBtcLang
} from '../data/apps/simpleBtc'
import {
  applyTranslations,
  detectInitialLang,
  initCarousel,
  initFooterYear,
  initLightboxTriggers,
  initMobileMenu,
  initScrollReveal,
  normalizeLang,
  updateMetaContent,
  type MobileMenuController
} from './appLanding'

const LANG_STORAGE_KEY = 'simple-btc-lang'

let currentLang: SimpleBtcLang = SIMPLE_BTC_DEFAULT_LANG
let menuController: MobileMenuController | null = null

function applyLanguage(lang: string): void {
  currentLang = normalizeLang(lang, SIMPLE_BTC_LANGS) ?? SIMPLE_BTC_DEFAULT_LANG
  const translation = SIMPLE_BTC_TRANSLATIONS[currentLang]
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
      supported: SIMPLE_BTC_LANGS,
      defaultLang: SIMPLE_BTC_DEFAULT_LANG,
      storageKey: LANG_STORAGE_KEY
    })
  )

  select?.addEventListener('change', () => {
    const next =
      normalizeLang(select.value, SIMPLE_BTC_LANGS) ?? SIMPLE_BTC_DEFAULT_LANG
    applyLanguage(next)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  })
}

function init(): void {
  menuController = initMobileMenu(() => ({
    open: SIMPLE_BTC_TRANSLATIONS[currentLang].menuOpenAria,
    close: SIMPLE_BTC_TRANSLATIONS[currentLang].menuCloseAria
  }))
  const carousel = document.querySelector<HTMLElement>('[data-carousel]')
  if (carousel) initCarousel(carousel)
  initLightboxTriggers(() => SIMPLE_BTC_TRANSLATIONS[currentLang].closePreview)
  initLanguage()
  initScrollReveal()
  initFooterYear()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
