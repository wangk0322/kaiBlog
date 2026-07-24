<script setup lang="ts">
import { SITE_AUTHOR, SITE_NAME } from '#shared/constants/site'

const route = useRoute()
const config = useRuntimeConfig()
const canonical = computed(() => `${String(config.public.siteUrl).replace(/\/$/, '')}${route.path}`)
const umamiScript = computed(() => {
  const websiteId = String(config.public.umamiWebsiteId || '')
  const host = String(config.public.umamiHost || '').replace(/\/$/, '')
  if (!websiteId || !host) return []

  return [{
    src: `${host}/script.js`,
    defer: true,
    'data-website-id': websiteId,
  }]
})

useHead({
  titleTemplate: title => title ? title : SITE_NAME,
  link: [{ rel: 'canonical', href: canonical }],
  script: umamiScript,
})
useSeoMeta({
  author: SITE_AUTHOR,
  ogSiteName: SITE_NAME,
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLoadingIndicator color="#5e8c73" :height="3" :throttle="80" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
