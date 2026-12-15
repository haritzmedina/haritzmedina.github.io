// Configuración centralizada de enlaces y descargas de yex.
const GITHUB_REPO = 'haritzmedina/yex'
const WINGET_ID = 'hmsoft.yex'
const STORE_URL =
  'https://apps.microsoft.com/detail/9p3xm8bprh5q?hl=en-US&gl=ES'
const PRIVACY_URL =
  'https://github.com/haritzmedina/yex/blob/main/PRIVACY.md'

const RELEASES_LATEST_URL = `https://github.com/${GITHUB_REPO}/releases/latest`
const API_LATEST_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`
const RELEASE_CACHE_KEY = 'yex_latest_release_v1'
const RELEASE_CACHE_TTL_MS = 30 * 60 * 1000
const THEME_STORAGE_KEY = 'yex-theme'

const RELEASE_LINKS = [
  ['downloadExe', 'yex-setup.exe'],
  ['installExeLink', 'yex-setup.exe'],
  ['installPortableLink', 'yex-portable.zip'],
  ['checksumsLink', 'SHA256SUMS.txt']
]

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function initLinks() {
  document.querySelectorAll('[data-github-link]').forEach((link) => {
    link.href = `https://github.com/${GITHUB_REPO}`
  })

  document.querySelectorAll('[data-privacy-link]').forEach((link) => {
    link.href = PRIVACY_URL
  })

  const wingetCommand = `winget install ${WINGET_ID}`
  document.querySelectorAll('.js-winget-command').forEach((el) => {
    el.textContent = wingetCommand
  })
}

function initTheme() {
  const toggle = document.getElementById('themeToggle')
  const label = toggle?.querySelector('.theme-label')
  const root = document.documentElement

  function applyTheme(theme) {
    const isDark = theme === 'dark'
    root.dataset.theme = isDark ? 'dark' : 'light'
    if (toggle) {
      const action = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
      toggle.setAttribute('aria-label', action)
      toggle.title = action
    }
    if (label) {
      label.textContent = isDark ? 'Claro' : 'Oscuro'
    }
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.content = isDark ? '#05070c' : '#f6f8fc'
    }
  }

  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark')

  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignorar si localStorage no está disponible.
    }
  })
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle')
  const nav = document.getElementById('primary-nav')
  if (!toggle || !nav) return

  function setOpen(open) {
    nav.classList.toggle('is-open', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú')
  }

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('is-open'))
  })

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setOpen(false)
    }
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false)
      toggle.focus()
    }
  })
}

function initScrollReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'))
  if (!items.length) return

  items.forEach((el) => {
    const delay = Number(el.dataset.delay || 0)
    if (delay > 0) {
      el.style.setProperty('--reveal-delay', `${delay}ms`)
    }
  })

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'))
    return
  }

  const reveal = (el) => {
    el.classList.add('is-visible')
    observer.unobserve(el)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          reveal(entry.target)
        }
      }
    },
    { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
  )

  items.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible')
    } else {
      observer.observe(el)
    }
  })

  // Fail-safe en scrolls rápidos hasta el final de la página.
  let scrollCheckRaf = 0
  const revealAboveFold = () => {
    scrollCheckRaf = 0
    const cutoff = window.innerHeight + 20
    for (const el of items) {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= cutoff) {
          reveal(el)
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

function initHeroPerspective() {
  const stage = document.getElementById('heroStage')
  if (!stage || prefersReducedMotion()) return

  let rafId = 0

  const update = () => {
    rafId = 0
    const rect = stage.getBoundingClientRect()
    const vh = window.innerHeight || 800
    // Progreso de 0 (parte superior del stage cerca del centro-bajo) a 1 (alineado al leer).
    const start = vh * 0.82
    const end = vh * 0.24
    const raw = (start - rect.top) / Math.max(1, start - end)
    const progress = Math.min(1, Math.max(0, raw))
    const rx = (1 - progress) * 6
    const scale = 0.96 + progress * 0.04

    stage.style.setProperty('--hero-rx', `${rx.toFixed(2)}deg`)
    stage.style.setProperty('--hero-scale', scale.toFixed(4))
  }

  const schedule = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(update)
    }
  }

  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
}

