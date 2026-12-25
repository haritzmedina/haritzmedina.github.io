import {
  EP_DEFAULT_LANG,
  EP_LANGS,
  EP_THEMES,
  EP_TRANSLATIONS,
  type EplayerNovaLang,
  type EpThemeId
} from '../data/apps/eplayerNova'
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
  type CarouselController,
  type MobileMenuController
} from './appLanding'

const LANG_STORAGE_KEY = 'eplayer-nova-lang'
const THEME_STORAGE_KEY = 'eplayer-nova-theme'

type ShowcasePlatform = 'windows' | 'android'

let currentLang: EplayerNovaLang = EP_DEFAULT_LANG
let currentPlatform: ShowcasePlatform = 'windows'
let menuController: MobileMenuController | null = null
let carouselController: CarouselController | null = null

function t(key: string): string {
  return (
    translate(EP_TRANSLATIONS[currentLang], key) ||
    translate(EP_TRANSLATIONS[EP_DEFAULT_LANG], key)
  )
}

function refreshShowcaseLabels(): void {
  const translation = EP_TRANSLATIONS[currentLang]
  document
    .querySelectorAll<HTMLButtonElement>(
      '[data-carousel-dot][data-platform="windows"]'
    )
    .forEach((dot, index) => {
      const item = translation.showcase.items[index]
      if (item) {
        dot.setAttribute(
          'aria-label',
          translation.showcaseThumbAria.replace('{tab}', item.tab)
        )
      }
    })
  document
    .querySelectorAll<HTMLButtonElement>(
      '[data-carousel-dot][data-platform="android"]'
    )
    .forEach((dot, index) => {
      const item = translation.androidShowcase[index]
      if (item) {
        dot.setAttribute(
          'aria-label',
          translation.showcaseThumbAria.replace('{tab}', item.tab)
        )
      }
    })
}

function isThemeId(value: string | null): value is EpThemeId {
  return Boolean(value) && EP_THEMES.some((theme) => theme.id === value)
}

function themeScreenshotSrc(
  platform: ShowcasePlatform,
  themeId: EpThemeId,
  file: string
): string {
  return `/eplayer-nova/themes/${platform}/${themeId}/${file}`
}

function updateThemeScreenshots(themeId: EpThemeId): void {
  document
    .querySelectorAll<HTMLImageElement>('img[data-ep-theme-file]')
    .forEach((image) => {
      const slide = image.closest<HTMLElement>(
        '[data-carousel-slide][data-platform]'
      )
      const platform = slide?.dataset.platform
      const file = image.dataset.epThemeFile
      if ((platform !== 'windows' && platform !== 'android') || !file) return

      const src = themeScreenshotSrc(platform, themeId, file)
      image.src = src
      image.removeAttribute('srcset')

      const trigger = image.closest<HTMLElement>(
        '[data-lightbox-src], [data-full-src]'
      )
      if (trigger) {
        if (trigger.hasAttribute('data-lightbox-src')) {
          trigger.dataset.lightboxSrc = src
        }
        if (trigger.hasAttribute('data-full-src')) {
          trigger.dataset.fullSrc = src
        }
      }
    })
}

function applyEpTheme(themeId: EpThemeId): void {
  document
    .querySelectorAll<HTMLButtonElement>('[data-ep-theme-option]')
    .forEach((button) => {
      const active = button.dataset.epThemeOption === themeId
      button.classList.toggle('is-active', active)
      button.setAttribute('aria-pressed', String(active))
    })

  const theme = EP_THEMES.find((item) => item.id === themeId)
  if (theme) {
    document
      .querySelectorAll<HTMLElement>('[data-ep-theme-name]')
      .forEach((element) => {
        element.textContent = theme.name
      })
  }

  updateThemeScreenshots(themeId)

  if (carouselController && carouselController.getIndex() >= 2) {
    carouselController.goTo(0)
  }
}

function initThemes(): void {
  let initial: EpThemeId = 'midnight'
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (isThemeId(saved)) initial = saved
  } catch {
    // Ignore storage errors in restricted contexts
  }
  applyEpTheme(initial)

  document
    .querySelectorAll<HTMLButtonElement>('[data-ep-theme-option]')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const next = button.dataset.epThemeOption ?? null
        if (!isThemeId(next)) return
        applyEpTheme(next)
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, next)
        } catch {
          // Ignore storage errors in restricted contexts
        }
      })
    })
}

function applyPlatform(platform: ShowcasePlatform): void {
  currentPlatform = platform
  document
    .querySelectorAll<HTMLButtonElement>('[data-ep-platform]')
    .forEach((button) => {
      const active = button.dataset.epPlatform === platform
      button.classList.toggle('is-active', active)
      button.setAttribute('aria-pressed', String(active))
    })

  document
    .querySelectorAll<HTMLElement>('[data-carousel-slide][data-platform]')
    .forEach((slide) => {
      slide.hidden = slide.dataset.platform !== platform
    })

  document
    .querySelectorAll<HTMLElement>('[data-carousel-dot][data-platform]')
    .forEach((dot) => {
      dot.hidden = dot.dataset.platform !== platform
    })

  const root = document.getElementById('ep-carousel')
  if (root) root.dataset.platform = platform
  carouselController?.goTo(0)
}

function initShowcase(): void {
  const carouselRoot = document.getElementById('ep-carousel')
  if (carouselRoot) {
    carouselController = initCarousel(carouselRoot)
  }

  document
    .querySelectorAll<HTMLButtonElement>('[data-ep-platform]')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const next = button.dataset.epPlatform
        if (next === 'windows' || next === 'android') applyPlatform(next)
      })
    })

  applyPlatform(currentPlatform)
  refreshShowcaseLabels()
  initLightboxTriggers(() => t('lightboxClose'))
}

function applyLanguage(lang: string): void {
  currentLang = normalizeLang(lang, EP_LANGS) ?? EP_DEFAULT_LANG
  const translation = EP_TRANSLATIONS[currentLang]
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
  refreshShowcaseLabels()
}

function initLanguage(): void {
  const select = document.getElementById(
    'langSelect'
  ) as HTMLSelectElement | null
  applyLanguage(
    detectInitialLang({
      supported: EP_LANGS,
      defaultLang: EP_DEFAULT_LANG,
      storageKey: LANG_STORAGE_KEY
    })
  )

  select?.addEventListener('change', () => {
    const next = normalizeLang(select.value, EP_LANGS) ?? EP_DEFAULT_LANG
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
    open: t('menuOpenAria'),
    close: t('menuCloseAria')
  }))
  initThemes()
  initShowcase()
  initLanguage()
  initScrollReveal()
  initFooterYear()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
