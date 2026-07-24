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
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://wangk0322.netlify.app',
      umamiWebsiteId: process.env.NUXT_PUBLIC_UMAMI_WEBSITE_ID || '',
      umamiHost: process.env.NUXT_PUBLIC_UMAMI_HOST || 'https://cloud.umami.is',
    },
  },
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://wangk0322.netlify.app',
    name: 'wangk0322 的知识库',
  },
  app: {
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