function initCounters() {
  const row = document.getElementById('metricsRow')
  if (!row) return

  const counters = Array.from(row.querySelectorAll('.counter'))
  if (!counters.length) return

  const formatNumber = (val, decimals, suffix) => {
    const fixed = decimals > 0 ? val.toFixed(decimals).replace('.', ',') : String(Math.round(val))
    return `${fixed}${suffix}`
  }

  const runCounters = () => {
    if (row.dataset.counted === '1') return
    row.dataset.counted = '1'

    if (prefersReducedMotion()) {
      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0)
        const decimals = Number(el.dataset.decimals || 0)
        const suffix = el.dataset.suffix || ''
        el.textContent = formatNumber(target, decimals, suffix)
      })
      return
    }

    const duration = 950
    const startTime = performance.now()

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3)

      counters.forEach((el) => {
        const from = Number(el.dataset.from ?? 0)
        const target = Number(el.dataset.target ?? 0)
        const decimals = Number(el.dataset.decimals ?? 0)
        const suffix = el.dataset.suffix || ''
        const value = from + (target - from) * eased
        el.textContent = formatNumber(value, decimals, suffix)
      })

      if (t < 1) {
        window.requestAnimationFrame(tick)
      }
    }

    window.requestAnimationFrame(tick)
  }

  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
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

function initComparator() {
  const frame = document.getElementById('themeComparator')
  const slider = document.getElementById('compareSlider')
  if (!frame || !slider) return

  let percent = 50
  let dragging = false

  const setPercent = (next) => {
    percent = Math.min(95, Math.max(5, next))
    frame.style.setProperty('--pos', `${percent.toFixed(2)}%`)
    slider.setAttribute('aria-valuenow', String(Math.round(percent)))
  }

  const updateFromClientX = (clientX) => {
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

  const endDrag = (event) => {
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
      setPercent(5)
    } else if (event.key === 'End') {
      event.preventDefault()
      setPercent(95)
    }
  })

  setPercent(50)
}

function initBentoSpotlight() {
  const cards = document.querySelectorAll('.bento-card')
  if (!cards.length || prefersReducedMotion()) return

  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    })
  })
}

function createStoreIcon() {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '1.8')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.setAttribute('aria-hidden', 'true')

  const bag = document.createElementNS(ns, 'path')
  bag.setAttribute('d', 'M5 8h14l-1 12H6L5 8z')
  const handle = document.createElementNS(ns, 'path')
  handle.setAttribute('d', 'M9 8V6a3 3 0 0 1 6 0v2')

  const sq1 = document.createElementNS(ns, 'rect')
  sq1.setAttribute('x', '9.2')
  sq1.setAttribute('y', '11.4')
  sq1.setAttribute('width', '2.3')
  sq1.setAttribute('height', '2.3')
  sq1.setAttribute('fill', 'currentColor')
  sq1.setAttribute('stroke', 'none')

  const sq2 = document.createElementNS(ns, 'rect')
  sq2.setAttribute('x', '12.5')
  sq2.setAttribute('y', '11.4')
  sq2.setAttribute('width', '2.3')
  sq2.setAttribute('height', '2.3')
  sq2.setAttribute('fill', 'currentColor')
  sq2.setAttribute('stroke', 'none')

  const sq3 = document.createElementNS(ns, 'rect')
  sq3.setAttribute('x', '9.2')
  sq3.setAttribute('y', '14.7')
  sq3.setAttribute('width', '2.3')
  sq3.setAttribute('height', '2.3')
  sq3.setAttribute('fill', 'currentColor')
  sq3.setAttribute('stroke', 'none')

  const sq4 = document.createElementNS(ns, 'rect')
  sq4.setAttribute('x', '12.5')
  sq4.setAttribute('y', '14.7')
  sq4.setAttribute('width', '2.3')
  sq4.setAttribute('height', '2.3')
  sq4.setAttribute('fill', 'currentColor')
  sq4.setAttribute('stroke', 'none')

  svg.append(bag, handle, sq1, sq2, sq3, sq4)
  return svg
}

