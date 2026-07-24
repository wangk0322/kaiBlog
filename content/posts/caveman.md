---
title: Caveman：让 AI 编程助手少说废话
description: 一个专门压缩 AI Coding Agent 输出的技能，让回答更短、更密、更像工程师之间的沟通。
date: 2026-07-23
category: 开源项目
tags:
  - AI Coding
  - Agent
  - 效率工具
  - 开源项目
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/JuliusBrussee/caveman

用 AI 写代码久了，会发现一个微妙的问题：它不是不会干活，而是太爱解释。

你让它修一个 bug，它先礼貌三连；你让它看一个报错，它把背景讲半天；你只想知道改哪一行，它却端出一整套“完整分析”。这些文字并不全是错的，但它们会挤占上下文，也会消耗人的注意力。

Caveman 解决的就是这个问题：让 AI Coding Agent 用更短的方式说话。

## 它解决的是表达效率

Caveman 不是新模型，也不是代码生成框架。它更像一套表达规则，安装到 Claude Code、Codex、Cursor、Gemini、Copilot 等工具后，会提示 Agent 减少寒暄、免责声明和重复解释，把输出压缩成更像工程协作里的短句。

它强调一个边界：

> 代码、命令、错误信息、路径、配置不要乱压缩；自然语言可以少一点。

这个边界很重要。真正危险的不是少说两句客套话，而是把关键命令、错误栈、代码 diff 压没了。Caveman 的价值在于提升信息密度，而不是把答案变成谜语。

## 为什么我觉得它有用

AI 编程时，输出 token 其实只是表层成本。更大的成本是“读”。

当一个 Agent 每次都用 800 字解释一个 20 行改动，你很快会开始跳读。一旦开始跳读，就容易错过真正重要的假设、风险和验证结果。

Caveman 的方向很朴素：让答案短到你愿意认真读完。

项目给出的基准测试显示，它可以在常见开发任务中减少不少输出 token。这个数字当然会随任务变化，但思路是成立的：AI 工具越频繁进入工作流，表达方式就越重要。

## 适合哪些人

我觉得它特别适合这几类人：

- 经常使用 AI Coding Agent 的开发者。
- 已经熟悉项目背景，不需要每次都被从零讲起的人。
- 在调试、代码审查、提交信息里追求高信息密度的人。
- 想节省上下文窗口，但又不想牺牲关键技术细节的人。

如果你是初学者，或者希望 AI 把每个概念都详细解释一遍，那它未必适合默认开启。很多时候，详细解释仍然有价值，只是不要每次都详细。

## 使用方式

安装方式很直接。

macOS、Linux、WSL 或 Git Bash：

```bash
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.sh | bash
```

Windows PowerShell：

```powershell
irm https://raw.githubusercontent.com/JuliusBrussee/caveman/main/install.ps1 | iex
```

安装后可以用 `/caveman` 开启，也可以选择不同压缩程度，比如 `lite`、`full`、`ultra`。如果只是日常开发，我更倾向先从轻度压缩开始，别一上来就把表达压到看不懂。

## 我的判断

Caveman 最有意思的地方，不是“省 token”这件事本身，而是它提醒我们：AI 编程助手的体验不只取决于能不能写代码，还取决于它能不能用合适的密度沟通。

有时候，少说一点，不是敷衍，而是尊重读者的上下文。
