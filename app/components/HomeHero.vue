<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { HERO_IMAGE, HERO_SCROLL_TARGET, HERO_SUBTITLES, SITE_NAME } from '#shared/constants/site'
import { getNextTypingPhraseIndex, getTypewriterText } from '~/utils/motion'

const phraseIndex = ref(0)
const cursor = ref(HERO_SUBTITLES[0]?.length ?? 0)
const isDeleting = ref(false)
const hasStarted = ref(false)
let timer: ReturnType<typeof window.setTimeout> | undefined

const activePhrase = computed(() => HERO_SUBTITLES[phraseIndex.value] ?? '')
const typedSubtitle = computed(() => getTypewriterText(activePhrase.value, cursor.value))

const clearTypingTimer = () => {
  if (timer) window.clearTimeout(timer)
  timer = undefined
}

const queueTypingStep = (delay: number) => {
  clearTypingTimer()
  timer = window.setTimeout(tickTypewriter, delay)
}

function tickTypewriter() {
  if (!activePhrase.value) return

  if (isDeleting.value) {
    cursor.value -= 1
    if (cursor.value <= 0) {
      isDeleting.value = false
      phraseIndex.value = getNextTypingPhraseIndex(phraseIndex.value, HERO_SUBTITLES.length)
      queueTypingStep(720)
      return
    }
    queueTypingStep(105)
    return
  }

  cursor.value += 1
  if (cursor.value >= activePhrase.value.length) {
    cursor.value = activePhrase.value.length
    queueTypingStep(3200)
    isDeleting.value = true
    return
  }
  queueTypingStep(155)
}

const restartTypewriter = () => {
  phraseIndex.value = getNextTypingPhraseIndex(phraseIndex.value, HERO_SUBTITLES.length)
  cursor.value = 0
  isDeleting.value = false
  hasStarted.value = true
  queueTypingStep(260)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  hasStarted.value = true
  queueTypingStep(2600)
})

onBeforeUnmount(clearTypingTimer)
</script>

<template>
  <section class="home-hero" aria-labelledby="home-title">
    <img :src="HERO_IMAGE" alt="" class="hero-art" width="2048" height="1152">
    <div class="hero-overlay" aria-hidden="true" />
    <div class="container hero-content">
      <p class="hero-kicker">OPEN SOURCE · AI · ENGINEERING</p>
      <h1 id="home-title">{{ SITE_NAME }}</h1>
      <button
        class="hero-subtitle"
        type="button"
        aria-label="Switch hero subtitle"
        @focus="restartTypewriter"
        @mouseenter="restartTypewriter"
      >
        <span :class="{ 'is-typing': hasStarted }">{{ typedSubtitle }}</span>
      </button>
    </div>
    <a class="hero-scroll" :href="HERO_SCROLL_TARGET" aria-label="Scroll to latest posts">
      <Icon name="lucide:chevron-down" aria-hidden="true" />
    </a>
  </section>
</template>

<style scoped>
.home-hero {
  position: relative;
  min-height: clamp(680px, 92vh, 900px);
  overflow: hidden;
  display: grid;
  place-items: center;
  background: #dfe9df;
  color: #fff;
}

.hero-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 52%;
  animation: hero-settle 1.2s cubic-bezier(.2, .7, .2, 1) both;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(39, 55, 47, .26);
}

.hero-content {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  padding-top: 48px;
  text-align: center;
  text-shadow: 0 2px 18px rgba(25, 36, 30, .4);
}

.hero-kicker {
  margin: 0 0 18px;
  font-size: 13px;
  font-weight: 750;
  letter-spacing: .12em;
  animation: hero-title-in .8s .15s both;
}

h1 {
  margin: 0;
  font-size: clamp(48px, 6vw, 76px);
  line-height: 1.1;
  letter-spacing: 0;
  animation: hero-title-in .8s .28s both;
}

.hero-subtitle {
  width: min(720px, 92vw);
  min-height: 1.7em;
  margin: 22px 0 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  overflow: hidden;
  font-size: clamp(18px, 2vw, 23px);
  font-family: inherit;
  font-weight: inherit;
  line-height: 1.5;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.hero-subtitle span {
  display: inline-block;
  min-height: 1.5em;
  max-width: 100%;
  border-right: 2px solid rgba(255, 255, 255, .86);
  white-space: nowrap;
  overflow: hidden;
  animation: hero-caret .8s step-end infinite;
}

.hero-subtitle:focus-visible {
  outline: 2px solid rgba(255, 255, 255, .84);
  outline-offset: 8px;
  border-radius: 999px;
}

.hero-scroll {
  position: absolute;
  z-index: 2;
  bottom: 28px;
  left: 50%;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  color: #fff;
  transform: translateX(-50%);
  animation: hero-float 1.8s ease-in-out infinite;
}

.hero-scroll :deep(svg) {
  width: 28px;
  height: 28px;
}

@keyframes hero-settle {
  from { opacity: 0; transform: scale(1.03); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes hero-title-in {
  from { opacity: 0; transform: translateY(12px) scale(.97); }
  to { opacity: 1; transform: none; }
}

@keyframes hero-caret {
  50% { border-color: transparent; }
}

@keyframes hero-float {
  0%, 100% { transform: translate(-50%, 0); }
  50% { transform: translate(-50%, 8px); }
}

@media (max-width: 760px) {
  .home-hero { min-height: 680px; }
  h1 { font-size: 46px; }
  .hero-subtitle { font-size: 17px; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-art,
  .hero-kicker,
  h1,
  .hero-scroll { animation: none; }
  .hero-subtitle { cursor: default; }
  .hero-subtitle span { border-right: 0; animation: none; }
}
</style>
