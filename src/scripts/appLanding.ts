import { initBackgroundPreloading } from './assetPreloader'
import { initWebMcp } from './webMcp'

export interface MobileMenuController {
  refreshLabels: () => void
}

export interface LightboxController {
  open: (src: string, alt: string) => void
  close: () => void
}

export interface CarouselController {
  goTo: (index: number) => void
  next: () => void
  prev: () => void
  refresh: () => void
  getIndex: () => number
  getCount: () => number
}

export function normalizeLang<L extends string>(
  raw: string | null | undefined,
  supported: readonly L[]
): L | null {
  if (!raw || typeof raw !== 'string') return null
  const code = raw.trim().toLowerCase().split(/[-_]/)[0]
  return (supported as readonly string[]).includes(code) ? (code as L) : null
}

export function detectInitialLang<L extends string>({
  supported,
  defaultLang,
  storageKey
}: {
  supported: readonly L[]
  defaultLang: L
  storageKey: string
}): L {
  try {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = normalizeLang(params.get('lang'), supported)
    if (fromUrl) return fromUrl
  } catch {
    // Ignore malformed URLs
  }

  try {
    const saved = normalizeLang(
      window.localStorage.getItem(storageKey),
      supported
    )
    if (saved) return saved
  } catch {
    // Ignore storage errors in restricted contexts
  }

  const browserLangs =
    Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language]
  for (const candidate of browserLangs) {
    const matched = normalizeLang(candidate, supported)
    if (matched) return matched
  }

  return defaultLang
}

export function getTranslationValue(
  tree: unknown,
  path: string
): string | undefined {
  let current: unknown = tree
  for (const part of path.split('.')) {
    if (current === null || current === undefined) return undefined
    if (Array.isArray(current)) {
      const index = Number(part)
      if (!Number.isInteger(index)) return undefined
      current = current[index]
    } else if (typeof current === 'object') {
      current = (current as Record<string, unknown>)[part]
    } else {
      return undefined
    }
  }
  return typeof current === 'string' ? current : undefined
}

export function translate(tree: unknown, key: string, fallback = ''): string {
  return getTranslationValue(tree, key) ?? fallback
}

export function applyTranslations(
  tree: unknown,
  root: ParentNode = document
): void {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n
    if (!key) return
    const value = getTranslationValue(tree, key)
    if (value !== undefined) element.textContent = value
  })

  root.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((element) => {
    const key = element.dataset.i18nHtml
    if (!key) return
    const value = getTranslationValue(tree, key)
    if (value !== undefined) element.innerHTML = value
  })

  root.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((element) => {
    const key = element.dataset.i18nAria
    if (!key) return
    const value = getTranslationValue(tree, key)
    if (value !== undefined) element.setAttribute('aria-label', value)
  })

  root.querySelectorAll<HTMLElement>('[data-i18n-alt]').forEach((element) => {
    const key = element.dataset.i18nAlt
    if (!key) return
    const value = getTranslationValue(tree, key)
    if (value !== undefined) element.setAttribute('alt', value)
  })

  root.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((element) => {
    const key = element.dataset.i18nTitle
    if (!key) return
    const value = getTranslationValue(tree, key)
    if (value !== undefined) element.setAttribute('title', value)
  })
}

export function updateMetaContent(
  root: ParentNode,
  tree: unknown,
  bindings: ReadonlyArray<readonly [selector: string, key: string]>
): void {
  for (const [selector, key] of bindings) {
    const element = root.querySelector(selector)
    const value = getTranslationValue(tree, key)
    if (element && value !== undefined) element.setAttribute('content', value)
  }
}

