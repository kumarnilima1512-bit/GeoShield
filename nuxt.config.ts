// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', 'nuxt-auth-utils'],

    runtimeConfig: {
      public: {
      siteUrl: 'https://geoshield-monitoring-system.vercel.app',
    },
    session: {
      maxAge: 60 * 60 * 24 * 7, // login lasts 7 days
      cookie: {
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
  },

  build: {
    transpile: ['globe.gl', 'three-globe'],
  },

  vite: {
    optimizeDeps: {
      include: ['globe.gl'],
    },
  },

  app: {
    head: {
      title: 'GeoShield | Predict. Protect. Preserve.',
      meta: [
        { name: 'description', content: 'AI-Powered Watershed Monitoring & Early Disaster Warning System' },
      ],
      link: [
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },
})