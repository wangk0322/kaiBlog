<script setup lang="ts">
import { getArchiveGroups } from '../utils/blog'
import { SITE_NAME } from '#shared/constants/site'

const { data: posts } = await usePublishedPosts()
const groups = computed(() => getArchiveGroups(posts.value || []))

useSeoMeta({ title: `文章归档 | ${SITE_NAME}`, description: '按时间浏览全部已发布文章。' })
</script>

<template>
  <main>
    <PageIntro eyebrow="Archive" title="文章归档" description="沿着时间线回看每一次记录和发现。" />
    <div class="container page-shell archive-list">
      <section v-for="year in groups" :key="year.year" class="archive-year">
        <header><h2>{{ year.year }}</h2><span>{{ year.count }} 篇</span></header>
        <div v-for="month in year.months" :key="month.month" class="archive-month">
          <h3>{{ month.label }}</h3>
          <ol>
            <li v-for="post in month.posts" :key="post.path">
              <time :datetime="post.date">{{ post.date.slice(5) }}</time>
              <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
            </li>
          </ol>
        </div>
      </section>
      <div v-if="!groups.length" class="empty-state">暂无归档内容。</div>
    </div>
  </main>
</template>

<style scoped>
.archive-list { max-width: 900px; }
.archive-year { margin-bottom: 48px; }
.archive-year > header { display: flex; align-items: baseline; justify-content: space-between; border-bottom: 2px solid var(--text); }
.archive-year h2 { margin: 0; font-size: 42px; }
.archive-year header span { color: var(--text-muted); }
.archive-month { display: grid; grid-template-columns: 100px 1fr; gap: 24px; padding: 22px 0; border-bottom: 1px solid var(--border); }
.archive-month h3 { margin: 0; color: var(--accent-strong); }
ol { margin: 0; padding: 0; list-style: none; }
li { display: grid; grid-template-columns: 62px 1fr; gap: 10px; padding: 7px 0; }
time { color: var(--text-muted); font-variant-numeric: tabular-nums; }
li a:hover { color: var(--accent-strong); }
@media (max-width: 600px) { .archive-month { grid-template-columns: 1fr; gap: 8px; } }
</style>