export function initMobileMenu(
  getLabels: () => { open: string; close: string }
): MobileMenuController {
  const toggle = document.querySelector<HTMLButtonElement>('.app-menu-toggle')
  const nav = document.getElementById('primary-nav')
  if (!toggle || !nav) {
    return { refreshLabels: () => undefined }
  }

  const refreshLabels = (): void => {
    const open = nav.classList.contains('is-open')
    const labels = getLabels()
    toggle.setAttribute('aria-label', open ? labels.close : labels.open)
  }

  const setOpen = (open: boolean): void => {
    nav.classList.toggle('is-open', open)
    toggle.setAttribute('aria-expanded', String(open))
    refreshLabels()
  }

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('is-open'))
  })

  nav.addEventListener('click', (event) => {
    const target = event.target
    if (target instanceof Element && target.closest('a')) {
      setOpen(false)
    }
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false)
      toggle.focus()
    }
  })

  refreshLabels()
  return { refreshLabels }
}

export function initScrollReveal(): void {
  initWebMcp()
  initBackgroundPreloading()
  const items = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal]')
  )
  if (!items.length) return

  items.forEach((element) => {
    const delay = Number(element.dataset.delay || 0)
    if (delay > 0) {
      element.style.setProperty('--reveal-delay', `${delay}ms`)
    }
  })

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((element) => element.classList.add('is-visible'))
    return
  }

  let observer: IntersectionObserver | null = null
  const reveal = (element: HTMLElement): void => {
    element.classList.add('is-visible')
    observer?.unobserve(element)
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (
          entry.isIntersecting ||
          entry.boundingClientRect.top < window.innerHeight
        ) {
          reveal(entry.target as HTMLElement)
        }
      }
    },
    { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
  )

  items.forEach((element) => {
    const rect = element.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96) {
      element.classList.add('is-visible')
    } else {
      observer?.observe(element)
    }
  })

  let scrollCheckRaf = 0
  const revealAboveFold = (): void => {
    scrollCheckRaf = 0
    const cutoff = window.innerHeight + 20
    for (const element of items) {
      if (!element.classList.contains('is-visible')) {
        const rect = element.getBoundingClientRect()
        if (rect.top <= cutoff) {
          reveal(element)
        }
      }
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollCheckRaf) {
        scrollCheckRaf = window.requestAnimationFrame(revealAboveFold)
      }
    },
    { passive: true }
  )
}

export function initFooterYear(): void {
  const year = document.getElementById('year')
  if (year) year.textContent = String(new Date().getFullYear())
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall back to the legacy copy method below
  }

  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()

  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

export function initLightbox(getCloseLabel: () => string): LightboxController {
  const lightbox = document.getElementById('lightbox')
  const lightboxImg = document.getElementById(
    'lightbox-img'
  ) as HTMLImageElement | null
  const lightboxClose = document.getElementById('lightbox-close')

  if (!lightbox || !lightboxImg || !lightboxClose) {
    return {
      open: () => undefined,
      close: () => undefined
    }
  }

  let lastFocus: HTMLElement | null = null

  const close = (): void => {
    if (!lightbox.classList.contains('open')) return
    lightbox.classList.remove('open')
    lightbox.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = ''
    lastFocus?.focus()
  }

  const open = (src: string, alt: string): void => {
    lastFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    lightboxImg.src = src
    lightboxImg.alt = alt
    lightboxClose.setAttribute('aria-label', getCloseLabel())
    lightbox.classList.add('open')
    lightbox.setAttribute('aria-hidden', 'false')
    document.body.style.overflow = 'hidden'
    lightboxClose.focus()
  }

  lightboxClose.addEventListener('click', close)
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close()
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close()
  })

  return { open, close }
}

export function initLightboxTriggers(
  getCloseLabel: () => string
): LightboxController {
  const lightbox = initLightbox(getCloseLabel)
  document
    .querySelectorAll<HTMLElement>('[data-lightbox-src]')
    .forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.dataset.lightboxSrc ?? ''
        if (!src) return
        const image = trigger.querySelector('img')
        const alt = image?.alt || trigger.getAttribute('aria-label') || ''
        lightbox.open(src, alt)
      })
    })
  return lightbox
}

