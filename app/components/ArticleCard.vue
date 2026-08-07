<script setup lang="ts">
import type { BlogPost } from '../types/blog'
import { formatPostDate, getPostReadingMinutes } from '../utils/blog'

const props = defineProps<{ post: BlogPost; reverse?: boolean }>()
const readingMinutes = computed(() => getPostReadingMinutes(props.post))

const warmArticleRoute = () => {
  preloadRouteComponents(props.post.path)
}
</script>

<template>
  <article
    v-reveal
    data-reveal
    class="article-card"
    :class="{ 'article-card--reverse': reverse }"
    @focusin="warmArticleRoute"
    @mouseenter="warmArticleRoute"
  >
    <NuxtLink class="article-cover" :to="post.path" :aria-label="`阅读：${post.title}`" prefetch>
      <NuxtImg :src="post.cover" :alt="post.title" width="520" height="320" loading="lazy" />
    </NuxtLink>
    <div class="article-copy">
      <div class="article-meta">
        <span>发布于 <time :datetime="post.date">{{ formatPostDate(post.date) }}</time></span>
        <span>·</span>
        <NuxtLink :to="`/categories/${encodeURIComponent(post.category)}`">{{ post.category }}</NuxtLink>
        <span>·</span>
        <span>预计阅读 {{ readingMinutes }} 分钟</span>
      </div>
      <h2><NuxtLink :to="post.path" prefetch>{{ post.title }}</NuxtLink></h2>
      <p>{{ post.description }}</p>
      <NuxtLink class="read-link" :to="post.path" prefetch>
        阅读全文 <Icon name="lucide:arrow-up-right" aria-hidden="true" />
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.article-card {
  position: relative;
  display: grid;
  grid-template-columns: minmax(220px, 42%) 1fr;
  min-height: 250px;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition: transform .38s cubic-bezier(.2, .7, .2, 1), box-shadow .38s ease, border-color .38s ease;
}

.article-card::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(120deg, transparent 0%, rgba(255, 255, 255, .22) 42%, transparent 72%);
  transform: translateX(-35%);
  transition: opacity .35s ease, transform .65s ease;
}

.article-card:hover {
  transform: translateY(-7px);
  border-color: color-mix(in srgb, var(--accent) 35%, var(--border));
  box-shadow: 0 22px 46px rgba(70, 78, 65, .16);
}

.article-card:hover::after {
  opacity: 1;
  transform: translateX(35%);
}

.article-card--reverse .article-cover { order: 2; }

.article-cover {
  min-height: 250px;
  overflow: hidden;
  background: var(--navy);
}

.article-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .62s cubic-bezier(.2, .7, .2, 1), filter .62s ease;
}

.article-card:hover .article-cover img {
  transform: scale(1.06);
  filter: saturate(1.06) contrast(1.03);
}

.article-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 30px;
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  color: var(--text-muted);
  font-size: 13px;
}

h2 {
  margin: 12px 0 10px;
  font-size: clamp(21px, 2.3vw, 29px);
  line-height: 1.35;
  letter-spacing: 0;
}

p {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: var(--text-muted);
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.read-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  margin-top: 20px;
  color: var(--accent-strong);
  font-weight: 750;
}

.read-link :deep(svg) { transition: transform .28s ease; }
.article-card:hover .read-link :deep(svg) { transform: translate(4px, -4px); }

@media (max-width: 760px) {
  .article-card { grid-template-columns: 1fr; }
  .article-card--reverse .article-cover { order: initial; }
  .article-cover { min-height: 180px; }
  .article-copy { padding: 22px; }
}
</style>
