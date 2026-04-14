import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxtjs/color-mode',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxt/fonts',
    '@nuxt/eslint',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  // ---------- Rendering Strategy ----------
  // SSR by default. Per-route overrides below.
  routeRules: {
    // Homepage: full SSR for fresh featured jobs on every request
    '/': { ssr: true },

    // Job listing: ISR — serve stale page, revalidate in background every 10 min.
    // Keeps search-engine crawlers happy while reducing server load.
    '/**/jobs': { swr: 600 },

    // Job detail: ISR — content changes rarely, 1-hour revalidation is fine.
    '/**/jobs/**': { swr: 3600 },

    // Post a job form: SPA only — no SEO value, avoids SSR overhead for a form page.
    '/**/post-job': { ssr: false },

    // Checkout pages: SPA — user-specific, no crawl value.
    '/checkout/**': { ssr: false },
  },

  // ---------- i18n ----------
  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json' },
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
    ],
    defaultLocale: 'en',
    strategy: 'prefix',
    lazy: true,
    langDir: '../i18n/locales',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
    },
  },

  // ---------- Color Mode (dark/light, no FOUC) ----------
  colorMode: {
    classSuffix: '',
    fallback: 'light',
    storageKey: 'jobboard-theme',
    dataValue: 'theme',
  },

  // ---------- Image ----------
  image: {
    quality: 80,
    format: ['webp', 'png'],
  },

  // ---------- SEO ----------
  site: {
    url: 'https://jobboard.example.com',
    name: 'JobBoard',
    description: 'Global job board for tech professionals — find remote, hybrid, and onsite roles across 40+ countries.',
  },

  // ---------- Runtime Config ----------
  runtimeConfig: {
    // Server-only — never exposed to client
    stripeSecretKey: '',

    // Client-accessible
    public: {
      stripePublishableKey: '',
    },
  },

  // ---------- TypeScript ----------
  typescript: {
    strict: true,
    // Type checking runs via `nuxi typecheck` in CI — disabled in dev to avoid vite-plugin-checker issues
    typeCheck: false,
  },
})
