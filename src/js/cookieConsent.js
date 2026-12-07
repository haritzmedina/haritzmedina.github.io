/**
 * Lightweight GDPR-compliant Cookie Consent
 * Blocks Google Tag Manager until the user explicitly accepts analytics cookies.
 */

const STORAGE_KEY = 'hm_cookie_consent'
const GTM_ID = 'GTM-WCM3RKD'

const MESSAGES = {
  en_GB: {
    text: 'This site uses a strictly necessary cookie for language preference and optional analytics cookies (Google Tag Manager).',
    policy: 'Cookies policy',
    accept: 'Accept',
    reject: 'Reject'
  },
  es_ES: {
    text: 'Este sitio usa una cookie técnica para recordar el idioma y cookies opcionales de analítica (Google Tag Manager).',
    policy: 'Política de cookies',
    accept: 'Aceptar',
    reject: 'Rechazar'
  },
  eu_ES: {
    text: 'Gune honek hizkuntza gordetzeko beharrezko cookie bat eta aukerako analitika cookieak (Google Tag Manager) erabiltzen ditu.',
    policy: 'Cookie politika',
    accept: 'Onartu',
    reject: 'Baztertu'
  }
}

let gtmLoaded = false
let bannerEl = null

function loadGTM() {
  if (gtmLoaded) return
  gtmLoaded = true
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)
}

function getSavedConsent() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function saveConsent(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function renderBannerText(el, lang) {
  const copy = MESSAGES[lang] || MESSAGES.en_GB
  const textNode = el.querySelector('.cookie-banner__text')
  const linkNode = el.querySelector('.cookie-banner__link')
  const acceptBtn = el.querySelector('.cookie-banner__accept')
  const rejectBtn = el.querySelector('.cookie-banner__reject')

  if (textNode) textNode.textContent = copy.text
  if (linkNode) linkNode.textContent = copy.policy
  if (acceptBtn) acceptBtn.textContent = copy.accept
  if (rejectBtn) rejectBtn.textContent = copy.reject
}

export function initCookieConsent({ lang = 'en_GB', onOpenCookies } = {}) {
  const saved = getSavedConsent()
  if (saved === 'accepted') {
    loadGTM()
    return
  }
  if (saved === 'rejected') {
    return
  }

  if (bannerEl) return

  bannerEl = document.createElement('aside')
  bannerEl.className = 'cookie-banner'
  bannerEl.setAttribute('role', 'dialog')
  bannerEl.setAttribute('aria-live', 'polite')
  bannerEl.setAttribute('aria-label', 'Cookie consent')

  bannerEl.innerHTML = `
    <div class="cookie-banner__content">
      <p class="cookie-banner__message">
        <span class="cookie-banner__text"></span>
        <a href="#cookies" class="cookie-banner__link"></a>
      </p>
      <div class="cookie-banner__actions">
        <button type="button" class="cookie-banner__btn cookie-banner__reject"></button>
        <button type="button" class="cookie-banner__btn cookie-banner__accept"></button>
      </div>
    </div>
  `

  renderBannerText(bannerEl, lang)

  bannerEl
    .querySelector('.cookie-banner__link')
    .addEventListener('click', (event) => {
      event.preventDefault()
      if (typeof onOpenCookies === 'function') {
        onOpenCookies()
      } else {
        window.location.hash = '#cookies'
      }
    })

  bannerEl
    .querySelector('.cookie-banner__accept')
    .addEventListener('click', () => {
      saveConsent('accepted')
      loadGTM()
      bannerEl.remove()
      bannerEl = null
    })

  bannerEl
    .querySelector('.cookie-banner__reject')
    .addEventListener('click', () => {
      saveConsent('rejected')
      bannerEl.remove()
      bannerEl = null
    })

  document.body.appendChild(bannerEl)
}

export function updateCookieConsentLang(lang) {
  if (bannerEl) {
    renderBannerText(bannerEl, lang)
  }
}
