import { test, expect } from '@playwright/test'

function collectPageErrors(page) {
  const errors = []
  let githubRateLimitErrors = 0
  page.on('response', (response) => {
    if (
      response.url().startsWith('https://api.github.com/') &&
      response.status() === 403
    ) {
      githubRateLimitErrors += 1
    }
  })
  page.on('pageerror', (error) => {
    errors.push(`pageerror: ${error.message}`)
  })
  page.on('console', (message) => {
    if (message.type() === 'error') {
      const text = message.text()
      if (
        githubRateLimitErrors > 0 &&
        text.includes('status of 403')
      ) {
        githubRateLimitErrors -= 1
        return
      }
      errors.push(`console: ${text}`)
    }
  })
  return errors
}

async function openAppMenuIfCollapsed(page) {
  const menuToggle = page.locator('.app-menu-toggle')
  if (await menuToggle.isVisible()) {
    const expanded = await menuToggle.getAttribute('aria-expanded')
    if (expanded !== 'true') {
      await menuToggle.click()
    }
  }
}

async function selectLandingLang(page, value) {
  await openAppMenuIfCollapsed(page)
  await page.locator('#langSelect').selectOption(value)
}

async function readEpThemeManifest(page) {
  return page.evaluate(() => {
    const element = globalThis.document.getElementById('ep-theme-manifest')
    if (!element || !element.textContent) return null
    try {
      return JSON.parse(element.textContent)
    } catch {
      return null
    }
  })
}

function parseSrcset(srcset) {
  return String(srcset || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [url, descriptor] = part.split(/\s+/)
      return { url, descriptor }
    })
}

function expectResponsiveSrcset(srcset, expectedWidths) {
  const entries = parseSrcset(srcset)
  expect(entries).toHaveLength(expectedWidths.length)
  expect(entries.map((entry) => entry.descriptor)).toEqual(
    expectedWidths.map((width) => `${width}w`)
  )
  for (const entry of entries) {
    expect(entry.url).toMatch(/^\/_astro\/[^/]+\.webp$/)
  }
  expect(String(srcset)).not.toContain('/eplayer-nova/themes/')
}

async function expectPathname(page, expectedPath) {
  await expect
    .poll(() => new globalThis.URL(page.url()).pathname)
    .toBe(expectedPath)
}

async function openNavbarMenuIfCollapsed(page) {
  const toggleButton = page.locator('button.navbar-toggler')
  if (await toggleButton.isVisible()) {
    const expanded = await toggleButton.getAttribute('aria-expanded')
    if (expanded !== 'true') {
      await toggleButton.click()
      await page.waitForTimeout(300)
    }
  }
}

async function switchLanguageViaNavbar(page, languageId) {
  await openNavbarMenuIfCollapsed(page)
  await page.locator(`a#${languageId}`).click()
}

test.describe('Home Page', () => {
  test('should load home page successfully', async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto('/')

    // Check title
    await expect(page).toHaveTitle(/Haritz Medina/)

    // Check navigation bar
    await expect(page.locator('nav.navbar')).toBeVisible()
    await expect(page.locator('a.navbar-brand')).toContainText('Haritz Medina')

    // Check main container
    await expect(page.locator('#main-container')).toBeVisible()

    // Check welcome message (default language)
    await expect(page.locator('.hm-hero')).toBeVisible()
    await expect(page.locator('.hm-hero')).toContainText('Welcome!')
    expect(errors).toEqual([])
  })

  test('should have working navigation links', async ({ page }) => {
    await page.goto('/')

    const viewport = page.viewportSize()
    const isMobile = viewport && viewport.width < 992

    if (isMobile) {
      await expect(page.locator('a#aboutme')).toHaveAttribute('href', '/about/')
      await expect(page.locator('a#projects')).toHaveAttribute(
        'href',
        '/projects/'
      )
      await expect(page.locator('a#contributions')).toHaveAttribute(
        'href',
        '/research/'
      )

      // Test About me page
      await page.goto('/about/')
      await expectPathname(page, '/about/')
      await expect(page.locator('h1#about-heading')).toBeVisible()

      // Test Projects page
      await page.goto('/projects/')
      await expectPathname(page, '/projects/')
      await expect(page.locator('[data-hm-project]').first()).toBeVisible()

      // Test Research / Contributions page
      await page.goto('/research/')
      await expectPathname(page, '/research/')
      await expect(page.locator('[data-hm-research]').first()).toBeVisible()

      // Back to home
      await page.goto('/')
      await expectPathname(page, '/')
      await expect(page.locator('.hm-hero')).toBeVisible()
    } else {
      // Desktop: test clicking navigation links
      await page.locator('a#aboutme').click()
      await expectPathname(page, '/about/')
      await expect(page.locator('h1#about-heading')).toBeVisible()

      await page.locator('a#projects').click()
      await expectPathname(page, '/projects/')
      await expect(page.locator('[data-hm-project]').first()).toBeVisible()

      await page.locator('a#contributions').click()
      await expectPathname(page, '/research/')
      await expect(page.locator('h1#research-heading')).toBeVisible()

      await page.locator('a.navbar-brand').click()
      await expectPathname(page, '/')
      await expect(page.locator('.hm-hero')).toBeVisible()
    }
  })

  test('should have responsive navigation', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }) // Mobile size
    await page.goto('/')

    // Check navbar toggle button is visible on mobile
    const toggleButton = page.locator('button.navbar-toggler')
    await expect(toggleButton).toBeVisible()
    await expect(toggleButton).toHaveAttribute('aria-expanded', 'false')

    // Click to expand mobile menu
    await toggleButton.click()
    await page.waitForTimeout(300)

    // Check navigation items and language switcher are visible and use clean routes
    await expect(page.locator('a#aboutme')).toBeVisible()
    await expect(page.locator('a#projects')).toBeVisible()
    await expect(page.locator('.lang-switch')).toBeVisible()
    await expect(page.locator('a#aboutme')).toHaveAttribute('href', '/about/')
    await expect(page.locator('a#projects')).toHaveAttribute(
      'href',
      '/projects/'
    )
    await expect(toggleButton).toHaveAttribute('aria-expanded', 'true')
  })

  test('should load localized pages without console errors', async ({
    page
  }) => {
    const errors = collectPageErrors(page)
    const paths = [
      '/',
      '/about/',
      '/projects/',
      '/research/',
      '/cookies/',
      '/es/',
      '/es/about/',
      '/es/projects/',
      '/es/research/',
      '/es/cookies/',
      '/eu/',
      '/eu/about/',
      '/eu/projects/',
      '/eu/research/',
      '/eu/cookies/'
    ]

    for (const path of paths) {
      const response = await page.goto(path)
      expect(response?.status(), `status for ${path}`).toBe(200)
      await expect(page.locator('main#main-container')).toBeVisible()
    }

    expect(errors).toEqual([])
  })
})

test.describe('Language Selector', () => {
  test('should switch to Spanish', async ({ page }) => {
    await page.goto('/')

    await switchLanguageViaNavbar(page, 'es_ES')
    await expectPathname(page, '/es/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    await expect(page.locator('main#main-container')).toContainText(
      /Bienvenido|Buenas/
    )
  })

  test('should switch to Basque', async ({ page }) => {
    await page.goto('/')

    await switchLanguageViaNavbar(page, 'eu_ES')
    await expectPathname(page, '/eu/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'eu')
    await expect(page.locator('main#main-container')).toContainText(
      /Ongi etorri|Kaixo/
    )
  })

  test('should switch to English', async ({ page }) => {
    await page.goto('/es/')

    await switchLanguageViaNavbar(page, 'en_GB')
    await expectPathname(page, '/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('main#main-container')).toContainText(/Welcome/)
  })

  test('should persist language preference', async ({ page, context }) => {
    await page.goto('/')

    // Switch to Spanish
    await switchLanguageViaNavbar(page, 'es_ES')
    await expectPathname(page, '/es/')

    // Check cookie is set
    const cookies = await context.cookies()
    const langCookie = cookies.find((c) => c.name === 'lang')
    expect(langCookie).toBeDefined()
    expect(langCookie?.value).toBe('es_ES')

    // Navigate to another page using the localized clean route
    await openNavbarMenuIfCollapsed(page)
    await page.locator('a#aboutme').click()
    await expectPathname(page, '/es/about/')

    // Spanish content should persist
    await expect(page.locator('main#main-container')).toContainText(/Sobre mí/)
  })

  test('should keep the current page when switching language', async ({
    page
  }) => {
    await page.goto('/about/')

    await switchLanguageViaNavbar(page, 'es_ES')
    await expectPathname(page, '/es/about/')
    await expect(page.locator('main#main-container')).toContainText(/Sobre mí/)

    await switchLanguageViaNavbar(page, 'eu_ES')
    await expectPathname(page, '/eu/about/')
    await expect(page.locator('main#main-container')).toContainText(/Niri buruz/)

    await switchLanguageViaNavbar(page, 'en_GB')
    await expectPathname(page, '/about/')
    await expect(page.locator('main#main-container')).toContainText(/About me/)
  })
})

const cleanRoutes = [
  {
    locale: 'en',
    path: '/',
    heading: 'Welcome!',
    aboutPath: '/about/',
    projectsPath: '/projects/',
    researchPath: '/research/'
  },
  {
    locale: 'en',
    path: '/about/',
    heading: 'About me',
    aboutPath: '/about/',
    projectsPath: '/projects/',
    researchPath: '/research/'
  },
  {
    locale: 'en',
    path: '/projects/',
    heading: 'Development projects',
    aboutPath: '/about/',
    projectsPath: '/projects/',
    researchPath: '/research/'
  },
  {
    locale: 'en',
    path: '/research/',
    heading: 'Scientific Contributions and Theses',
    aboutPath: '/about/',
    projectsPath: '/projects/',
    researchPath: '/research/'
  },
  {
    locale: 'en',
    path: '/cookies/',
    heading: 'Cookies policy',
    aboutPath: '/about/',
    projectsPath: '/projects/',
    researchPath: '/research/'
  },
  {
    locale: 'es',
    path: '/es/',
    heading: '¡Bienvenido!',
    aboutPath: '/es/about/',
    projectsPath: '/es/projects/',
    researchPath: '/es/research/'
  },
  {
    locale: 'es',
    path: '/es/about/',
    heading: 'Sobre mí',
    aboutPath: '/es/about/',
    projectsPath: '/es/projects/',
    researchPath: '/es/research/'
  },
  {
    locale: 'es',
    path: '/es/projects/',
    heading: 'Desarrollos personales',
    aboutPath: '/es/about/',
    projectsPath: '/es/projects/',
    researchPath: '/es/research/'
  },
  {
    locale: 'es',
    path: '/es/research/',
    heading: 'Contribuciones científicas y tesis',
    aboutPath: '/es/about/',
    projectsPath: '/es/projects/',
    researchPath: '/es/research/'
  },
  {
    locale: 'es',
    path: '/es/cookies/',
    heading: 'Política de cookies',
    aboutPath: '/es/about/',
    projectsPath: '/es/projects/',
    researchPath: '/es/research/'
  },
  {
    locale: 'eu',
    path: '/eu/',
    heading: 'Ongi etorri!',
    aboutPath: '/eu/about/',
    projectsPath: '/eu/projects/',
    researchPath: '/eu/research/'
  },
  {
    locale: 'eu',
    path: '/eu/about/',
    heading: 'Niri buruz',
    aboutPath: '/eu/about/',
    projectsPath: '/eu/projects/',
    researchPath: '/eu/research/'
  },
  {
    locale: 'eu',
    path: '/eu/projects/',
    heading: 'Proiektu pertsonalak',
    aboutPath: '/eu/about/',
    projectsPath: '/eu/projects/',
    researchPath: '/eu/research/'
  },
  {
    locale: 'eu',
    path: '/eu/research/',
    heading: 'Ekarpen zientifikoak eta tesiak',
    aboutPath: '/eu/about/',
    projectsPath: '/eu/projects/',
    researchPath: '/eu/research/'
  },
  {
    locale: 'eu',
    path: '/eu/cookies/',
    heading: 'Cookie politika',
    aboutPath: '/eu/about/',
    projectsPath: '/eu/projects/',
    researchPath: '/eu/research/'
  }
]

test.describe('Clean Routes and i18n', () => {
  for (const route of cleanRoutes) {
    test(`should serve ${route.path} in ${route.locale}`, async ({ page }) => {
      const response = await page.goto(route.path)
      expect(response?.status()).toBe(200)
      await expectPathname(page, route.path)

      await expect(page.locator('html')).toHaveAttribute('lang', route.locale)
      await expect(page.locator('html')).toHaveAttribute(
        'data-locale',
        route.locale
      )
      await expect(page.locator('main#main-container')).toBeVisible()
      await expect(page.locator('main#main-container')).toContainText(
        route.heading
      )

      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://haritzmedina.com${route.path}`
      )
      await expect(page.locator('a#aboutme')).toHaveAttribute(
        'href',
        route.aboutPath
      )
      await expect(page.locator('a#projects')).toHaveAttribute(
        'href',
        route.projectsPath
      )
      await expect(page.locator('a#contributions')).toHaveAttribute(
        'href',
        route.researchPath
      )
    })
  }
})

test.describe('Legacy Hash Redirects', () => {
  const hashRedirects = [
    { hash: '#aboutme', path: '/about/', heading: 'About me' },
    {
      hash: '#projects',
      path: '/projects/',
      heading: 'Development projects'
    },
    {
      hash: '#contributions',
      path: '/research/',
      heading: 'Scientific Contributions and Theses'
    },
    { hash: '#cookies', path: '/cookies/', heading: 'Cookies policy' }
  ]

  for (const redirect of hashRedirects) {
    test(`should redirect /${redirect.hash} to ${redirect.path}`, async ({
      page
    }) => {
      await page.goto(`/${redirect.hash}`)
      await expectPathname(page, redirect.path)
      await expect(page.locator('main#main-container')).toContainText(
        redirect.heading
      )
    })
  }
})

test.describe('Projects Page', () => {
  test('should display project cards', async ({ page }) => {
    await page.goto('/projects/')
    await page.waitForLoadState('networkidle')

    const cards = page.locator('[data-hm-project]')
    await expect(cards).toHaveCount(12)

    await expect(cards.first().locator('h3')).toContainText(/^EPlayer Nova$/i)
    await expect(
      cards.locator('h3', { hasText: /hypothesis-api-client/i })
    ).toHaveCount(1)
  })

  test('should order projects by importance and group archived work', async ({
    page
  }) => {
    await page.goto('/projects/')
    const headers = page.locator('[data-hm-project] h3')
    await expect(headers.nth(0)).toContainText(/^EPlayer Nova$/i)
    await expect(headers.nth(1)).toContainText(/^yex$/i)
    await expect(headers.nth(2)).toContainText(/^NovaSync$/i)
    await expect(headers.nth(3)).toContainText(/^SimpleBTC$/i)

    const cryptoCard = page.locator(
      '[data-hm-group="archived"] [data-hm-project="crypto-tax"]'
    )
    await expect(cryptoCard).toHaveCount(1)
    await expect(cryptoCard).toContainText(/no longer maintained/i)
  })

  test('should have working external links', async ({ page }) => {
    await page.goto('/projects/')
    await page.waitForLoadState('networkidle')

    const githubLinks = page.locator('a.hm-icon-btn[data-website="github"]')
    await expect(githubLinks.first()).toHaveAttribute('target', '_blank')
    await expect(githubLinks.first()).toHaveAttribute('rel', /noopener/)
  })

  test('should link to unified app landing pages', async ({ page }) => {
    await page.goto('/projects/')

    await expect(
      page.locator('a.hm-icon-btn[data-website="webpage"][href="/yex/"]')
    ).toHaveCount(1)
    await expect(
      page.locator(
        'a.hm-icon-btn[data-website="webpage"][href="/eplayer-nova/"]'
      )
    ).toHaveCount(1)
    await expect(
      page.locator(
        'a.hm-icon-btn[data-website="webpage"][href="/simple-btc/"]'
      )
    ).toHaveCount(1)
    await expect(
      page.locator('a.hm-icon-btn[data-website="webpage"][href="/novasync/"]')
    ).toHaveCount(1)
  })
})

test.describe('Research Page', () => {
  test('should copy citation without console, CSP or JS errors', async ({
    page,
    context,
    browserName
  }) => {
    const errors = collectPageErrors(page)

    if (browserName === 'chromium') {
      await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    }

    await page.goto('/research/')

    const allCopyButtons = page.locator(
      'button.hm-icon-btn[data-website="copyClipboard"]'
    )
    await expect(allCopyButtons).toHaveCount(11)

    const copyButton = page.locator(
      '[data-hm-research="softwarex-wacline"] button.hm-icon-btn[data-website="copyClipboard"]'
    )
    await expect(copyButton).toHaveCount(1)
    await expect(copyButton).toBeVisible()

    const citation = await copyButton.getAttribute('data-copy')
    expect(citation).toContain('WACline')

    await copyButton.click()
    await expect(copyButton).toHaveClass(/is-copied/)
    await expect(page.locator('#hm-live-region')).toContainText(
      /Citation copied to clipboard/i
    )

    if (browserName === 'chromium') {
      const clipboardText = await page.evaluate(() =>
        globalThis.navigator.clipboard.readText()
      )
      expect(clipboardText).toBe(citation)
    }

    expect(errors).toEqual([])
  })

  test('should not include removed desrist2019.org link', async ({ page }) => {
    await page.goto('/research/')

    await expect(page.locator('body')).not.toContainText('desrist2019.org')
    await expect(page.locator('a[href*="desrist2019.org"]')).toHaveCount(0)
    const html = await page.content()
    expect(html).not.toContain('desrist2019.org')
  })
})

test.describe('Accessibility', () => {
  test('should have proper ARIA labels', async ({ page }) => {
    await page.goto('/')

    // Check navbar has proper labels
    await expect(page.locator('button.navbar-toggler')).toHaveAttribute(
      'aria-label',
      /Toggle navigation/
    )
    await expect(page.locator('nav.navbar')).toHaveAttribute(
      'aria-label',
      /Main navigation/
    )
    await expect(page.locator('.lang-switch')).toHaveAttribute(
      'aria-label',
      /Select language/
    )
  })

  test('should have alt text for icons', async ({ page }) => {
    await page.goto('/about/')
    await page.waitForLoadState('networkidle')

    const iconButtons = page.locator('a.hm-icon-btn')
    expect(await iconButtons.count()).toBeGreaterThan(0)
    const labels = await iconButtons.evaluateAll((buttons) =>
      buttons.map((button) => button.getAttribute('aria-label'))
    )
    expect(labels.every((label) => Boolean(label && label.trim()))).toBe(true)
  })

  test('should expose landmarks and skip link', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('a.skip-link')).toHaveAttribute(
      'href',
      '#main-container'
    )
    await expect(page.locator('main#main-container')).toHaveAttribute(
      'role',
      'main'
    )
  })
})

