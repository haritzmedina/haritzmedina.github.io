import {
  YEX_DEFAULT_LANG,
  YEX_LANGS,
  YEX_LINKS,
  YEX_TRANSLATIONS,
  type YexLang,
  type YexTranslationKey
} from '../data/apps/yex'
import {
  applyTranslations,
  copyToClipboard,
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

const RELEASE_CACHE_KEY = 'yex_latest_release_v1'
const RELEASE_CACHE_TTL_MS = 30 * 60 * 1000
const THEME_STORAGE_KEY = 'yex-theme'
const LANG_STORAGE_KEY = 'yex-lang'

const RELEASE_LINKS: Array<[string, string]> = [
  ['downloadExe', 'yex-setup.exe'],
  ['installExeLink', 'yex-setup.exe'],
  ['installPortableLink', 'yex-portable.zip'],
  ['checksumsLink', 'SHA256SUMS.txt']
]

let currentLang: YexLang = YEX_DEFAULT_LANG
let menuController: MobileMenuController | null = null

function t(key: YexTranslationKey): string {
  return (
    YEX_TRANSLATIONS[currentLang][key] ??
    YEX_TRANSLATIONS[YEX_DEFAULT_LANG][key] ??
    ''
  )
}

function formatCounterNumber(
  value: number,
  decimals: number,
  suffix: string
): string {
  const fixed =
    decimals > 0
      ? value.toFixed(decimals).replace('.', t('decimal'))
      : String(Math.round(value))
  return `${fixed}${suffix}`
}

function refreshThemeLabels(): void {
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

function applyLanguage(lang: string): void {
  currentLang = normalizeLang(lang, YEX_LANGS) ?? YEX_DEFAULT_LANG
  const translation = YEX_TRANSLATIONS[currentLang]
  document.documentElement.lang = currentLang
  document.title = translation.pageTitle

  updateMetaContent(document, translation, [
    ['meta[name="description"]', 'pageDesc'],
    ['meta[property="og:title"]', 'pageTitle'],
    ['meta[property="og:description"]', 'pageDesc'],
    ['meta[property="og:image:alt"]', 'ogImageAlt'],
    ['meta[name="twitter:title"]', 'pageTitle'],
    ['meta[name="twitter:description"]', 'pageDesc'],
    ['meta[name="twitter:image:alt"]', 'ogImageAlt']
  ])

  applyTranslations(translation, document)

  document.querySelectorAll<HTMLElement>('.counter').forEach((element) => {
    const target = Number(element.dataset.target || 0)
    const decimals = Number(element.dataset.decimals || 0)
    const suffix = element.dataset.suffix || ''
    element.textContent = formatCounterNumber(target, decimals, suffix)
  })

  const select = document.getElementById(
    'langSelect'
  ) as HTMLSelectElement | null
  if (select && select.value !== currentLang) {
    select.value = currentLang
  }

  refreshThemeLabels()
  menuController?.refreshLabels()
}

function initLanguage(): void {
  const select = document.getElementById(
    'langSelect'
  ) as HTMLSelectElement | null
  applyLanguage(
    detectInitialLang({
      supported: YEX_LANGS,
      defaultLang: YEX_DEFAULT_LANG,
      storageKey: LANG_STORAGE_KEY
    })
  )

  select?.addEventListener('change', () => {
    const next = normalizeLang(select.value, YEX_LANGS) ?? YEX_DEFAULT_LANG
    applyLanguage(next)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  })
}

function initLinks(): void {
  document
    .querySelectorAll<HTMLAnchorElement>('[data-github-link]')
    .forEach((link) => {
      link.href = YEX_LINKS.github
    })

  document
    .querySelectorAll<HTMLAnchorElement>('[data-privacy-link]')
    .forEach((link) => {
      link.href = YEX_LINKS.privacy
    })

  const wingetCommand = `winget install ${YEX_LINKS.wingetId}`
  document
    .querySelectorAll<HTMLElement>('.js-winget-command')
    .forEach((element) => {
      element.textContent = wingetCommand
    })
}

function initTheme(): void {
  const toggle = document.getElementById('themeToggle')
  const root = document.documentElement

  const applyTheme = (theme: 'dark' | 'light'): void => {
    const isDark = theme === 'dark'
    root.dataset.theme = isDark ? 'dark' : 'light'
    refreshThemeLabels()
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.setAttribute('content', isDark ? '#0f1115' : '#f6f8fc')
    }
  }

  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark')

  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  })
}

function initHeroPerspective(): void {
  const stage = document.getElementById('heroStage')
  if (!stage) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let rafId = 0

  const update = (): void => {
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

  const schedule = (): void => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(update)
    }
  }

  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
}

function initCounters(): void {
  const row = document.getElementById('metricsRow')
  if (!row) return

  const counters = Array.from(row.querySelectorAll<HTMLElement>('.counter'))
  if (!counters.length) return

  const runCounters = (): void => {
    if (row.dataset.counted === '1') return
    row.dataset.counted = '1'

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      counters.forEach((element) => {
        const target = Number(element.dataset.target || 0)
        const decimals = Number(element.dataset.decimals || 0)
        const suffix = element.dataset.suffix || ''
        element.textContent = formatCounterNumber(target, decimals, suffix)
      })
      return
    }

    const duration = 950
    const startTime = performance.now()

    const tick = (now: number): void => {
      const normalized = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - normalized, 3)

      counters.forEach((element) => {
        const from = Number(element.dataset.from ?? 0)
        const target = Number(element.dataset.target ?? 0)
        const decimals = Number(element.dataset.decimals ?? 0)
        const suffix = element.dataset.suffix || ''
        const value = from + (target - from) * eased
        element.textContent = formatCounterNumber(value, decimals, suffix)
      })

      if (normalized < 1) {
        window.requestAnimationFrame(tick)
      }
    }

    window.requestAnimationFrame(tick)
  }

  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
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

