<script setup lang="ts">
import type { BlogPost } from '../../types/blog'
import { SITE_AUTHOR, SITE_GITHUB_URL, SITE_NAME } from '#shared/constants/site'

const route = useRoute()
const { data: post } = await useAsyncData(`post:${route.path}`, () => queryCollection('posts').path(route.path).first())

if (!post.value || (post.value as unknown as BlogPost).draft) {
  throw createError({ statusCode: 404, statusMessage: '文章不存在' })
}

const postContent = computed(() => post.value!)
const current = computed(() => post.value as unknown as BlogPost)
const { data: allPosts } = await usePublishedPosts()
const currentIndex = computed(() => (allPosts.value || []).findIndex(item => item.path === current.value.path))
const previous = computed(() => (allPosts.value || [])[currentIndex.value + 1])
const next = computed(() => currentIndex.value > 0 ? (allPosts.value || [])[currentIndex.value - 1] : undefined)
const tocLinks = computed(() => ((post.value?.body as { toc?: { links?: [] } })?.toc?.links || []))
const config = useRuntimeConfig()
const canonical = computed(() => `${config.public.siteUrl}${current.value.path}`)

useSeoMeta({
  title: () => `${current.value.title} | ${SITE_NAME}`,
  description: () => current.value.description,
  ogTitle: () => current.value.title,
  ogDescription: () => current.value.description,
  ogImage: () => current.value.cover,
  ogType: 'article',
})
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: current.value.title,
      description: current.value.description,
      datePublished: current.value.date,
      dateModified: current.value.updated || current.value.date,
      image: new URL(current.value.cover, String(config.public.siteUrl)).toString(),
      mainEntityOfPage: canonical.value,
      author: { '@type': 'Person', name: SITE_AUTHOR, url: SITE_GITHUB_URL },
    }),
  }],
})
</script>

<template>
  <main>
    <header class="article-hero">
      <NuxtImg :src="current.cover" alt="" width="1200" height="630" class="article-hero-image" />
      <div class="article-hero-overlay" />
      <div class="container article-hero-content">
        <div class="article-tags">
          <NuxtLink v-for="tag in current.tags" :key="tag" :to="`/tags/${encodeURIComponent(tag)}`">{{ tag }}</NuxtLink>
        </div>
        <h1>{{ current.title }}</h1>
        <p>{{ current.description }}</p>
        <ArticleMeta :post="current" />
      </div>
    </header>
    <div class="container article-layout">
      <article v-reveal data-reveal class="article-surface">
        <ContentRenderer :value="postContent" class="prose" />
        <PostNavigation :previous="previous" :next="next" />
      </article>
      <aside v-reveal data-reveal style="--reveal-delay: 120ms"><ArticleToc :links="tocLinks" /></aside>
    </div>
  </main>
</template>

<style scoped>
.article-hero { position: relative; min-height: 520px; display: grid; align-items: end; overflow: hidden; background: var(--navy); color: #fff; isolation: isolate; }
.article-hero::after { content: ''; position: absolute; inset: auto 0 0; height: 38%; z-index: 1; pointer-events: none; background: linear-gradient(to bottom, transparent, var(--bg)); opacity: .42; }
.article-hero-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .32; animation: article-image-in 1.2s cubic-bezier(.2, .7, .2, 1) both; }
.article-hero-overlay { position: absolute; inset: 0; background: rgba(7,18,30,.64); }
.article-hero-content { position: relative; z-index: 2; padding-top: 120px; padding-bottom: 60px; text-align: center; animation: article-copy-in .78s .12s cubic-bezier(.2, .7, .2, 1) both; }
.article-tags { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; }
.article-tags a { padding: 4px 9px; border: 1px solid rgba(255,255,255,.35); border-radius: 999px; font-size: 12px; background: rgba(255,255,255,.08); backdrop-filter: blur(8px); transition: transform .25s ease, background-color .25s ease; }
.article-tags a:hover { transform: translateY(-2px); background: rgba(255,255,255,.16); }
h1 { max-width: 920px; margin: 18px auto 14px; font-size: clamp(34px, 5vw, 58px); line-height: 1.2; letter-spacing: 0; }
.article-hero-content > p { max-width: 760px; margin: 0 auto 22px; color: #cfdbdf; }
.article-layout { display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 28px; padding-top: 42px; padding-bottom: 78px; align-items: start; }
.article-surface { min-width: 0; padding: 42px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
@keyframes article-image-in { from { opacity: 0; transform: scale(1.05); filter: blur(8px); } to { opacity: .32; transform: scale(1); filter: blur(0); } }
@keyframes article-copy-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@media (max-width: 980px) { .article-layout { grid-template-columns: 1fr; } .article-layout > aside { order: -1; } }
@media (max-width: 600px) { .article-hero { min-height: 580px; } .article-surface { padding: 24px 18px; } }
@media (prefers-reduced-motion: reduce) { .article-hero-image, .article-hero-content { animation: none; } }
</style>
