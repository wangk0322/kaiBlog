<script setup lang="ts">
const route = useRoute()
const category = computed(() => decodeURIComponent(String(route.params.slug)))
const { data: posts } = await usePublishedPosts()
const matches = computed(() => (posts.value || []).filter(post => post.category === category.value))

if (posts.value && !matches.value.length) throw createError({ statusCode: 404, statusMessage: '分类不存在' })
useSeoMeta({ title: () => `${category.value} | 文章分类`, description: () => `浏览 ${category.value} 分类下的全部文章。` })
</script>

<template>
  <main>
    <PageIntro eyebrow="Category" :title="category" :description="`该分类共有 ${matches.length} 篇文章。`" />
    <div class="container page-shell listing">
      <ArticleCard v-for="post in matches" :key="post.path" :post="post" />
    </div>
  </main>
</template>

<style scoped>.listing { display: grid; gap: 22px; }</style>
