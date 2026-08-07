---
title: agent-skills：把资深工程师的工程纪律，装进 AI 编程 Agent
description: Addy Osmani 发起的开源项目，把资深工程师的开发工作流、质量关卡和最佳实践编码成结构化 Agent 技能，让 Claude Code、Codex、Cursor 等 AI 编程工具在开发全流程中保持一致行为。
date: 2026-08-06
category: 开源项目
tags:
  - AI
  - Agent
  - AI Coding
  - 开源项目
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---
项目地址：https://github.com/addyosmani/agent-skills

## 它是什么

agent-skills 是 Addy Osmani 发起的开源项目，定位是「Production-grade engineering skills for AI coding agents」。它把资深工程师在软件开发各阶段使用的工作流、质量关卡和最佳实践，编码为结构化的 Agent 技能，让 Claude Code、Codex、Cursor、Copilot 等 AI 编程工具在开发全流程中保持一致的行为。

## 为什么需要它

AI 编程 Agent 默认会选择最短路径，容易跳过规格、测试、安全审查这些环节。agent-skills 给 Agent 装上「工程纪律」，把什么时候写规格、测什么、怎么评审、什么时候发布这些经验固化成流程，而不是依赖临场发挥的提示词。

## 适合谁

如果你已经在用 Claude Code、Codex、Cursor 这类 AI 编程工具，并且希望产出从「能跑」升级到「敢上线」，这套技能包很值得试。团队想统一 AI 协作规范时，也可以拿它当基础，按需裁剪技能和命令。项目文档里还提供了采用指南：全新项目可以第一天就启用完整生命周期，已有代码库则建议先验证、再逐步推广。

## 结构：24 个技能、8 条命令和专家角色

技能按 Define → Plan → Build → Verify → Review → Ship 六个阶段组织，共 24 个（23 个生命周期技能加 1 个元技能）。8 条斜杠命令对应开发动作：

- /spec：先写规格再写代码
- /plan：把规格拆成小的、可验证的任务
- /build：一次实现一个薄切片
- /test：红-绿-重构，测试即证明
- /review：合并前多维度评审
- /webperf：先测量再优化
- /code-simplify：清晰优于花哨
- /ship：更快更安全地发布

其中 /build auto 值得单独说：你批准一次计划后，Agent 自动完成生成计划与实现所有任务，每个任务仍然测试驱动、单独提交，遇到失败或高风险步骤会暂停等待处理。

项目还内置了 4 个专家角色（代码评审、测试工程师、安全审计、Web 性能审计）和 7 份参考清单（definition-of-done、testing-patterns、security-checklist 等），在需要时可以按需调用。

## 快速开始

通过 vercel-labs 的 skills CLI 安装，支持 70+ 编程 Agent：

```bash
npx skills add addyosmani/agent-skills            # 安装全部 24 个技能
npx skills add addyosmani/agent-skills --list     # 先浏览再安装
```

只安装单个技能：

```bash
npx skills add addyosmani/agent-skills --skill test-driven-development
```

Claude Code、Codex、Gemini CLI、Cursor 等也提供了原生集成方式，例如 Codex 通过插件市场安装（CLI v0.122+），Claude Code 通过插件市场或本地 clone 加载。

## 设计理念

README 总结了几个关键设计：流程优先于散文，技能是 Agent 执行的工作流而非参考文档；每个技能带「反合理化」表，把 Agent 常见的偷懒借口（比如「以后再补测试」）写出来并给出反驳；验证不可妥协，每个技能都有明确的证据要求；渐进式披露，SKILL.md 是入口，配套清单按需加载，节省 token。

项目还融入了 Google 工程文化：Hyrum's Law、测试金字塔、Chesterton's Fence、trunk-based development、Shift Left 和 feature flags 等概念直接内嵌在技能步骤里。

## 使用注意

单技能安装有一个已知限制：通过 npx 只复制 skills 下的对应目录，仓库级的 references 目录不会一起复制，技能仍可用，但配套共享清单的路径不可用（见 issue #361）。需要完整清单时，用整仓集成、clone 仓库，或手动把清单复制进安装目录。

## 对比与协议

项目在 docs/comparison.md 里与 Superpowers、Matt Pocock 的 skills 做了横向对比，说明各自定位与适用场景。它不是唯一的选择，同类项目各有侧重，建议先读对比文档再决定。项目采用 MIT 协议，可自由用于个人项目、团队和工具链。

如果你希望 AI 从「写得出」升级到「写得稳、敢上线」，这个仓库值得收藏。

项目地址：https://github.com/addyosmani/agent-skills
