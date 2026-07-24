<script setup lang="ts">
import type { BlogPost } from '../types/blog'
defineProps<{ previous?: BlogPost; next?: BlogPost }>()
</script>

<template>
  <nav class="post-navigation" aria-label="相邻文章">
    <NuxtLink v-if="previous" :to="previous.path">
      <small>上一篇</small><strong>{{ previous.title }}</strong>
    </NuxtLink>
    <span v-else />
    <NuxtLink v-if="next" :to="next.path" class="next">
      <small>下一篇</small><strong>{{ next.title }}</strong>
    </NuxtLink>
  </nav>
</template>

<style scoped>
.post-navigation { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 44px; }
a { padding: 18px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface-muted); }
a:hover { border-color: var(--accent); }
small { display: block; color: var(--text-muted); }
strong { display: block; margin-top: 4px; line-height: 1.4; }
.next { text-align: right; }
@media (max-width: 600px) { .post-navigation { grid-template-columns: 1fr; } .post-navigation > span { display: none; } .next { text-align: left; } }
</style>
