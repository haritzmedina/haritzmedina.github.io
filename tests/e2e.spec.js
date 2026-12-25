import { test, expect } from '@playwright/test'

function collectPageErrors(page) {
  const errors = []
  page.on('pageerror', (error) => {
    errors.push(`pageerror: ${error.message}`)
  })
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(`console: ${message.text()}`)
    }
  })
  return errors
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
  await page.click('#languageDropdown')
  await page.waitForTimeout(300)
  await page.locator(`a#${languageId}`).click({ force: true })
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
    await expect(page.locator('.pageContainer')).toBeVisible()
    await expect(page.locator('.pageContainer')).toContainText('Welcome!')
    expect(errors).toEqual([])
  })

  test('should have working navigation links', async ({ page }) => {
    await page.goto('/')

    const viewport = page.viewportSize()
    const isMobile = viewport && viewport.width < 992

    // In mobile, use direct navigation instead of clicking to avoid Bootstrap collapse issues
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
      await expect(page.locator('.pageContainer h2')).toBeVisible()

      // Test Projects page
      await page.goto('/projects/')
      await expectPathname(page, '/projects/')
      await expect(page.locator('.card').first()).toBeVisible()

      // Test Research / Contributions page
      await page.goto('/research/')
      await expectPathname(page, '/research/')
      await expect(page.locator('.card').first()).toBeVisible()

      // Back to home
      await page.goto('/')
      await expectPathname(page, '/')
      await expect(page.locator('.pageContainer')).toBeVisible()
    } else {
      // Desktop: test clicking navigation links
      await page.locator('a#aboutme').click()
      await expectPathname(page, '/about/')
      await expect(page.locator('.pageContainer h2')).toBeVisible()

      await page.locator('a#projects').click()
      await expectPathname(page, '/projects/')
      await expect(page.locator('.card').first()).toBeVisible()

      await page.locator('a#contributions').click()
      await expectPathname(page, '/research/')
      await expect(page.locator('.pageContainer h2')).toBeVisible()

      await page.locator('a.navbar-brand').click()
      await expectPathname(page, '/')
      await expect(page.locator('.pageContainer')).toBeVisible()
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
    await page.waitForTimeout(500) // Wait for menu animation

    // Check navigation items are visible and use clean routes
    await expect(page.locator('a#aboutme')).toBeVisible()
    await expect(page.locator('a#projects')).toBeVisible()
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
      await expect(page.locator('.pageContainer')).toBeVisible()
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
    await expect(page.locator('.pageContainer')).toContainText(
      /Bienvenido|Buenas/
    )
  })

  test('should switch to Basque', async ({ page }) => {
    await page.goto('/')

    await switchLanguageViaNavbar(page, 'eu_ES')
    await expectPathname(page, '/eu/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'eu')
    await expect(page.locator('.pageContainer')).toContainText(
      /Ongi etorri|Kaixo/
    )
  })

  test('should switch to English', async ({ page }) => {
    await page.goto('/es/')

    await switchLanguageViaNavbar(page, 'en_GB')
    await expectPathname(page, '/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('.pageContainer')).toContainText(/Welcome/)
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
    await expect(page.locator('.pageContainer')).toContainText(/Sobre mí/)
  })

  test('should keep the current page when switching language', async ({
    page
  }) => {
    await page.goto('/about/')

    await switchLanguageViaNavbar(page, 'es_ES')
    await expectPathname(page, '/es/about/')
    await expect(page.locator('.pageContainer')).toContainText(/Sobre mí/)

    await switchLanguageViaNavbar(page, 'eu_ES')
    await expectPathname(page, '/eu/about/')
    await expect(page.locator('.pageContainer')).toContainText(/Niri buruz/)

    await switchLanguageViaNavbar(page, 'en_GB')
    await expectPathname(page, '/about/')
    await expect(page.locator('.pageContainer')).toContainText(/About me/)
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
      await expect(page.locator('.pageContainer')).toBeVisible()
      await expect(page.locator('.pageContainer')).toContainText(route.heading)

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
      await expect(page.locator('.pageContainer')).toContainText(
        redirect.heading
      )
    })
  }
})