test.describe('SEO and Meta Tags', () => {
  test('should have proper meta tags', async ({ page }) => {
    await page.goto('/')

    // Check basic meta tags
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /.+/
    )
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      /.+/
    )
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://haritzmedina.com/'
    )
  })

  test('should have localized canonical and hreflang alternates', async ({
    page
  }) => {
    const cases = [
      {
        path: '/about/',
        canonical: 'https://haritzmedina.com/about/',
        ogLocale: 'en_US'
      },
      {
        path: '/es/about/',
        canonical: 'https://haritzmedina.com/es/about/',
        ogLocale: 'es_ES'
      },
      {
        path: '/eu/about/',
        canonical: 'https://haritzmedina.com/eu/about/',
        ogLocale: 'eu_ES'
      }
    ]

    for (const item of cases) {
      await page.goto(item.path)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        item.canonical
      )
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        item.canonical
      )
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
        'content',
        item.ogLocale
      )
      await expect(
        page.locator('link[rel="alternate"][hreflang="en"]')
      ).toHaveAttribute('href', 'https://haritzmedina.com/about/')
      await expect(
        page.locator('link[rel="alternate"][hreflang="es"]')
      ).toHaveAttribute('href', 'https://haritzmedina.com/es/about/')
      await expect(
        page.locator('link[rel="alternate"][hreflang="eu"]')
      ).toHaveAttribute('href', 'https://haritzmedina.com/eu/about/')
      await expect(
        page.locator('link[rel="alternate"][hreflang="x-default"]')
      ).toHaveAttribute('href', 'https://haritzmedina.com/about/')
    }
  })

  test('should have structured data', async ({ page }) => {
    await page.goto('/')

    // Check for JSON-LD structured data
    const structuredData = page.locator('script[type="application/ld+json"]')
    await expect(structuredData).toHaveCount(1)

    const content = await structuredData.textContent()
    expect(content).toContain('"@type": "Person"')
    expect(content).toContain('Haritz Medina')
  })
})

test.describe('Performance', () => {
  test('should load quickly', async ({ page }) => {
    const startTime = Date.now()
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const loadTime = Date.now() - startTime

    // Should load in less than 3 seconds
    expect(loadTime).toBeLessThan(3000)
  })

  test('should have working background images', async ({ page }) => {
    await page.goto('/')

    const siteBg = page.locator('#hm-site-bg')
    await expect(siteBg).toBeVisible()

    // Check the fixed background layer has a real background image
    await expect
      .poll(async () => siteBg.getAttribute('style'))
      .toContain('background-image')
    const siteBgStyle = await siteBg.getAttribute('style')
    expect(siteBgStyle).toContain('background-image')
    expect(siteBgStyle).toMatch(
      /\/images\/(small|medium|big)\/bg[0-7]\.webp/
    )
    await expect(page.locator('body')).toHaveAttribute('data-bg', /^bg[0-7]$/)
    await expect(siteBg).toHaveCSS('position', 'fixed')

    // Reloading the page must pick a different random wallpaper
    const firstBg = await page.locator('body').getAttribute('data-bg')
    await page.reload()
    await expect(page.locator('body')).toHaveAttribute('data-bg', /^bg[0-7]$/)
    const reloadedBg = await page.locator('body').getAttribute('data-bg')
    expect(reloadedBg).not.toBe(firstBg)

    // The background must stay pinned to the viewport while scrolling
    await page.goto('/projects/')
    await expect
      .poll(async () => siteBg.getAttribute('style'))
      .toContain('background-image')
    await page.evaluate(() =>
      globalThis.scrollTo(0, globalThis.document.body.scrollHeight)
    )
    await expect
      .poll(() => page.evaluate(() => globalThis.scrollY))
      .toBeGreaterThan(0)
    const backgroundTop = await siteBg.evaluate(
      (element) => element.getBoundingClientRect().top
    )
    expect(backgroundTop).toBe(0)
  })
})

test.describe('Portfolio Production Redesign', () => {
  test('renders minimalist hero, macOS terminal, stacked about + full trajectory, categorized bento projects & research, and unified 2027 footer', async ({
    page
  }) => {
    const errors = collectPageErrors(page)
    await page.goto('/es/')

    // Minimalist navbar with monospace links and ES | EU | EN language switcher
    await expect(page.locator('a.navbar-brand')).toHaveText('Haritz Medina')
    await expect(page.locator('.navbar-nav a.nav-link')).toHaveText([
      './sobre_mi',
      './proyectos',
      './investigacion',
      './contacto'
    ])
    await expect(page.locator('.lang-switch .lang-switch__btn')).toHaveText([
      'ES',
      'EU',
      'EN'
    ])

    // Hero + macOS traffic-light terminal dots (red left, amber middle, green right)
    await expect(page.locator('.hm-hero h1')).toContainText('¡Bienvenido!')
    await expect(page.locator('.hm-hero__body')).toContainText(
      'Buenas, mi nombre es'
    )
    await expect(page.locator('.hm-hero a, .hm-hero button')).toHaveCount(0)
    await expect(page.locator('.hm-terminal')).toContainText('haritz.profile')
    await expect(page.locator('.hm-terminal')).toContainText(
      'Software Engineer @ Elecnor'
    )
    const dotColors = await page
      .locator('.hm-terminal__dot')
      .evaluateAll((dots) =>
        dots.map((dot) => globalThis.getComputedStyle(dot).backgroundColor)
      )
    expect(dotColors).toEqual([
      'rgb(255, 95, 86)',
      'rgb(255, 189, 46)',
      'rgb(39, 201, 63)'
    ])

    // Full-width concise About stacked above full-width 10-item Trajectory
    await expect(page.locator('#about-heading')).toHaveText('Sobre mí')
    await expect(page.locator('.hm-copy p')).toHaveCount(2)
    const copyBox = await page.locator('.hm-copy').boundingBox()
    const trajBox = await page.locator('.hm-timeline-panel').boundingBox()
    expect(Math.abs(copyBox.width - trajBox.width)).toBeLessThan(4)
    expect(trajBox.y).toBeGreaterThanOrEqual(copyBox.y + copyBox.height - 1)
    await expect(page.locator('.hm-timeline__item')).toHaveCount(10)
    for (const org of [
      'Grupo Elecnor',
      'Business Insights Spain',
      'Freie Universität Berlin',
      'IK4-Ikerlan',
      'Telesonic S.A.',
      'Tekniker-IK4',
      'UPV/EHU',
      'Uni Eibar-Ermua'
    ]) {
      await expect(page.locator('.hm-timeline-panel')).toContainText(org)
    }

    // No slogans, KPI counters, info badges/pills, or commercial CTAs
    const bodyText = await page.locator('body').innerText()
    for (const forbidden of [
      'Ingeniería de software, sin ruido',
      'Software útil',
      'Construyo productos',
      'apps activas',
      'haritz@medina:~$',
      'Puedes contactar conmigo'
    ]) {
      expect(bodyText).not.toContain(forbidden)
    }

    // Adaptive palette changes accent across wallpapers bg0..bg7
    const accents = await page.evaluate(() => {
      const results = {}
      for (const bg of ['bg0', 'bg1', 'bg2', 'bg3', 'bg4', 'bg5', 'bg6', 'bg7']) {
        globalThis.document.body.dataset.bg = bg
        results[bg] = globalThis
          .getComputedStyle(globalThis.document.body)
          .getPropertyValue('--hm-accent')
          .trim()
      }
      return results
    })
    expect(new Set(Object.values(accents)).size).toBeGreaterThanOrEqual(6)

    // Dismiss cookie banner if open so mobile filter taps are unobstructed
    const rejectBtn = page.locator('.cookie-banner__reject')
    if (await rejectBtn.isVisible()) {
      await rejectBtn.click()
    }

    // Categorized Bento Projects with 4 filter tabs
    const filters = page.locator('[data-hm-filter]')
    await expect(filters).toHaveText([
      'Todos',
      'Apps',
      'Libs / Tools',
      'Archivados'
    ])
    await expect(page.locator('[data-hm-group]:visible')).toHaveCount(3)
    await expect(page.locator('[data-hm-project]:visible')).toHaveCount(12)

    await page.locator('[data-hm-filter="apps"]').click()
    await expect(page.locator('[data-hm-group]:visible')).toHaveCount(1)
    await expect(page.locator('[data-hm-project]:visible')).toHaveCount(4)

    await page.locator('[data-hm-filter="tools"]').click()
    await expect(page.locator('[data-hm-project]:visible')).toHaveCount(3)

    await page.locator('[data-hm-filter="archived"]').click()
    await expect(page.locator('[data-hm-project]:visible')).toHaveCount(5)

    await page.locator('[data-hm-filter="all"]').click()
    await expect(page.locator('[data-hm-project]:visible')).toHaveCount(12)

    // Custom SVG platform icons + 1-3 language SVG icons with hover tooltips
    const yexCard = page.locator('[data-hm-project="yex"]')
    await expect(yexCard).not.toContainText(/v\d+\.\d+/i)
    await expect(yexCard.locator('.hm-icon-btn svg')).toHaveCount(3)
    await expect(yexCard.locator('.hm-lang-icon')).toHaveCount(1)
    await expect(yexCard.locator('.hm-lang-icon').first()).toHaveAttribute(
      'data-tooltip',
      'Rust'
    )
    await expect(page.locator('[data-hm-project="zeroclaw-config"]')).not.toContainText(
      '0.6.9'
    )
    await expect(page.locator('[data-hm-project="dca-kraken"]')).not.toContainText(
      'SMART'
    )
    const novasyncCard = page.locator('[data-hm-project="novasync"]')
    await expect(novasyncCard.locator('.hm-lang-icon')).toHaveCount(2)
    await expect(novasyncCard.locator('.hm-lang-icon').nth(0)).toHaveAttribute(
      'data-tooltip',
      'Go'
    )
    await expect(novasyncCard.locator('.hm-lang-icon').nth(1)).toHaveAttribute(
      'data-tooltip',
      'TypeScript'
    )

    // Research Bento cards consistent with Projects + SVG icons + quote copy on every item
    await expect(page.locator('[data-hm-research]')).toHaveCount(11)
    await expect(
      page.locator('[data-hm-research] button[data-website="copyClipboard"]')
    ).toHaveCount(11)
    const researchTooltips = await page
      .locator('[data-hm-research] .hm-icon-btn')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('data-tooltip')))
    for (const label of [
      'Abrir PDF',
      'Abrir diapositivas (PDF)',
      'Abrir sitio web',
      'Ver en GitHub',
      'Ver en YouTube',
      'Ver en Chrome Web Store',
      'Copiar cita'
    ]) {
      expect(researchTooltips).toContain(label)
    }

    // Single unified 2027 single-line footer with cookie icon + 5 custom social SVG icons
    const footer = page.locator('footer#site-footer')
    await expect(footer).toContainText('GNU GPLv2 2027')
    await expect(
      footer.locator(
        'a[href="https://github.com/haritzmedina/haritzmedina.github.io"] svg'
      )
    ).toHaveCount(1)
    await expect(
      footer.locator('a[data-website="cookies"] svg')
    ).toHaveCount(1)
    await expect(
      footer.locator('[aria-label="Redes sociales"] .hm-icon-btn svg')
    ).toHaveCount(5)

    const footerRowBounds = await footer
      .locator('.footer-license, .hm-icon-btn')
      .evaluateAll((els) =>
        els.map((el) => {
          const rect = el.getBoundingClientRect()
          return { top: rect.top, height: rect.height, center: rect.top + rect.height / 2 }
        })
      )
    const centers = footerRowBounds.map((box) => box.center)
    expect(Math.max(...centers) - Math.min(...centers)).toBeLessThan(8)

    expect(errors).toEqual([])
  })
})

