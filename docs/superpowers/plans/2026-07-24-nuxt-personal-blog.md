# Nuxt Personal Blog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个 Nuxt Content 全量静态个人博客，迁移 6 篇现有 Markdown 文章，并完成参考站风格首页、内容发现、搜索、SEO、Umami 和 Netlify 部署配置。

**Architecture:** Markdown 是唯一内容源，Nuxt Content 在构建阶段提供类型化文章查询，页面通过小型工具函数派生归档、分类、标签和分页。生产使用 `nuxt generate` 输出到 `.output/public`，浏览器端只按需加载 MiniSearch 和 Umami。

**Tech Stack:** Nuxt 4、Vue 3、TypeScript、Nuxt Content 3、Vitest、Nuxt Test Utils、Playwright、MiniSearch、Umami Cloud、Netlify、pnpm。

**Repository note:** 当前目录尚未初始化 Git，因此各任务完成后只运行验证并记录检查点，不执行 `git commit`。用户初始化仓库后再按任务边界补提交。

---

## 文件职责

- `content.config.ts`：文章与固定页面的 Frontmatter schema。
- `app/utils/blog.ts`：草稿过滤、排序、分页、分类、标签和归档等纯逻辑。
- `app/composables/useBlogContent.ts`：封装 Nuxt Content 查询，不在页面重复查询条件。
- `app/composables/useAnalytics.ts`：Umami 事件白名单和安全降级。
- `app/composables/useSearch.ts`：懒加载搜索索引和 MiniSearch。
- `app/components/`：按 layout、home、article、sidebar、search 分责。
- `app/pages/`：只负责路由数据装配和页面级 SEO。
- `server/routes/rss.xml.ts`：RSS 文档。
- `server/routes/search-index.json.ts`：公开文章静态搜索索引。
- `tests/unit/`：纯逻辑 TDD。
- `tests/e2e/`：关键用户流程和窄屏冒烟测试。

### Task 1: 初始化工程与测试基线

**Files:**
- Create: `package.json`
- Create: `nuxt.config.ts`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `app/app.vue`
- Create: `app/pages/index.vue`
- Create: `tests/unit/smoke.test.ts`
- Create: `.gitignore`

- [ ] **Step 1: 创建会失败的测试命令**

在 `package.json` 中定义 `test:unit` 为 `vitest run`，创建：

```ts
// tests/unit/smoke.test.ts
import { describe, expect, it } from 'vitest'

describe('test baseline', () => {
  it('loads the Nuxt project test environment', () => {
    expect(true).toBe(true)
  })
})
```

- [ ] **Step 2: 验证 RED**

Run: `pnpm.cmd test:unit`  
Expected: FAIL，因为 Vitest 尚未安装或脚本尚不存在。

- [ ] **Step 3: 创建最小 Nuxt 工程并安装依赖**

`package.json` 必须包含：

```json
{
  "name": "personal-nuxt-blog",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "generate": "nuxt generate",
    "preview": "nuxt preview",
    "typecheck": "nuxt typecheck",
    "test": "pnpm test:unit",
    "test:unit": "vitest run"
  }
}
```

安装 Nuxt、Vue、Nuxt Content、Nuxt Image、Nuxt Icon、MiniSearch、feed、Vitest、Nuxt Test Utils、Playwright 和 axe。

- [ ] **Step 4: 验证 GREEN**

Run: `pnpm.cmd test:unit`  
Expected: 1 test passed。

Run: `pnpm.cmd typecheck`  
Expected: exit 0。

### Task 2: 用 TDD 实现内容派生工具

**Files:**
- Create: `app/types/blog.ts`
- Create: `app/utils/blog.ts`
- Create: `tests/unit/blog.test.ts`

- [ ] **Step 1: 为公开过滤和排序写失败测试**

```ts
import { describe, expect, it } from 'vitest'
import { getPublishedPosts } from '../../app/utils/blog'

describe('getPublishedPosts', () => {
  it('removes drafts and sorts newest first', () => {
    const posts = getPublishedPosts([
      { path: '/posts/old', title: 'Old', description: '', date: '2026-01-01', category: 'Nuxt', tags: [], draft: false },
      { path: '/posts/draft', title: 'Draft', description: '', date: '2026-07-24', category: 'Nuxt', tags: [], draft: true },
      { path: '/posts/new', title: 'New', description: '', date: '2026-06-01', category: 'Nuxt', tags: [], draft: false }
    ])
    expect(posts.map(post => post.title)).toEqual(['New', 'Old'])
  })
})
```

- [ ] **Step 2: 运行测试并确认因函数缺失而失败**

Run: `pnpm.cmd vitest run tests/unit/blog.test.ts`  
Expected: FAIL，无法导入 `getPublishedPosts`。

- [ ] **Step 3: 实现公开过滤、排序、分页、分类、标签和归档**

导出明确函数：

```ts
getPublishedPosts(posts: BlogPost[]): BlogPost[]
paginatePosts(posts: BlogPost[], page: number, pageSize: number): PaginationResult
getCategorySummaries(posts: BlogPost[]): TaxonomySummary[]
getTagSummaries(posts: BlogPost[]): TaxonomySummary[]
getArchiveGroups(posts: BlogPost[]): ArchiveYear[]
getReadingMinutes(body: string): number
```

