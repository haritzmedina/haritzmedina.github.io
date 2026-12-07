/**
 * Controller - Main application controller
 * Handles navigation, i18n and view management with active state & transitions
 */

import { Model } from './Model.js'
import { View } from './View.js'
import { initCookieConsent, updateCookieConsentLang } from './cookieConsent.js'

export class Controller {
  constructor() {
    this.model = null
    this.view = null
  }

  initialize() {
    this.view = new View()
    this.model = new Model({ view: this.view })

    this.setupEventListeners()

    const lang = this.model.getEffectiveLanguage()
    this.view.applyTranslations(lang)

    const selectedPage = this.getSelectedPageFromHash()
    this.setPageById(selectedPage)
    this.view.setActiveNav(selectedPage)

    initCookieConsent({
      lang,
      onOpenCookies: () => this.setPageById('cookies')
    })
  }

  setupEventListeners() {
    // Navigation bar items
    document.querySelectorAll('a.barItem').forEach((elem) => {
      elem.addEventListener('click', (event) => {
        event.preventDefault()
        const id = event.currentTarget.id || event.target.id
        this.setPageById(id)
      })
    })

    // Language selector (updates dynamically without full page reload)
    document.querySelectorAll('a.langItem').forEach((elem) => {
      elem.addEventListener('click', (event) => {
        event.preventDefault()
        const lang = event.currentTarget.id || event.target.id
        if (this.model.languages[lang]) {
          this.model.setUserLanguage(lang)
          this.view.applyTranslations(lang)
          updateCookieConsentLang(lang)
          const currentPage = this.getSelectedPageFromHash()
          this.setPageById(currentPage)
        }
      })
    })

    // Handle browser back/forward buttons
    window.addEventListener('hashchange', () => {
      const selectedPage = this.getSelectedPageFromHash()
      if (this.model.pages[selectedPage]) {
        const pageURI = this.model.getPageURI(selectedPage)
        this.model.setPage(pageURI)
        this.view.setActiveNav(selectedPage)
        document.title = this.getTitleForPage(selectedPage)
      }
    })

    // Keyboard navigation: left/right between sections
    window.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const tag = document.activeElement?.tagName
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        document.activeElement?.isContentEditable ||
        document.querySelector('.dropdown-menu.show')
      ) {
        return
      }
      const order = ['home', 'aboutme', 'projects', 'contributions']
      const current = this.getSelectedPageFromHash()
      const idx = order.indexOf(current)
      if (e.key === 'ArrowRight' && idx !== -1 && idx < order.length - 1) {
        e.preventDefault()
        this.setPageById(order[idx + 1])
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault()
        this.setPageById(order[idx - 1])
      }
    })
  }

  getSelectedPageFromHash() {
    const hash = window.location.hash.substring(1)
    return hash && this.model.pages[hash] ? hash : 'home'
  }

  async setPageById(id) {
    if (!this.model.pages[id]) {
      console.error(`Page "${id}" not found`)
      this.redirectToHome()
      return
    }

    const pageURI = this.model.getPageURI(id)
    this.view.setActiveNav(id)
    try {
      await this.model.setPage(pageURI)
      if (window.location.hash !== `#${id}`) {
        window.location.hash = `#${id}`
      }
      document.title = this.getTitleForPage(id)
    } catch (error) {
      console.error('Error loading page:', error)
      this.showError('Unable to load the requested page.')
    }
  }

  getTitleForPage(id) {
    const map = {
      home: 'Haritz Medina - Home',
      aboutme: 'Haritz Medina - About me',
      projects: 'Haritz Medina - Projects',
      contributions: 'Haritz Medina - Research & Contributions',
      cookies: 'Haritz Medina - Cookies'
    }
    return map[id] || 'Haritz Medina - Personal Website'
  }

  showError(message) {
    const container = document.querySelector(`#${View.container}`)
    if (container) {
      container.innerHTML = `<div class="alert alert-warning" role="alert"><strong>Notice:</strong> ${message}</div>`
    }
  }

  redirectToHome() {
    window.location.hash = '#home'
  }
}