function applyStoreState() {
  const url = STORE_URL.trim()

  const heroSlot = document.getElementById('heroStoreAction')
  if (heroSlot) {
    heroSlot.replaceChildren()
    if (url) {
      const link = document.createElement('a')
      link.className = 'btn btn-ghost btn-lg'
      link.href = url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.append(createStoreIcon(), document.createTextNode('Microsoft Store'))
      heroSlot.appendChild(link)
    } else {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'btn btn-ghost btn-lg btn-store-pending'
      btn.disabled = true
      btn.title = 'Disponible próximamente en Microsoft Store'
      const note = document.createElement('span')
      note.className = 'btn-pill-note'
      note.textContent = 'Pronto'
      btn.append(createStoreIcon(), document.createTextNode('Microsoft Store'), note)
      heroSlot.appendChild(btn)
    }
  }

  const container = document.getElementById('storeAction')
  if (!container) return

  container.replaceChildren()

  if (url) {
    const link = document.createElement('a')
    link.className = 'quick-link'
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = 'Microsoft Store'
    container.appendChild(link)
    return
  }

  const label = document.createElement('span')
  label.className = 'store-muted'
  label.textContent = 'Microsoft Store (próximamente)'
  container.appendChild(label)
}

function initCopyButtons() {
  const liveRegion = document.getElementById('copyStatus')

  document.querySelectorAll('.copy-btn').forEach((button) => {
    let resetTimer = null
    const stateEl = button.querySelector('.copy-state')
    const initialLabel = stateEl ? stateEl.textContent : button.textContent

    button.addEventListener('click', async () => {
      const command = button.hasAttribute('data-copy-winget')
        ? `winget install ${WINGET_ID}`
        : (button.dataset.copy ?? '')

      const copied = await copyToClipboard(command)
      const feedback = copied ? 'Copiado ✓' : 'Error'
      if (stateEl) {
        stateEl.textContent = feedback
      } else {
        button.textContent = feedback
      }
      button.classList.toggle('copied', copied)

      if (liveRegion) {
        liveRegion.textContent = copied
          ? 'Comando copiado al portapapeles.'
          : 'No se pudo copiar el comando.'
      }

      window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => {
        if (stateEl) {
          stateEl.textContent = initialLabel
        } else {
          button.textContent = initialLabel
        }
        button.classList.remove('copied')
      }, 1600)
    })
  })
}

async function copyToClipboard(text) {
  if (!text) return false
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Intentar el método clásico como fallback.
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

function readReleaseCache() {
  try {
    const raw = sessionStorage.getItem(RELEASE_CACHE_KEY)
    if (!raw) return null
    const cached = JSON.parse(raw)
    if (
      !cached ||
      typeof cached.timestamp !== 'number' ||
      Date.now() - cached.timestamp > RELEASE_CACHE_TTL_MS
    ) {
      return null
    }
    return {
      version: typeof cached.version === 'string' ? cached.version : '',
      assets: cached.assets && typeof cached.assets === 'object' ? cached.assets : {}
    }
  } catch {
    return null
  }
}

function writeReleaseCache(release) {
  try {
    sessionStorage.setItem(
      RELEASE_CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        version: release.version,
        assets: release.assets
      })
    )
  } catch {
    // Ignorar si sessionStorage no está disponible.
  }
}

function releaseAssetUrl(assets, name) {
  const url = assets && assets[name]
  if (
    typeof url === 'string' &&
    url.startsWith(`https://github.com/${GITHUB_REPO}/`)
  ) {
    return url
  }
  return RELEASES_LATEST_URL
}

function applyRelease(release) {
  const versionEl = document.getElementById('versionBadge')
  if (versionEl && release?.version) {
    const version = release.version.trim()
    versionEl.textContent = /^v/i.test(version) ? version : `v${version}`
  }

  const assets = release?.assets ?? {}
  for (const [elementId, assetName] of RELEASE_LINKS) {
    const el = document.getElementById(elementId)
    if (el) {
      el.href = releaseAssetUrl(assets, assetName)
    }
  }
}

async function loadLatestRelease() {
  const cached = readReleaseCache()
  if (cached) {
    applyRelease(cached)
    return
  }

  try {
    const response = await fetch(API_LATEST_URL, {
      headers: { Accept: 'application/vnd.github+json' }
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const data = await response.json()
    const assets = {}
    if (Array.isArray(data?.assets)) {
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

    const release = {
      version: typeof data?.tag_name === 'string' ? data.tag_name : '',
      assets
    }
    writeReleaseCache(release)
    applyRelease(release)
  } catch {
    applyRelease(null)
  }
}

function init() {
  initLinks()
  initTheme()
  initMobileMenu()
  initScrollReveal()
  initHeroPerspective()
  initCounters()
  initComparator()
  initBentoSpotlight()
  applyStoreState()
  initCopyButtons()

  const year = document.getElementById('year')
  if (year) year.textContent = String(new Date().getFullYear())

  applyRelease(null)
  loadLatestRelease()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
