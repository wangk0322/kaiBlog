# Nuxt 个人博客开发设计文档

**日期：** 2026-07-24  
**状态：** 设计已确认，等待书面文档复核  
**部署平台：** Netlify  
**访问统计：** Umami Cloud

## 1. 项目目标

使用 Nuxt 构建一个中文优先的个人技术博客。视觉与信息架构参考
<https://linzyblog.netlify.app/>：使用沉浸式图片首屏、文章流、作者信息、归档、
分类、标签、搜索和内容丰富的侧栏。

项目只开发浏览器 Web 版本，不开发 Windows/macOS 客户端或手机 App。电脑浏览器
是首要目标，同时保留基础响应式能力，保证窄屏浏览器中导航、搜索和文章阅读不溢出、
可操作。

文章以 Markdown 文件存放在 Git 仓库中。Nuxt 在构建阶段生成完整静态站点，
Netlify 负责预览部署、生产部署和 CDN，Umami Cloud 负责隐私友好的访问统计。

## 2. 参考项目分析

### 2.1 参考网站

参考网站当前使用 Hexo 6.2.0 和 Butterfly 5.5.4 主题，主要特征包括：

- 接近全屏的插画背景首屏，居中展示站点名称和动态副标题；
- 首屏上方使用透明导航，包含搜索、首页、归档、分类、标签和关于；
- 首页采用文章列表与信息侧栏组成的双栏布局；
- 侧栏包含头像、简介、文章/分类/标签数量、公告、最新文章、分类、标签和归档；
- 文章卡展示封面、发布时间、分类和摘要，并提供分页；
- 提供独立的归档、分类、标签和关于页面；
- 支持搜索、明暗主题切换、返回顶部等辅助功能；
- 主内容以白色表面、深灰文字和蓝色交互色为主。

### 2.2 GitHub 仓库

<https://github.com/Gopherlinzy/Gopherlinzy.github.io> 保存的是 Hexo 生成后的
静态产物，不是博客源工程。仓库中的年份目录、`archives`、`categories`、`tags`、
`css`、`js`、`img`、`index.html` 和 `search.xml` 都属于构建输出。

因此，新项目只参考其信息架构和视觉层级，不复制生成 HTML、Butterfly 主题代码、
个人文案、图片或品牌信息。页面和组件全部使用 Nuxt/Vue 重新实现。

## 3. 项目范围

### 3.1 首期包含

- 图片首屏，以及从透明变为实色的顶部导航；
- 带分页的文章列表和电脑宽屏信息侧栏；
- Markdown 写作和 Frontmatter 类型校验；
- 文章页目录、代码高亮、代码复制、阅读时长、上一篇/下一篇；
- 归档、分类、标签、关于和 404 页面；
- 客户端静态全文搜索；
- 明暗主题；
- RSS、Sitemap、robots.txt、canonical、Open Graph 和结构化数据；
- 响应式图片和非首屏图片懒加载；
- Umami 页面浏览统计和三类匿名自定义事件；
- Netlify Deploy Preview 和生产部署；
- 类型、单元、组件、端到端、可访问性、链接和构建检查。

### 3.2 首期不包含

- 数据库、业务 API、登录、评论、点赞和用户系统；
- Nuxt Studio 或其他网页 CMS；
- 在线草稿、图片上传和富文本编辑；
- 邮件订阅和 Newsletter；
- 原生桌面端和移动端应用；
- 广告追踪、用户画像或可识别个人身份的数据采集。

## 4. 技术选型

采用 Nuxt Content + 全量静态生成。生产环境只托管构建后的 HTML、JSON、图片、
CSS 和 JavaScript，不依赖常驻服务端。

