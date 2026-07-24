<div align="center">

# kai 的知识库

把每一次探索，慢慢写成自己的答案。

一个温和、轻盈、带一点动效的个人知识库与技术博客，记录 AI 工具、开源项目、工程实践和真实使用体验。

[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)](https://nuxt.com/)
[![Vue](https://img.shields.io/badge/Vue-3-42B883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify&logoColor=white)](https://www.netlify.com/)
[![Umami](https://img.shields.io/badge/Analytics-Umami-111827)](https://umami.is/)

[在线访问](https://kai-knowledge.netlify.app/) · [写一篇文章](#内容写作) · [本地运行](#本地运行) · [部署说明](#部署)

</div>

![kai 的知识库预览](public/images/brand/kai-study-hero.webp)

## 介绍

`kai 的知识库` 是一个基于 Nuxt 的个人博客 / 知识库项目。它不是单纯的文章列表，而是一个用来长期沉淀想法的小空间：读到的开源项目、试过的 AI 工具、踩过的工程坑、值得留下来的判断，都可以慢慢整理在这里。

项目整体风格偏温和、干净、可阅读，优先服务 Web 端展示。

## 功能亮点

- 温馨风格首页 Hero，支持动态打字文案。
- Markdown 内容管理，适合持续写作和归档。
- 文章列表、分类、标签、归档、关于页。
- 文章详情页支持封面、目录、上下篇导航和正文阅读样式。
- 内置搜索、RSS、Sitemap。
- 明暗主题切换。
- 页面切换、滚动 reveal、文章进入、卡片 hover 等动效。
- 接入 Umami Cloud，用于访问统计和站点分析。
- 支持 Netlify 静态部署。

## 技术栈

| 类别 | 技术 |
| --- | --- |
| Framework | Nuxt 4 |
| UI | Vue 3 |
| Content | Nuxt Content 3 |
| Image | Nuxt Image |
| Icons | Nuxt Icon + Lucide |
| Search | MiniSearch |
| Sitemap | Nuxt Sitemap |
| Analytics | Umami Cloud |
| Deploy | Netlify |
| Test | Vitest / Playwright |

## 本地运行

推荐环境：

- Node.js 22+
- pnpm 8.15.x

```bash
pnpm install
pnpm dev
```

常用命令：

```bash
pnpm dev          # 本地开发
pnpm typecheck    # 类型检查
pnpm test:unit    # 单元测试
pnpm test:e2e     # E2E 测试
pnpm generate     # 静态生成
pnpm preview      # 预览生产构建
```

## 内容写作

文章放在：

```text
content/posts/
```

文章 Frontmatter 示例：

```md
---
title: 文章标题
description: 一句话说明这篇文章解决什么问题。
date: 2026-07-24
category: 开源项目
tags:
  - AI
  - 工程实践
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

正文从这里开始。
```

如果只是临时草稿，可以设置：

```md
draft: true
```

## 项目结构

```text
app/
  assets/css/          # 全局样式、主题变量、正文排版
  components/          # Header、Hero、文章卡片、搜索弹窗等组件
  composables/         # 内容、搜索、主题、统计相关逻辑
  pages/               # 页面路由
  plugins/             # reveal 动效、路由动效、Umami 注入
  utils/               # 内容处理、搜索、动效、统计工具函数

content/
  pages/               # 关于页等独立页面
  posts/               # Markdown 文章

public/
  images/brand/        # 头像、Hero 图、品牌图片

shared/constants/
  site.ts              # 站点名称、作者、描述、首页文案等配置
```

## 站点配置

站点名称、作者、GitHub 地址、首页文案和 Hero 图片集中在：

```text
shared/constants/site.ts
```

环境变量示例在：

```text
.env.example
```

```env
NUXT_PUBLIC_SITE_URL=https://kai-knowledge.netlify.app/
NUXT_PUBLIC_UMAMI_WEBSITE_ID=your-umami-website-id
NUXT_PUBLIC_UMAMI_HOST=https://cloud.umami.is
```

## 部署

当前项目部署在 Netlify。

`netlify.toml` 的核心配置：

```toml
[build]
command = "pnpm generate"
publish = "dist"
```

Netlify 后台建议保持：

- Build command：`pnpm generate`
- Publish directory：`dist`
- Node version：`22`
- PNPM version：`8.15.0`

如果出现：

```text
Deploy directory '.output/public' does not exist
```

通常是发布目录配置错了。本项目静态生成后的目录是 `dist`。

## 访问统计

项目使用 Umami Cloud 做轻量访问统计。

生产环境中配置以下变量后，会自动注入 Umami 脚本：

```env
NUXT_PUBLIC_UMAMI_WEBSITE_ID=your-umami-website-id
NUXT_PUBLIC_UMAMI_HOST=https://cloud.umami.is
```

脚本注入逻辑在：

```text
app/plugins/umami.client.ts
```

## 开发状态

这个项目目前是个人博客 / 知识库的持续迭代版本，重点会继续放在：

- 更舒服的阅读体验。
- 更自然的页面动效。
- 更方便的内容写作流程。
- 更适合个人长期沉淀的知识组织方式。

## License

Personal project. 内容与图片素材默认保留作者权利；代码如需复用，可先联系作者确认。
