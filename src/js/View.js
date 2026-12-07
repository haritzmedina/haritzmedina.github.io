/**
 * View - Presentation and UI management
 * Preserves random background per resolution + adds smooth transitions, i18n & accessibility
 */

const UI_TRANSLATIONS = {
  en_GB: {
    htmlLang: 'en',
    label: 'EN',
    aboutme: 'About me',
    projects: 'Projects',
    contributions: 'Research',
    footerCrafted: 'GNU GPLv2 2026 — Crafted by Haritz Medina',
    footerSource: 'Source on'
  },
  es_ES: {
    htmlLang: 'es',
    label: 'ES',
    aboutme: 'Sobre mí',
    projects: 'Proyectos',
    contributions: 'Investigación',
    footerCrafted: 'GNU GPLv2 2026 — Creado por Haritz Medina',
    footerSource: 'Código en'
  },
  eu_ES: {
    htmlLang: 'eu',
    label: 'EU',
    aboutme: 'Niri buruz',
    projects: 'Proiektuak',
    contributions: 'Ikerketa',
    footerCrafted: 'GNU GPLv2 2026 — Haritz Medinak egina',
    footerSource: 'Kodea hemen'
  }
}

export class View {
  constructor() {
    this.resizeTimeout = null
    this.calculateBackgroundSize()
    document.body.classList.add('bg-transition')
    this.randomizeBackground()

    // Debounced resize handler for responsive backgrounds
    window.addEventListener('resize', () => {
      clearTimeout(this.resizeTimeout)
      this.resizeTimeout = setTimeout(() => this.handleResize(), 200)
    })
  }

  calculateBackgroundSize() {
    const maxSize = Math.max(
      window.screen.availHeight,
      window.screen.availWidth,
      window.innerWidth,
      window.innerHeight
    )
    if (maxSize <= 720) {
      this.size = 'small'
    } else if (maxSize <= 1080) {
      this.size = 'medium'
    } else {
      this.size = 'big'
    }
  }

  handleResize() {
    const oldSize = this.size
    this.calculateBackgroundSize()
    if (oldSize !== this.size) {
      this.randomizeBackground()
    }
  }

  randomizeBackground() {
    const randomBackground =
      View.backgrounds[Math.floor(Math.random() * View.backgrounds.length)]
    const backgroundUrl = `/images/${this.size}/${randomBackground}`

    const img = new window.Image()
    img.onload = () => {
      document.body.style.backgroundImage = `url('${backgroundUrl}')`
    }
    img.onerror = () => {
      document.body.style.backgroundImage = `url('${backgroundUrl}')`
    }
    img.src = backgroundUrl

    if (!document.body.style.backgroundImage) {
      document.body.style.backgroundImage = `url('${backgroundUrl}')`
    }
  }

  applyTranslations(lang) {
    const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en_GB
    document.documentElement.lang = t.htmlLang

    const labelEl = document.getElementById('currentLanguageLabel')
    if (labelEl) labelEl.textContent = t.label

    const aboutEl = document.getElementById('aboutme')
    if (aboutEl) aboutEl.textContent = t.aboutme

    const projectsEl = document.getElementById('projects')
    if (projectsEl) projectsEl.textContent = t.projects

    const contribEl = document.getElementById('contributions')
    if (contribEl) contribEl.textContent = t.contributions

    const footerCrafted = document.getElementById('footerCrafted')
    if (footerCrafted) footerCrafted.textContent = t.footerCrafted

    const footerSource = document.getElementById('footerSourceLabel')
    if (footerSource) footerSource.textContent = t.footerSource

    document.querySelectorAll('.langItem').forEach((a) => {
      a.classList.toggle('active', a.id === lang)
      if (a.id === lang) a.setAttribute('aria-current', 'true')
      else a.removeAttribute('aria-current')
    })
  }

  showContent(htmlContent, htmlContainer) {
    const container = document.querySelector(`#${htmlContainer}`)
    if (container instanceof HTMLElement) {
      container.setAttribute('aria-busy', 'true')
      container.classList.add('is-switching')

      const doSwap = () => {
        const tempDiv = document.createElement('div')
        tempDiv.innerHTML = htmlContent
        container.innerHTML = ''
        while (tempDiv.firstChild) {
          container.appendChild(tempDiv.firstChild)
        }
        void container.offsetWidth
        container.classList.remove('is-switching')
        container.setAttribute('aria-busy', 'false')

        const heading = container.querySelector('h2, h1')
        if (heading) {
          heading.setAttribute('tabindex', '-1')
        }
      }

      if (container.innerHTML.trim() === '') {
        doSwap()
      } else {
        setTimeout(doSwap, 140)
      }
    } else {
      console.error(`Container #${htmlContainer} not found`)
    }
  }

  setActiveNav(id) {
    document.querySelectorAll('a.barItem').forEach((el) => {
      const isActive = el.id === id
      el.classList.toggle('active', isActive)
      el.setAttribute('aria-current', isActive ? 'page' : 'false')
    })
  }
}

View.container = 'main-container'
View.backgrounds = ['bg0.webp', 'bg1.webp', 'bg2.webp', 'bg3.webp', 'bg4.webp']
