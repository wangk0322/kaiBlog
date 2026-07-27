---
title: ego lite：为 AI Agent 重新设计的浏览器工作台
description: 一款面向 AI Agent 的浏览器工作台，通过 Space、登录态共享和 ego-browser 技能改善网页自动化体验。
date: 2026-07-27
category: 开源项目
tags:
  - AI
  - Browser
  - Agent
  - 自动化
  - 开源项目
cover: /images/brand/kai-study-hero.webp
featured: true
draft: false
---
项目地址：https://github.com/citrolabs/ego-lite

在 AI Agent 工作流里，浏览器自动化一直是一个高频但麻烦的场景。

传统方案通常会让 Agent 去驱动一个单独的浏览器实例，或者通过 Playwright、browser-use、agent-browser 这类自动化框架完成操作。它们能解决“自动点击、填表、抓取”的问题，但在真实使用中还有几个明显痛点：登录态迁移麻烦、用户和 Agent 抢同一个页面、多任务并行不自然、工具调用步骤多、token 消耗高。

`ego-lite` 试图从浏览器本身重新解决这个问题。

它的定位是“给 AI Agent 做网页自动化的最快浏览器”。更准确地说，它是一款让人和 AI Agent 可以共享登录态、但在不同工作空间里并行工作的浏览器。

## 核心思路

ego lite 不是把浏览器自动化做成一个单独库，而是提供一个日常浏览器加 Agent 控制层。

用户可以继续使用自己的标签页，Agent 则在独立的 `Space` 里执行任务。每个 Agent 或每个任务都可以拥有自己的 Space，因此多个任务可以并行运行，互不抢页面，也不会打乱用户正在浏览的内容。

这对真实工作流很关键。

比如你可以让 Codex 在一个 Space 里整理潜在线索，让 Claude Code 在另一个 Space 里抓取竞品页面，同时自己继续在主浏览器里查资料。Agent 的操作不会抢走你的鼠标和当前页面。

## 登录态共享

浏览器自动化最大的现实问题之一，是登录。

很多网页任务都依赖真实账号状态：CRM、后台系统、社交平台、文档工具、内部看板。如果每次都让 Agent 使用一个干净浏览器，任务开始前就会卡在登录、验证码、Cookie、扩展配置上。

ego lite 在首次启动时可以迁移 Chrome 数据，让 Agent 继承现有的登录、Cookie、扩展和书签。这样 Agent 可以更自然地访问真实网页，而不是每次都从零开始。

根据项目 README，浏览数据保存在本机，ego lite 只记录用户是否在设置时选择迁移 Chrome 数据。

## `ego-browser` 技能

Agent 通过 `ego-browser` 与 ego lite 通信。

它向 Agent 暴露一组页面内 JavaScript 工具，比如：

- `snapshot`
- `fill`
- `click`
- `wait`
- `navigate`
- `capture`

这个设计的重点，是让 Agent 把多步网页任务组合成一段 JavaScript 逻辑，再一次性执行，而不是不断“调用工具 -> 观察结果 -> 再调用工具”。

README 中提到，相比传统 CLI 式循环，这种代码式能力封装在复杂任务中可以带来更快执行速度、更少工具调用和更低 token 消耗。项目也声称在部分复杂浏览器自动化任务上，ego lite 相比 Vercel agent-browser 可达到最高 2.5 倍速度提升。

## 和传统方案的区别

ego lite 主要区别在三个方面。

第一，它是浏览器，而不只是自动化库。Agent 不需要另外驱动一个孤立浏览器，也更容易复用真实登录态。

第二，它为并行任务设计了 Space。用户和 Agent、Agent 和 Agent 之间可以并行工作，不必争抢同一组标签页。

第三，它面向外部 Agent。Claude Code、Codex、Cursor 或自定义 Agent 都可以通过 `ego-browser` 控制它，而不是只能使用某个浏览器内置 Agent。

这让它更像一个 AI Agent 的浏览器基础设施，而不是单个自动化脚本工具。

## 快速开始

目前 ego lite 主要支持 macOS，Windows 和 Linux 还在路线图中。

可以直接下载 macOS 应用，也可以只安装技能：

```bash
npx skills add citrolabs/ego-lite
```

第一次让 Agent 执行浏览器任务时，它会引导安装 ego lite 应用。安装后，可以在 Agent CLI 中使用 `/ego-browser`，再用自然语言描述任务。

例如：

```text
ego-browser open a website, collect the visible pricing plans, and summarize them
```

Agent 会打开自己的 Space，读取页面 Snapshot，执行页面操作，然后汇报结果。

## 适用场景

ego lite 适合这些场景：

- 需要登录态的网页自动化
- CRM、后台系统、SaaS 控制台操作
- 竞品页面抓取和信息整理
- 多网页任务并行处理
- Agent 自动填表、点击、截图
- AI 编程助手调用真实网页上下文

但它也不是万能替代品。如果你的任务是纯代码级爬虫或后端接口调用，传统脚本可能更稳定。如果目标网站有严格风控、验证码或合规限制，也仍然需要谨慎处理。

## 总结

ego lite 的价值不在于“又做了一个浏览器自动化工具”，而在于它把浏览器看成了人和 AI Agent 可以共享的工作环境。

它解决的不是单次点击问题，而是登录态、并行空间、外部 Agent 接入和 token 效率这些更贴近真实使用的痛点。

如果你正在使用 Codex、Claude Code 或 Cursor 做网页任务，ego lite 值得关注。它代表了一种很明确的方向：未来的浏览器，可能不只是给人用，也会成为 AI Agent 的长期工作台。