- [ ] **Step 4: 为边界行为补失败测试后逐项实现**

覆盖页码小于 1、最后一页、同名分类计数、标签去重、跨年月归档、空正文最少 1 分钟。

- [ ] **Step 5: 验证 GREEN**

Run: `pnpm.cmd vitest run tests/unit/blog.test.ts`  
Expected: 所有内容工具测试通过。

### Task 3: 定义内容集合并迁移文章

**Files:**
- Create: `content.config.ts`
- Create: `content/posts/*.md`（6 篇）
- Create: `content/pages/about.md`
- Create: `public/images/brand/*`

- [ ] **Step 1: 写内容校验失败夹具**

创建临时测试文章，缺少 `description`，运行 generate，确认 Content Schema 指出缺失字段；随后删除该失败夹具。

- [ ] **Step 2: 定义严格 schema**

`posts` 字段与设计文档一致：`title`、`description`、`date`、`category`、`tags` 必填；`updated`、`cover`、`featured`、`draft` 可选并有默认值。

- [ ] **Step 3: 迁移 6 篇文章**

来源：`D:\studyCode\redbook\outputs\*-style-article.md`。保留正文，只把第一个 H1 转为 Frontmatter title，并增加 description、date、category、tags、cover、draft。

迁移映射：

| Slug | Date | Tags |
| --- | --- | --- |
| `career-ops` | 2026-07-17 | AI、求职、开源 |
| `openbidkit-yibiao` | 2026-07-20 | AI、办公、Electron、开源 |
| `text-to-cad` | 2026-07-21 | AI、CAD、Agent、开源 |
| `atlassian-mcp-server` | 2026-07-22 | MCP、Atlassian、协作、开源 |
| `caveman` | 2026-07-23 | AI-Coding、Agent、效率、开源 |
| `awesome-gpt-image-2` | 2026-07-24 | AI、图像生成、Prompt、开源 |

- [ ] **Step 4: 创建关于页面并复制允许复用的品牌图片**

复制 `kaiyuan-haowuju-avatar.png`、`kaiyuan-haowuju-horizontal.png` 和 `kaiyuan-haowuju-cover-badge.png` 到 `public/images/brand/`，在 About/作者卡中使用。

- [ ] **Step 5: 验证内容构建**

Run: `pnpm.cmd generate`  
Expected: 6 篇文章和 About 页面均通过 schema 并被预渲染。

### Task 4: 实现全局视觉、导航、首屏和首页

**Files:**
- Create: `app/assets/css/tokens.css`
- Create: `app/assets/css/main.css`
- Create: `app/assets/css/prose.css`
- Create: `app/layouts/default.vue`
- Create: `app/components/layout/SiteHeader.vue`
- Create: `app/components/layout/SiteFooter.vue`
- Create: `app/components/home/HomeHero.vue`
- Create: `app/components/home/ArticleFeed.vue`
- Create: `app/components/article/ArticleCard.vue`
- Create: `app/components/home/HomeSidebar.vue`
- Create: `app/components/sidebar/*.vue`
- Modify: `app/pages/index.vue`
- Test: `tests/nuxt/home.test.ts`

- [ ] **Step 1: 写首页组件失败测试**

验证首页渲染站点名称、6 篇文章中的最新文章、作者简介和分类入口。

- [ ] **Step 2: 运行 Nuxt 测试确认 RED**

Run: `pnpm.cmd vitest run tests/nuxt/home.test.ts`  
Expected: FAIL，组件和内容查询尚不存在。

- [ ] **Step 3: 实现最小布局与首页**

实现全宽图片首屏、透明/实色 Header、2:1 双栏、文章卡和侧栏；使用 CSS 变量和 8px 以下圆角。窄屏收起导航、文章卡堆叠、侧栏移动到正文后。

- [ ] **Step 4: 加入明暗主题和减少动态支持**

主题状态保存到 localStorage，并在首屏脚本中避免闪烁；动态副标题在 `prefers-reduced-motion` 下静态显示。

- [ ] **Step 5: 验证 GREEN**

Run: `pnpm.cmd vitest run tests/nuxt/home.test.ts`  
Expected: 首页测试通过。

### Task 5: 实现文章、归档、分类、标签和 About

**Files:**
- Create: `app/composables/useBlogContent.ts`
- Create: `app/components/article/ArticleMeta.vue`
- Create: `app/components/article/ArticleToc.vue`
- Create: `app/components/article/PostNavigation.vue`
- Create: `app/pages/posts/[...slug].vue`
- Create: `app/pages/archives.vue`
- Create: `app/pages/categories/index.vue`
- Create: `app/pages/categories/[slug].vue`
- Create: `app/pages/tags/index.vue`
- Create: `app/pages/tags/[slug].vue`
- Create: `app/pages/about.vue`
- Test: `tests/nuxt/content-pages.test.ts`

- [ ] **Step 1: 写内容页面失败测试**

验证有效文章渲染正文和目录，无效 slug 返回 404，归档包含 2026 年，分类/标签显示正确计数。

