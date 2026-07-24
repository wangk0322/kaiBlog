<script setup lang="ts">
import { getCategorySummaries } from '../../utils/blog'
import { SITE_NAME } from '#shared/constants/site'

const { data: posts } = await usePublishedPosts()
const categories = computed(() => getCategorySummaries(posts.value || []))
useSeoMeta({ title: `文章分类 | ${SITE_NAME}`, description: '按主题浏览技术文章和开源项目观察。' })
</script>

<template>
  <main>
    <PageIntro eyebrow="Categories" title="文章分类" description="从主题出发，找到同一方向的连续记录。" />
    <div class="container page-shell taxonomy-grid">
      <NuxtLink v-for="category in categories" :key="category.slug" class="taxonomy-card" :to="`/categories/${category.slug}`">
        <Icon name="lucide:folder" aria-hidden="true" />
        <div><h2>{{ category.name }}</h2><p>{{ category.count }} 篇文章</p></div>
        <Icon name="lucide:arrow-up-right" aria-hidden="true" />
      </NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.taxonomy-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.taxonomy-card { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px; padding: 24px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
.taxonomy-card:hover { border-color: var(--accent); transform: translateY(-2px); }
h2 { margin: 0; font-size: 21px; }
p { margin: 3px 0 0; color: var(--text-muted); }
</style>
