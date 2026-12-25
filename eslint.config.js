import js from '@eslint/js'
import prettierPlugin from 'eslint-plugin-prettier'
import tseslint from 'typescript-eslint'

const browserGlobals = {
  window: 'readonly',
  document: 'readonly',
  console: 'readonly',
  setTimeout: 'readonly',
  clearTimeout: 'readonly',
  AbortController: 'readonly',
  fetch: 'readonly',
  HTMLElement: 'readonly',
  Element: 'readonly',
  Image: 'readonly',
  navigator: 'readonly',
  localStorage: 'readonly',
  sessionStorage: 'readonly'
}

export default [
  {
    ignores: [
      'dist',
      'docs',
      'node_modules',
      '.tmp',
      '.astro',
      'playwright-report',
      'test-results',
      '**/*.astro'
    ]
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{js,ts}'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: browserGlobals
    },
    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      quotes: [
        'error',
        'single',
        { avoidEscape: true, allowTemplateLiterals: true }
      ],
      semi: ['error', 'never'],
      'prettier/prettier': ['error', { endOfLine: 'auto' }]
    }
  },
  {
    files: ['tests/**/*.js'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module'
    }
  }
]
