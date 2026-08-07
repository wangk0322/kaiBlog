<script setup lang="ts">
import type { BlogPost } from '../types/blog'
import { formatPostDate, getPostReadingMinutes } from '../utils/blog'

defineProps<{ post: BlogPost }>()
</script>

<template>
  <div class="article-meta">
    <span><Icon name="lucide:calendar-days" aria-hidden="true" />发布于 <time :datetime="post.date">{{ formatPostDate(post.date) }}</time></span>
    <NuxtLink :to="`/categories/${encodeURIComponent(post.category)}`"><Icon name="lucide:folder" aria-hidden="true" />{{ post.category }}</NuxtLink>
    <span><Icon name="lucide:clock-3" aria-hidden="true" />预计阅读 {{ getPostReadingMinutes(post) }} 分钟</span>
  </div>
</template>

<style scoped>
.article-meta { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; color: #c5d3d7; font-size: 14px; }
.article-meta span, .article-meta a { display: inline-flex; align-items: center; gap: 6px; }
</style>