| 模块 | 方案 | 选择理由 |
| --- | --- | --- |
| 框架 | Nuxt 4、Vue 3、TypeScript | 文件路由、预渲染、SEO 和类型能力完整 |
| 内容 | `@nuxt/content` 3 | Markdown、类型化集合、查询和 Shiki 代码高亮 |
| 包管理 | pnpm | 安装确定性好、磁盘占用低 |
| 图片 | `@nuxt/image` | 响应式格式、尺寸和懒加载 |
| 图标 | `@nuxt/icon` + Lucide | 图标统一且易于无障碍标注 |
| 搜索 | MiniSearch | 体积小，适合个人博客客户端搜索 |
| RSS | `feed` | 生成标准 RSS 文档 |
| 统计 | Umami Cloud | 无需自建后端，隐私友好 |
| 单元/组件测试 | Vitest、`@nuxt/test-utils` | 与 Nuxt 集成自然 |
| 浏览器测试 | Playwright | 覆盖真实访问流程和窄屏冒烟测试 |
| 可访问性 | `@axe-core/playwright` | 自动发现常见 WCAG 回归 |
| 部署 | Netlify | Git 预览、CDN、环境变量和原子发布 |

初始化时使用当日稳定版本，并把精确版本写入 lockfile。若 Nuxt 当前稳定版与上述主版本
不同，以官方兼容矩阵为准，不使用未发布 API。

## 5. 总体架构

```mermaid
flowchart LR
    A["Markdown 与静态资源"] --> B["Nuxt Content 内容集合"]
    B --> C["Nuxt 页面与组件"]
    B --> D["归档、分类、标签、搜索与 RSS 派生数据"]
    C --> E["Nuxt 静态生成"]
    D --> E
    E --> F["Netlify CDN"]
    F --> G["浏览器"]
    G -. "匿名页面浏览与事件" .-> H["Umami Cloud"]
```

Markdown 内容是唯一数据源。页面不维护重复的分类、标签、日期或最新文章列表，所有索引
都从经过校验的内容集合派生。

Umami 属于可选的运行时增强。统计脚本加载失败、被浏览器拦截或服务不可用时，渲染、
导航、搜索和阅读都必须保持正常。

## 6. 推荐目录结构

```text
myBlog/
├─ app/
│  ├─ app.vue
│  ├─ assets/css/
│  │  ├─ main.css
│  │  ├─ tokens.css
│  │  └─ prose.css
│  ├─ components/
│  │  ├─ article/
│  │  │  ├─ ArticleCard.vue
│  │  │  ├─ ArticleMeta.vue
│  │  │  ├─ ArticleProse.vue
│  │  │  ├─ ArticleToc.vue
│  │  │  └─ PostNavigation.vue
│  │  ├─ home/
│  │  │  ├─ HomeHero.vue
│  │  │  ├─ ArticleFeed.vue
│  │  │  └─ HomeSidebar.vue
│  │  ├─ layout/
│  │  │  ├─ SiteHeader.vue
│  │  │  ├─ SiteFooter.vue
│  │  │  └─ MobileMenu.vue
│  │  ├─ search/
│  │  │  ├─ SearchDialog.vue
│  │  │  └─ SearchResult.vue
│  │  └─ sidebar/
│  │     ├─ AuthorProfile.vue
│  │     ├─ AnnouncementPanel.vue
│  │     ├─ LatestPosts.vue
│  │     ├─ CategorySummary.vue
│  │     ├─ TagCloud.vue
│  │     └─ ArchiveSummary.vue
│  ├─ composables/
│  │  ├─ useAnalytics.ts
│  │  ├─ useBlogConfig.ts
│  │  ├─ useColorMode.ts
│  │  └─ useSearch.ts
│  ├─ layouts/default.vue
│  ├─ pages/
│  │  ├─ index.vue
│  │  ├─ about.vue
│  │  ├─ archives.vue
│  │  ├─ posts/[...slug].vue
│  │  ├─ categories/index.vue
│  │  ├─ categories/[slug].vue
│  │  ├─ tags/index.vue
│  │  └─ tags/[slug].vue
│  ├─ plugins/umami.client.ts
│  └─ utils/
│     ├─ content.ts
│     ├─ dates.ts
│     ├─ pagination.ts
│     ├─ reading-time.ts
│     └─ taxonomy.ts
├─ content/
│  ├─ posts/hello-nuxt.md
│  └─ pages/about.md
├─ public/
│  ├─ images/
│  │  ├─ avatar.webp
│  │  ├─ hero.webp
│  │  └─ post-placeholder.webp
│  ├─ favicon.svg
│  └─ social-default.webp
├─ server/routes/
│  ├─ rss.xml.ts
│  └─ search-index.json.ts
├─ shared/types/
│  ├─ analytics.ts
│  └─ blog.ts
├─ tests/
│  ├─ unit/
│  ├─ nuxt/
│  └─ e2e/
├─ content.config.ts
├─ nuxt.config.ts
├─ netlify.toml
├─ playwright.config.ts
└─ vitest.config.ts
```

