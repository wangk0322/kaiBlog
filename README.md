# kai 的知识库

一个基于 Nuxt 4、Nuxt Content 3 和 Netlify 的个人知识库 / 技术博客。这里主要记录 AI 工具、开源项目、工程实践和个人探索，把零散的发现慢慢整理成可以复用的答案。

线上地址：[https://kai-knowledge.netlify.app/](https://kai-knowledge.netlify.app/)

## 项目特点

- 使用 Nuxt 4 构建，支持静态生成，适合部署到 Netlify。
- 使用 Nuxt Content 管理 Markdown 文章和页面内容。
- 首页包含温和风格 Hero、打字机文案、文章列表、侧边栏和动效。
- 文章页支持封面、标签、目录、上下篇导航和正文阅读样式。
- 内置搜索、归档、分类、标签、RSS、Sitemap。
- 接入 Umami Cloud，用于访问统计和基础站点分析。
- 支持明暗主题、页面切换动效、滚动 reveal 动画和路由加载反馈。

## 技术栈

- Nuxt 4
- Vue 3
- Nuxt Content 3
- Nuxt Image
- Nuxt Icon
- Nuxt Sitemap
- MiniSearch
- Vitest
- Playwright
- Netlify
- Umami Cloud

## 本地开发

推荐使用 Node.js 22 和 pnpm 8.15.x。

```powershell
pnpm install
pnpm dev
```

启动后访问终端输出的本地地址，一般是：

```text
http://localhost:3000/
```

## 常用命令

```powershell
# 本地开发
pnpm dev

# 类型检查
pnpm typecheck

# 单元测试
pnpm test:unit

# 端到端测试
pnpm test:e2e

# 静态生成，Netlify 使用这个命令
pnpm generate

# 预览生产构建
pnpm preview
```

## 目录结构

```text
app/
  app.vue                    # Nuxt 应用入口，包含全局加载条
  assets/css/                # 全局样式、主题变量、正文排版
  components/                # 站点组件、文章卡片、搜索弹窗等
  composables/               # 内容查询、搜索、主题、统计等组合逻辑
  layouts/default.vue        # 默认布局
  pages/                     # 路由页面
  plugins/                   # reveal、Umami、路由动效插件
  utils/                     # 文章、搜索、动效、统计工具函数

content/
  pages/                     # 独立页面内容，例如关于页
  posts/                     # 博客文章 Markdown

public/
  images/brand/              # 站点头像、Hero 图、品牌图片
  robots.txt

shared/constants/site.ts     # 站点名称、作者、描述、首页文案等配置
netlify.toml                 # Netlify 构建、发布目录、安全响应头
.env.example                 # 环境变量示例
```

## 内容写作

文章放在 `content/posts/` 目录下，使用 Markdown 编写。

推荐文件名使用英文短横线，例如：

```text
content/posts/my-new-note.md
```

文章 Frontmatter 示例：

```md
---
title: 文章标题
description: 一句话描述文章内容，用于首页摘要和 SEO。
date: 2026-07-24
category: 开源项目
tags:
  - AI
  - 工程实践
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

这里开始写正文。
```

字段说明：

- `title`：文章标题。
- `description`：文章摘要，会显示在列表页和 SEO 信息中。
- `date`：发布日期，建议使用 `YYYY-MM-DD`。
- `category`：文章分类。
- `tags`：文章标签数组。
- `cover`：文章封面图路径，图片建议放在 `public/images/` 下。
- `featured`：是否作为精选内容。
- `draft`：是否为草稿。设置为 `true` 后不会作为正式文章展示。

## 修改站点信息

站点基础信息集中在：

```text
shared/constants/site.ts
```

常见可改内容：

- `SITE_NAME`：站点名称。
- `SITE_AUTHOR`：作者名称。
- `SITE_DESCRIPTION`：站点描述。
- `SITE_GITHUB_URL`：GitHub 地址。
- `HERO_IMAGE`：首页 Hero 图片。
- `HERO_SUBTITLES`：首页打字机文案池。

如果修改了正式域名，还需要同步检查：

- `.env`
- `.env.example`
- `netlify.toml`
- Netlify 项目的环境变量

## 环境变量

复制 `.env.example` 为 `.env`：

```powershell
Copy-Item .env.example .env
```

环境变量说明：

```env
NUXT_PUBLIC_SITE_URL=https://kai-knowledge.netlify.app/
NUXT_PUBLIC_UMAMI_WEBSITE_ID=你的-umami-website-id
NUXT_PUBLIC_UMAMI_HOST=https://cloud.umami.is
```

- `NUXT_PUBLIC_SITE_URL`：正式站点地址，用于 canonical、Sitemap、RSS 等。
- `NUXT_PUBLIC_UMAMI_WEBSITE_ID`：Umami Cloud 中创建 Website 后得到的 Website ID。
- `NUXT_PUBLIC_UMAMI_HOST`：Umami 服务地址，使用 Umami Cloud 时保持 `https://cloud.umami.is`。

注意：`NUXT_PUBLIC_*` 会暴露到浏览器端，不要在这里放私密 Token。

## Umami Cloud 访问统计

项目中已经内置 Umami 脚本注入逻辑：

```text
app/plugins/umami.client.ts
```

只有在生产环境，并且存在 `NUXT_PUBLIC_UMAMI_WEBSITE_ID` 时，才会加载 Umami 脚本。

Netlify 中需要配置：

```env
NUXT_PUBLIC_UMAMI_WEBSITE_ID=你的-website-id
NUXT_PUBLIC_UMAMI_HOST=https://cloud.umami.is
```

部署成功后，可以在浏览器页面源码或网络请求中看到：

```text
https://cloud.umami.is/script.js
```

如果后台暂时没有数据，可以检查：

- Website ID 是否填对。
- 线上站点是否已经完成最新部署。
- 浏览器广告拦截插件是否拦截了统计脚本。
- Umami 后台的 Website 域名是否与实际访问域名一致。

## Netlify 部署

当前项目按静态站点部署到 Netlify。

Netlify 构建配置在：

```text
netlify.toml
```

关键配置：

```toml
[build]
command = "pnpm generate"
publish = "dist"
```

Netlify 后台建议配置：

- Build command：`pnpm generate`
- Publish directory：`dist`
- Node version：`22`
- PNPM version：`8.15.0`

如果遇到下面这个错误：

```text
Deploy directory '.output/public' does not exist
```

通常说明 Netlify 的发布目录配置错了。本项目使用 `pnpm generate` 后输出目录是 `dist`，所以发布目录应该是：

```text
dist
```

## 搜索、RSS 和 Sitemap

项目包含搜索、RSS 和 Sitemap 支持：

- 搜索入口：站点顶部搜索按钮。
- RSS：`/rss.xml`
- Sitemap：由 `@nuxtjs/sitemap` 生成。
- 搜索索引：`/search-index.json`

如果新增文章后发现搜索或 Sitemap 没更新，优先重新执行：

```powershell
pnpm generate
```

## 动效与交互

当前站点包含几类动效：

- 首页 Hero 背景渐入。
- 首页副标题打字机效果。
- 文章卡片滚动 reveal。
- 文章卡片 hover 上浮和封面缩放。
- 页面切换淡入、上浮和轻微模糊。
- 文章详情页 Hero 和正文分层进入。
- 路由切换时顶部加载条和柔和遮罩反馈。

相关文件：

```text
app/assets/css/main.css
app/assets/css/prose.css
app/plugins/reveal.ts
app/plugins/route-motion.client.ts
app/utils/motion.ts
```

## 发布流程

常规发布步骤：

```powershell
git status
git add .
git commit -m "Update blog"
git push origin main
```

推送到 GitHub 后，Netlify 会自动触发部署。

如果当前机器 SSH 没有配置好，可以改用 HTTPS 远程推送，或者先配置 GitHub SSH Key。

## 维护建议

- 新文章尽量补完整 `description`、`category`、`tags` 和 `cover`。
- 修改域名后，同时检查 Netlify 环境变量、`NUXT_PUBLIC_SITE_URL`、Sitemap 和 Umami Website 设置。
- 图片建议统一放到 `public/images/`，文章中使用 `/images/...` 引用。
- 如果调整动效，记得保留 `prefers-reduced-motion` 降级，避免影响对动效敏感的用户。
- 部署失败时先看 Netlify 日志里 `pnpm generate` 附近的第一条错误，最后的发布目录错误有时只是连带结果。
