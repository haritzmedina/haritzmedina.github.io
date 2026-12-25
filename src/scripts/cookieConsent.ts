import { getLocalizedPath, getTranslations, type Locale } from '../data/i18n'
import { GTM_ID } from '../data/site'

const STORAGE_KEY = 'hm_cookie_consent'

function loadGTM(): void {
  if (document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) {
    return
  }
  const gtmWindow = window as Window & { dataLayer?: unknown[] }
  gtmWindow.dataLayer = gtmWindow.dataLayer || []
  gtmWindow.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js'
  })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)
}

function getSavedConsent(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function saveConsent(value: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function removeExistingBanner(): void {
  document
    .querySelectorAll('.cookie-banner')
    .forEach((banner) => banner.remove())
}

export function initCookieConsent({
  locale = 'en'
}: { locale?: Locale } = {}): void {
  const saved = getSavedConsent()
  if (saved === 'accepted') {
    removeExistingBanner()
    loadGTM()
    return
  }
  if (saved === 'rejected') {
    removeExistingBanner()
    return
  }

  if (document.querySelector('.cookie-banner')) {
    return
  }

  const copy = getTranslations(locale).cookieBanner
  const cookiesHref = getLocalizedPath(locale, 'cookies')

  const banner = document.createElement('div')
  banner.className = 'cookie-banner'
  banner.setAttribute('role', 'dialog')
  banner.setAttribute('aria-live', 'polite')
  banner.setAttribute('aria-label', copy.ariaLabel)

  banner.innerHTML = `
    <div class="cookie-banner__content">
      <p class="cookie-banner__message">
        <span class="cookie-banner__text"></span>
        <a href="${cookiesHref}" class="cookie-banner__link"></a>
      </p>
      <div class="cookie-banner__actions">
        <button type="button" class="cookie-banner__btn cookie-banner__reject"></button>
        <button type="button" class="cookie-banner__btn cookie-banner__accept"></button>
      </div>
    </div>
  `

  const textNode = banner.querySelector('.cookie-banner__text')
  const linkNode = banner.querySelector('.cookie-banner__link')
  const acceptBtn = banner.querySelector('.cookie-banner__accept')
  const rejectBtn = banner.querySelector('.cookie-banner__reject')

  if (textNode) textNode.textContent = copy.text
  if (linkNode) linkNode.textContent = copy.policy
  if (acceptBtn) acceptBtn.textContent = copy.accept
  if (rejectBtn) rejectBtn.textContent = copy.reject

  acceptBtn?.addEventListener('click', () => {
    saveConsent('accepted')
    loadGTM()
    banner.remove()
  })

  rejectBtn?.addEventListener('click', () => {
    saveConsent('rejected')
    banner.remove()
  })

  document.body.appendChild(banner)
}
