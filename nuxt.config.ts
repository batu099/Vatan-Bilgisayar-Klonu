export default defineNuxtConfig({
  experimental: {
    appManifest: false
  },
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['@pinia/nuxt'],

  typescript: {
    strict: true,
    typeCheck: false
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || ''
    }
  },

  routeRules: {
    // SSR (6)
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/arama': { ssr: true },
    '/urun/**': { ssr: true },
    '/markalar/**': { ssr: true },
    '/kampanyalar': { ssr: true },

    // SSG / prerender (4+)
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/kullanim-kosullari': { prerender: true },

    // CSR (ssr: false)
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onay': { ssr: false },
    '/hesabim/**': { ssr: false }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | Vatan Bilgisayar Klonu'
    }
  }
})