最终目录以所选 Nuxt 版本的脚手架为准。每个组件只承担一个职责；排序、分组、聚合等逻辑
进入 `utils` 或 `composables`，不堆积在页面模板中。

## 7. 内容模型

在 `content.config.ts` 中定义 `posts` 和 `pages` 两个集合。`posts` 保存技术文章，
`pages` 保存关于等固定页面。

文章必填字段：

| 字段 | 类型 | 规则 |
| --- | --- | --- |
| `title` | string | 1-80 个可见字符 |
| `description` | string | 1-180 个可见字符，用于文章卡和 SEO |
| `date` | ISO date | 发布时间 |
| `category` | string | 一个主分类 |
| `tags` | string[] | 零个或多个规范化标签 |

文章可选字段：

| 字段 | 类型 | 默认值 | 用途 |
| --- | --- | --- | --- |
| `updated` | ISO date | 无 | 有意义的修订日期 |
| `cover` | string | 本地占位图 | 根路径图片地址 |
| `featured` | boolean | `false` | 首页重点展示 |
| `draft` | boolean | `false` | 从生产内容中排除 |
| `sitemap` | boolean | `true` | 是否允许进入站点地图 |

示例：

```md
---
title: 使用 Nuxt Content 构建静态博客
description: 从内容模型、静态路由到 Netlify 部署的完整实践。
date: 2026-07-24
updated: 2026-07-25
category: Nuxt
tags:
  - Vue
  - SSG
cover: /images/posts/nuxt-content.webp
featured: true
draft: false
---

正文从这里开始。
```

文件路径生成文章 slug。文章发布后 slug 必须稳定；确需重命名时，必须同时增加 Netlify
永久重定向。

生产查询必须在首页、归档、分类、标签、搜索、Sitemap、RSS、前后篇导航和预渲染路由中
一致地排除 `draft: true` 内容。

## 8. 路由与页面

| 路由 | 页面内容 | 必须覆盖的状态 |
| --- | --- | --- |
| `/` | 首屏、文章流、侧栏、分页 | 有文章、空仓库 |
| `/posts/[...slug]` | 文章正文 | 正常文章、不存在/404 |
| `/archives` | 按年/月组织的时间线 | 有内容、空状态 |
| `/categories` | 分类和文章数量 | 正常列表 |
| `/categories/[slug]` | 某分类的文章 | 有结果、无效分类/404 |
| `/tags` | 标签云/标签索引 | 正常列表 |
| `/tags/[slug]` | 某标签的文章 | 有结果、无效标签/404 |
| `/about` | 个人简介 | Markdown 固定页面 |
| 全局搜索层 | 标题、摘要、标签、正文搜索 | 初始、加载、结果、无结果、不可用 |

默认每页十篇文章。分页地址必须稳定、可抓取。第一页 canonical 指向 `/`，不产生重复的
page-one 地址。

## 9. 页面与组件设计

### 9.1 首页首屏

