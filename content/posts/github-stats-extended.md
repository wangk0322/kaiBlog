---
title: GitHub Stats Extended：更适合继续使用的 GitHub 统计卡片继任项目
description: 一个用于动态生成 GitHub README 统计卡片的开源项目，延续 github-readme-stats 的体验，并补充组织统计、私有贡献和自托管能力。
date: 2026-07-30
category: 开源项目
tags:
  - GitHub
  - README
  - 开源项目
  - 开发者工具
  - 数据可视化
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/stats-organization/github-stats-extended

`GitHub Stats Extended` 是一个用于动态生成 GitHub README 统计卡片的开源项目。它的定位很明确：作为 `github-readme-stats` 的 extended、actively maintained successor，继续提供开发者熟悉的 GitHub Profile 数据卡片，同时补上更多现实使用场景。

如果你以前在个人主页 README 里用过这种图片链接，就很容易理解它的价值：

```md
[![GitHub stats](https://github-stats-extended.vercel.app/api?username=yourname)](https://github.com/stats-organization/github-stats-extended)
```

把 `username` 换成自己的 GitHub 用户名，就能在 README 里展示动态生成的统计卡片。

## 它解决什么问题

开发者的 GitHub Profile 经常需要展示三类信息：贡献活跃度、技术栈倾向、代表项目。普通 README 只能写文字，而 `GitHub Stats Extended` 把这些数据做成 SVG 卡片，可以直接嵌入 Markdown。

README 中列出的卡片类型包括：

- GitHub statistics：展示个人 GitHub 统计
- Top languages：展示常用语言分布
- WakaTime：展示开发时间统计
- Extra pins：在 Profile 里展示更多仓库
- Gist pins：把 Gist 做成卡片
- Custom cards：通过参数调整主题和样式

这些能力延续了旧项目的使用体验，对最终用户来说，门槛仍然是“复制一段 Markdown，改一个用户名”。

## 从旧项目迁移很轻

这个项目最值得注意的一点，是对 `github-readme-stats` 的兼容性。README 给出的迁移方式非常直接：

```diff
- https://github-readme-stats.vercel.app/api?username=octocat&theme=radical
+ https://github-stats-extended.vercel.app/api?username=octocat&theme=radical
```

也就是说，很多已有卡片只需要替换域名，参数可以继续沿用。对于已经维护了个人 Profile README 的开发者来说，这种低迁移成本很关键。

## 增强功能更贴近真实场景

相比原项目，`GitHub Stats Extended` 增加了一些很实用的能力。

首先是可视化配置。项目提供 GitHub-Stats-Extended Wizard，可以通过网页配置卡片，再复制生成好的 Markdown，适合不想手动拼 URL 参数的人。

其次是更完整的贡献统计。它支持通过 `role=OWNER,ORGANIZATION_MEMBER,COLLABORATOR` 把组织成员、协作者仓库纳入统计，也支持展示指定仓库或指定组织中的个人贡献。对参与公司组织、开源组织、长期维护外部项目的人来说，这比只看个人名下仓库更准确。

第三是私有贡献支持。README 里提到，用户可以通过 Wizard 的 GitHub Private Access 授权，让卡片包含私有贡献，不一定非要自己部署实例。

第四是性能和缓存改进。文档提到它会预计算并缓存卡片，用来改善首次加载失败和延迟问题；在星标统计上也支持多页拉取，最多可取到更多 starred repositories，用于更准确地计算数据。

## 部署方式

如果只是个人使用，可以直接使用官方托管地址和 Wizard。

如果希望更稳定，项目也给了两种自运行方式：

- GitHub Actions：用 `github-readme-stats-action` 生成静态 SVG，提交到自己的 Profile 仓库，再从 README 引用本地 SVG。优点是减少每次访问时的 API 请求。
- Vercel 自托管：自己 Fork 项目，配置 GitHub Personal Access Token，并把 `apps/backend` 作为 Root directory 部署。优点是可以控制缓存、Token、私有统计和访问范围。

文档中还列出了 `CACHE_SECONDS`、`UPDATE_AFTER_HOURS`、`WHITELIST`、`EXCLUDE_REPO` 等环境变量，适合对稳定性和隐私有要求的用户。

## 总结

`GitHub Stats Extended` 的意义，不只是又做了一个 GitHub 主页美化工具。它更像是把一个已经被大量开发者验证过的经典项目继续维护下去，并针对真实需求补上迁移、组织统计、私有贡献、可视化配置、自托管和静态 SVG 生成能力。

如果你正在整理 GitHub Profile，或者还在使用旧版 `github-readme-stats`，这个项目值得优先考虑。
