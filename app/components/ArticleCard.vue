<script setup lang="ts">
import type { BlogPost } from '../types/blog'
import { formatPostDate, getReadingMinutes } from '../utils/blog'

const props = defineProps<{ post: BlogPost; reverse?: boolean }>()
const readingMinutes = computed(() => getReadingMinutes(props.post.description))
</script>

<template>
  <article v-reveal data-reveal class="article-card" :class="{ 'article-card--reverse': reverse }">
    <NuxtLink class="article-cover" :to="post.path" :aria-label="`阅读：${post.title}`">
      <NuxtImg :src="post.cover" :alt="post.title" width="520" height="320" loading="lazy" />
    </NuxtLink>
    <div class="article-copy">
      <div class="article-meta">
        <time :datetime="post.date">{{ formatPostDate(post.date) }}</time>
        <span>·</span>
        <NuxtLink :to="`/categories/${encodeURIComponent(post.category)}`">{{ post.category }}</NuxtLink>
        <span>·</span>
        <span>{{ readingMinutes }} 分钟</span>
      </div>
      <h2><NuxtLink :to="post.path">{{ post.title }}</NuxtLink></h2>
      <p>{{ post.description }}</p>
      <NuxtLink class="read-link" :to="post.path">
        阅读全文 <Icon name="lucide:arrow-up-right" aria-hidden="true" />
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.article-card { display: grid; grid-template-columns: minmax(220px, 42%) 1fr; min-height: 250px; overflow: hidden; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); transition: transform .3s ease, box-shadow .3s ease; }
.article-card:hover { transform: translateY(-4px); box-shadow: 0 16px 38px rgba(70,78,65,.13); }
.article-card--reverse .article-cover { order: 2; }
.article-cover { min-height: 250px; overflow: hidden; background: var(--navy); }
.article-cover img { width: 100%; height: 100%; object-fit: cover; transition: transform .45s ease; }
.article-cover:hover img { transform: scale(1.04); }
.article-copy { display: flex; flex-direction: column; justify-content: center; padding: 30px; }
.article-meta { display: flex; flex-wrap: wrap; gap: 7px; color: var(--text-muted); font-size: 13px; }
h2 { margin: 12px 0 10px; font-size: clamp(21px, 2.3vw, 29px); line-height: 1.35; letter-spacing: 0; }
p { display: -webkit-box; margin: 0; overflow: hidden; color: var(--text-muted); -webkit-line-clamp: 3; -webkit-box-orient: vertical; }
.read-link { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; margin-top: 20px; color: var(--accent-strong); font-weight: 750; }
@media (max-width: 760px) {
  .article-card { grid-template-columns: 1fr; }
  .article-card--reverse .article-cover { order: initial; }
  .article-cover { min-height: 180px; }
  .article-copy { padding: 22px; }
}
</style>