test.describe('Cookie Consent (GDPR)', () => {
  test('should show consent banner and hide on reject without loading GTM', async ({
    page
  }) => {
    await page.goto('/')
    const banner = page.locator('.cookie-banner')
    await expect(banner).toBeVisible()
    await expect(banner.locator('.cookie-banner__link')).toHaveAttribute(
      'href',
      '/cookies/'
    )

    await page.locator('.cookie-banner__reject').click()
    await expect(banner).toBeHidden()

    const gtmScripts = await page
      .locator('script[src*="googletagmanager.com"]')
      .count()
    expect(gtmScripts).toBe(0)
  })

  test('should persist rejected consent across reloads and navigation', async ({
    page
  }) => {
    await page.goto('/')
    const banner = page.locator('.cookie-banner')
    await expect(banner).toBeVisible()

    await page.locator('.cookie-banner__reject').click()
    await expect(banner).toBeHidden()

    const storedConsent = await page.evaluate(() =>
      globalThis.localStorage.getItem('hm_cookie_consent')
    )
    expect(storedConsent).toBe('rejected')

    await page.reload()
    await expect(page.locator('.cookie-banner')).toHaveCount(0)

    await page.goto('/about/')
    await expect(page.locator('main#main-container')).toBeVisible()
    await expect(page.locator('.cookie-banner')).toHaveCount(0)

    const gtmScripts = await page
      .locator('script[src*="googletagmanager.com"]')
      .count()
    expect(gtmScripts).toBe(0)
  })
})

