import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

const sitemapExcludes = [
  '/api/',
  '/.well-known/',
  '.md',
  '.txt'
]

export default defineConfig({
  site: 'https://haritzmedina.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !sitemapExcludes.some((segment) => page.includes(segment)),
      serialize: (item) => ({
        ...item,
        lastmod: new Date().toISOString()
      })
    })
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'eu'],
    routing: {
      prefixDefaultLocale: false
    }
  }
})
