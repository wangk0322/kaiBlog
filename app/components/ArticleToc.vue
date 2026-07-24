<script setup lang="ts">
interface TocLink { id: string; text: string; depth: number; children?: TocLink[] }
defineProps<{ links: TocLink[] }>()
</script>

<template>
  <nav v-if="links.length" class="article-toc" aria-label="文章目录">
    <strong>文章目录</strong>
    <ol>
      <li v-for="link in links" :key="link.id">
        <a :href="`#${link.id}`">{{ link.text }}</a>
        <ol v-if="link.children?.length">
          <li v-for="child in link.children" :key="child.id"><a :href="`#${child.id}`">{{ child.text }}</a></li>
        </ol>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.article-toc { position: sticky; top: 92px; padding: 20px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
ol { margin: 12px 0 0; padding-left: 18px; }
li { margin: 7px 0; color: var(--text-muted); font-size: 13px; }
li::marker { color: var(--accent); }
a:hover { color: var(--accent-strong); }
@media (max-width: 980px) { .article-toc { position: static; margin-bottom: 20px; } }
</style>