test.describe('Unified App Landing Pages', () => {
  test.use({ locale: 'en-US' })

  const landingPages = [
    {
      name: 'yex',
      path: '/yex/',
      expectedTitle:
        /Un explorador de archivos rápido y personalizable en Rust/i,
      expectedHeading:
        /Un explorador de archivos rápido y personalizable en Rust/i
    },
    {
      name: 'EPlayer Nova',
      path: '/eplayer-nova/',
      expectedTitle: /Reproductor de música ubicuo local-first/i,
      expectedHeading: /Tu música local,\s*en todas partes/i
    },
    {
      name: 'SimpleBTC',
      path: '/simple-btc/',
      expectedTitle: /Monedero ágil de Bitcoin y Lightning/i,
      expectedHeading: /Bitcoin y Lightning con cero fricción/i
    },
    {
      name: 'NovaSync',
      path: '/novasync/',
      expectedTitle: /Sincronizador de archivos ligero para Windows/i,
      expectedHeading:
        /Mantén tus carpetas sincronizadas en Windows, sin ruido/i
    }
  ]

  for (const landing of landingPages) {
    test(`${landing.name} should load cleanly, switch language and link back to /projects/`, async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      const response = await page.goto(landing.path)
      expect(response?.status()).toBe(200)
      await expectPathname(page, landing.path)
      await expect(page.locator('main#top')).toBeVisible()

      const menuToggle = page.locator('.app-menu-toggle')
      if (await menuToggle.isVisible()) {
        await menuToggle.click()
      }

      const languageSelect = page.locator('#langSelect')
      await expect(languageSelect).toBeVisible()
      await expect(languageSelect).toHaveValue('en')

      await languageSelect.selectOption('es')
      await expect(page.locator('html')).toHaveAttribute('lang', 'es')
      await expect(page).toHaveTitle(landing.expectedTitle)
      await expect(page.locator('h1').first()).toContainText(
        landing.expectedHeading
      )

      const menuExpanded = await menuToggle.getAttribute('aria-expanded')
      if (menuExpanded === 'true') {
        await menuToggle.click()
      }

      await expect(
        page.locator('header a[href="/projects/"], header .app-nav-back')
      ).toHaveCount(0)

      const footerLink = page.locator('footer a[href="/projects/"]')
      await expect(footerLink).toHaveCount(1)
      await expect(footerLink).toBeVisible()
      await footerLink.click()
      await expectPathname(page, '/projects/')
      await expect(page.locator('main#main-container')).toContainText(
        'Development projects'
      )

      expect(errors).toEqual([])
    })
  }

  test('Unified landing headers', async ({ page }) => {
    const errors = collectPageErrors(page)
    const landings = [
      { path: '/eplayer-nova/', ctaHref: '#download', hasThemeToggle: false },
      { path: '/yex/', ctaHref: '#descargar', hasThemeToggle: true },
      { path: '/novasync/', ctaHref: '#download', hasThemeToggle: false },
      { path: '/simple-btc/', ctaHref: '#download', hasThemeToggle: false }
    ]

    for (const landing of landings) {
      await page.setViewportSize({ width: 1280, height: 800 })
      await page.goto(landing.path)

      const header = page.locator('header.app-header')
      const nav = header.locator('#primary-nav')
      const cta = nav.locator('.app-nav-cta')
      const controls = nav.locator('.app-nav-controls')

      await expect(header).toBeVisible()
      await expect(nav).toBeVisible()
      await expect(cta).toHaveCount(1)
      await expect(cta).toBeVisible()
      await expect(cta).toHaveAttribute('href', landing.ctaHref)
      await expect(page.locator(landing.ctaHref)).toHaveCount(1)

      const hrefs = await nav
        .locator('a')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')))
      expect(hrefs.length).toBeGreaterThanOrEqual(3)
      expect(
        hrefs.every((href) => Boolean(href && href.startsWith('#')))
      ).toBe(true)
      expect(hrefs[hrefs.length - 1]).toBe(landing.ctaHref)
      expect(new Set(hrefs).size).toBe(hrefs.length)
      for (const href of hrefs) {
        await expect(page.locator(href)).toHaveCount(1)
      }

      await expect(
        header.locator(
          'a[href*="/privacy/"], a[href*="/terms/"], a[href*="/about/"], a[href*="microsoft.com"], a[href*="apps.microsoft.com"], a[href*="github.com"]'
        )
      ).toHaveCount(0)

      await expect(controls).toHaveCount(1)
      await expect(controls.locator('#langSelect')).toBeVisible()
      if (landing.hasThemeToggle) {
        await expect(controls.locator('#themeToggle')).toBeVisible()
      } else {
        await expect(controls.locator('#themeToggle')).toHaveCount(0)
      }

      const scrollMargin = await page
        .locator(landing.ctaHref)
        .evaluate(
          (element) => globalThis.getComputedStyle(element).scrollMarginTop
        )
      expect(scrollMargin).toBe('84px')

      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto(landing.path)

      const toggle = header.locator('.app-menu-toggle')
      await expect(toggle).toBeVisible()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(nav).toBeHidden()

      await toggle.click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(nav).toBeVisible()
      await expect(cta).toBeVisible()
      await expect(controls).toBeVisible()
      await expect(controls.locator('#langSelect')).toBeVisible()

      const ctaBox = await cta.boundingBox()
      const navBox = await nav.boundingBox()
      expect(ctaBox).toBeTruthy()
      expect(navBox).toBeTruthy()
      expect(ctaBox.width).toBeGreaterThan(navBox.width * 0.8)

      if (landing.hasThemeToggle) {
        const langBox = await controls.locator('#langSelect').boundingBox()
        const themeBox = await controls.locator('#themeToggle').boundingBox()
        expect(langBox).toBeTruthy()
        expect(themeBox).toBeTruthy()
        expect(Math.abs(langBox.y - themeBox.y)).toBeLessThan(6)
        expect(themeBox.x).toBeGreaterThan(langBox.x + langBox.width - 4)
      }

      await nav.locator('a[href^="#"]:not(.app-nav-cta)').first().click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(nav).toBeHidden()
    }

    expect(errors).toEqual([])
  })

  test.describe('Circular screenshot carousels', () => {
    const carouselPages = [
      { name: 'yex', path: '/yex/', count: 5 },
      { name: 'EPlayer Nova', path: '/eplayer-nova/', count: 5 },
      { name: 'SimpleBTC', path: '/simple-btc/', count: 4 },
      { name: 'NovaSync', path: '/novasync/', count: 4 }
    ]

    for (const item of carouselPages) {
      test(`${item.name} should wrap around with circular arrows, keyboard and dots`, async ({
        page
      }) => {
        const errors = collectPageErrors(page)
        await page.goto(item.path)

        const carousel = page.locator('[data-carousel]')
        await expect(carousel).toBeVisible()

        const prev = carousel.locator('[data-carousel-prev]')
        const next = carousel.locator('[data-carousel-next]')
        const counter = carousel.locator('[data-carousel-counter]')
        const activeSlide = carousel.locator('.carousel-slide.is-active')

        await expect(prev).toBeVisible()
        await expect(next).toBeVisible()
        await expect(prev).toContainText('‹')
        await expect(next).toContainText('›')
        await expect(counter).toHaveText(`1 / ${item.count}`)
        await expect(activeSlide).toHaveCount(1)
        await expect(activeSlide).toHaveAttribute('data-slide-index', '0')

        await expect(
          page.locator('.window-dots, .window-chrome, .window-frame')
        ).toHaveCount(0)
        await expect(
          page.locator('.mac-window, .browser-bar, .thumb-strip')
        ).toHaveCount(0)

        // Prev from first wraps to last
        await prev.click()
        await expect(counter).toHaveText(`${item.count} / ${item.count}`)
        await expect(activeSlide).toHaveAttribute(
          'data-slide-index',
          String(item.count - 1)
        )

        // Next from last wraps back to first
        await next.click()
        await expect(counter).toHaveText(`1 / ${item.count}`)
        await expect(activeSlide).toHaveAttribute('data-slide-index', '0')

        // Move forward to the last slide and wrap again
        for (let i = 0; i < item.count - 1; i += 1) {
          await next.click()
        }
        await expect(counter).toHaveText(`${item.count} / ${item.count}`)
        await next.click()
        await expect(counter).toHaveText(`1 / ${item.count}`)

        // Keyboard navigation is circular as well
        await page.keyboard.press('ArrowLeft')
        await expect(counter).toHaveText(`${item.count} / ${item.count}`)
        await page.keyboard.press('ArrowRight')
        await expect(counter).toHaveText(`1 / ${item.count}`)

        // Clickable dots
        const dots = carousel.locator('[data-carousel-dot]:visible')
        await expect(dots).toHaveCount(item.count)
        await dots.nth(1).click()
        await expect(counter).toHaveText(`2 / ${item.count}`)
        await expect(activeSlide).toHaveAttribute('data-slide-index', '1')

        // Active screenshot opens the lightbox
        await activeSlide.locator('.carousel-media').click()
        await expect(page.locator('#lightbox')).toHaveClass(/open/)
        await page.locator('#lightbox-close').click()
        await expect(page.locator('#lightbox')).not.toHaveClass(/open/)

        expect(errors).toEqual([])
      })
    }
  })

  test('should silently preload lazy landing screenshots after load', async ({
    page
  }) => {
    const errors = collectPageErrors(page)
    const requestedUrls = []
    page.on('request', (request) => {
      requestedUrls.push(request.url())
    })

    await page.goto('/yex/')
    const candidates = await page.evaluate(() => {
      const pick = (selector) => {
        const image = globalThis.document.querySelector(selector)
        if (!image) return null
        return {
          src: image.getAttribute('src') || '',
          srcset: image.getAttribute('srcset') || ''
        }
      }
      return {
        step2: pick('#step-panel-2 img'),
        step3: pick('#step-panel-3 img'),
        carouselSlide: pick(
          '[data-carousel] .carousel-slide[data-slide-index="2"] img'
        ),
        heroLight: pick('.hero-shot-light img')
      }
    })

    const waitForCandidate = async (candidate) => {
      expect(candidate).toBeTruthy()
      const urls = parseSrcset(candidate.srcset).map((item) => item.url)
      if (candidate.src) urls.push(candidate.src)
      expect(urls.length).toBeGreaterThan(0)
      await expect
        .poll(
          () =>
            requestedUrls.some((url) =>
              urls.some((variant) => url.endsWith(variant))
            ),
          { timeout: 10000 }
        )
        .toBe(true)
    }

    await waitForCandidate(candidates.step2)
    await waitForCandidate(candidates.step3)
    await waitForCandidate(candidates.carouselSlide)
    await waitForCandidate(candidates.heroLight)
    expect(errors).toEqual([])
  })

  test('should skip background preloading when data saver is enabled', async ({
    page
  }) => {
    const errors = collectPageErrors(page)
    await page.addInitScript(() => {
      Object.defineProperty(globalThis.navigator, 'connection', {
        configurable: true,
        get: () => ({ saveData: true, effectiveType: '4g' })
      })
    })
    const requestedUrls = []
    page.on('request', (request) => {
      requestedUrls.push(request.url())
    })

    await page.goto('/eplayer-nova/')
    const manifest = await readEpThemeManifest(page)
    expect(manifest).toBeTruthy()
    const neonEntry = manifest.pc.neon_drive['01_library.webp']
    const variantUrls = parseSrcset(neonEntry.srcset).map((item) => item.url)
    variantUrls.push(neonEntry.src, neonEntry.fullSrc)

    await page.waitForTimeout(2000)
    expect(
      requestedUrls.some((url) =>
        variantUrls.some((variant) => url.endsWith(variant))
      )
    ).toBe(false)
    expect(errors).toEqual([])
  })

  test.describe('yex landing features', () => {
    test.use({ locale: 'en-US' })

    test('should let the theme comparator reach 0% and 100% with Home and End', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/yex/')

      const frame = page.locator('#themeComparator')
      const slider = page.locator('#compareSlider')
      const layers = frame.locator('.compare-layers')

      await expect(slider).toHaveAttribute('aria-valuemin', '0')
      await expect(slider).toHaveAttribute('aria-valuemax', '100')
      await expect(slider).toHaveAttribute('aria-valuenow', '50')
      await expect(layers).toHaveCount(1)
      await expect(layers.locator('.compare-base')).toHaveCount(1)
      await expect(layers.locator('.compare-overlay')).toHaveCount(1)
      await expect(frame.locator(':scope > #compareSlider')).toHaveCount(1)
      await expect(frame).toHaveCSS('overflow', 'visible')
      await expect(layers).toHaveCSS('overflow', 'hidden')

      await slider.focus()
      await page.keyboard.press('Home')
      await expect
        .poll(() => frame.evaluate((el) => el.style.getPropertyValue('--pos')))
        .toBe('0.00%')
      await expect(slider).toHaveAttribute('aria-valuenow', '0')
      await expect(slider.locator('.compare-handle')).toBeVisible()

      await page.keyboard.press('End')
      await expect
        .poll(() => frame.evaluate((el) => el.style.getPropertyValue('--pos')))
        .toBe('100.00%')
      await expect(slider).toHaveAttribute('aria-valuenow', '100')
      await expect(slider.locator('.compare-handle')).toBeVisible()

      expect(errors).toEqual([])
    })

    test('should render SVG icons for integrated apps and describe real actions', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/yex/')

      const icons = page.locator('.visual-apps .app-chip-mark svg')
      const iconCount = await icons.count()
      expect(iconCount).toBeGreaterThanOrEqual(6)
      await expect(icons.first()).toHaveAttribute('width', '20')
      await expect(icons.first()).toHaveAttribute('height', '20')
      await expect(icons.first()).toHaveAttribute('aria-hidden', 'true')

      const chips = page.locator('.visual-apps .app-chip')
      await expect(chips.filter({ hasText: 'VS Code' })).toHaveCount(1)
      await expect(chips.filter({ hasText: 'Terminal' })).toHaveCount(1)
      await expect(chips.filter({ hasText: '7-Zip' })).toHaveCount(1)
      await expect(chips.filter({ hasText: 'VLC' })).toHaveCount(1)
      await expect(chips.filter({ hasText: 'Notepad++' })).toHaveCount(1)
      await expect(chips.filter({ hasText: 'Google Drive' })).toHaveCount(1)

      const desc = page.locator('[data-i18n="bento1Desc"]')
      await expect(desc).toContainText('config.toml')
      await expect(desc).toContainText(/compress\/extract/i)
      await expect(desc).toContainText(/play/i)
      await expect(desc).toContainText(/scan/i)
      await expect(desc).toContainText(/open a terminal/i)
      await expect(desc).toContainText(/Windows Defender/i)

      await selectLandingLang(page, 'es')
      await expect(page.locator('html')).toHaveAttribute('lang', 'es')
      await expect(desc).toContainText('config.toml')
      await expect(desc).toContainText(/comprimir\/extraer/i)
      await expect(desc).toContainText(/escanear/i)
      await expect(desc).toContainText(/abrir terminal/i)

      expect(errors).toEqual([])
    })
  })

  test.describe('EPlayer Nova landing features', () => {
    test.use({ locale: 'en-US' })

    test('should expose its own favicon on landing and legal pages', async ({
      page
    }) => {
      for (const path of [
        '/eplayer-nova/',
        '/eplayer-nova/privacy/',
        '/eplayer-nova/terms/'
      ]) {
        await page.goto(path)
        await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
          'href',
          '/eplayer-nova/favicon.png'
        )
      }
    })

    test('should not render a hero pill and should use the honest headline', async ({
      page
    }) => {
      await page.goto('/eplayer-nova/')
      await expect(page.locator('.hero-pill, .hero .badge')).toHaveCount(0)
      const heading = page.locator('h1').first()
      await expect(heading).toContainText(/Your music library/i)
      await expect(heading).toContainText(/everywhere you go/i)
    })

    test('should offer 11 languages and translate the landing', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')

      const select = page.locator('#langSelect')
      const values = await select
        .locator('option')
        .evaluateAll((options) => options.map((option) => option.value))
      expect(values).toEqual([
        'en',
        'es',
        'eu',
        'de',
        'fr',
        'it',
        'pt',
        'ja',
        'ko',
        'ru',
        'zh'
      ])

      await expect(page.locator('body')).not.toContainText('12 Languages')

      await selectLandingLang(page, 'ja')
      await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
      await expect(page.locator('h1').first()).toContainText(
        /あなたの音楽ライブラリ/
      )

      await selectLandingLang(page, 'zh')
      await expect(page.locator('html')).toHaveAttribute('lang', 'zh')
      await expect(page.locator('h1').first()).toContainText(/你的音乐库/)

      expect(errors).toEqual([])
    })

    test('should localize iconised PC and Mobile platform selectors', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')

      const pcButton = page.locator('#ep-platform-pc')
      const mobileButton = page.locator('#ep-platform-mobile')
      await expect(pcButton).toHaveAttribute('data-ep-platform', 'pc')
      await expect(mobileButton).toHaveAttribute('data-ep-platform', 'mobile')
      await expect(pcButton.locator('svg[width="15"][height="15"]')).toHaveCount(
        1
      )
      await expect(
        mobileButton.locator('svg[width="15"][height="15"]')
      ).toHaveCount(1)
      await expect(pcButton.locator('svg')).toHaveAttribute(
        'aria-hidden',
        'true'
      )

      const labels = [
        ['en', 'PC', 'Mobile'],
        ['es', 'PC', 'Móvil'],
        ['eu', 'PC', 'Mugikorra'],
        ['de', 'PC', 'Mobil'],
        ['fr', 'PC', 'Mobile'],
        ['it', 'PC', 'Mobile'],
        ['pt', 'PC', 'Móvel'],
        ['ja', 'PC', 'モバイル'],
        ['ko', 'PC', '모바일'],
        ['ru', 'PC', 'Мобильный'],
        ['zh', 'PC', '移动端']
      ]
      for (const [lang, pcLabel, mobileLabel] of labels) {
        await selectLandingLang(page, lang)
        await expect(page.locator('html')).toHaveAttribute('lang', lang)
        await expect(pcButton).toContainText(pcLabel)
        await expect(mobileButton).toContainText(mobileLabel)
      }

      expect(errors).toEqual([])
    })

    test('should present ubiquitous multi-device playback and Drive sync messaging', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')

      const subtitle = page.locator('.hero-subtitle')
      await expect(subtitle).toContainText(/ubiquitous music player/i)
      await expect(subtitle).toContainText(/PC, mobile, web and Wear OS/i)
      await expect(subtitle).toContainText(/run without your phone/i)
      await expect(subtitle).toContainText(/Google Drive/i)

      const stats = page.locator('.hero-stats')
      await expect(stats).toContainText('PC · Mobile · Web · Wear OS')
      await expect(stats).toContainText('8 Visualizers & Lyrics')
      await expect(stats).toContainText('Google Drive Sync')

      const featureCards = page.locator('#features .bento-card')
      await expect(featureCards).toHaveCount(5)
      const primaryFeature = featureCards.first()
      await expect(primaryFeature).toContainText(
        /Ubiquitous Playback & Drive Sync/i
      )
      await expect(primaryFeature).toContainText(/Wear OS/i)
      await expect(primaryFeature).toContainText(/without your phone/i)
      await expect(primaryFeature).toContainText(/Google Drive/i)

      const download = page.locator('#download')
      await expect(download).toContainText(/Windows 10 \/ 11/i)
      await expect(download).toContainText(/Android & Wear OS/i)
      await expect(download).toContainText(/Web & Linux/i)
      await expect(download).toContainText(/Microsoft Store/i)
      await expect(download).toContainText(/Google Play/i)
      await expect(download).toContainText(/GitHub/i)

      await expect(page.locator('#privacy .trust-item')).toHaveCount(4)

      expect(errors).toEqual([])
    })

    test('should switch the carousel between PC and Mobile screenshots', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')
      const manifest = await readEpThemeManifest(page)
      expect(manifest).toBeTruthy()
      const pcEntry = manifest.pc.midnight['01_library.webp']
      const mobileEntry = manifest.mobile.midnight['01_library.webp']

      const carousel = page.locator('#ep-carousel')
      const counter = carousel.locator('[data-carousel-counter]')
      const pcButton = page.locator('[data-ep-platform="pc"]')
      const mobileButton = page.locator('[data-ep-platform="mobile"]')

      await expect(counter).toHaveText('1 / 5')
      await expect(pcButton).toHaveAttribute('aria-pressed', 'true')
      await expect(mobileButton).toHaveAttribute('aria-pressed', 'false')
      await expect(pcButton.locator('svg')).toHaveCount(1)
      await expect(mobileButton.locator('svg')).toHaveCount(1)

      let activeSlide = carousel.locator('.carousel-slide.is-active')
      await expect(activeSlide).toHaveAttribute('data-platform', 'pc')
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'src',
        pcEntry.src
      )
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'data-ep-theme-id',
        'midnight'
      )
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'data-ep-theme-file',
        '01_library.webp'
      )
      const pcSrc = await activeSlide.locator('img').getAttribute('src')

      await mobileButton.click()
      await expect(mobileButton).toHaveAttribute('aria-pressed', 'true')
      await expect(pcButton).toHaveAttribute('aria-pressed', 'false')
      await expect(counter).toHaveText('1 / 3')
      await expect(carousel.locator('[data-carousel-dot]:visible')).toHaveCount(
        3
      )
      await expect(carousel.locator('.carousel-slide.is-active')).toHaveCount(1)

      activeSlide = carousel.locator('.carousel-slide.is-active')
      await expect(activeSlide).toHaveAttribute('data-platform', 'mobile')
      await expect(activeSlide).toHaveAttribute('data-orientation', 'portrait')
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'src',
        mobileEntry.src
      )
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'data-ep-theme-id',
        'midnight'
      )
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'data-ep-theme-file',
        '01_library.webp'
      )
      const mobileSrc = await activeSlide.locator('img').getAttribute('src')
      expect(mobileSrc).not.toBe(pcSrc)

      await carousel.locator('[data-carousel-prev]').click()
      await expect(counter).toHaveText('3 / 3')
      await carousel.locator('[data-carousel-next]').click()
      await expect(counter).toHaveText('1 / 3')

      await pcButton.click()
      await expect(counter).toHaveText('1 / 5')
      activeSlide = carousel.locator('.carousel-slide.is-active')
      await expect(activeSlide).toHaveAttribute('data-platform', 'pc')
      await expect(activeSlide).toHaveAttribute('data-slide-index', '0')

      expect(errors).toEqual([])
    })

    test('should show all three mobile screenshots side by side on desktop and one at a time on phone', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.setViewportSize({ width: 1280, height: 800 })
      await page.goto('/eplayer-nova/')
      const manifest = await readEpThemeManifest(page)
      expect(manifest).toBeTruthy()

      const carousel = page.locator('#ep-carousel')
      const counter = carousel.locator('[data-carousel-counter]')
      await page.locator('#ep-platform-mobile').click()
      await expect(carousel).toHaveAttribute('data-platform', 'mobile')

      const visibleMobileSlides = carousel.locator(
        '[data-carousel-slide][data-platform="mobile"]:visible'
      )
      await expect(visibleMobileSlides).toHaveCount(3)

      const gridColumns = await carousel
        .locator('.carousel-track')
        .evaluate((element) =>
          globalThis
            .getComputedStyle(element)
            .gridTemplateColumns.split(' ')
            .filter(Boolean).length
        )
      expect(gridColumns).toBe(3)

      const slideBoxes = await visibleMobileSlides.evaluateAll((slides) =>
        slides.map((slide) => {
          const box = slide.getBoundingClientRect()
          return { top: box.top, left: box.left, width: box.width }
        })
      )
      expect(Math.abs(slideBoxes[0].top - slideBoxes[1].top)).toBeLessThan(3)
      expect(Math.abs(slideBoxes[0].top - slideBoxes[2].top)).toBeLessThan(3)
      expect(slideBoxes[1].left).toBeGreaterThan(
        slideBoxes[0].left + slideBoxes[0].width - 1
      )
      expect(slideBoxes[2].left).toBeGreaterThan(
        slideBoxes[1].left + slideBoxes[1].width - 1
      )

      const imageStyles = await visibleMobileSlides
        .locator('img')
        .evaluateAll((images) =>
          images.map((image) => ({
            objectFit: globalThis.getComputedStyle(image).objectFit,
            complete: image.complete
          }))
        )
      expect(imageStyles).toHaveLength(3)
      for (const style of imageStyles) {
        expect(style.objectFit).toBe('contain')
        expect(style.complete).toBe(true)
      }

      const activeSlide = carousel.locator('.carousel-slide.is-active')
      await expect(activeSlide).toHaveAttribute('data-slide-index', '0')
      await expect
        .poll(() =>
          activeSlide.evaluate(
            (slide) => globalThis.getComputedStyle(slide).borderTopColor
          )
        )
        .toBe('rgb(208, 188, 255)')

      // Any visible mobile card opens the lightbox with its own screenshot
      await visibleMobileSlides
        .nth(1)
        .locator('.carousel-media')
        .click()
      await expect(page.locator('#lightbox')).toHaveClass(/open/)
      await expect(page.locator('#lightbox-img')).toHaveAttribute(
        'src',
        manifest.mobile.midnight['02_now_playing.webp'].fullSrc
      )
      await page.locator('#lightbox-close').click()
      await expect(page.locator('#lightbox')).not.toHaveClass(/open/)

      // Clicking a visible card caption moves focus cleanly
      await visibleMobileSlides.nth(2).locator('.carousel-caption').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '2')
      await expect(counter).toHaveText('3 / 3')

      await carousel.locator('[data-carousel-prev]').click()
      await expect(counter).toHaveText('2 / 3')
      await expect(activeSlide).toHaveAttribute('data-slide-index', '1')
      await carousel.locator('[data-carousel-next]').click()
      await expect(counter).toHaveText('3 / 3')
      await carousel.locator('[data-carousel-next]').click()
      await expect(counter).toHaveText('1 / 3')

      // On phone widths it returns to a one-at-a-time carousel
      await page.setViewportSize({ width: 390, height: 844 })
      await page.locator('#ep-platform-pc').click()
      await page.locator('#ep-platform-mobile').click()
      await expect(counter).toHaveText('1 / 3')
      await expect(visibleMobileSlides).toHaveCount(1)
      await carousel.locator('[data-carousel-next]').click()
      await expect(counter).toHaveText('2 / 3')
      await expect(visibleMobileSlides).toHaveCount(1)
      await expect(activeSlide).toHaveAttribute('data-slide-index', '1')

      expect(errors).toEqual([])
    })

    test('should expose the 8 real theme packs and switch carousel screenshots', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')
      const manifest = await readEpThemeManifest(page)
      expect(manifest).toBeTruthy()

      const carousel = page.locator('#ep-carousel')
      const activeSlide = carousel.locator('.carousel-slide.is-active')
      const activeImage = activeSlide.locator('img')
      const activeMedia = activeSlide.locator('.carousel-media')
      const themeName = page.locator('[data-ep-theme-name]')
      const themeButtons = page.locator('[data-ep-theme-option]')

      const expectThemeImage = async (platform, themeId, file) => {
        const entry = manifest[platform][themeId][file]
        expect(entry).toBeTruthy()
        await expect(activeImage).toHaveAttribute('data-ep-theme-id', themeId)
        await expect(activeImage).toHaveAttribute('data-ep-theme-file', file)
        await expect(activeImage).toHaveAttribute('src', entry.src)
        await expect(activeImage).toHaveAttribute(
          'sizes',
          platform === 'pc'
            ? '(max-width: 760px) 100vw, 1020px'
            : '(max-width: 760px) 75vw, 310px'
        )
        const srcset = await activeImage.getAttribute('srcset')
        expectResponsiveSrcset(
          srcset,
          platform === 'pc' ? [480, 800, 1280] : [240, 412]
        )
        expect(parseSrcset(srcset)).toEqual(parseSrcset(entry.srcset))
        await expect(activeMedia).toHaveAttribute(
          'data-lightbox-src',
          entry.fullSrc
        )
        await expect
          .poll(() =>
            activeImage.evaluate(
              (image) => image.complete && image.naturalWidth > 0
            )
          )
          .toBe(true)
        return entry
      }

      await expect(themeButtons).toHaveCount(8)
      const ids = await themeButtons.evaluateAll((buttons) =>
        buttons.map((button) => button.getAttribute('data-ep-theme-option'))
      )
      expect(ids).toEqual([
        'midnight',
        'full_black',
        'neon_drive',
        'terminal',
        'daylight',
        'arctic',
        'cloud',
        'pearl'
      ])

      const readLandingThemeState = () =>
        page.evaluate(() => {
          const style = globalThis.getComputedStyle(globalThis.document.body)
          const rootStyle = globalThis.getComputedStyle(
            globalThis.document.documentElement
          )
          const meta = globalThis.document.querySelector(
            'meta[name="theme-color"]'
          )
          return {
            epTheme: globalThis.document.documentElement.dataset.epTheme || '',
            theme: globalThis.document.documentElement.dataset.theme || '',
            themeColor: (meta?.getAttribute('content') || '').toLowerCase(),
            background: style.backgroundColor,
            rootBackground: rootStyle.backgroundColor,
            accent: style.getPropertyValue('--app-accent').trim().toLowerCase(),
            text: style.getPropertyValue('--app-text').trim().toLowerCase(),
            font: style.fontFamily
          }
        })

      const hexToRgb = (hex) => {
        const value = hex.replace('#', '')
        const r = Number.parseInt(value.slice(0, 2), 16)
        const g = Number.parseInt(value.slice(2, 4), 16)
        const b = Number.parseInt(value.slice(4, 6), 16)
        return `rgb(${r}, ${g}, ${b})`
      }

      const expectLandingTheme = async (theme) => {
        await expect
          .poll(async () => {
            const state = await readLandingThemeState()
            return {
              epTheme: state.epTheme,
              theme: state.theme,
              themeColor: state.themeColor,
              background: state.background,
              rootBackground: state.rootBackground,
              accent: state.accent,
              text: state.text
            }
          })
          .toEqual({
            epTheme: theme.id,
            theme: theme.mode,
            themeColor: theme.bg.toLowerCase(),
            background: hexToRgb(theme.bg),
            rootBackground: hexToRgb(theme.bg),
            accent: theme.accent.toLowerCase(),
            text: theme.text.toLowerCase()
          })
        await expect
          .poll(async () => (await readLandingThemeState()).font)
          .toContain(theme.font)
      }

      await expect(themeName).toHaveText('Midnight')
      const midnightEntry = await expectThemeImage(
        'pc',
        'midnight',
        '01_library.webp'
      )
      expect(midnightEntry.src).toMatch(/^\/_astro\/.+\.webp$/)
      expectResponsiveSrcset(midnightEntry.srcset, [480, 800, 1280])
      expectResponsiveSrcset(
        manifest.mobile.midnight['01_library.webp'].srcset,
        [240, 412]
      )
      await expectLandingTheme({
        id: 'midnight',
        name: 'Midnight',
        mode: 'dark',
        bg: '#141218',
        accent: '#D0BCFF',
        text: '#E6E0E9',
        font: 'Inter'
      })

      const themes = [
        {
          id: 'full_black',
          name: 'Full Black',
          mode: 'dark',
          bg: '#000000',
          accent: '#FFFFFF',
          text: '#FFFFFF',
          font: 'Inter'
        },
        {
          id: 'neon_drive',
          name: 'Neon Drive',
          mode: 'dark',
          bg: '#0A0A1A',
          accent: '#FF007F',
          text: '#FFF0FF',
          font: 'Space Grotesk'
        },
        {
          id: 'daylight',
          name: 'Daylight',
          mode: 'light',
          bg: '#FAF6F0',
          accent: '#5C4B3A',
          text: '#231C16',
          font: 'Plus Jakarta Sans'
        },
        {
          id: 'arctic',
          name: 'Arctic',
          mode: 'light',
          bg: '#F5F9FF',
          accent: '#1565C0',
          text: '#0D1B2A',
          font: 'Inter'
        },
        {
          id: 'cloud',
          name: 'Cloud',
          mode: 'light',
          bg: '#F8F8FA',
          accent: '#4A6F94',
          text: '#2C2C2E',
          font: 'Inter'
        },
        {
          id: 'pearl',
          name: 'Pearl',
          mode: 'light',
          bg: '#FBFBFD',
          accent: '#3A3A3C',
          text: '#1C1C1E',
          font: 'Inter'
        },
        {
          id: 'terminal',
          name: 'Terminal',
          mode: 'dark',
          bg: '#0C0C0C',
          accent: '#00FF41',
          text: '#D6FFE0',
          font: 'JetBrains Mono'
        }
      ]
      const pcSources = new Set()
      for (const theme of themes) {
        await page.locator(`[data-ep-theme-option="${theme.id}"]`).click()
        await expect(
          page.locator(`[data-ep-theme-option="${theme.id}"]`)
        ).toHaveAttribute('aria-pressed', 'true')
        await expect(themeName).toHaveText(theme.name)
        const entry = await expectThemeImage(
          'pc',
          theme.id,
          '01_library.webp'
        )
        pcSources.add(entry.src)
        await expectLandingTheme(theme)
      }
      expect(pcSources.size).toBe(themes.length)

      await activeMedia.click()
      await expect(page.locator('#lightbox')).toHaveClass(/open/)
      await expect(page.locator('#lightbox-img')).toHaveAttribute(
        'src',
        manifest.pc.terminal['01_library.webp'].fullSrc
      )
      await page.locator('#lightbox-close').click()

      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '1')
      await expectThemeImage('pc', 'terminal', '02_now_playing.webp')

      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '2')
      await page.locator('[data-ep-theme-option="daylight"]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '0')
      await expectThemeImage('pc', 'daylight', '01_library.webp')

      await page.locator('[data-ep-platform="mobile"]').click()
      await expect(activeSlide).toHaveAttribute('data-platform', 'mobile')
      await expectThemeImage('mobile', 'daylight', '01_library.webp')

      await page.locator('[data-ep-theme-option="neon_drive"]').click()
      await expectThemeImage('mobile', 'neon_drive', '01_library.webp')
      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '1')
      await expectThemeImage('mobile', 'neon_drive', '02_now_playing.webp')
      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '2')
      await page.locator('[data-ep-theme-option="terminal"]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '0')
      await expectThemeImage('mobile', 'terminal', '01_library.webp')
      await expectLandingTheme(themes[themes.length - 1])

      const storedTheme = await page.evaluate(() =>
        globalThis.localStorage.getItem('eplayer-nova-theme')
      )
      expect(storedTheme).toBe('terminal')

      await page.reload()
      await expect(themeName).toHaveText('Terminal')
      await expectThemeImage('pc', 'terminal', '01_library.webp')
      await expectLandingTheme(themes[themes.length - 1])

      // Light themes restore data-theme="light" from the inline boot script
      await page.locator('[data-ep-theme-option="daylight"]').click()
      await expectLandingTheme({
        id: 'daylight',
        name: 'Daylight',
        mode: 'light',
        bg: '#FAF6F0',
        accent: '#5C4B3A',
        text: '#231C16',
        font: 'Plus Jakarta Sans'
      })
      await page.reload()
      await expect(themeName).toHaveText('Daylight')
      await expect(page.locator('html')).toHaveAttribute(
        'data-ep-theme',
        'daylight'
      )
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
      await expectThemeImage('pc', 'daylight', '01_library.webp')
      await expectLandingTheme({
        id: 'daylight',
        name: 'Daylight',
        mode: 'light',
        bg: '#FAF6F0',
        accent: '#5C4B3A',
        text: '#231C16',
        font: 'Plus Jakarta Sans'
      })

      expect(errors).toEqual([])
    })

    test('should serve responsive theme images and preload remaining themes in background', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      const requestedUrls = []
      page.on('request', (request) => {
        requestedUrls.push(request.url())
      })

      await page.goto('/eplayer-nova/')
      const manifest = await readEpThemeManifest(page)
      expect(manifest).toBeTruthy()

      const themeIds = [
        'midnight',
        'full_black',
        'neon_drive',
        'terminal',
        'daylight',
        'arctic',
        'cloud',
        'pearl'
      ]
      for (const platform of ['pc', 'mobile']) {
        expect(Object.keys(manifest[platform]).sort()).toEqual(
          [...themeIds].sort()
        )
        for (const themeId of themeIds) {
          for (const file of ['01_library.webp', '02_now_playing.webp']) {
            const entry = manifest[platform][themeId][file]
            expect(entry).toBeTruthy()
            expect(entry.src).toMatch(/^\/_astro\/[^/]+\.webp$/)
            expect(entry.fullSrc).toMatch(/^\/_astro\/[^/]+\.webp$/)
            expectResponsiveSrcset(
              entry.srcset,
              platform === 'pc' ? [480, 800, 1280] : [240, 412]
            )
            expect(entry.sizes).toBe(
              platform === 'pc'
                ? '(max-width: 760px) 100vw, 1020px'
                : '(max-width: 760px) 75vw, 310px'
            )
            const entries = parseSrcset(entry.srcset)
            expect(entry.fullSrc).toBe(entries[entries.length - 1].url)
          }
        }
      }

      const activeImage = page.locator(
        '#ep-carousel .carousel-slide.is-active img'
      )
      expectResponsiveSrcset(await activeImage.getAttribute('srcset'), [
        480, 800, 1280
      ])
      await expect(activeImage).toHaveAttribute(
        'sizes',
        '(max-width: 760px) 100vw, 1020px'
      )
      await expect(activeImage).toHaveAttribute('data-ep-theme-id', 'midnight')

      const hiddenMobileImage = page
        .locator(
          '#ep-carousel .carousel-slide[data-platform="mobile"] img[data-ep-theme-file]'
        )
        .first()
      expectResponsiveSrcset(
        await hiddenMobileImage.getAttribute('srcset'),
        [240, 412]
      )
      await expect(hiddenMobileImage).toHaveAttribute(
        'sizes',
        '(max-width: 760px) 75vw, 310px'
      )
      await expect(hiddenMobileImage).toHaveAttribute(
        'data-ep-theme-id',
        'midnight'
      )

      const waitForRequest = async (entry) => {
        const variantUrls = parseSrcset(entry.srcset).map((item) => item.url)
        variantUrls.push(entry.src, entry.fullSrc)
        await expect
          .poll(
            () =>
              requestedUrls.some((url) =>
                variantUrls.some((variant) => url.endsWith(variant))
              ),
            { timeout: 10000 }
          )
          .toBe(true)
      }

      await waitForRequest(manifest.pc.neon_drive['01_library.webp'])
      await waitForRequest(manifest.pc.terminal['02_now_playing.webp'])
      await waitForRequest(manifest.mobile.midnight['01_library.webp'])
      await waitForRequest(manifest.mobile.midnight['02_now_playing.webp'])

      await page.locator('[data-ep-theme-option="full_black"]').click()
      const carousel = page.locator('#ep-carousel')
      const activeSlide = carousel.locator('.carousel-slide.is-active')
      const activeMedia = activeSlide.locator('.carousel-media')

      const fullBlackLibrary = manifest.pc.full_black['01_library.webp']
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'src',
        fullBlackLibrary.src
      )
      await expect
        .poll(() =>
          activeSlide
            .locator('img')
            .evaluate((image) => image.complete && image.naturalWidth > 0)
        )
        .toBe(true)
      await activeMedia.click()
      await expect(page.locator('#lightbox-img')).toHaveAttribute(
        'src',
        fullBlackLibrary.fullSrc
      )
      await page.locator('#lightbox-close').click()

      await carousel.locator('[data-carousel-next]').click()
      const fullBlackPlaying = manifest.pc.full_black['02_now_playing.webp']
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'src',
        fullBlackPlaying.src
      )
      await expect
        .poll(() =>
          activeSlide
            .locator('img')
            .evaluate((image) => image.complete && image.naturalWidth > 0)
        )
        .toBe(true)
      await activeMedia.click()
      await expect(page.locator('#lightbox-img')).toHaveAttribute(
        'src',
        fullBlackPlaying.fullSrc
      )
      await page.locator('#lightbox-close').click()

      expect(errors).toEqual([])
    })

    test('should render carousel screenshots fully without cropping', async ({
      page
    }) => {
      const landingPaths = ['/yex/', '/eplayer-nova/', '/simple-btc/', '/novasync/']

      for (const path of landingPaths) {
        await page.goto(path)
        const activeSlide = page.locator(
          '[data-carousel] .carousel-slide.is-active'
        )
        const activeImage = activeSlide.locator('img').first()
        await expect(activeImage).toBeVisible()

        const styles = await activeImage.evaluate((image) => {
          const style = globalThis.getComputedStyle(image)
          const media = image.closest('.carousel-media')
          return {
            objectFit: style.objectFit,
            maxHeight: Number.parseFloat(style.maxHeight),
            mediaBackground: media
              ? globalThis.getComputedStyle(media).backgroundColor
              : ''
          }
        })

        expect(styles.objectFit, path).toBe('contain')
        expect(styles.maxHeight, path).toBeLessThanOrEqual(600)
        expect(styles.mediaBackground, path).not.toBe('rgba(0, 0, 0, 0)')
      }

      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/eplayer-nova/')
      const mobileStyles = await page
        .locator('[data-carousel] .carousel-slide.is-active img')
        .first()
        .evaluate((image) => {
          const style = globalThis.getComputedStyle(image)
          return { objectFit: style.objectFit, maxHeight: style.maxHeight }
        })
      expect(mobileStyles.objectFit).toBe('contain')
      expect(mobileStyles.maxHeight).toBe('560px')
    })

    test('should keep the OS switch and theme picker in one compact bar above the carousel', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')

      const toolbar = page.locator('.ep-showcase-toolbar')
      const carousel = page.locator('#ep-carousel')
      await expect(toolbar).toHaveCount(1)
      await expect(toolbar).toBeVisible()

      const platformSwitch = toolbar.locator('.ep-platform-switch')
      const themePicker = toolbar.locator('.ep-theme-picker')
      await expect(platformSwitch).toBeVisible()
      await expect(themePicker).toBeVisible()
      await expect(platformSwitch.locator('[data-ep-platform]')).toHaveCount(2)

      const themeButtons = themePicker.locator('[data-ep-theme-option]')
      await expect(themeButtons).toHaveCount(8)
      const buttonMeta = await themeButtons.evaluateAll((buttons) =>
        buttons.map((button) => ({
          title: button.getAttribute('title'),
          ariaLabel: button.getAttribute('aria-label'),
          ariaPressed: button.getAttribute('aria-pressed'),
          width: button.getBoundingClientRect().width,
          height: button.getBoundingClientRect().height
        }))
      )
      for (const meta of buttonMeta) {
        expect(meta.title).toBeTruthy()
        expect(meta.ariaLabel).toBe(meta.title)
        expect(['true', 'false']).toContain(meta.ariaPressed)
        expect(meta.width).toBeCloseTo(22, 0)
        expect(meta.height).toBeCloseTo(22, 0)
      }
      await expect(themePicker.locator('[data-ep-theme-name]')).toHaveText(
        'Midnight'
      )
      const activeRing = await themePicker
        .locator('[data-ep-theme-option][aria-pressed="true"]')
        .evaluate((button) => globalThis.getComputedStyle(button).boxShadow)
      expect(activeRing).not.toBe('none')

      const platformButtonBox = await platformSwitch
        .locator('[data-ep-platform]')
        .first()
        .boundingBox()
      expect(platformButtonBox.height).toBeGreaterThanOrEqual(28)
      expect(platformButtonBox.height).toBeLessThanOrEqual(34)

      const toolbarBox = await toolbar.boundingBox()
      const switchBox = await platformSwitch.boundingBox()
      const pickerBox = await themePicker.boundingBox()
      const carouselBox = await carousel.boundingBox()
      const viewport = page.viewportSize()
      const isDesktop = !viewport || viewport.width >= 768
      expect(toolbarBox.height).toBeGreaterThanOrEqual(36)
      expect(toolbarBox.y + toolbarBox.height).toBeLessThanOrEqual(
        carouselBox.y + 1
      )
      if (isDesktop) {
        expect(toolbarBox.height).toBeLessThanOrEqual(48)
        expect(Math.abs(switchBox.y - pickerBox.y)).toBeLessThan(10)
        expect(pickerBox.x).toBeGreaterThan(switchBox.x)
      } else {
        expect(toolbarBox.height).toBeLessThanOrEqual(96)
      }

      expect(errors).toEqual([])
    })
  })

  test.describe('NovaSync landing features', () => {
    test.use({ locale: 'en-US' })

    test('should expose its own SVG favicon on landing and privacy pages', async ({
      page
    }) => {
      for (const path of ['/novasync/', '/novasync/privacy/']) {
        await page.goto(path)
        await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
          'href',
          '/novasync/logo.svg'
        )
      }
    })

    test('should render a clean hero, required download links and version labels', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/novasync/')

      await expect(page.locator('.hero-pill, .hero .badge')).toHaveCount(0)
      await expect(page.locator('h1').first()).toContainText(
        /Keep your folders in sync on Windows, quietly/i
      )

      await expect(
        page.locator(
          'a[href="https://apps.microsoft.com/detail/9PBMXK37RLGM"]'
        )
      ).not.toHaveCount(0)
      await expect(
        page.locator(
          'a[href="https://github.com/haritzmedina/novasync/releases/latest"]'
        )
      ).not.toHaveCount(0)
      await expect(
        page.locator('a[href="https://github.com/haritzmedina/novasync"]')
      ).not.toHaveCount(0)
      await expect(page.locator('[data-release-version]')).toHaveCount(2)
      await expect(
        page.locator('footer a[href="/novasync/privacy/"]')
      ).toHaveCount(1)

      expect(errors).toEqual([])
    })

    test('should offer English, Spanish and Basque with localStorage persistence', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/novasync/')

      const select = page.locator('#langSelect')
      const values = await select
        .locator('option')
        .evaluateAll((options) => options.map((option) => option.value))
      expect(values).toEqual(['en', 'es', 'eu'])

      await selectLandingLang(page, 'es')
      await expect(page.locator('html')).toHaveAttribute('lang', 'es')
      await expect(page.locator('h1').first()).toContainText(
        /Mantén tus carpetas sincronizadas en Windows, sin ruido/i
      )
      const stored = await page.evaluate(() =>
        globalThis.localStorage.getItem('novasync-lang')
      )
      expect(stored).toBe('es')

      await page.reload()
      await expect(page.locator('html')).toHaveAttribute('lang', 'es')
      await expect(page.locator('h1').first()).toContainText(
        /Mantén tus carpetas sincronizadas/i
      )

      await selectLandingLang(page, 'eu')
      await expect(page.locator('html')).toHaveAttribute('lang', 'eu')
      await expect(page.locator('h1').first()).toContainText(
        /Mantendu zure karpetak Windows-en sinkronizatuta/i
      )

      expect(errors).toEqual([])
    })

    test('should serve a real privacy policy page with contact and GitHub Issues', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/novasync/privacy/')

      await expect(page.locator('h1')).toContainText(/Privacy Policy/i)
      const main = page.locator('main.legal-main')
      await expect(main).toContainText(
        '%USERPROFILE%\\.novasync\\novasync.db'
      )
      await expect(main).toContainText(/DPAPI/)
      await expect(
        page.locator('a[href="mailto:me@haritzmedina.com"]').first()
      ).toBeVisible()
      await expect(
        page.locator(
          'a[href="https://github.com/haritzmedina/novasync/issues"]'
        )
      ).toBeVisible()

      expect(errors).toEqual([])
    })
  })

  const legalRedirects = [
    {
      from: '/eplayer-nova/privacy.html',
      to: '/eplayer-nova/privacy/',
      heading: /Privacy Policy/i
    },
    {
      from: '/eplayer-nova/terms.html',
      to: '/eplayer-nova/terms/',
      heading: /Terms of Service/i
    },
    {
      from: '/simple-btc/privacy.html',
      to: '/simple-btc/privacy/',
      heading: /Privacy Policy/i
    },
    {
      from: '/novasync/privacy.html',
      to: '/novasync/privacy/',
      heading: /Privacy Policy/i
    }
  ]

  for (const redirect of legalRedirects) {
    test(`should redirect ${redirect.from} to ${redirect.to}`, async ({
      page
    }) => {
      await page.goto(redirect.from)
      await expectPathname(page, redirect.to)
      await expect(page.locator('h1')).toContainText(redirect.heading)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://haritzmedina.com${redirect.to}`
      )
    })
  }
})