- 使用站长提供的真实位图作为背景，不使用渐变或 SVG 插画代替；
- 电脑端高度约为首个视口的 70%-85%，底部露出下一段文章内容；
- 使用克制的遮罩保证白色文字对比度；
- H1 是博客名称，职业和关注方向作为辅助文案；
- 导航在首屏上透明，离开首屏后变为实色表面；
- 动态副标题遵守 `prefers-reduced-motion`，减少动态时直接显示静态文本。

### 9.2 首页内容

- 宽屏采用约 2:1 的文章列表/侧栏网格；
- 文章卡显示封面、标题、日期、分类、阅读时长和两到三行摘要；
- 可使用左右交替封面，但卡片高度必须稳定、阅读顺序必须明确；
- 侧栏顺序：作者信息、公告、最新文章、分类、标签、归档；
- 卡片圆角不超过 8px，阴影使用中性弱阴影，不嵌套卡片。

### 9.3 文章页

- 正文限制为舒适阅读行宽；
- 电脑宽屏目录位于正文旁并随滚动高亮当前标题；
- 窄屏目录变为文章顶部的文档流折叠区域，不使用固定浮层；
- 代码块显示语言和横向滚动，复制操作使用图标按钮、可访问名称和提示；
- 图片预留尺寸以避免布局偏移，只有明确操作时才打开原尺寸；
- 文末提供上一篇和下一篇。

### 9.4 基础响应式

电脑浏览器是视觉验收重点。进入窄屏断点后：

- 导航收起为搜索和菜单按钮；
- 文章卡的封面移动到文字上方；
- 侧栏移动到文章列表之后，密集的归档/标签摘要可省略，用户通过独立页面访问；
- 页面不能出现水平整体滚动，导航、搜索和文章必须可操作、可阅读。

这是同一 Web 网站的基础响应式，不是独立移动产品。

### 9.5 视觉变量

通过 CSS 自定义属性统一管理背景、表面、主文字、次要文字、边框、强调色、首屏遮罩、
焦点环、间距、圆角和阴影。亮色模式使用白色内容表面、暖中性文字和清晰蓝色强调色。
暗色模式单独定义中性表面，不直接反转亮色。

字号使用离散断点，不随视口宽度连续缩放；字间距保持 0。字体使用系统中文/拉丁字体栈，
避免首屏等待远程字体。

## 10. 搜索设计

构建阶段为所有已发布文章生成紧凑 JSON 索引，每项只保留：

- slug；
- 标题；
- 摘要；
- 分类；
- 标签；
- 发布时间；
- 用于搜索的纯文本标题和正文摘要。

用户打开搜索层时才懒加载 MiniSearch 和索引。标题、标签权重高于摘要和正文。首批最多
显示十条结果。高亮匹配文本时只处理安全文本范围，不把匹配内容作为原始 HTML 注入。

搜索层支持键盘打开、Escape 关闭、焦点约束、方向键选择和 Enter 跳转，并提供加载、
无结果和加载失败状态。搜索完全在浏览器完成，不向任何服务发送关键词。Umami 只接收
不含关键词的 `search_used` 事件。

## 11. SEO、RSS 与可分享性

每个公开页面必须提供唯一 title、description、canonical、Open Graph 图片和社交元数据。
文章页额外输出 `BlogPosting` JSON-LD，包括标题、摘要、发布日期、更新日期、作者、图片
和主页面 URL。

构建以下资源：

- `/sitemap.xml`：只包含 canonical 公开路由；
- `/robots.txt`：声明 Sitemap 地址；
- `/rss.xml`：包含已发布文章和绝对地址；
- 默认社交分享图和可选文章封面分享图；
- 已发布 slug 变更时的永久重定向。

草稿、404、搜索弹层状态和空分类页不进入索引。分类/标签页使用有意义的独立描述，不复制
首页元数据。

## 12. Umami 访问统计

Netlify 中配置以下公开运行变量：

```text
NUXT_PUBLIC_SITE_URL=https://example.com
NUXT_PUBLIC_UMAMI_WEBSITE_ID=<website-id>
NUXT_PUBLIC_UMAMI_HOST=https://cloud.umami.is
```

