<script setup lang="ts">
const route = useRoute()
const tag = computed(() => decodeURIComponent(String(route.params.slug)))
const { data: posts } = await usePublishedPosts()
const matches = computed(() => (posts.value || []).filter(post => post.tags.includes(tag.value)))

if (posts.value && !matches.value.length) throw createError({ statusCode: 404, statusMessage: '标签不存在' })
useSeoMeta({ title: () => `${tag.value} | 文章标签`, description: () => `浏览带有 ${tag.value} 标签的全部文章。` })
</script>

<template>
  <main>
    <PageIntro eyebrow="Tag" :title="`# ${tag}`" :description="`该标签共有 ${matches.length} 篇文章。`" />
    <div class="container page-shell listing">
      <ArticleCard v-for="post in matches" :key="post.path" :post="post" />
    </div>
  </main>
</template>

<style scoped>.listing { display: grid; gap: 22px; }</style>