test.describe('AI Discovery & Agent SEO', () => {
  const llmsFiles = [
    {
      path: '/llms.txt',
      expected: [
        '# Haritz Medina',
        'https://haritzmedina.com/api/index.json',
        'https://haritzmedina.com/.well-known/ai-index.json',
        'https://haritzmedina.com/llms-full.txt',
        'https://haritzmedina.com/eplayer-nova/llms.txt',
        'https://haritzmedina.com/assets/docs/phd-thesis-summary.md',
        'https://haritzmedina.com/research/publications.bib'
      ]
    },
    {
      path: '/llms-full.txt',
      expected: [
        '# Haritz Medina — Full Context',
        'Full Biography',
        'Elecnor',
        'EPlayer Nova',
        'Does EPlayer Nova upload my music files to Google Drive?',
        'NovaSync',
        'Windows Task Scheduler',
        'SimpleBTC',
        'non-custodial',
        'WACline',
        'reuse platform for the development of web annotation tools for review',
        'SheetChat',
        'Web Augmentation',
        'https://raw.githubusercontent.com/haritzmedina/yex/main/llms.txt'
      ]
    },
    {
      path: '/eplayer-nova/llms.txt',
      expected: [
        '# EPlayer Nova',
        'Google Drive',
        'Wear OS',
        '## FAQ',
        'drive.appdata'
      ]
    },
    {
      path: '/yex/llms.txt',
      expected: [
        '# yex',
        'https://raw.githubusercontent.com/haritzmedina/yex/main/llms.txt',
        'config.toml',
        'Does yex support long file paths?',
        '## FAQ'
      ]
    },
    {
      path: '/novasync/llms.txt',
      expected: [
        '# NovaSync',
        'Task Scheduler',
        'DPAPI',
        'SMB/NAS',
        '## FAQ'
      ]
    },
    {
      path: '/simple-btc/llms.txt',
      expected: [
        '# SimpleBTC',
        'non-custodial',
        'Lightning',
        'BIP-39',
        '## FAQ'
      ]
    }
  ]

  const markdownPages = [
    {
      path: '/index.md',
      expected: ['# Haritz Medina', '## Welcome', 'https://haritzmedina.com/']
    },
    {
      path: '/about.md',
      expected: ['# About me', 'Elecnor', 'University of the Basque Country']
    },
    {
      path: '/projects.md',
      expected: ['# Development projects', 'EPlayer Nova', 'yex', 'NovaSync']
    },
    {
      path: '/research.md',
      expected: [
        '# Scientific Contributions and Theses',
        'WACline',
        'phd-thesis.md',
        'publications.bib'
      ]
    },
    {
      path: '/eplayer-nova/index.md',
      expected: ['# EPlayer Nova', 'Google Drive', 'Wear OS', '## FAQ']
    },
    {
      path: '/yex/index.md',
      expected: ['# yex', 'config.toml', 'Rust', '## FAQ']
    },
    {
      path: '/novasync/index.md',
      expected: ['# NovaSync', 'Task Scheduler', 'DPAPI', '## FAQ']
    },
    {
      path: '/simple-btc/index.md',
      expected: ['# SimpleBTC', 'non-custodial', 'Lightning', '## FAQ']
    }
  ]

  test('serves agent text and markdown mirrors with real content', async ({
    request
  }) => {
    for (const file of llmsFiles) {
      const response = await request.get(file.path)
      expect(response.status(), file.path).toBe(200)
      const text = await response.text()
      expect(text.length, file.path).toBeGreaterThan(500)
      for (const expected of file.expected) {
        expect(text, `${file.path} should contain ${expected}`).toContain(
          expected
        )
      }
    }

    for (const page of markdownPages) {
      const response = await request.get(page.path)
      expect(response.status(), page.path).toBe(200)
      const text = await response.text()
      expect(text.startsWith('---\n'), page.path).toBe(true)
      for (const field of ['title:', 'canonical:', 'llms_txt:', 'json_api:']) {
        expect(text, `${page.path} frontmatter`).toContain(field)
      }
      for (const expected of page.expected) {
        expect(text, `${page.path} should contain ${expected}`).toContain(
          expected
        )
      }
      expect(text, page.path).not.toMatch(
        /<(div|p|a|span|strong|em|code)\b/
      )
    }
  })

  test('serves structured JSON agent endpoints and agent sitemap', async ({
    request
  }) => {
    const indexResponse = await request.get('/api/index.json')
    expect(indexResponse.status()).toBe(200)
    expect(indexResponse.headers()['content-type']).toContain(
      'application/json'
    )
    const indexData = await indexResponse.json()
    expect(indexData.schema_version).toBeTruthy()
    expect(indexData.site.name).toBe('Haritz Medina')
    expect(indexData.site.url).toBe('https://haritzmedina.com/')
    expect(indexData.site.languages).toEqual(['en', 'es', 'eu'])
    expect(indexData.site.llms_txt).toBe('https://haritzmedina.com/llms.txt')
    expect(indexData.site.llms_full_txt).toBe(
      'https://haritzmedina.com/llms-full.txt'
    )
    expect(indexData.site.sitemap_xml).toBe(
      'https://haritzmedina.com/sitemap-index.xml'
    )
    expect(indexData.site.publications_bib).toBe(
      'https://haritzmedina.com/research/publications.bib'
    )

    expect(indexData.pages.map((page) => page.id)).toEqual([
      'home',
      'about',
      'projects',
      'research'
    ])
    for (const page of indexData.pages) {
      expect(page.html_url).toMatch(/^https:\/\/haritzmedina\.com\//)
      expect(page.markdown_url).toMatch(/\.md$/)
      expect(page.json_url).toMatch(/^https:\/\/haritzmedina\.com\/api\/.+\.json$/)
      expect(page.locales).toEqual(['en', 'es', 'eu'])
    }

    expect(indexData.apps.map((app) => app.id)).toEqual([
      'eplayer-nova',
      'yex',
      'novasync',
      'simple-btc'
    ])
    for (const app of indexData.apps) {
      expect(app.name).toBeTruthy()
      expect(app.tagline).toBeTruthy()
      expect(app.platforms.length).toBeGreaterThan(0)
      expect(app.html_url).toBe(`https://haritzmedina.com/${app.id}/`)
      expect(app.markdown_url).toBe(
        `https://haritzmedina.com/${app.id}/index.md`
      )
      expect(app.llms_txt_url).toBe(
        `https://haritzmedina.com/${app.id}/llms.txt`
      )
      expect(app.json_url).toBe(
        `https://haritzmedina.com/api/apps/${app.id}.json`
      )
    }
    expect(indexData.apps.find((app) => app.id === 'yex').upstream_llms_txt).toBe(
      'https://raw.githubusercontent.com/haritzmedina/yex/main/llms.txt'
    )

    expect(indexData.academic_documents).toHaveLength(6)
    const theses = indexData.academic_documents.filter(
      (doc) => doc.type === 'thesis'
    )
    const presentations = indexData.academic_documents.filter(
      (doc) => doc.type === 'presentation'
    )
    expect(theses).toHaveLength(3)
    expect(presentations).toHaveLength(3)
    for (const doc of indexData.academic_documents) {
      expect(doc.id).toBeTruthy()
      expect(doc.title).toBeTruthy()
      expect(doc.language).toBeTruthy()
      expect(doc.pdf_url).toMatch(/^https:\/\/haritzmedina\.com\/assets\/.+\.pdf$/)
      expect(doc.markdown_full_url).toMatch(/\.md$/)
    }
    for (const doc of theses) {
      expect(doc.markdown_summary_url).toMatch(
        /^https:\/\/haritzmedina\.com\/assets\/docs\/.+-summary\.md$/
      )
      expect(doc.slides_markdown_url).toMatch(
        /^https:\/\/haritzmedina\.com\/assets\/docs\/.+\.md$/
      )
    }

    const wellKnownResponse = await request.get('/.well-known/ai-index.json')
    expect(wellKnownResponse.status()).toBe(200)
    expect(wellKnownResponse.headers()['content-type']).toContain(
      'application/json'
    )
    expect(await wellKnownResponse.json()).toEqual(indexData)

    const profileResponse = await request.get('/api/profile.json')
    expect(profileResponse.status()).toBe(200)
    const profileData = await profileResponse.json()
    expect(profileData.name).toBe('Haritz Medina')
    expect(profileData.email).toBe('me@haritzmedina.com')
    expect(profileData.worksFor.name).toBe('Elecnor')
    expect(profileData.alumniOf.name).toContain(
      'University of the Basque Country'
    )
    expect(profileData.knowsAbout).toEqual(
      expect.arrayContaining([
        'Web Development',
        'Distributed Systems',
        'W3C Web Annotation',
        'Software Product Lines',
        'Rust',
        'Flutter'
      ])
    )
    expect(profileData.bio.length).toBeGreaterThanOrEqual(3)
    expect(profileData.trajectory).toHaveLength(10)
    expect(JSON.stringify(profileData.trajectory)).toContain('Grupo Elecnor')
    expect(JSON.stringify(profileData.trajectory)).toContain('IK4-Ikerlan')

    const projectsResponse = await request.get('/api/projects.json')
    expect(projectsResponse.status()).toBe(200)
    const projectsData = await projectsResponse.json()
    expect(projectsData.count).toBeGreaterThanOrEqual(12)
    expect(projectsData.projects.map((project) => project.id)).toEqual(
      expect.arrayContaining([
        'eplayer-nova',
        'yex',
        'novasync',
        'simple-btc',
        'zeroclaw-config',
        'hypothesis-api-client',
        'dca-kraken'
      ])
    )
    const yexProject = projectsData.projects.find(
      (project) => project.id === 'yex'
    )
    expect(yexProject.code_repository).toBe('https://github.com/haritzmedina/yex')

    const researchResponse = await request.get('/api/research.json')
    expect(researchResponse.status()).toBe(200)
    const researchData = await researchResponse.json()
    expect(researchData.publications_bib).toBe(
      'https://haritzmedina.com/research/publications.bib'
    )
    expect(researchData.publications.length).toBeGreaterThanOrEqual(8)
    expect(researchData.theses).toHaveLength(3)
    expect(researchData.academic_documents).toHaveLength(6)
    const wacline = researchData.publications.find(
      (item) => item.id === 'softwarex-wacline'
    )
    expect(wacline.doi).toBe('10.1016/j.softx.2022.101090')
    expect(wacline.url).toBe('https://doi.org/10.1016/j.softx.2022.101090')

    const appExpectations = {
      'eplayer-nova': ['EPlayer Nova', 'Google Drive', 'drive.appdata'],
      yex: ['yex', 'config.toml', '1.4.2'],
      novasync: ['NovaSync', 'DPAPI', 'Task Scheduler'],
      'simple-btc': ['SimpleBTC', 'non-custodial', 'BIP-39']
    }
    for (const [id, expected] of Object.entries(appExpectations)) {
      const response = await request.get(`/api/apps/${id}.json`)
      expect(response.status(), id).toBe(200)
      expect(response.headers()['content-type']).toContain('application/json')
      const data = await response.json()
      expect(data.id).toBe(id)
      expect(data.name).toBe(expected[0])
      expect(data.feature_list.length).toBeGreaterThanOrEqual(3)
      expect(data.faqs.length).toBeGreaterThanOrEqual(3)
      expect(data.faqs.every((faq) => faq.question && faq.answer)).toBe(true)
      expect(data.links.length).toBeGreaterThan(0)
      const serialized = JSON.stringify(data)
      for (const term of expected.slice(1)) {
        expect(serialized, `${id} should include ${term}`).toContain(term)
      }
    }
    const yexAppResponse = await request.get('/api/apps/yex.json')
    const yexApp = await yexAppResponse.json()
    expect(yexApp.upstream_llms_txt).toBe(
      'https://raw.githubusercontent.com/haritzmedina/yex/main/llms.txt'
    )
    expect(yexApp.software_version).toBe('1.4.2')
    expect(yexApp.license).toBe('MIT')
  })

  test('serves academic source files and robots.txt with crawler access', async ({
    request
  }) => {
    const bibResponse = await request.get('/research/publications.bib')
    expect(bibResponse.status()).toBe(200)
    const bib = await bibResponse.text()
    expect(bib).toContain('@phdthesis{medina2022phd')
    expect(bib).toContain('@article{medina2022wacline')
    expect(bib).toContain('10.1016/j.softx.2022.101090')

    const summaryResponse = await request.get(
      '/assets/docs/phd-thesis-summary.md'
    )
    expect(summaryResponse.status()).toBe(200)
    const summary = await summaryResponse.text()
    expect(summary).toContain('Harnessing customization in Web Annotation')
    expect(summary).toContain('WACline')

    const thesisResponse = await request.get('/assets/docs/phd-thesis.md')
    expect(thesisResponse.status()).toBe(200)
    const thesis = await thesisResponse.text()
    expect(thesis).toContain('Harnessing customization in Web Annotation')
    expect(thesis.length).toBeGreaterThan(10000)

    const robotsResponse = await request.get('/robots.txt')
    expect(robotsResponse.status()).toBe(200)
    const robots = await robotsResponse.text()
    expect(robots).not.toContain('/poc/')
    expect(robots).toContain('# LLMs-Txt: https://haritzmedina.com/llms.txt')
    expect(robots).toContain(
      '# Agent-Index: https://haritzmedina.com/api/index.json'
    )
    expect(robots).toContain(
      'Sitemap: https://haritzmedina.com/sitemap-index.xml'
    )
    for (const bot of [
      'GPTBot',
      'OAI-SearchBot',
      'ClaudeBot',
      'PerplexityBot',
      'Google-Extended',
      'Applebot-Extended',
      'CCBot'
    ]) {
      expect(robots, `robots.txt should allow ${bot}`).toContain(
        `User-agent: ${bot}`
      )
    }
  })

  test('exposes invisible discovery links in head of main pages', async ({
    page
  }) => {
    const mainPages = [
      { path: '/', markdown: '/index.md', api: '/api/index.json' },
      { path: '/about/', markdown: '/about.md', api: '/api/profile.json' },
      {
        path: '/projects/',
        markdown: '/projects.md',
        api: '/api/projects.json'
      },
      {
        path: '/research/',
        markdown: '/research.md',
        api: '/api/research.json'
      }
    ]

    for (const item of mainPages) {
      const errors = collectPageErrors(page)
      await page.goto(item.path)
      const head = page.locator('head')
      await expect(
        head.locator('link[rel="alternate"][type="text/markdown"]')
      ).toHaveAttribute('href', item.markdown)
      await expect(
        head.locator('link[rel="alternate"][type="text/plain"]')
      ).toHaveAttribute('href', 'https://haritzmedina.com/llms.txt')
      await expect(
        head.locator('link[rel="alternate"][type="text/plain"]')
      ).toHaveAttribute('title', 'LLM Context Index')
      await expect(head.locator('link[rel="llms"]')).toHaveAttribute(
        'href',
        'https://haritzmedina.com/llms.txt'
      )
      await expect(
        page.locator('footer a[href="/llms.txt"]')
      ).toHaveCount(1)
      await expect(
        head.locator('link[rel="alternate"][type="application/json"]')
      ).toHaveAttribute('href', item.api)
      await expect(
        head.locator('link[rel="alternate"][type="application/json"]')
      ).toHaveAttribute('title', 'Machine-Readable JSON')
      expect(errors).toEqual([])
    }
  })

  test('enriches person, projects and research JSON-LD', async ({ page }) => {
    await page.goto('/')
    const personLd = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent()
    )
    expect(personLd['@type']).toBe('Person')
    expect(personLd.email).toBe('mailto:me@haritzmedina.com')
    expect(personLd.worksFor['@type']).toBe('Organization')
    expect(personLd.worksFor.name).toBe('Elecnor')
    expect(personLd.alumniOf['@type']).toBe('CollegeOrUniversity')
    expect(personLd.alumniOf.name).toContain(
      'University of the Basque Country'
    )
    expect(personLd.knowsAbout).toEqual(
      expect.arrayContaining([
        'Web Development',
        'Distributed Systems',
        'W3C Web Annotation',
        'Software Product Lines',
        'Rust',
        'Flutter'
      ])
    )

    await page.goto('/projects/')
    const projectsLd = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent()
    )
    expect(projectsLd['@type']).toBe('CollectionPage')
    expect(projectsLd.mainEntity['@type']).toBe('ItemList')
    const projectItems = projectsLd.mainEntity.itemListElement.map(
      (entry) => entry.item
    )
    expect(projectItems.length).toBeGreaterThanOrEqual(12)
    expect(
      projectItems.some(
        (item) =>
          item.name === 'EPlayer Nova' &&
          item.codeRepository === 'https://github.com/haritzmedina/EPlayerNova'
      )
    ).toBe(true)
    expect(
      projectItems.some(
        (item) =>
          item.name === 'yex' &&
          item.codeRepository === 'https://github.com/haritzmedina/yex'
      )
    ).toBe(true)
    expect(
      projectItems.some(
        (item) =>
          item.name === 'SimpleBTC' && item.url === 'https://haritzmedina.com/simple-btc/'
      )
    ).toBe(true)

    await page.goto('/research/')
    const researchLd = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent()
    )
    expect(researchLd['@type']).toBe('CollectionPage')
    expect(JSON.stringify(researchLd)).toContain(
      'https://haritzmedina.com/research/publications.bib'
    )
    expect(researchLd.mainEntity['@type']).toBe('ItemList')
    const researchItems = researchLd.mainEntity.itemListElement.map(
      (entry) => entry.item
    )
    expect(researchItems.some((item) => item['@type'] === 'Thesis')).toBe(true)
    expect(
      researchItems.some((item) => item['@type'] === 'ScholarlyArticle')
    ).toBe(true)
    const phd = researchItems.find((item) =>
      item.name.includes('Harnessing customization')
    )
    expect(phd).toBeTruthy()
    expect(phd['@type']).toBe('Thesis')
    const encodings = phd.encoding || []
    expect(
      encodings.some(
        (encoding) =>
          encoding.encodingFormat === 'application/pdf' &&
          encoding.contentUrl.endsWith('/assets/PhD_Thesis.pdf')
      )
    ).toBe(true)
    expect(
      encodings.some(
        (encoding) =>
          encoding.encodingFormat === 'text/markdown' &&
          encoding.contentUrl.endsWith('/assets/docs/phd-thesis.md')
      )
    ).toBe(true)
    expect(
      encodings.some(
        (encoding) =>
          encoding.encodingFormat === 'text/markdown' &&
          encoding.contentUrl.endsWith('/assets/docs/phd-thesis-summary.md')
      )
    ).toBe(true)
  })

  test('exposes landing discovery links, enriched software JSON-LD and FAQPage', async ({
    page
  }) => {
    const landings = [
      { id: 'eplayer-nova', name: 'EPlayer Nova', path: '/eplayer-nova/' },
      { id: 'yex', name: 'yex', path: '/yex/' },
      { id: 'novasync', name: 'NovaSync', path: '/novasync/' },
      { id: 'simple-btc', name: 'SimpleBTC', path: '/simple-btc/' }
    ]

    for (const landing of landings) {
      const errors = collectPageErrors(page)
      await page.goto(landing.path)
      const head = page.locator('head')
      await expect(
        head.locator('link[rel="alternate"][type="text/markdown"]')
      ).toHaveAttribute(
        'href',
        `https://haritzmedina.com${landing.path}index.md`
      )
      await expect(
        head.locator('link[rel="alternate"][type="text/plain"]')
      ).toHaveAttribute(
        'href',
        `https://haritzmedina.com${landing.path}llms.txt`
      )
      await expect(
        head.locator('link[rel="alternate"][type="text/plain"]')
      ).toHaveAttribute('title', `${landing.name} LLM Context`)
      await expect(head.locator('link[rel="llms"]')).toHaveAttribute(
        'href',
        `https://haritzmedina.com${landing.path}llms.txt`
      )
      await expect(
        page.locator(`footer a[href="${landing.path}llms.txt"]`)
      ).toHaveCount(1)
      await expect(
        head.locator('link[rel="alternate"][type="application/json"]')
      ).toHaveAttribute(
        'href',
        `https://haritzmedina.com/api/apps/${landing.id}.json`
      )
      await expect(
        head.locator('link[rel="alternate"][type="application/json"]')
      ).toHaveAttribute('title', `${landing.name} Structured Data`)

      const scripts = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) =>
          nodes.map((node) => JSON.parse(node.textContent || '{}'))
        )
      const software = scripts.find(
        (entry) => entry['@type'] === 'SoftwareApplication'
      )
      expect(software, landing.id).toBeTruthy()
      expect(software.identifier).toBe(landing.id)
      expect(software.inLanguage).toBeTruthy()
      expect(software.featureList.length).toBeGreaterThanOrEqual(3)
      if (landing.id !== 'simple-btc') {
        expect(software.codeRepository).toMatch(/^https:\/\//)
      }
      if (landing.id === 'yex') {
        expect(software.softwareVersion).toBe('1.4.2')
        expect(software.license).toBe('MIT')
      }
      if (landing.id === 'novasync') {
        expect(software.license).toBe('MIT')
      }

      const faq = scripts.find((entry) => entry['@type'] === 'FAQPage')
      expect(faq, `${landing.id} FAQPage`).toBeTruthy()
      expect(faq.mainEntity.length).toBeGreaterThanOrEqual(3)
      expect(
        faq.mainEntity.every(
          (question) =>
            question['@type'] === 'Question' &&
            question.name &&
            question.acceptedAnswer?.['@type'] === 'Answer' &&
            question.acceptedAnswer.text
        )
      ).toBe(true)
      expect(errors).toEqual([])
    }
  })

  test('keeps the human interface free of visible AI mode controls', async ({
    page
  }) => {
    const paths = [
      '/',
      '/about/',
      '/projects/',
      '/research/',
      '/eplayer-nova/',
      '/yex/',
      '/novasync/',
      '/simple-btc/'
    ]
    for (const path of paths) {
      await page.goto(path)
      await expect(
        page.getByRole('button', { name: /AI mode|Modo IA|Markdown View/i })
      ).toHaveCount(0)
      await expect(
        page.getByRole('link', { name: /AI mode|Modo IA|Markdown View/i })
      ).toHaveCount(0)
      await expect(
        page.locator(
          '[data-ai-mode], #ai-mode, .ai-mode, [data-markdown-view-toggle]'
        )
      ).toHaveCount(0)
      const bodyText = await page.locator('body').innerText()
      expect(bodyText, path).not.toMatch(
        /\bAI Mode\b|\bModo IA\b|\bMarkdown View\b/i
      )
    }
  })

  test('sitemap excludes POC, API, .well-known and text/markdown routes', async ({
    request
  }) => {
    const response = await request.get('/sitemap-0.xml')
    expect(response.status()).toBe(200)
    const xml = await response.text()
    expect(xml).not.toContain('/poc/')
    expect(xml).not.toContain('/api/')
    expect(xml).not.toContain('/.well-known/')
    expect(xml).not.toMatch(/\.md</)
    expect(xml).not.toContain('llms.txt')
    expect(xml).not.toContain('llms-full.txt')
  })

  test('registers silent WebMCP tools and returns structured agent JSON', async ({
    page
  }) => {
    const errors = collectPageErrors(page)
    await page.addInitScript(() => {
      globalThis.__hmRegisteredTools = []
      Object.defineProperty(globalThis.navigator, 'modelContext', {
        configurable: true,
        value: {
          registerTool: (tool) => {
            globalThis.__hmRegisteredTools.push(tool)
          }
        }
      })
    })

    await page.goto('/')
    await expect
      .poll(() =>
        page.evaluate(() =>
          (globalThis.__hmRegisteredTools || []).map((tool) => tool.name)
        )
      )
      .toEqual([
        'get_site_index',
        'get_profile',
        'list_projects',
        'get_app_info',
        'search_research'
      ])

    const result = await page.evaluate(async () => {
      const tools = globalThis.__hmRegisteredTools || []
      const byName = Object.fromEntries(
        tools.map((tool) => [tool.name, tool])
      )
      const [index, profile, projects, app, research] = await Promise.all([
        byName.get_site_index.execute({}),
        byName.get_profile.execute({}),
        byName.list_projects.execute({ include_archived: false }),
        byName.get_app_info.execute({ app: 'yex' }),
        byName.search_research.execute({ query: 'WACline' })
      ])
      return { index, profile, projects, app, research }
    })

    expect(result.index.apps).toHaveLength(4)
    expect(result.index.pages).toHaveLength(4)
    expect(result.profile.name).toBe('Haritz Medina')
    expect(result.profile.worksFor.name).toBe('Elecnor')
    expect(result.projects.projects.length).toBeGreaterThan(0)
    expect(
      result.projects.projects.every((project) => project.archived === false)
    ).toBe(true)
    expect(result.app.id).toBe('yex')
    expect(result.app.faqs.length).toBeGreaterThanOrEqual(3)
    expect(result.research.count).toBeGreaterThan(0)
    expect(
      result.research.results.some((entry) =>
        JSON.stringify(entry).includes('WACline')
      )
    ).toBe(true)
    expect(errors).toEqual([])
  })
})