- [ ] **Step 2: 确认 RED**

Run: `pnpm.cmd vitest run tests/nuxt/content-pages.test.ts`  
Expected: FAIL，路由页面不存在。

- [ ] **Step 3: 实现文章页与内容发现页**

所有页面复用 `useBlogContent` 和 `app/utils/blog.ts`，页面只装配查询、派生结果和 SEO。文章页使用 `ContentRenderer`，目录使用内容 body toc，分类/标签 slug 使用可逆 URI 编码。

- [ ] **Step 4: 实现错误和空状态**

无效文章/分类/标签调用 `createError({ statusCode: 404 })`；列表为空时显示明确中文空状态。

- [ ] **Step 5: 验证 GREEN**

Run: `pnpm.cmd vitest run tests/nuxt/content-pages.test.ts`  
Expected: 内容页面测试通过。

### Task 6: 实现搜索与 Umami

**Files:**
- Create: `server/routes/search-index.json.ts`
- Create: `app/composables/useSearch.ts`
- Create: `app/components/search/SearchDialog.vue`
- Create: `app/composables/useAnalytics.ts`
- Create: `app/plugins/umami.client.ts`
- Test: `tests/unit/analytics.test.ts`
- Test: `tests/nuxt/search.test.ts`

- [ ] **Step 1: 写事件白名单和搜索失败测试**

断言 analytics 只接受 `search_used`、`taxonomy_opened`、`social_link_opened`，并删除未允许属性；搜索索引只包含公开文章且不包含原始 HTML。

- [ ] **Step 2: 确认 RED**

Run: `pnpm.cmd vitest run tests/unit/analytics.test.ts tests/nuxt/search.test.ts`  
Expected: FAIL，API 尚不存在。

- [ ] **Step 3: 实现搜索**

打开搜索层后才加载 `/search-index.json` 和 MiniSearch。实现键盘关闭、查询、十条结果、无结果和不可用状态；不发送关键词。

- [ ] **Step 4: 实现 Umami 安全封装**

生产环境且环境变量存在时注入脚本；封装 `trackBlogEvent`，Umami 全局不存在时直接返回。

- [ ] **Step 5: 验证 GREEN**

Run: `pnpm.cmd vitest run tests/unit/analytics.test.ts tests/nuxt/search.test.ts`  
Expected: 搜索与统计测试通过。

### Task 7: 实现 SEO、RSS、Sitemap 和 Netlify

**Files:**
- Create: `server/routes/rss.xml.ts`
- Create: `netlify.toml`
- Create: `public/robots.txt`
- Modify: `nuxt.config.ts`
- Modify: `app/pages/**/*.vue`
- Test: `tests/nuxt/seo.test.ts`

- [ ] **Step 1: 写 SEO 失败测试**

验证首页 canonical、文章 `BlogPosting` JSON-LD、RSS Content-Type 和草稿排除。

- [ ] **Step 2: 确认 RED**

Run: `pnpm.cmd vitest run tests/nuxt/seo.test.ts`  
Expected: FAIL，SEO/RSS 尚未实现。

- [ ] **Step 3: 实现页面元数据、Sitemap、robots 和 RSS**

所有绝对 URL 基于 `NUXT_PUBLIC_SITE_URL`。RSS 和搜索索引加入 Nitro prerender routes；Sitemap 只包含公开 canonical 路由。

- [ ] **Step 4: 配置 Netlify**

构建命令 `pnpm generate`，发布目录 `.output/public`，Node 22，添加安全头、缓存头和 SPA 之外的精确重定向规则。

- [ ] **Step 5: 验证 GREEN**

Run: `pnpm.cmd vitest run tests/nuxt/seo.test.ts`  
Expected: SEO 测试通过。

Run: `pnpm.cmd generate`  
Expected: 静态生成成功，存在 RSS、Sitemap、搜索索引和所有文章路由。

### Task 8: 浏览器验收与最终验证

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/blog.spec.ts`
- Create: `tests/e2e/accessibility.spec.ts`
- Modify: `package.json`

- [ ] **Step 1: 写 Playwright 关键流程**

覆盖首页进入文章、归档、分类、标签、搜索、主题切换、404、键盘操作和 axe 检查；增加 390px 宽度无水平溢出冒烟测试。

- [ ] **Step 2: 启动生产预览并确认测试先失败**

Run: `pnpm.cmd test:e2e`  
Expected: 在未完成页面/配置时失败于明确断言。

- [ ] **Step 3: 修复实现直至 E2E 通过**

只修复失败测试揭示的需求缺口，不新增首期范围外功能。

- [ ] **Step 4: 运行完整门禁**

```powershell
pnpm.cmd typecheck
pnpm.cmd test:unit
pnpm.cmd generate
pnpm.cmd test:e2e
```

Expected: 全部 exit 0；浏览器控制台无应用错误；生成目录包含 6 篇文章、归档、分类、标签、About、RSS、Sitemap 和搜索索引。

- [ ] **Step 5: 视觉检查**

在 1440x900 和 390x844 截图检查首屏构图、文字对比、双栏、文章行宽、菜单、无重叠和无水平溢出。
