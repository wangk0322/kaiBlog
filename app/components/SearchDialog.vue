<script setup lang="ts">
const emit = defineEmits<{ close: [] }>()
const { query, results, loading, error, ensureEngine, search } = useSearch()
const { track } = useAnalytics()
const input = ref<HTMLInputElement>()

const onInput = async (event: Event) => {
  await search((event.target as HTMLInputElement).value)
}

const onResultClick = () => {
  track('search_used', { resultCount: results.value.length })
  emit('close')
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('close')
}

onMounted(async () => {
  document.addEventListener('keydown', onKeydown)
  await ensureEngine()
  input.value?.focus()
})
onUnmounted(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="dialog-backdrop" role="presentation" @mousedown.self="emit('close')">
    <section class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <header>
        <div><span>SEARCH</span><h2 id="search-title">搜索文章</h2></div>
        <button class="icon-button surface-button" type="button" aria-label="关闭搜索" @click="emit('close')"><Icon name="lucide:x" aria-hidden="true" /></button>
      </header>
      <label for="blog-search">输入标题、分类或标签</label>
      <div class="search-field">
        <Icon name="lucide:search" aria-hidden="true" />
        <input id="blog-search" ref="input" :value="query" type="search" autocomplete="off" placeholder="例如：MCP、AI、CAD" @input="onInput">
      </div>
      <p class="status" aria-live="polite">
        <span v-if="loading">正在准备搜索…</span>
        <span v-else-if="error">搜索暂不可用，请通过分类或标签浏览。</span>
        <span v-else-if="query && !results.length">没有找到相关内容。</span>
        <span v-else-if="results.length">找到 {{ results.length }} 条结果</span>
      </p>
      <ul v-if="results.length">
        <li v-for="result in results" :key="result.path">
          <NuxtLink :to="result.path" @click="onResultClick">
            <span>{{ result.category }}</span>
            <strong>{{ result.title }}</strong>
            <p>{{ result.description }}</p>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.dialog-backdrop { position: fixed; inset: 0; z-index: 100; display: grid; place-items: start center; padding: 9vh 18px 30px; background: rgba(7,18,30,.78); }
.search-dialog { width: min(720px, 100%); max-height: 82vh; overflow: auto; padding: 28px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: 0 24px 70px rgba(0,0,0,.3); }
header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 22px; }
header span { color: var(--accent-strong); font-size: 12px; font-weight: 800; }
h2 { margin: 2px 0 0; font-size: 28px; }
label { display: block; margin-bottom: 7px; color: var(--text-muted); font-size: 13px; }
.search-field { display: flex; align-items: center; gap: 10px; padding: 0 14px; border: 1px solid var(--border); border-radius: 6px; background: var(--bg); }
input { width: 100%; padding: 13px 0; border: 0; outline: 0; background: transparent; color: var(--text); }
.status { min-height: 25px; margin: 12px 0; color: var(--text-muted); font-size: 13px; }
ul { margin: 0; padding: 0; list-style: none; }
li + li { border-top: 1px solid var(--border); }
li a { display: block; padding: 14px 4px; }
li a > span { color: var(--accent-strong); font-size: 12px; font-weight: 700; }
li strong { display: block; margin-top: 2px; }
li p { margin: 4px 0 0; color: var(--text-muted); font-size: 14px; }
</style>