只有同时满足以下条件才加载 Umami：

- 生产构建；
- Website ID 和 Host 完整有效；
- 代码运行在浏览器环境。

Umami 正常记录页面访问，并定义三类匿名事件：

| 事件 | 触发时机 | 允许属性 |
| --- | --- | --- |
| `search_used` | 搜索执行完成或尝试执行 | 结果数量 |
| `taxonomy_opened` | 打开分类或标签 | 类型、公开 slug |
| `social_link_opened` | 打开外部社交资料 | 平台名称 |

禁止发送搜索关键词、正文选区、邮箱、自定义用户 ID、IP 覆盖或其他个人数据。统计封装先
检查 Umami 全局对象；不可用时静默返回。

关于页面增加隐私说明，解释统计目的并链接到 Umami 隐私信息。除非未来引入 Cookie 或
受监管追踪，否则首期不增加 Cookie 弹窗。

## 13. 错误处理与空状态

- Frontmatter 不符合 Content Schema 时构建失败，并指出文件和字段；
- 不存在的文章、分类和标签返回 Nuxt 404；
- 没有文章时保留首屏并显示“暂无文章”，侧栏不能报错；
- 封面缺失或加载失败时使用本地固定尺寸占位图；
- 搜索索引加载失败时显示“搜索暂不可用”，其他导航保持正常；
- 剪贴板不可用时保留代码选择能力，并显示非阻塞状态；
- Umami 不可用时静默降级；
- RSS 或预渲染路由生成失败时阻止发布，不上线不完整站点；
- 外部链接使用安全的 `target`/`rel`，构建前检查失效链接。

## 14. 可访问性

- 使用语义化 landmark、每页一个 H1、有序标题、原生链接和按钮；
- 只有图标的按钮必须提供可访问名称和清晰焦点状态；
- 导航、菜单、搜索层、主题按钮、代码复制和目录都支持键盘；
- 首屏遮罩和明暗模式文字达到 WCAG AA 对比度；
- 搜索结果数量和复制状态通过无障碍状态播报，不抢夺焦点；
- 遵守 `prefers-reduced-motion`；
- 分类、选中、激活和错误状态不能只依赖颜色表达。

## 15. 性能目标

以生产首页和一篇代表性文章为对象：

- Lighthouse Performance、Accessibility、Best Practices、SEO 目标均为 90+；
- 代表性限速网络下 LCP 目标低于 2.5 秒；
- CLS 目标低于 0.1；
- 可测量时 INP 目标低于 200ms；
- Umami 不阻塞渲染；
- 首屏以下封面不提前加载；
- 搜索库和索引只在打开搜索时加载。

首屏背景通常是 LCP 资源，应提供准确尺寸、响应式候选和 AVIF/WebP 格式，只预加载
浏览器实际需要的候选资源。

## 16. 测试策略

### 16.1 单元测试

Vitest 覆盖：

- 日期格式化和时间倒序；
- 阅读时长；
- 分页边界；
- 归档年月分组；
- 分类/标签规范化和计数；
- 草稿过滤；
- Umami 事件属性白名单。

### 16.2 Nuxt 组件与集成测试

`@nuxt/test-utils` 覆盖：

- 文章卡必需元数据和封面降级；
- 首页分页和空状态；
- 文章 SEO 和 JSON-LD；
- 目录链接；
- 搜索加载、结果、无结果和不可用状态；
- 无效内容返回 404；
- 非生产或配置缺失时不启用 Umami。

### 16.3 端到端测试

Playwright 在电脑 Chromium 中覆盖：

1. 打开首页、分页并进入文章；
2. 访问归档、分类和标签；
3. 使用键盘打开搜索、查询并进入结果；
4. 切换主题并刷新；
5. 使用文章目录和代码复制；
6. 访问无效 slug 并验证 404；
7. 检查首页和文章页无严重 axe 问题。

