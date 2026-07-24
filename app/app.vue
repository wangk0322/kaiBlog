<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const canonical = computed(() => `${String(config.public.siteUrl).replace(/\/$/, '')}${route.path}`)

useHead({
  titleTemplate: title => title ? title : 'wangk0322 的知识库',
  link: [{ rel: 'canonical', href: canonical }],
})
useSeoMeta({
  author: 'wangk0322',
  ogSiteName: 'wangk0322 的知识库',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
