<script setup lang="ts">
import type { BlogPost } from '../types/blog'
import { formatPostDate, getCategorySummaries, getTagSummaries } from '../utils/blog'
import { SITE_AUTHOR, SITE_GITHUB_URL } from '#shared/constants/site'

const props = defineProps<{ posts: BlogPost[] }>()
const { track } = useAnalytics()
const categories = computed(() => getCategorySummaries(props.posts))
const tags = computed(() => getTagSummaries(props.posts).slice(0, 14))
</script>

<template>
  <aside class="sidebar" aria-label="博客信息">
    <section v-reveal data-reveal class="profile-panel">
      <NuxtImg src="/images/brand/avatar.png" alt="开源好物局标志" width="112" height="112" />
      <h2>{{ SITE_AUTHOR }}</h2>
      <p>开源项目观察 · AI 工具 · 工程实践</p>
      <div class="profile-stats">
        <span><strong>{{ posts.length }}</strong>文章</span>
        <span><strong>{{ categories.length }}</strong>分类</span>
        <span><strong>{{ getTagSummaries(posts).length }}</strong>标签</span>
      </div>
      <a class="follow-link" :href="SITE_GITHUB_URL" target="_blank" rel="noopener noreferrer" @click="track('social_link_opened', { provider: 'github' })">
        <Icon name="lucide:github" aria-hidden="true" /> 访问 GitHub
      </a>
    </section>

    <section v-reveal data-reveal class="sidebar-panel announcement" style="--reveal-delay: 70ms">
      <div class="panel-heading"><Icon name="lucide:megaphone" aria-hidden="true" /> 公告</div>
      <p>不只看 Star，更看它能帮你解决什么问题。</p>
    </section>

    <section v-reveal data-reveal class="sidebar-panel" style="--reveal-delay: 140ms">
      <div class="panel-heading"><Icon name="lucide:clock-3" aria-hidden="true" /> 最新文章</div>
      <ol class="latest-list">
        <li v-for="post in posts.slice(0, 5)" :key="post.path">
          <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
          <time :datetime="post.date">{{ formatPostDate(post.date) }}</time>
        </li>
      </ol>
    </section>

    <section v-reveal data-reveal class="sidebar-panel" style="--reveal-delay: 210ms">
      <div class="panel-heading"><Icon name="lucide:folders" aria-hidden="true" /> 分类</div>
      <NuxtLink v-for="category in categories" :key="category.slug" class="count-row" :to="`/categories/${category.slug}`" @click="track('taxonomy_opened', { type: 'category', slug: category.slug })">
        <span>{{ category.name }}</span><strong>{{ category.count }}</strong>
      </NuxtLink>
    </section>

    <section v-reveal data-reveal class="sidebar-panel" style="--reveal-delay: 280ms">
      <div class="panel-heading"><Icon name="lucide:tags" aria-hidden="true" /> 标签</div>
      <div class="tag-cloud">
        <NuxtLink v-for="tag in tags" :key="tag.slug" :to="`/tags/${tag.slug}`" @click="track('taxonomy_opened', { type: 'tag', slug: tag.slug })">{{ tag.name }}</NuxtLink>
      </div>
    </section>
  </aside>
</template>

<style scoped>
.sidebar { display: flex; flex-direction: column; gap: 18px; }
.profile-panel, .sidebar-panel { padding: 24px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
.profile-panel { text-align: center; }
.profile-panel img { width: 96px; height: 96px; margin: 0 auto; border-radius: 50%; transition: transform .9s ease; }
.profile-panel img:hover { transform: rotate(360deg); }
.profile-panel h2 { margin: 14px 0 2px; font-size: 22px; }
.profile-panel p { margin: 0; color: var(--text-muted); font-size: 14px; }
.profile-stats { display: grid; grid-template-columns: repeat(3, 1fr); margin: 20px 0; }
.profile-stats span { color: var(--text-muted); font-size: 12px; }
.profile-stats strong { display: block; color: var(--text); font-size: 20px; }
.follow-link { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 14px; border-radius: 6px; background: var(--accent); color: #fff; font-weight: 700; }
.panel-heading { display: flex; align-items: center; gap: 8px; margin-bottom: 15px; font-weight: 800; }
.announcement { border-top: 4px solid var(--yellow); }
.announcement p { margin: 0; color: var(--text-muted); }
.latest-list { margin: 0; padding: 0; list-style: none; }
.latest-list li { padding: 11px 0; border-top: 1px solid var(--border); }
.latest-list li:first-child { padding-top: 0; border: 0; }
.latest-list a { display: -webkit-box; overflow: hidden; font-size: 14px; font-weight: 650; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.latest-list time { color: var(--text-muted); font-size: 12px; }
.count-row { display: flex; justify-content: space-between; padding: 7px 0; color: var(--text-muted); }
.count-row:hover { color: var(--accent-strong); }
.tag-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
.tag-cloud a { padding: 4px 9px; border: 1px solid var(--border); border-radius: 5px; color: var(--text-muted); font-size: 12px; }
.tag-cloud a:hover { border-color: var(--accent); color: var(--accent-strong); }
</style>