test.describe('Projects Page', () => {
  test('should display project cards', async ({ page }) => {
    await page.goto('/projects/')
    await page.waitForLoadState('networkidle')

    // Check multiple project cards exist
    const cards = page.locator('.card')
    await expect(cards).not.toHaveCount(0)

    // Check specific projects
    await expect(page.locator('.card-header').first()).toContainText(
      /^EPlayer Nova$/i
    )
    await expect(
      page.locator('.card-header', { hasText: /hypothesis-api-client/i })
    ).toHaveCount(1)
  })

  test('should order projects by importance', async ({ page }) => {
    await page.goto('/projects/')
    const headers = page.locator('.card .card-header')
    await expect(headers.nth(0)).toContainText(/^EPlayer Nova$/i)
    await expect(headers.nth(1)).toContainText(/^yex$/i)
    await expect(headers.nth(2)).toContainText(/^NovaSync$/i)
    await expect(headers.nth(3)).toContainText(/^SimpleBTC$/i)

    const cryptoCard = page.locator('.card', {
      has: page.locator('.card-header', { hasText: /crypto-tax/i })
    })
    await expect(headers.nth(7)).toContainText(/^crypto-tax/i)
    await expect(cryptoCard).toHaveCount(1)
    await expect(cryptoCard.locator('.badge-archived')).toHaveText(
      /Archived/i
    )
    await expect(cryptoCard).toContainText(/no longer maintained/i)
  })

  test('should have working external links', async ({ page }) => {
    await page.goto('/projects/')
    await page.waitForLoadState('networkidle')

    // Check that GitHub links have correct attributes
    const githubLinks = page.locator('a.websiteButton[data-website="github"]')
    await expect(githubLinks.first()).toHaveAttribute('target', '_blank')
    await expect(githubLinks.first()).toHaveAttribute('rel', /noopener/)
  })

  test('should link to unified app landing pages', async ({ page }) => {
    await page.goto('/projects/')

    await expect(
      page.locator('a.websiteButton[data-website="webpage"][href="/yex/"]')
    ).toHaveCount(1)
    await expect(
      page.locator(
        'a.websiteButton[data-website="webpage"][href="/eplayer-nova/"]'
      )
    ).toHaveCount(1)
    await expect(
      page.locator(
        'a.websiteButton[data-website="webpage"][href="/simple-btc/"]'
      )
    ).toHaveCount(1)
    await expect(
      page.locator('a.websiteButton[data-website="webpage"][href="/novasync/"]')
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

    const copyButton = page.locator(
      'button.websiteButton[data-website="copyClipboard"]'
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
    await expect(page.locator('#languageDropdown')).toHaveAttribute(
      'aria-label',
      /Select language/
    )
  })

  test('should have alt text for icons', async ({ page }) => {
    await page.goto('/about/')
    await page.waitForLoadState('networkidle')

    // Social buttons should have proper attributes
    const socialButtons = page.locator('a.websiteButton')
    expect(await socialButtons.count()).toBeGreaterThan(0)
    const labels = await socialButtons.evaluateAll((buttons) =>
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

    // Check body has background image style
    await expect
      .poll(async () => page.locator('body').getAttribute('style'))
      .toContain('background-image')
    const bodyStyle = await page.locator('body').getAttribute('style')
    expect(bodyStyle).toContain('background-image')
    expect(bodyStyle).toMatch(/\/images\/(small|medium|big)\/bg\d+\.(webp|jpg)/)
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
    await expect(page.locator('.pageContainer')).toBeVisible()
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
      expectedTitle: /Reproductor de música local-first multiplataforma/i,
      expectedHeading: /Tu música local,\s*rápida y sin distracciones/i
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
      await expect(page.locator('.pageContainer')).toContainText(
        'Development projects'
      )

      expect(errors).toEqual([])
    })
  }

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
      await expect(heading).toContainText(/fast and simple/i)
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

      await select.selectOption('ja')
      await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
      await expect(page.locator('h1').first()).toContainText(
        /あなたの音楽ライブラリ/
      )

      await select.selectOption('zh')
      await expect(page.locator('html')).toHaveAttribute('lang', 'zh')
      await expect(page.locator('h1').first()).toContainText(/你的音乐库/)

      expect(errors).toEqual([])
    })

    test('should switch the carousel between Windows and Android screenshots', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')

      const carousel = page.locator('#ep-carousel')
      const counter = carousel.locator('[data-carousel-counter]')
      const windowsButton = page.locator('[data-ep-platform="windows"]')
      const androidButton = page.locator('[data-ep-platform="android"]')

      await expect(counter).toHaveText('1 / 5')
      await expect(windowsButton).toHaveAttribute('aria-pressed', 'true')
      await expect(androidButton).toHaveAttribute('aria-pressed', 'false')

      let activeSlide = carousel.locator('.carousel-slide.is-active')
      await expect(activeSlide).toHaveAttribute('data-platform', 'windows')
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/windows/midnight/01_library.webp'
      )
      const windowsSrc = await activeSlide.locator('img').getAttribute('src')

      await androidButton.click()
      await expect(androidButton).toHaveAttribute('aria-pressed', 'true')
      await expect(windowsButton).toHaveAttribute('aria-pressed', 'false')
      await expect(counter).toHaveText('1 / 3')
      await expect(carousel.locator('[data-carousel-dot]:visible')).toHaveCount(
        3
      )
      await expect(carousel.locator('.carousel-slide.is-active')).toHaveCount(1)

      activeSlide = carousel.locator('.carousel-slide.is-active')
      await expect(activeSlide).toHaveAttribute('data-platform', 'android')
      await expect(activeSlide).toHaveAttribute('data-orientation', 'portrait')
      await expect(activeSlide.locator('img')).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/android/midnight/01_library.webp'
      )
      const androidSrc = await activeSlide.locator('img').getAttribute('src')
      expect(androidSrc).not.toBe(windowsSrc)

      await carousel.locator('[data-carousel-prev]').click()
      await expect(counter).toHaveText('3 / 3')
      await carousel.locator('[data-carousel-next]').click()
      await expect(counter).toHaveText('1 / 3')

      await windowsButton.click()
      await expect(counter).toHaveText('1 / 5')
      activeSlide = carousel.locator('.carousel-slide.is-active')
      await expect(activeSlide).toHaveAttribute('data-platform', 'windows')
      await expect(activeSlide).toHaveAttribute('data-slide-index', '0')

      expect(errors).toEqual([])
    })

    test('should expose the 8 real theme packs and switch carousel screenshots', async ({
      page
    }) => {
      const errors = collectPageErrors(page)
      await page.goto('/eplayer-nova/')

      const carousel = page.locator('#ep-carousel')
      const activeSlide = carousel.locator('.carousel-slide.is-active')
      const activeImage = activeSlide.locator('img')
      const activeMedia = activeSlide.locator('.carousel-media')
      const themeName = page.locator('[data-ep-theme-name]')
      const themeButtons = page.locator('[data-ep-theme-option]')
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

      const readLandingStyle = () =>
        page.evaluate(() => {
          const style = globalThis.getComputedStyle(
            globalThis.document.body
          )
          const rootStyle = globalThis.getComputedStyle(
            globalThis.document.documentElement
          )
          return {
            background: style.backgroundColor,
            accent: style.getPropertyValue('--app-accent').trim(),
            text: style.getPropertyValue('--app-text').trim(),
            font: style.fontFamily,
            rootBackground: rootStyle.backgroundColor
          }
        })

      const initialLandingStyle = await readLandingStyle()
      await expect(activeImage).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/windows/midnight/01_library.webp'
      )
      await expect(activeMedia).toHaveAttribute(
        'data-lightbox-src',
        '/eplayer-nova/themes/windows/midnight/01_library.webp'
      )
      await expect(themeName).toHaveText('Midnight')

      const themes = [
        { id: 'neon_drive', name: 'Neon Drive' },
        { id: 'daylight', name: 'Daylight' },
        { id: 'terminal', name: 'Terminal' }
      ]
      for (const theme of themes) {
        await page.locator(`[data-ep-theme-option="${theme.id}"]`).click()
        await expect(
          page.locator(`[data-ep-theme-option="${theme.id}"]`)
        ).toHaveAttribute('aria-pressed', 'true')
        await expect(themeName).toHaveText(theme.name)
        await expect(activeImage).toHaveAttribute(
          'src',
          `/eplayer-nova/themes/windows/${theme.id}/01_library.webp`
        )
        await expect(activeMedia).toHaveAttribute(
          'data-lightbox-src',
          `/eplayer-nova/themes/windows/${theme.id}/01_library.webp`
        )
        expect(await readLandingStyle()).toEqual(initialLandingStyle)
      }

      await activeMedia.click()
      await expect(page.locator('#lightbox')).toHaveClass(/open/)
      await expect(page.locator('#lightbox-img')).toHaveAttribute(
        'src',
        /\/eplayer-nova\/themes\/windows\/terminal\/01_library\.webp$/
      )
      await page.locator('#lightbox-close').click()

      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '1')
      await expect(activeImage).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/windows/terminal/02_now_playing.webp'
      )
      await expect(activeMedia).toHaveAttribute(
        'data-lightbox-src',
        '/eplayer-nova/themes/windows/terminal/02_now_playing.webp'
      )

      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '2')
      await page.locator('[data-ep-theme-option="daylight"]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '0')
      await expect(activeImage).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/windows/daylight/01_library.webp'
      )

      await page.locator('[data-ep-platform="android"]').click()
      await expect(activeSlide).toHaveAttribute('data-platform', 'android')
      await expect(activeImage).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/android/daylight/01_library.webp'
      )

      await page.locator('[data-ep-theme-option="neon_drive"]').click()
      await expect(activeImage).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/android/neon_drive/01_library.webp'
      )
      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '1')
      await expect(activeImage).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/android/neon_drive/02_now_playing.webp'
      )
      await carousel.locator('[data-carousel-next]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '2')
      await page.locator('[data-ep-theme-option="terminal"]').click()
      await expect(activeSlide).toHaveAttribute('data-slide-index', '0')
      await expect(activeImage).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/android/terminal/01_library.webp'
      )

      expect(await readLandingStyle()).toEqual(initialLandingStyle)

      const storedTheme = await page.evaluate(() =>
        globalThis.localStorage.getItem('eplayer-nova-theme')
      )
      expect(storedTheme).toBe('terminal')

      await page.reload()
      await expect(themeName).toHaveText('Terminal')
      await expect(
        page.locator('#ep-carousel .carousel-slide.is-active img')
      ).toHaveAttribute(
        'src',
        '/eplayer-nova/themes/windows/terminal/01_library.webp'
      )
      expect(await readLandingStyle()).toEqual(initialLandingStyle)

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
      expect(toolbarBox.height).toBeGreaterThanOrEqual(36)
      expect(toolbarBox.height).toBeLessThanOrEqual(48)
      expect(toolbarBox.y + toolbarBox.height).toBeLessThanOrEqual(
        carouselBox.y + 1
      )
      expect(Math.abs(switchBox.y - pickerBox.y)).toBeLessThan(10)
      expect(pickerBox.x).toBeGreaterThan(switchBox.x)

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

      await select.selectOption('es')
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

      await page.locator('#langSelect').selectOption('eu')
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