export function initCarousel(root: HTMLElement): CarouselController | null {
  const slides = Array.from(
    root.querySelectorAll<HTMLElement>('[data-carousel-slide]')
  )
  if (!slides.length) return null

  const dots = Array.from(
    root.querySelectorAll<HTMLElement>('[data-carousel-dot]')
  )
  const prevButton = root.querySelector<HTMLButtonElement>(
    '[data-carousel-prev]'
  )
  const nextButton = root.querySelector<HTMLButtonElement>(
    '[data-carousel-next]'
  )
  const counter = root.querySelector<HTMLElement>('[data-carousel-counter]')
  const swipeArea = root.querySelector<HTMLElement>('.carousel-stage') ?? root
  let currentIndex = 0

  const visibleSlides = (): HTMLElement[] =>
    slides.filter((slide) => !slide.hidden)
  const visibleDots = (): HTMLElement[] => dots.filter((dot) => !dot.hidden)

  const render = (): void => {
    const visible = visibleSlides()
    const count = visible.length
    if (!count) return
    currentIndex = ((currentIndex % count) + count) % count
    const activeSlide = visible[currentIndex]

    slides.forEach((slide) => {
      const active = slide === activeSlide
      slide.classList.toggle('is-active', active)
      slide.classList.toggle('active', active)
      slide.setAttribute('aria-hidden', String(!active))
    })

    const activeDots = visibleDots()
    dots.forEach((dot) => {
      const active = activeDots[currentIndex] === dot
      dot.classList.toggle('is-active', active)
      dot.classList.toggle('active', active)
      dot.setAttribute('aria-current', active ? 'true' : 'false')
    })

    if (counter) counter.textContent = `${currentIndex + 1} / ${count}`
    root.dataset.carouselIndex = String(currentIndex)
    root.dataset.carouselCount = String(count)
  }

  const goTo = (index: number): void => {
    const count = visibleSlides().length
    if (!count) return
    currentIndex = ((index % count) + count) % count
    render()
  }

  const next = (): void => goTo(currentIndex + 1)
  const prev = (): void => goTo(currentIndex - 1)
  const refresh = (): void => render()

  prevButton?.addEventListener('click', prev)
  nextButton?.addEventListener('click', next)

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = visibleDots().indexOf(dot)
      if (index >= 0) goTo(index)
    })
  })

  let touchStartX = 0
  let touchStartY = 0
  let pointerStartX = 0
  let pointerStartY = 0
  let pointerTracking = false
  let swiped = false

  const markSwiped = (): void => {
    swiped = true
    window.setTimeout(() => {
      swiped = false
    }, 80)
  }

  swipeArea.addEventListener(
    'touchstart',
    (event) => {
      const touch = event.changedTouches[0]
      if (!touch) return
      touchStartX = touch.clientX
      touchStartY = touch.clientY
      swiped = false
    },
    { passive: true }
  )

  swipeArea.addEventListener(
    'touchend',
    (event) => {
      const touch = event.changedTouches[0]
      if (!touch) return
      const dx = touch.clientX - touchStartX
      const dy = touch.clientY - touchStartY
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        markSwiped()
        if (dx < 0) next()
        else prev()
      }
    },
    { passive: true }
  )

  swipeArea.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') return
    pointerTracking = true
    pointerStartX = event.clientX
    pointerStartY = event.clientY
  })

  swipeArea.addEventListener('pointerup', (event) => {
    if (!pointerTracking || event.pointerType === 'touch') return
    pointerTracking = false
    const dx = event.clientX - pointerStartX
    const dy = event.clientY - pointerStartY
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      markSwiped()
      if (dx < 0) next()
      else prev()
    }
  })

  swipeArea.addEventListener('pointercancel', () => {
    pointerTracking = false
  })

  swipeArea.addEventListener(
    'click',
    (event) => {
      if (!swiped) return
      event.preventDefault()
      event.stopPropagation()
      swiped = false
    },
    true
  )

  document.addEventListener('keydown', (event) => {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const target = event.target
    if (
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return
    }
    const lightbox = document.getElementById('lightbox')
    if (lightbox?.classList.contains('open')) return
    event.preventDefault()
    if (event.key === 'ArrowRight') next()
    else prev()
  })

  render()

  return {
    goTo,
    next,
    prev,
    refresh,
    getIndex: () => currentIndex,
    getCount: () => visibleSlides().length
  }
}
