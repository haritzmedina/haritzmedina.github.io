// Configuración centralizada de enlaces y descargas de yex.
const GITHUB_REPO = 'haritzmedina/yex'
const WINGET_ID = 'hmsoft.yex'
const STORE_URL = ''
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
  ['downloadPortable', 'yex-portable.zip'],
  ['installPortableLink', 'yex-portable.zip'],
  ['checksumsLink', 'SHA256SUMS.txt']
]

const SHOWCASE_CAPTIONS = {
  dark: 'Modo oscuro: pestañas conectadas, vista dividida y navegación instantánea.',
  light: 'Modo claro: la misma interfaz nativa con alto contraste y tipografía legible.',
  settings: 'Ajustes y propiedades de yex: tema, idioma e integraciones de Windows.'
}

function initGithubLinks() {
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
      themeColor.content = isDark ? '#080b11' : '#f5f8fc'
    }
  }

  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark')

  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignorar si el almacenamiento local no está disponible.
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

function initShowcase() {
  const tabs = Array.from(document.querySelectorAll('.shot-tab'))
  const slides = Array.from(document.querySelectorAll('.showcase-slide'))
  const caption = document.getElementById('showcaseCaption')

  function selectShot(key) {
    tabs.forEach((tab) => {
      const active = tab.dataset.shot === key
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
    })
    slides.forEach((slide) => {
      const active = slide.dataset.shot === key
      slide.hidden = !active
      slide.classList.toggle('active', active)
    })
    if (caption && SHOWCASE_CAPTIONS[key]) {
      caption.textContent = SHOWCASE_CAPTIONS[key]
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectShot(tab.dataset.shot))
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      event.preventDefault()
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const next = tabs[(index + delta + tabs.length) % tabs.length]
      next.focus()
      selectShot(next.dataset.shot)
    })
  })
}

function initInstallTabs() {
  const tabs = Array.from(document.querySelectorAll('.install-tab'))
  const panels = Array.from(document.querySelectorAll('.install-panel'))

  function selectInstall(key) {
    tabs.forEach((tab) => {
      const active = tab.dataset.install === key
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
    })
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== key
    })
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectInstall(tab.dataset.install))
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      event.preventDefault()
      const delta = event.key === 'ArrowRight' ? 1 : -1
      const next = tabs[(index + delta + tabs.length) % tabs.length]
      next.focus()
      selectInstall(next.dataset.install)
    })
  })
}

function applyStoreState() {
  const container = document.getElementById('storeAction')
  if (!container) return

  container.replaceChildren()
  const url = STORE_URL.trim()

  if (url) {
    const link = document.createElement('a')
    link.className = 'btn btn-primary'
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = 'Ver en Microsoft Store'
    container.appendChild(link)
    return
  }

  const wrap = document.createElement('div')
  wrap.className = 'store-pending'

  const pill = document.createElement('span')
  pill.className = 'status-pill'
  const dot = document.createElement('span')
  dot.className = 'status-dot amber'
  dot.setAttribute('aria-hidden', 'true')
  const status = document.createElement('span')
  status.textContent = 'En certificación / Próximamente'
  pill.append(dot, status)

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'btn btn-disabled'
  button.disabled = true
  button.textContent = 'Microsoft Store — Próximamente'

  wrap.append(pill, button)
  container.appendChild(wrap)
}

function initCopyButtons() {
  const liveRegion = document.getElementById('copyStatus')

  document.querySelectorAll('.copy-btn').forEach((button) => {
    let resetTimer = null
    const initialLabel = button.textContent

    button.addEventListener('click', async () => {
      const command = button.hasAttribute('data-copy-winget')
        ? `winget install ${WINGET_ID}`
        : (button.dataset.copy ?? '')

      const copied = await copyToClipboard(command)
      button.textContent = copied ? 'Copiado ✓' : 'Error'
      button.classList.toggle('copied', copied)
      if (liveRegion) {
        liveRegion.textContent = copied
          ? 'Comando copiado al portapapeles.'
          : 'No se pudo copiar el comando.'
      }

      window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => {
        button.textContent = initialLabel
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
    // sessionStorage puede no estar disponible; se ignora sin afectar a la página.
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
    // Fallback transparente: enlaces a la página de última release, sin errores visibles.
    applyRelease(null)
  }
}

function init() {
  initGithubLinks()
  initTheme()
  initMobileMenu()
  initShowcase()
  initInstallTabs()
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
