<script setup lang="ts">
import { SITE_AUTHOR, SITE_NAME } from '#shared/constants/site'

const route = useRoute()
const config = useRuntimeConfig()
const canonical = computed(() => `${String(config.public.siteUrl).replace(/\/$/, '')}${route.path}`)

useHead({
  titleTemplate: title => title ? title : SITE_NAME,
  link: [{ rel: 'canonical', href: canonical }],
})
useSeoMeta({
  author: SITE_AUTHOR,
  ogSiteName: SITE_NAME,
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
