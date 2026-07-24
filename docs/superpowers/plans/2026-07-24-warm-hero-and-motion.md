# Warm Hero and Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename the public site to `kai的知识库`, replace the homepage hero with an approved warm study illustration, and add the gentle motion system defined in the approved spec.

**Architecture:** Store public identity in one shared constant module, keep motion decisions in testable pure helpers, and expose viewport reveal behavior through one client-only Vue directive. Components opt into motion with small classes and directives; CSS owns timing and reduced-motion fallback.

**Tech Stack:** Nuxt 4, Vue 3, TypeScript, CSS keyframes/transitions, IntersectionObserver, Vitest, Playwright, image generation.

---

### Task 1: Centralize the `kai的知识库` identity

**Files:**
- Create: `shared/constants/site.ts`
- Create: `tests/unit/site.test.ts`
- Modify: `nuxt.config.ts`
- Modify: `app/app.vue`
- Modify: `app/pages/index.vue`
- Modify: `app/pages/about.vue`
- Modify: `app/pages/archives.vue`
- Modify: `app/pages/categories/index.vue`
- Modify: `app/pages/tags/index.vue`
- Modify: `app/pages/posts/[...slug].vue`
- Modify: `app/components/HomeHero.vue`
- Modify: `app/components/SiteHeader.vue`
- Modify: `app/components/HomeSidebar.vue`
- Modify: `app/components/SiteFooter.vue`
- Modify: `server/routes/rss.xml.ts`
- Modify: `README.md`
- Modify: `package.json`

- [ ] **Step 1: Write the failing identity test**

```ts
import { describe, expect, it } from 'vitest'
import { SITE_AUTHOR, SITE_NAME } from '../../shared/constants/site'

describe('site identity', () => {
  it('uses the approved public name without extra whitespace', () => {
    expect(SITE_NAME).toBe('kai的知识库')
    expect(SITE_AUTHOR).toBe('kai')
  })
})
```

- [ ] **Step 2: Run the test and verify RED**

Run: `pnpm vitest run tests/unit/site.test.ts`
Expected: FAIL because `shared/constants/site.ts` does not exist.

- [ ] **Step 3: Add shared constants and replace visible branding**

```ts
export const SITE_NAME = 'kai的知识库'
export const SITE_AUTHOR = 'kai'
export const SITE_DESCRIPTION = '发现值得关注的开源项目，记录 AI 工具与工程实践。'
export const SITE_GITHUB_URL = 'https://github.com/wangk0322'
```

Import these constants from Nuxt config, app metadata, pages, structured data,
RSS, and visible components. Preserve the GitHub URL and deployment URL. Rename
the package to `kai-blog`, update the README heading, and use `kai的知识库`
without a space everywhere the site name is displayed.

- [ ] **Step 4: Run the identity test and brand scan**

Run: `pnpm vitest run tests/unit/site.test.ts`
Expected: PASS.

Run: `rg -n "wangk0322 的知识库|kai 的知识库|Linzy 知识库" app server shared nuxt.config.ts README.md`
Expected: no matches.

### Task 2: Add testable motion behavior

**Files:**
- Create: `app/utils/motion.ts`
- Create: `tests/unit/motion.test.ts`
- Create: `app/plugins/reveal.client.ts`

- [ ] **Step 1: Write failing tests for header and reveal behavior**

```ts
import { describe, expect, it, vi } from 'vitest'
import { observeReveal, shouldUseSolidHeader } from '../../app/utils/motion'

describe('shouldUseSolidHeader', () => {
  it('keeps the homepage header transparent only at the top', () => {
    expect(shouldUseSolidHeader('/', 0)).toBe(false)
    expect(shouldUseSolidHeader('/', 80)).toBe(true)
    expect(shouldUseSolidHeader('/about', 0)).toBe(true)
  })
})

describe('observeReveal', () => {
  it('reveals once and disconnects the observer', () => {
    const element = document.createElement('div')
    const disconnect = vi.fn()
    let callback: IntersectionObserverCallback = () => undefined
    const factory = vi.fn((next: IntersectionObserverCallback) => {
      callback = next
      return { observe: vi.fn(), disconnect } as unknown as IntersectionObserver
    })

    observeReveal(element, factory)
    callback([{ isIntersecting: true, target: element } as IntersectionObserverEntry], {} as IntersectionObserver)

    expect(element.classList.contains('is-revealed')).toBe(true)
    expect(disconnect).toHaveBeenCalledOnce()
  })
})
```

- [ ] **Step 2: Run the tests and verify RED**

Run: `pnpm vitest run tests/unit/motion.test.ts`
Expected: FAIL because the motion module does not exist.

- [ ] **Step 3: Implement the minimal helpers and directive**

```ts
export const shouldUseSolidHeader = (path: string, scrollY: number) => path !== '/' || scrollY > 48

type ObserverFactory = (callback: IntersectionObserverCallback) => IntersectionObserver

export const observeReveal = (element: HTMLElement, factory: ObserverFactory = callback => new IntersectionObserver(callback, { threshold: 0.12 })) => {
  const observer = factory((entries) => {
    if (entries.some(entry => entry.isIntersecting)) {
      element.classList.add('is-revealed')
      observer.disconnect()
    }
  })
  observer.observe(element)
  return () => observer.disconnect()
}
```

Register `v-reveal` in a client plugin. Skip observation and reveal immediately
when `prefers-reduced-motion: reduce` matches. Store cleanup on unmount through
the directive lifecycle.

- [ ] **Step 4: Run the motion tests and verify GREEN**

