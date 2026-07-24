<script setup lang="ts">
defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <main class="error-page">
    <div>
      <span>{{ error.statusCode || 500 }}</span>
      <h1>{{ error.statusCode === 404 ? '这里没有这篇内容' : '页面暂时无法打开' }}</h1>
      <p>{{ error.statusMessage || '请稍后重试，或回到首页继续浏览。' }}</p>
      <button type="button" @click="handleError"><Icon name="lucide:home" aria-hidden="true" /> 返回首页</button>
    </div>
  </main>
</template>

<style scoped>
.error-page { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--navy); color: #fff; text-align: center; }
span { color: #7ae1bb; font-size: 72px; font-weight: 900; }
h1 { margin: 0; font-size: 38px; }
p { color: #b9c9ce; }
button { display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; padding: 11px 17px; border: 0; border-radius: 6px; background: var(--accent); color: #fff; cursor: pointer; }
</style>
