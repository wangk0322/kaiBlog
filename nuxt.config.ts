import { SITE_NAME } from './shared/constants/site'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-24',
  devtools: { enabled: false },
  modules: [
    '@nuxt/content',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxtjs/sitemap',
  ],
  css: ['~/assets/css/main.css'],
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
  icon: {
    provider: 'none',
    serverBundle: false,
    clientBundle: {
      scan: true,
      icons: [
        'lucide:arrow-up-right',
        'lucide:calendar-days',
        'lucide:chevron-down',
        'lucide:clock-3',
        'lucide:folder',
        'lucide:folders',
        'lucide:github',
        'lucide:home',
        'lucide:megaphone',
        'lucide:menu',
        'lucide:moon',
        'lucide:rss',
        'lucide:search',
        'lucide:sun',
        'lucide:tags',
        'lucide:x',
      ],
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://kai-knowledge.netlify.app',
      umamiWebsiteId: process.env.NUXT_PUBLIC_UMAMI_WEBSITE_ID || '0556a92f-3f1e-4608-982d-5bb17fae8240',
      umamiHost: process.env.NUXT_PUBLIC_UMAMI_HOST || 'https://cloud.umami.is',
    },
  },
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://kai-knowledge.netlify.app',
    name: SITE_NAME,
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#0f1720' },
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/images/brand/avatar.png' }],
    },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/rss.xml', '/search-index.json', '/api/__sitemap__/urls'],
    },
  },
  sitemap: {
    sources: ['/api/__sitemap__/urls'],
  },
})