Run: `pnpm vitest run tests/unit/motion.test.ts`
Expected: PASS.

### Task 3: Rebuild the hero and navigation presentation

**Files:**
- Modify: `app/components/HomeHero.vue`
- Modify: `app/components/SiteHeader.vue`
- Modify: `app/assets/css/tokens.css`
- Modify: `app/assets/css/main.css`
- Modify: `tests/e2e/blog.spec.ts`

- [ ] **Step 1: Add failing browser assertions**

Add assertions that the homepage H1 is `kai的知识库`, the hero uses
`/images/brand/kai-study-hero.webp`, the scroll link targets `#latest-posts`, and
the header gains its solid class after scrolling. Add a reduced-motion test
that verifies reveal content is immediately visible.

- [ ] **Step 2: Run the focused E2E test and verify RED**

Run: `pnpm playwright test tests/e2e/blog.spec.ts --project=chromium`
Expected: FAIL on the new site name, asset path, or motion assertions.

- [ ] **Step 3: Implement the approved hero and header**

Use a full-width hero with centered copy, a light neutral overlay, normal DOM
subtitle text clipped by a CSS typewriter animation, and a floating arrow link.
Use `shouldUseSolidHeader(route.path, window.scrollY)` for the header state.
Change the solid header to translucent warm white with dark text. Add entrance
keyframes for background, navigation, title, subtitle, and arrow, plus complete
`prefers-reduced-motion` overrides.

- [ ] **Step 4: Re-run focused tests**

Run: `pnpm vitest run tests/unit/motion.test.ts tests/unit/site.test.ts`
Expected: PASS.

Run: `pnpm playwright test tests/e2e/blog.spec.ts --project=chromium`
Expected: PASS.

### Task 4: Add scroll reveals and restrained hover motion

**Files:**
- Modify: `app/components/ArticleCard.vue`
- Modify: `app/components/HomeSidebar.vue`
- Modify: `app/pages/index.vue`
- Modify: `app/assets/css/main.css`

- [ ] **Step 1: Extend the E2E test with reveal assertions**

Assert that the first article card and sidebar carry the reveal marker and gain
`is-revealed` after entering the viewport.

- [ ] **Step 2: Run the focused E2E test and verify RED**

Run: `pnpm playwright test tests/e2e/blog.spec.ts --project=chromium`
Expected: FAIL because reveal markers are absent.

- [ ] **Step 3: Apply the directive and motion styles**

Apply `v-reveal` to repeated article cards and sidebar panels. Use a CSS custom
property for a small stagger. Limit card translation to 4 px, cover scale to
1.04, and avatar hover rotation to one 900 ms turn. Ensure reduced-motion mode
removes transforms and reveals all marked content.

- [ ] **Step 4: Re-run focused E2E tests**

Run: `pnpm playwright test tests/e2e/blog.spec.ts --project=chromium`
Expected: PASS.

### Task 5: Generate and integrate the warm study illustration

**Files:**
- Create: `public/images/brand/kai-study-hero.webp`
- Modify: `app/pages/index.vue`

- [ ] **Step 1: Generate the project-bound bitmap**

Use the image generation skill with this prompt:

```text
Use case: illustration-story
Asset type: desktop personal blog hero background, 2048x1152 landscape
Primary request: a calm hand-painted animated-film-inspired study filled with gentle daylight
Scene/backdrop: warm sunlight enters from a window on the right; soft green trees and pale blue sky outside; wooden desk, bookshelves, open books, a mug, and a restrained computer inside
Composition/framing: wide desktop composition; detailed objects at the left and right edges; clean quiet negative space in the center for overlaid website title; safe for cover cropping
Lighting/mood: warm, peaceful, welcoming, low contrast, subtle atmospheric haze
Color palette: sage green, sky blue, natural wood, warm white
Text: none
Constraints: no people, logos, watermark, embedded text, recognizable brands, neon, dark cyberpunk lighting, or purple-blue tech gradients
```

The built-in generator is preferred. If unavailable, use the bundled CLI only
after explicit user confirmation and only when `OPENAI_API_KEY` is configured.
Copy the selected output into the project and convert it to a compressed WebP.

- [ ] **Step 2: Inspect the generated asset**

Verify the image is 2048 x 1152 or larger, has no embedded text or watermark,
keeps the center quiet, and retains the window and desk under desktop cover
cropping. Regenerate once with one targeted correction if needed.

- [ ] **Step 3: Update homepage social metadata**

Set the homepage Open Graph image to `/images/brand/kai-study-hero.webp`.

### Task 6: Full verification and visual QA

**Files:**
- Modify only files required by defects found during verification.

- [ ] **Step 1: Run unit, type, and generate checks**

Run: `pnpm test:unit`
Expected: all tests pass.

Run: `pnpm typecheck`
Expected: exit 0.

Run: `pnpm generate`
Expected: exit 0 and static routes generated.

- [ ] **Step 2: Run desktop browser tests**

Run: `pnpm test:e2e --project=chromium`
Expected: all desktop tests pass.

- [ ] **Step 3: Inspect desktop screenshots**

Start the Nuxt development server, open the homepage at 1440 x 900 and 1920 x
1080, and capture screenshots. Confirm the hero is nonblank, warm, correctly
cropped, readable, animated without overlap, and leaves a hint of the next
section. Repeat with reduced motion enabled.

- [ ] **Step 4: Review the final diff**

Run: `git diff --check` and `git status --short`.
Expected: no whitespace errors; pre-existing user changes remain preserved and
are reported separately if they are not part of the implementation.
