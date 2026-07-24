<script setup lang="ts">
import { SITE_GITHUB_URL, SITE_NAME } from '#shared/constants/site'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong>{{ SITE_NAME }}</strong>
        <p>发现值得关注的开源项目，也记录工程实践。</p>
      </div>
      <div class="footer-links">
        <a :href="SITE_GITHUB_URL" target="_blank" rel="noopener noreferrer">
          <Icon name="lucide:github" aria-hidden="true" /> GitHub
        </a>
        <a href="/rss.xml"><Icon name="lucide:rss" aria-hidden="true" /> RSS</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer { padding: 42px 0; background: var(--navy); color: #f4f8f8; }
.footer-inner { display: flex; justify-content: space-between; gap: 32px; }
p { margin: 6px 0 0; color: #aebec5; }
.footer-links { display: flex; align-items: center; gap: 20px; }
.footer-links a { display: inline-flex; align-items: center; gap: 7px; }
@media (max-width: 600px) { .footer-inner { flex-direction: column; } }
</style>
