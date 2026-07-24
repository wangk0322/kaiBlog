export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  if (!import.meta.env.PROD || !config.public.umamiWebsiteId || !config.public.umamiHost) return

  useHead({
    script: [{
      src: `${String(config.public.umamiHost).replace(/\/$/, '')}/script.js`,
      defer: true,
      'data-website-id': String(config.public.umamiWebsiteId),
    }],
  })
})
