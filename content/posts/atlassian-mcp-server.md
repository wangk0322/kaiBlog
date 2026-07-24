---
title: Atlassian MCP：让 AI 直接读懂 Jira 和 Confluence
description: Atlassian 官方 MCP Server 把 Jira、Confluence、Bitbucket 等团队系统接入 AI 工具，同时保留权限边界。
date: 2026-07-22
category: 开源项目
tags:
  - MCP
  - Atlassian
  - 协作工具
  - 开源项目
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/atlassian/atlassian-mcp-server

团队协作工具最大的问题，经常不是资料不存在，而是资料太分散。

需求在 Confluence，任务在 Jira，代码在 Bitbucket，服务信息在 Compass。每个系统都很重要，但人每天在它们之间来回切换，AI 也只能靠复制粘贴理解上下文。

Atlassian Rovo MCP Server 想解决的就是这件事：把 Atlassian 生态接入 AI 工具，让 AI 能在权限允许的范围内直接读取和操作团队资料。

## MCP 在这里有什么用

MCP 可以理解成 AI 工具访问外部系统的一种标准接口。

对 Atlassian 来说，它的价值很清楚：让 ChatGPT、Claude、Cursor、VS Code、GitHub Copilot CLI 等工具，可以通过一个官方通道连接 Jira、Confluence、Jira Service Management、Bitbucket 和 Compass。

连接之后，AI 不再只是等你复制页面内容，而是可以在授权范围内完成这些事：

- 搜索 Jira、Confluence、Bitbucket 内容。
- 总结 Confluence 页面。
- 根据自然语言创建或更新 Jira issue。
- 从会议纪要生成任务。
- 创建 Confluence 页面。
- 查询 Compass 服务和依赖。
- 把 Jira 工单和文档关联起来。

这不是一个“炫技接口”，而是很贴近日常工作的能力。

## 真正要注意的是权限

企业系统接入 AI，第一反应不应该是“太方便了”，而应该是“边界在哪里”。

Atlassian 这个项目比较重要的一点，是它会遵守用户在 Atlassian Cloud 里的现有权限。AI 不是突然拿到管理员能力，而是沿用当前用户被允许访问和操作的范围。

但这并不代表没有风险。只要 AI 能创建任务、改页面、读内部资料，就需要考虑提示词注入、误操作、越权访问和审计问题。尤其是写操作，最好保留人工确认。

我的理解是：MCP 让 AI 进入系统，权限设计决定它会成为助手还是事故源。

## 适合哪些团队

这个项目更适合已经深度使用 Atlassian 生态的团队，尤其是：

- 研发和产品都依赖 Jira / Confluence。
- 文档、任务、代码和服务信息分散在多个系统里。
- 希望在 IDE 或聊天工具中直接查询项目上下文。
- 想把会议纪要、需求拆解和工单维护交给 AI 辅助。
- 正在评估 MCP 在企业协作场景中的落地方式。

如果团队本身没有沉淀文档，或者权限体系很混乱，那接入 MCP 之前，最好先把基础治理补上。

## 使用方式

官方推荐的云端 MCP 端点是：

```text
https://mcp.atlassian.com/v1/mcp/authv2
```

支持一键配置的客户端可以直接走对应入口。本地 MCP 客户端也可以通过 `mcp-remote` 代理连接。认证方式支持 OAuth 2.1，也支持 API Token。

不同 Atlassian 产品支持的工具和权限会有差异，正式接入前建议先从只读能力开始，再逐步开放写操作。

## 我的判断

Atlassian MCP 最吸引我的地方，是它解决了一个非常朴素的问题：让 AI 少一点复制粘贴，多一点真实上下文。

对个人开发者来说，它可能没有那么刚需；但对每天围着 Jira、Confluence、Bitbucket 转的团队来说，这类官方 MCP Server 很可能会成为 AI 协作的基础设施。
