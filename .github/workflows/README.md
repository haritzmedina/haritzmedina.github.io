# GitHub Actions Workflows

This directory contains GitHub Actions workflows for automated deployment, testing, and security scanning.

## Workflows

### Deploy to GitHub Pages (`.github/workflows/deploy.yml`)
**Triggers:** Push to `master`/`main` + manual dispatch
- Builds the production site with Vite (`dist/`)
- Deploys directly to GitHub Pages via `actions/deploy-pages`

### CI (`.github/workflows/ci.yml`)
**Triggers:** Push/PR to `master`/`main`
- **Lint:** Runs ESLint and Prettier checks
- **Build:** Validates production build output
- **Security:** Runs `npm audit` for dependency vulnerabilities

### E2E Tests & Lighthouse (`.github/workflows/e2e-tests.yml`)
**Triggers:** Push/PR to `master`/`main`, daily schedule (6:00 UTC), manual dispatch
- Runs Playwright E2E tests across Chromium, Firefox, WebKit, and mobile viewports
- Runs Lighthouse CI performance, accessibility, best practices, and SEO checks

### CodeQL Analysis (`.github/workflows/codeql-analysis.yml`)
**Triggers:** Push/PR + weekly (Wednesdays 3:00 UTC)
- Static security and code quality analysis for JavaScript

## Manual Runs

Trigger workflows manually from **Actions → select workflow → Run workflow**.

## Security Reports

View results in:
- **Security** tab → Code scanning alerts
- **Actions** tab → workflow run summaries
