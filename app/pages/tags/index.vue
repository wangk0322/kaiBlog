<script setup lang="ts">
import { getTagSummaries } from '../../utils/blog'
import { SITE_NAME } from '#shared/constants/site'

const { data: posts } = await usePublishedPosts()
const tags = computed(() => getTagSummaries(posts.value || []))
useSeoMeta({ title: `文章标签 | ${SITE_NAME}`, description: '通过标签快速定位具体技术和使用场景。' })
</script>

<template>
  <main>
    <PageIntro eyebrow="Tags" title="文章标签" description="更细粒度地浏览工具、技术与场景。" />
    <div class="container page-shell tag-index">
      <NuxtLink v-for="tag in tags" :key="tag.slug" :to="`/tags/${tag.slug}`">
        <span># {{ tag.name }}</span><strong>{{ tag.count }}</strong>
      </NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.tag-index { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.tag-index a { display: inline-flex; align-items: center; gap: 10px; padding: 10px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 6px; }
.tag-index a:hover { border-color: var(--accent); color: var(--accent-strong); }
.tag-index strong { min-width: 24px; text-align: center; border-radius: 4px; background: var(--accent-soft); font-size: 12px; }
</style>