窄屏只做基础冒烟测试：菜单可打开、页面无水平溢出、正文可读、搜索可用。

### 16.4 构建门禁

生产发布前依次执行：

```text
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm generate
pnpm check:links
```

实现阶段可把快速 PR 检查和完整浏览器测试分开，但生产发布必须通过全部门禁。

## 17. Netlify 部署

将 Netlify 连接到 Git 仓库，基础配置为：

```toml
[build]
command = "pnpm generate"
publish = ".output/public"

[build.environment]
NODE_VERSION = "22"
PNPM_VERSION = "10"
```

创建项目时若 Nuxt 要求其他 Node LTS，以当时官方支持版本为准。Umami 和站点 URL 放入
Netlify 环境变量，Production 与 Deploy Preview 使用不同上下文；预览环境默认不加载
Umami，避免污染生产数据。

上线前配置：

- 自定义域名和 HTTPS；
- 唯一生产 canonical 地址；
- 哈希静态资源长期不可变缓存；
- HTML、RSS、Sitemap、搜索索引使用较短缓存；
- 防嵌套、MIME 嗅探、Referrer Policy 等安全响应头；
- CSP 允许已配置的 Umami Host；
- 发布后 slug 变化的显式重定向。

## 18. 日常写作流程

1. 在 `content/posts/` 创建使用永久 slug 的 Markdown 文件；
2. 填写完整元数据并加入本地优化后的图片；
3. 运行内容校验和本地开发服务；
4. 检查标题层级、代码、链接、图片和明暗主题；
5. 提交内容并创建 Pull Request；
6. 检查 Netlify Deploy Preview；
7. 合并后由 Netlify 原子发布；
8. 生产流量产生后再到 Umami 验证统计。

大图片必须优化后再提交。对有信息意义的图片提供描述性 alt；纯装饰图片使用空 alt。

## 19. 分阶段交付

### 阶段一：工程基础

初始化 Nuxt、Content Collection、全局样式变量、基础布局、示例文章和测试/构建脚本。

### 阶段二：核心阅读体验

实现首屏、导航、文章流、侧栏、文章渲染、目录、代码高亮和基础响应式。

### 阶段三：内容发现

实现归档、分类、标签、分页、静态搜索、空状态和 404。

### 阶段四：分发与统计

实现 SEO、结构化数据、RSS、Sitemap、robots、Umami 和 Netlify 配置。

### 阶段五：质量与上线

完成自动测试、链接检查、Lighthouse/可访问性检查、资源优化、预览部署、域名和生产验证。

每个阶段完成后项目都必须可构建、可测试。动态功能只有经过后续独立设计才进入范围。

## 20. 验收标准

- 所有已发布 Markdown 文章均生成稳定静态页面；
- 首页符合已确认的参考方向：图片首屏、文章流和电脑宽屏侧栏；
- 归档、分类、标签、关于、搜索、分页和 404 不依赖数据库即可工作；
- 电脑端完成视觉打磨，窄屏浏览器仍可导航和阅读；
- 草稿不出现在任何生产输出；
- RSS、Sitemap、canonical、Open Graph 和文章结构化数据有效；
- Umami 只记录生产页面浏览和已批准匿名事件，统计故障不影响用户；
- Netlify 能从 Git 创建预览和生产静态部署；
- 类型检查、自动测试、静态生成和链接检查全部通过；
- 代表性首页和文章页达到约定的可访问性与性能目标；
- 不复制参考站的个人内容、品牌和生成源码。

## 21. 已确认决策

- 全量静态生成，不使用 SSR；
- 使用 Netlify，不使用 GitHub Pages；
- 使用 Umami Cloud，不使用 GA4 或 Netlify Analytics；
- 仓库内 Markdown，不使用 Nuxt Studio；
- 采用接近 Butterfly 的信息架构，不采用极简单栏；
- 电脑优先的响应式 Web，不开发原生桌面端/移动端；
- 首期不增加后端、登录和评论系统。
