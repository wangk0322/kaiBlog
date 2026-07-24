---
title: 眨个眼就看懂 Atlassian MCP：让 AI 直接接上 Jira 和 Confluence
description: Atlassian 官方 MCP Server 如何连接 Jira、Confluence、Bitbucket 与 AI 工具，并控制权限与操作风险。
date: 2026-07-22
category: 开源项目
tags:
  - MCP
  - Atlassian
  - 协作
  - 开源
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/atlassian/atlassian-mcp-server

如果你在团队里用过 Jira 和 Confluence，大概率有过这种体验：需求在 Confluence，任务在 Jira，代码在 Bitbucket，服务信息在 Compass，沟通又在另一个工具里。

资料不是没有，问题是太分散。

你想让 AI 帮你总结一个需求，还得先复制页面；想根据会议纪要建几个 Jira 任务，还得手动来回切；想查某个服务依赖什么，还要自己点半天。

Atlassian Rovo MCP Server 就是为这个场景来的。

它是 Atlassian 官方的 Model Context Protocol 服务器，可以把 Jira、Confluence、Jira Service Management、Bitbucket 和 Compass 安全连接到 ChatGPT、Claude、Cursor、VS Code、GitHub Copilot CLI 等 AI 工具里。

## 它能做什么

简单说，它给 AI 开了一条访问 Atlassian 数据的正规通道。

连接之后，你可以在 AI 工具里做这些事：

- 搜索 Jira、Confluence、Bitbucket 内容
- 总结 Confluence 页面
- 根据自然语言创建或更新 Jira issue
- 从会议纪要批量生成任务
- 创建 Confluence 页面
- 查询 Compass 服务和依赖
- 把 Jira 工单和 Confluence 页面关联起来
- 在 IDE 或聊天工具里直接查团队资料

这就很适合那些每天在项目管理工具和代码工具之间来回切的人。

## 怎么连接

它是云端托管的 MCP Server，推荐端点是：

```text
https://mcp.atlassian.com/v1/mcp/authv2
```

如果是支持的一键安装客户端，比如 Cursor、VS Code、ChatGPT、Claude，可以直接走对应入口配置。

如果是本地 MCP 客户端，也可以通过 `mcp-remote` 代理连接。认证方式支持 OAuth 2.1，也支持 API Token。不同产品的权限略有区别，比如 Jira、Confluence 支持读写和搜索，Jira Service Management、Bitbucket、Compass 的认证方式和工具范围会更细。

## 安全点在哪里

这个项目最值得注意的地方，不只是“能连上”，而是权限控制。

它会遵守用户在 Atlassian Cloud 里已有的权限。也就是说，AI 不是突然获得超级管理员能力，而是用当前用户被允许访问的数据和操作范围。

同时，官方 README 也提醒了 MCP 的风险：AI 工具一旦能操作 Jira、Confluence 这类系统，就要警惕提示词注入、越权操作和误修改。高影响操作最好保留人工确认，管理员也应该用最小权限、域名控制、审计日志这些手段兜底。

## 适合谁

- 已经深度使用 Jira 和 Confluence 的研发团队
- 想在 IDE 里直接查项目资料的开发者
- 想把会议纪要自动转 Jira 任务的项目经理
- 需要 AI 总结文档、关联工单和查询服务信息的团队
- 正在研究 MCP 落地企业协作场景的人

## 总结

Atlassian Rovo MCP Server 最有意思的地方，是它让 AI 不再只是“旁边那个会聊天的助手”，而是能进入真实工作系统里读资料、建任务、改页面、查依赖。

当然，越接近真实业务系统，越要重视权限和审核。

如果你的团队每天都在 Jira、Confluence、Bitbucket 之间切来切去，这个官方 MCP Server 值得看看。它解决的不是炫技问题，而是一个很朴素的痛点：让 AI 少靠复制粘贴，多用已有上下文干活。
