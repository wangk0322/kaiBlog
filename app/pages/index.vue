<script setup lang="ts">
import { paginatePosts } from '../utils/blog'
import { getRevealDelay } from '../utils/motion'
import { HERO_IMAGE, SITE_DESCRIPTION, SITE_NAME } from '#shared/constants/site'

const route = useRoute()
const { data: posts, status } = await usePublishedPosts()
const currentPage = computed(() => Number(route.query.page || 1))
const pagination = computed(() => paginatePosts(posts.value || [], currentPage.value, 6))

useSeoMeta({
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  ogTitle: SITE_NAME,
  ogDescription: '不只看 Star，更看它能帮你解决什么问题。',
  ogImage: HERO_IMAGE,
})
</script>

<template>
  <main>
    <HomeHero />
    <section id="latest-posts" class="home-content container">
      <div class="feed-column">
        <div class="feed-heading">
          <div>
            <span class="section-kicker">Latest writing</span>
            <h2>最新文章</h2>
          </div>
          <span class="muted">共 {{ posts?.length || 0 }} 篇</span>
        </div>
        <p v-if="status === 'pending'" class="empty-state">正在加载文章…</p>
        <div v-else-if="pagination.items.length" class="article-feed">
          <ArticleCard
            v-for="(post, index) in pagination.items"
            :key="post.path"
            :post="post"
            :reverse="index % 2 === 1"
            :style="{ '--reveal-delay': getRevealDelay(index) }"
          />
        </div>
        <div v-else class="empty-state">
          <h2>暂无文章</h2>
          <p class="muted">第一篇内容正在路上。</p>
        </div>
        <nav v-if="pagination.pageCount > 1" class="pagination" aria-label="文章分页">
          <NuxtLink v-if="pagination.hasPrevious" :to="{ path: '/', query: { page: pagination.page - 1 } }">上一页</NuxtLink>
          <span>第 {{ pagination.page }} / {{ pagination.pageCount }} 页</span>
          <NuxtLink v-if="pagination.hasNext" :to="{ path: '/', query: { page: pagination.page + 1 } }">下一页</NuxtLink>
        </nav>
      </div>
      <HomeSidebar :posts="posts || []" />
    </section>
  </main>
</template>

<style scoped>
.home-content { display: grid; grid-template-columns: minmax(0, 2fr) minmax(270px, 1fr); gap: 28px; padding-top: 58px; padding-bottom: 80px; align-items: start; }
.feed-heading { display: flex; align-items: end; justify-content: space-between; margin-bottom: 24px; }
.feed-heading h2 { margin: 4px 0 0; font-size: 34px; letter-spacing: 0; }
.article-feed { display: flex; flex-direction: column; gap: 24px; }
.pagination { display: flex; align-items: center; justify-content: center; gap: 18px; margin-top: 32px; }
.pagination a { padding: 8px 13px; border: 1px solid var(--border); border-radius: 5px; background: var(--surface); }
@media (max-width: 960px) { .home-content { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .feed-heading { align-items: start; } .feed-heading h2 { font-size: 28px; } }
</style>
