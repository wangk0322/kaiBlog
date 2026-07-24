<script setup lang="ts">
const searchOpen = useState('search-open', () => false)
</script>

<template>
  <div>
    <SiteHeader @search="searchOpen = true" />
    <slot />
    <SiteFooter />
    <SearchDialog v-if="searchOpen" @close="searchOpen = false" />
  </div>
</template>