function initComparator(): void {
  const frame = document.getElementById('themeComparator')
  const slider = document.getElementById('compareSlider')
  if (!frame || !slider) return

  let percent = 50
  let dragging = false

  const setPercent = (next: number): void => {
    percent = Math.min(100, Math.max(0, next))
    frame.style.setProperty('--pos', `${percent.toFixed(2)}%`)
    slider.setAttribute('aria-valuenow', String(Math.round(percent)))
  }

  const updateFromClientX = (clientX: number): void => {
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

  const endDrag = (event: PointerEvent): void => {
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
      setPercent(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setPercent(100)
    }
  })

  setPercent(50)
}

function initSteps(): void {
  const shell = document.querySelector<HTMLElement>('[data-steps]')
  if (!shell) return

  const tabs = Array.from(
    shell.querySelectorAll<HTMLButtonElement>('[role="tab"]')
  )
  const panels = Array.from(
    shell.querySelectorAll<HTMLElement>('[role="tabpanel"]')
  )
  if (!tabs.length || !panels.length) return

  const activate = (index: number, focusTab: boolean): void => {
    const next = ((index % tabs.length) + tabs.length) % tabs.length
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === next
      tab.classList.toggle('is-active', active)
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
      if (active && focusTab) tab.focus()
    })
    panels.forEach((panel, panelIndex) => {
      const active = panelIndex === next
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

function initBentoSpotlight(): void {
  const cards = document.querySelectorAll<HTMLElement>('.bento-card')
  if (!cards.length) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    })
  })
}

function initCopyButtons(): void {
  const liveRegion = document.getElementById('copyStatus')

  document
    .querySelectorAll<HTMLButtonElement>('.copy-btn')
    .forEach((button) => {
      let resetTimer = 0
      const stateElement = button.querySelector<HTMLElement>('.copy-state')

      button.addEventListener('click', async () => {
        const command = button.hasAttribute('data-copy-winget')
          ? `winget install ${YEX_LINKS.wingetId}`
          : (button.dataset.copy ?? '')

        const copied = await copyToClipboard(command)
        const feedback = copied ? t('copiedBtn') : t('copyErrBtn')
        if (stateElement) {
          stateElement.textContent = feedback
        } else {
          button.textContent = feedback
        }
        button.classList.toggle('copied', copied)

        if (liveRegion) {
          liveRegion.textContent = copied
            ? t('copySuccessLive')
            : t('copyErrLive')
        }

        window.clearTimeout(resetTimer)
        resetTimer = window.setTimeout(() => {
          if (stateElement) {
            stateElement.textContent = t('copyBtn')
          } else {
            button.textContent = t('copyBtn')
          }
          button.classList.remove('copied')
        }, 1600)
      })
    })
}

function initGalleryLightbox(): void {
  initLightboxTriggers(() => t('closePreview'))
}

function initGalleryCarousel(): void {
  const carousel = document.querySelector<HTMLElement>('[data-carousel]')
  if (carousel) initCarousel(carousel)
}

interface ReleaseAssets {
  assets: Record<string, string>
}

function readReleaseCache(): ReleaseAssets | null {
  try {
    const raw = window.sessionStorage.getItem(RELEASE_CACHE_KEY)
    if (!raw) return null
    const cached = JSON.parse(raw) as {
      timestamp?: unknown
      assets?: unknown
    } | null
    if (
      !cached ||
      typeof cached.timestamp !== 'number' ||
      Date.now() - cached.timestamp > RELEASE_CACHE_TTL_MS
    ) {
      return null
    }
    return {
      assets:
        cached.assets && typeof cached.assets === 'object'
          ? (cached.assets as Record<string, string>)
          : {}
    }
  } catch {
    return null
  }
}

function writeReleaseCache(release: ReleaseAssets): void {
  try {
    window.sessionStorage.setItem(
      RELEASE_CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        assets: release.assets
      })
    )
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function releaseAssetUrl(assets: Record<string, string>, name: string): string {
  const url = assets[name]
  if (
    typeof url === 'string' &&
    url.startsWith(`https://github.com/${YEX_LINKS.githubRepo}/`)
  ) {
    return url
  }
  return YEX_LINKS.releasesLatest
}

function applyRelease(release: ReleaseAssets | null): void {
  const assets = release?.assets ?? {}
  for (const [elementId, assetName] of RELEASE_LINKS) {
    const element = document.getElementById(
      elementId
    ) as HTMLAnchorElement | null
    if (element) {
      element.href = releaseAssetUrl(assets, assetName)
    }
  }
}

async function loadLatestRelease(): Promise<void> {
  const cached = readReleaseCache()
  if (cached) {
    applyRelease(cached)
    return
  }

  try {
    const response = await fetch(YEX_LINKS.apiLatest, {
      headers: { Accept: 'application/vnd.github+json' }
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const data = (await response.json()) as {
      assets?: Array<{ name?: unknown; browser_download_url?: unknown }>
    }
    const assets: Record<string, string> = {}
    if (Array.isArray(data.assets)) {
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

function init(): void {
  initLinks()
  initTheme()
  menuController = initMobileMenu(() => ({
    open: t('menuOpenAria'),
    close: t('menuCloseAria')
  }))
  initLanguage()
  initScrollReveal()
  initHeroPerspective()
  initCounters()
  initComparator()
  initSteps()
  initBentoSpotlight()
  initCopyButtons()
  initGalleryCarousel()
  initGalleryLightbox()
  initFooterYear()

  applyRelease(null)
  void loadLatestRelease()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
