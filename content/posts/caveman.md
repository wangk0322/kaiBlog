---
title: 眨个眼就看懂 Caveman：让 AI 少说废话，多干正事
description: 一个面向 AI Coding Agent 的表达压缩技能，在保留代码、命令和错误信息的同时减少冗余自然语言。
date: 2026-07-23
category: 开源项目
tags:
  - AI-Coding
  - Agent
  - 效率
  - 开源
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/JuliusBrussee/caveman

现在用 AI 写代码，很多人应该都有同感：它不是不会答，而是太会铺垫了。

你问一个 bug，它先来一句“当然，我很乐意帮你分析”；你让它改个函数，它先解释一遍背景；你只想要结论，它给你端上一碗长篇大论。

上下文窗口是有限的，token 是要花钱的，人的耐心也是有额度的。

Caveman 这个项目解决的就是这个问题：让 AI 编程助手少说废话，把回答压缩成更短、更直接、更像工程师看的版本。

## 它是干嘛的

Caveman 是一个面向 AI Coding Agent 的技能和插件。

它支持 Claude Code、Codex、Gemini、Cursor、Windsurf、Cline、Copilot 等 30 多种工具。安装之后，Agent 会尽量减少寒暄、免责声明和重复解释，只保留关键判断、操作步骤和代码。

项目 README 里给了一个很直白的定位：

同样答案，少很多输出 token。脑子不变，嘴变小。

它强调一点：Caveman 不会压缩代码、命令、路径、错误信息这些关键内容，只压缩自然语言表达。也就是说，技术信息尽量保留，废话尽量砍掉。

## 能省多少

项目给出的基准测试里，Caveman 在 10 个常见任务上平均减少约 65% 输出 token。

比如解释 React 重渲染、修认证中间件、讲 Git rebase 和 merge、写 Docker 多阶段构建、调 PostgreSQL 竞态问题等，压缩幅度从 22% 到 87% 不等。

当然，作者也很诚实地提醒：它主要省的是输出 token，不会减少模型的推理 token，技能本身还会增加一点输入 token。所以如果你的任务本来就很短，未必一定更省钱。

真正的价值可能不是省几分钱，而是读起来更快。

## 怎么用

一键安装方式很简单。

macOS、Linux、WSL、Git Bash：

```bash
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.sh | bash
```

Windows PowerShell：

```powershell
irm https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.ps1 | iex
```

安装后可以用 `/caveman` 开启，也可以切换不同压缩等级：

- `lite`：轻度压缩
- `full`：默认模式
- `ultra`：更短
- `wenyan`：文言压缩，信息密度更高

它还带了一些命令，比如 `/caveman-commit` 生成更短的 Conventional Commit，`/caveman-review` 生成一行式 PR 评论，`/caveman-stats` 查看 token 节省情况，`/caveman-compress` 压缩记忆文件。

## 适合谁

- 经常用 AI Coding Agent 的开发者
- 觉得 AI 回答太啰嗦的人
- 需要节省上下文窗口的人
- 经常做代码审查、调试和提交信息的人
- 喜欢短回答、快结论的人

如果你喜欢 AI 详细解释每一步，那它可能不适合你。

但如果你已经会判断技术上下文，只是想让 AI 少点铺垫，多给结论，Caveman 很对味。

## 总结

Caveman 最有意思的地方，不是把 AI 变“笨”，而是把 AI 的表达变短。

它提醒了一个很现实的问题：在 AI 编程工具里，回答质量不只看内容对不对，也看信息密度高不高。

有时候，少说一点，反而更像真的在干活。
