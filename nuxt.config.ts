import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  pages: true,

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

  routeRules: {
    '/': { ssr: true },

    '/**/jobs': { swr: 600 },

    '/**/jobs/**': { swr: 3600 },

    '/**/post-job': { ssr: false },

    '/checkout/**': { ssr: false },
  },

  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json' },
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
    ],
    defaultLocale: 'en',
    strategy: 'prefix',
    langDir: '../i18n/locales',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
    },
  },

  colorMode: {
    classSuffix: '',
    fallback: 'light',
    storageKey: 'jobboard-theme',
    dataValue: 'theme',
  },

  image: {
    quality: 80,
    format: ['webp', 'png'],
  },

  site: {
    url: 'https://jobboard.example.com',
    name: 'JobBoard',
    description: 'Global job board for tech professionals — find remote, hybrid, and onsite roles across 40+ countries.',
  },

  runtimeConfig: {
    stripeSecretKey: '',

    public: {
      stripePublishableKey: '',
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },
})
