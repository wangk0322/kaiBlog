<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; description: string }>()
</script>

<template>
  <section class="page-intro">
    <div class="container">
      <span>{{ eyebrow }}</span>
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </div>
  </section>
</template>

<style scoped>
.page-intro { padding: 138px 0 72px; background: var(--navy); color: #fff; }
span { color: #7ae1bb; font-size: 13px; font-weight: 800; text-transform: uppercase; }
h1 { margin: 8px 0 12px; font-size: clamp(36px, 6vw, 60px); line-height: 1.15; letter-spacing: 0; }
p { max-width: 720px; margin: 0; color: #b9c9ce; font-size: 18px; }
</style>
