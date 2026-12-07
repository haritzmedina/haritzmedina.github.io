# haritzmedina.com

[![CI](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/deploy.yml)
[![E2E Tests](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/e2e-tests.yml/badge.svg)](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/e2e-tests.yml)
[![CodeQL](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/codeql-analysis.yml/badge.svg)](https://github.com/haritzmedina/haritzmedina.github.io/actions/workflows/codeql-analysis.yml)

Personal website of **Haritz Medina** ([https://haritzmedina.com](https://haritzmedina.com)), built with minimal dependencies using Vanilla ES Modules, Vite, Sass, and a tree-shaken Bootstrap 5 setup.

## Features

- **Modern Lightweight Stack**: Vanilla JavaScript (ES Modules) bundled with Vite 7 and modular Sass.
- **Multilingual (EN / ES / EU)**: Dynamic client-side switching with translated navigation, footer, and content without page reloads.
- **Responsive & Optimized Assets**: Resolution-aware randomized WebP backgrounds (`small` / `medium` / `big`) and purged Bootstrap SCSS/JS.
- **Security & Privacy**: Strict Content Security Policy (CSP), `SameSite=Strict; Secure` language cookie, and a zero-dependency GDPR consent banner that blocks Google Tag Manager until explicit opt-in.
- **Project Landings**: Hosts standalone project pages such as `/eplayer-nova/` and `/simple-btc/`.

## Development

Requires Node.js `>=24.19.0` (see `.nvmrc`).

```bash
npm install
npm run dev       # Start local dev server on http://localhost:9000
npm run build     # Build production bundle into dist/
npm run preview   # Preview production build on http://localhost:9000
npm run lint      # Run ESLint 9
npm run format    # Format src/ with Prettier 3
npm test          # Run Playwright E2E tests
```

## Deployment & CI

- **GitHub Pages**: Automated via [deploy.yml](.github/workflows/deploy.yml) on every push to `master`.
- **Quality & Security**: Automated ESLint/Prettier, `npm audit`, Playwright multi-browser E2E tests, Lighthouse CI, and CodeQL static analysis (see [.github/workflows/README.md](.github/workflows/README.md)).

## License

Licensed under [GNU GPLv2](LICENSE). Feel free to open an issue for suggestions or bug reports.
