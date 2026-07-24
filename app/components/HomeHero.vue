<template>
  <section class="home-hero" aria-labelledby="home-title">
    <img src="/images/brand/hero.png" alt="" class="hero-art" width="1200" height="630">
    <div class="hero-overlay" aria-hidden="true" />
    <div class="container hero-content">
      <p>OPEN SOURCE · AI · ENGINEERING</p>
      <h1 id="home-title">wangk0322 的知识库</h1>
      <div class="hero-line" />
      <p class="hero-subtitle">不只看 Star，更看它能帮你解决什么问题。</p>
      <a class="hero-cta" href="#latest-posts">
        开始阅读 <Icon name="lucide:arrow-down" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>

<style scoped>
.home-hero { position: relative; min-height: min(82vh, 780px); overflow: hidden; display: grid; align-items: center; background: var(--navy); color: #fff; }
.hero-art { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .38; }
.hero-overlay { position: absolute; inset: 0; background: rgba(7, 18, 30, .58); }
.hero-content { position: relative; z-index: 1; padding-top: 66px; }
.hero-content > p:first-child { margin: 0 0 16px; color: #7ae1bb; font-size: 13px; font-weight: 800; }
h1 { max-width: 760px; margin: 0; font-size: clamp(42px, 7vw, 82px); line-height: 1.08; letter-spacing: 0; }
.hero-line { width: 64px; height: 5px; margin: 26px 0; background: var(--yellow); }
.hero-subtitle { max-width: 650px; margin: 0; color: #d8e4e7; font-size: clamp(17px, 2.2vw, 24px); }
.hero-cta { display: inline-flex; align-items: center; gap: 9px; margin-top: 34px; padding: 11px 17px; border: 1px solid rgba(255,255,255,.42); border-radius: 6px; font-weight: 700; }
.hero-cta:hover { background: #fff; color: var(--navy); }
@media (max-width: 760px) { .home-hero { min-height: 650px; } h1 { font-size: 44px; } }
</style>
