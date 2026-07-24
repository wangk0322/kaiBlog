<script setup lang="ts">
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

const onScroll = () => { scrolled.value = window.scrollY > 24 }

onMounted(() => {
  initialize()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
  <header class="site-header" :class="{ 'site-header--solid': scrolled || route.path !== '/' }">
    <div class="container header-inner">
      <NuxtLink class="brand" to="/">wangk0322</NuxtLink>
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
.site-header { position: fixed; inset: 0 0 auto; z-index: 30; color: #fff; transition: background .2s, box-shadow .2s; }
.site-header--solid { background: color-mix(in srgb, var(--navy) 96%, transparent); box-shadow: 0 4px 18px rgba(0,0,0,.14); }
.header-inner { min-height: 66px; display: flex; align-items: center; gap: 32px; }
.brand { font-size: 19px; font-weight: 800; }
nav { margin-left: auto; display: flex; align-items: center; gap: 24px; }
nav a { font-size: 14px; font-weight: 650; }
nav a:hover, nav a.router-link-active { color: #7ae1bb; }
.header-actions { display: flex; align-items: center; }
.menu-button { display: none; }
@media (max-width: 760px) {
  .header-inner { min-height: 60px; }
  nav { display: none; position: absolute; left: 12px; right: 12px; top: 66px; padding: 14px; flex-direction: column; align-items: stretch; gap: 0; background: var(--surface); color: var(--text); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
  nav.nav--open { display: flex; }
  nav a { padding: 10px 12px; }
  .menu-button { display: inline-grid; }
}
</style>