function decodeHtmlEntities(value) {
  const named = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    mdash: '—',
    ndash: '–',
    hellip: '…',
    rsquo: '’',
    lsquo: '‘',
    rdquo: '”',
    ldquo: '“'
  }
  return String(value)
    .replace(/&#x([0-9a-f]+);/gi, (_match, hex) =>
      String.fromCodePoint(Number.parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_match, dec) =>
      String.fromCodePoint(Number.parseInt(dec, 10))
    )
    .replace(/&([a-z]+);/gi, (match, name) => named[name] ?? match)
}

function stripMarkup(html) {
  return decodeHtmlEntities(
    String(html)
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]*>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim()
}

function stripDiscardedElements(html) {
  let output = String(html)
  for (const tag of [
    'head',
    'header',
    'nav',
    'footer',
    'script',
    'style',
    'svg'
  ]) {
    output = output.replace(
      new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, 'gi'),
      ' '
    )
  }
  return output
}

function getAttribute(attributes, name) {
  const match = attributes.match(
    new RegExp(
      `(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
      'i'
    )
  )
  if (!match) return ''
  return decodeHtmlEntities(match[1] ?? match[2] ?? match[3] ?? '')
}

function extractMainHtml(html) {
  const match = String(html).match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
  return match ? match[1] : ''
}

function extractFooterHtml(html) {
  const match = String(html).match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i)
  return match ? match[1] : ''
}

function extractBodyHtml(html) {
  const match = String(html).match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)
  return match ? match[1] : ''
}

function htmlToAgentMarkdown(html) {
  let output = stripDiscardedElements(html)
  output = output.replace(
    /<a\b([^>]*)>([\s\S]*?)<\/a>/gi,
    (_match, attributes, inner) => {
      const href = getAttribute(attributes, 'href')
      const text = stripMarkup(inner)
      if (!href || !text) return ''
      return `[${text}](${href})`
    }
  )
  output = output
    .replace(/<\/(?:p|div|section|article|li|h[1-6]|tr|ul|ol)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, ' ')
  return decodeHtmlEntities(output)
    .replace(/[ \t]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function findAnchors(html) {
  return [...String(html).matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(
    (match) => ({
      attributes: match[1],
      href: getAttribute(match[1], 'href'),
      innerHtml: match[2],
      text: stripMarkup(match[2])
    })
  )
}

function findEmptyAnchorsAfterSvgRemoval(html) {
  const withoutSvg = String(html).replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
  return findAnchors(withoutSvg).filter((anchor) => anchor.text.length === 0)
}

function utf8ByteLength(value) {
  let bytes = 0
  for (const char of String(value)) {
    const code = char.codePointAt(0)
    if (code <= 0x7f) bytes += 1
    else if (code <= 0x7ff) bytes += 2
    else if (code <= 0xffff) bytes += 3
    else bytes += 4
  }
  return bytes
}

test.describe('Agent HTML-to-Markdown Extraction', () => {
  const agentPages = [
    '/',
    '/projects/',
    '/research/',
    '/eplayer-nova/',
    '/yex/',
    '/novasync/',
    '/simple-btc/'
  ]

  const landingLlmsPaths = {
    '/eplayer-nova/': '/eplayer-nova/llms.txt',
    '/yex/': '/yex/llms.txt',
    '/novasync/': '/novasync/llms.txt',
    '/simple-btc/': '/simple-btc/llms.txt'
  }

  test('serves raw HTML for every agent target page', async ({ request }) => {
    for (const path of agentPages) {
      const response = await request.get(path)
      expect(response.status(), path).toBe(200)
      const html = await response.text()
      expect(html, path).toContain('<main')
      expect(
        stripDiscardedElements(extractMainHtml(html)).length,
        path
      ).toBeGreaterThan(0)
    }
  })

  test('places the llms.txt pointer within the first 300 chars of extracted main content', async ({
    request
  }) => {
    for (const path of ['/', '/projects/', '/research/']) {
      const response = await request.get(path)
      const html = await response.text()
      const markdown = htmlToAgentMarkdown(extractMainHtml(html))
      const link = '(/llms.txt)'
      const index = markdown.indexOf(link)
      expect(index, `${path} should include ${link}`).toBeGreaterThanOrEqual(0)
      expect(index, `${path} llms link should be near the top`).toBeLessThan(300)
      expect(markdown.slice(0, 300), path).toContain(link)
    }

    for (const [path, llmsPath] of Object.entries(landingLlmsPaths)) {
      const response = await request.get(path)
      const html = await response.text()
      const markdown = htmlToAgentMarkdown(extractMainHtml(html))
      const link = `(${llmsPath})`
      const index = markdown.indexOf(link)
      expect(index, `${path} should include ${link}`).toBeGreaterThanOrEqual(0)
      expect(index, `${path} llms link should be near the top`).toBeLessThan(300)
      expect(markdown.slice(0, 300), path).toContain(link)
      expect(markdown.slice(0, 300), path).toContain('(/llms.txt)')
    }
  })

  test('extracts home projects, repositories, stack languages and citations as Markdown', async ({
    request
  }) => {
    const response = await request.get('/')
    const html = await response.text()
    const markdown = htmlToAgentMarkdown(extractMainHtml(html))

    for (const path of [
      '/eplayer-nova/',
      '/yex/',
      '/novasync/',
      '/simple-btc/'
    ]) {
      expect(markdown, `project link ${path}`).toContain(`](${path})`)
    }
    for (const repo of ['EPlayerNova', 'yex', 'novasync']) {
      expect(markdown, `GitHub repo ${repo}`).toContain(
        `https://github.com/haritzmedina/${repo}`
      )
    }
    for (const language of ['Dart / Flutter', 'Rust', 'Go', 'Kotlin']) {
      expect(markdown, `stack language ${language}`).toContain(language)
    }
    expect(markdown).toContain('WACline')
    expect(markdown).toContain('Harnessing customization in Web Annotation')
    expect(markdown).toContain('Doctoral dissertation')
    expect(markdown).toContain('University of the Basque Country')

    const emptyLinks = findEmptyAnchorsAfterSvgRemoval(
      extractMainHtml(html) + extractFooterHtml(html)
    )
    expect(emptyLinks).toEqual([])
  })

  test('keeps no empty anchor labels in main or footer after removing SVGs', async ({
    request
  }) => {
    const response = await request.get('/')
    const html = await response.text()
    const mainAndFooter = extractMainHtml(html) + extractFooterHtml(html)
    const anchors = findAnchors(
      mainAndFooter.replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
    )
    expect(anchors.length).toBeGreaterThan(0)
    expect(findEmptyAnchorsAfterSvgRemoval(mainAndFooter)).toEqual([])
  })

  test('keeps direct markdown file links out of the body HTML', async ({
    request
  }) => {
    for (const path of ['/', '/projects/', '/research/']) {
      const response = await request.get(path)
      const html = await response.text()
      const bodyAnchors = findAnchors(extractBodyHtml(html))
      const markdownHrefs = bodyAnchors
        .map((anchor) => anchor.href)
        .filter((href) => /\.md(?:[?#]|$)/i.test(href))
      expect(markdownHrefs, `${path} body .md links`).toEqual([])
      for (const forbidden of [
        'index.md',
        'projects.md',
        'research.md',
        '/assets/docs/'
      ]) {
        expect(
          bodyAnchors.some((anchor) => anchor.href.includes(forbidden)),
          `${path} should not link ${forbidden}`
        ).toBe(false)
      }
    }
  })

  test('serves the external SVG sprite with every symbol used on the page', async ({
    request
  }) => {
    const response = await request.get('/assets/icons-sprite.svg')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('image/svg+xml')
    const sprite = await response.text()
    expect(sprite).toContain('xmlns="http://www.w3.org/2000/svg"')

    const pageResponse = await request.get('/')
    expect(pageResponse.status()).toBe(200)
    const html = await pageResponse.text()
    const usedIds = [
      ...new Set(
        [...html.matchAll(/\/assets\/icons-sprite\.svg#([\w-]+)/g)].map(
          (match) => match[1]
        )
      )
    ]
    expect(usedIds.length).toBeGreaterThan(0)
    for (const id of usedIds) {
      expect(sprite, `sprite should include ${id}`).toContain(
        `<symbol id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=`
      )
    }
  })

  test('keeps the raw home HTML under the 65 KB agent budget', async ({
    request
  }) => {
    const response = await request.get('/')
    const html = await response.text()
    expect(utf8ByteLength(html)).toBeLessThan(65000)
  })

  test('includes lastmod in sitemap URLs while keeping agent exclusions', async ({
    request
  }) => {
    const response = await request.get('/sitemap-0.xml')
    expect(response.status()).toBe(200)
    const xml = await response.text()
    const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
      (match) => match[1]
    )
    expect(urlBlocks.length).toBeGreaterThan(0)
    for (const block of urlBlocks) {
      expect(block).toMatch(/<loc>[^<]+<\/loc>/)
      expect(block).toMatch(
        /<lastmod>\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z<\/lastmod>/
      )
    }
    expect(xml).not.toContain('.txt')
    expect(xml).not.toMatch(/\.md(?:<|\/|$)/)
    expect(xml).not.toContain('/api/')
    expect(xml).not.toContain('/.well-known/')
    expect(xml).not.toContain('9f4c2a7b8e1d6f3a5c0b9e2d7a4f8c1b')
  })
})
