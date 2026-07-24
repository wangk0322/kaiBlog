<script setup lang="ts">
import { SITE_NAME } from '#shared/constants/site'
import { shouldUseSolidHeader } from '../utils/motion'

const emit = defineEmits<{ search: [] }>()
const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)
const { isDark, initialize, toggle } = useTheme()

const navigation = [
  { label: '首页', to: '/' },
  { label: '归档', to: '/archives' },
  { label: '分类', to: '/categories' },
  { label: '标签', to: '/tags' },
  { label: '关于', to: '/about' },
]

const onScroll = () => { scrolled.value = shouldUseSolidHeader(route.path, window.scrollY) }

onMounted(() => {
  initialize()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => {
  menuOpen.value = false
  onScroll()
})
</script>

<template>
  <header class="site-header" :class="{ 'site-header--solid': scrolled || route.path !== '/' }">
    <div class="container header-inner">
      <NuxtLink class="brand" to="/">{{ SITE_NAME }}</NuxtLink>
      <nav aria-label="主导航" :class="{ 'nav--open': menuOpen }">
        <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to">
          {{ item.label }}
        </NuxtLink>
      </nav>
      <div class="header-actions">
        <button class="icon-button" type="button" aria-label="搜索文章" title="搜索" @click="emit('search')">
          <Icon name="lucide:search" aria-hidden="true" />
        </button>
        <button class="icon-button" type="button" :aria-label="isDark ? '切换到亮色主题' : '切换到暗色主题'" @click="toggle">
          <Icon :name="isDark ? 'lucide:sun' : 'lucide:moon'" aria-hidden="true" />
        </button>
        <button class="icon-button menu-button" type="button" aria-label="打开导航菜单" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          <Icon :name="menuOpen ? 'lucide:x' : 'lucide:menu'" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: fixed; inset: 0 0 auto; z-index: 30; color: #fff; animation: header-in .65s ease-out both; transition: color .3s, background-color .3s, box-shadow .3s; }
.site-header--solid { color: var(--text); background: color-mix(in srgb, var(--surface) 91%, transparent); box-shadow: 0 5px 22px rgba(70,78,65,.1); backdrop-filter: blur(14px); }
.header-inner { min-height: 66px; display: flex; align-items: center; gap: 32px; }
.brand { font-size: 19px; font-weight: 800; }
nav { margin-left: auto; display: flex; align-items: center; gap: 24px; }
nav a { font-size: 14px; font-weight: 650; }
nav a:hover, nav a.router-link-active { color: #dcefdc; }
.site-header--solid nav a:hover, .site-header--solid nav a.router-link-active { color: var(--accent-strong); }
.header-actions { display: flex; align-items: center; }
.site-header--solid .icon-button:hover { background: var(--accent-soft); }
.menu-button { display: none; }
@keyframes header-in { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: none; } }
@media (max-width: 760px) {
  .header-inner { min-height: 60px; }
  nav { display: none; position: absolute; left: 12px; right: 12px; top: 66px; padding: 14px; flex-direction: column; align-items: stretch; gap: 0; background: var(--surface); color: var(--text); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
  nav.nav--open { display: flex; }
  nav a { padding: 10px 12px; }
  .menu-button { display: inline-grid; }
}
@media (prefers-reduced-motion: reduce) { .site-header { animation: none; } }
</style>
