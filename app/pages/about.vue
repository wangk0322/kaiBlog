<script setup lang="ts">
import { SITE_NAME } from '#shared/constants/site'

const { data: page } = await useAsyncData('about-page', () => queryCollection('pages').path('/about').first())
if (!page.value) throw createError({ statusCode: 404, statusMessage: '关于页面不存在' })
const aboutContent = computed(() => page.value!)
useSeoMeta({ title: `关于 | ${SITE_NAME}`, description: '关于 kai、开源项目观察和本站的访问统计说明。' })
</script>

<template>
  <main>
    <PageIntro eyebrow="About" title="关于我" description="记录真正有用的工具，也保留自己的判断。" />
    <div class="container page-shell about-layout">
      <article class="about-copy"><ContentRenderer :value="aboutContent" class="prose" /></article>
      <aside>
        <NuxtImg src="/images/brand/horizontal.png" alt="开源好物局，GitHub 好项目发现栏目" width="900" height="300" />
        <a href="https://github.com/wangk0322" target="_blank" rel="noopener noreferrer"><Icon name="lucide:github" aria-hidden="true" /> github.com/wangk0322</a>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.about-layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(260px, .8fr); gap: 28px; align-items: start; }
.about-copy, aside { padding: 30px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
aside { display: grid; gap: 18px; }
aside img { width: 100%; height: auto; border-radius: 6px; }
aside a { display: inline-flex; align-items: center; gap: 8px; color: var(--accent-strong); font-weight: 700; }
@media (max-width: 840px) { .about-layout { grid-template-columns: 1fr; } }
</style>
