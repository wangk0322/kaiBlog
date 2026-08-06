---
title: Impeccable：给 AI Coding Agent 加一层前端设计判断
description: 一个面向 AI Coding Agent 的前端设计指导系统，用命令、上下文和检测规则减少 AI 页面里的模板感。
date: 2026-07-28
category: 开源项目
tags:
  - AI
  - Frontend
  - Design
  - Agent
  - 开源项目
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---
项目地址：https://github.com/pbakaus/impeccable

AI Coding Agent 已经很擅长生成前端页面了。

只要给 Codex、Claude Code、Cursor 或 Gemini 一个需求，它们通常能很快写出落地页、管理后台、设置页、数据看板和交互组件。问题在于，很多页面虽然能跑，但设计味道很重合：常见字体、常见紫蓝渐变、常见卡片堆叠、常见圆角图标块、常见 SaaS 模板构图。

这就是 `Impeccable` 想解决的问题。

它不是一个 UI 框架，也不是一套组件库，而是给 AI Coding Agent 使用的前端设计指导系统。它把设计上下文、设计命令、浏览器实时迭代和自动检测规则放在一起，试图让 AI 不只是“会写页面”，还更懂得“页面应该怎么收敛到可发布状态”。

## 项目定位

Impeccable 的 README 里描述得很直接：

它包含 1 个 skill、23 个命令、浏览器实时迭代能力，以及 60 条用于识别 AI 生成前端设计问题的确定性检测规则。

它支持的工具也比较广，包括 Claude Code、Cursor、Gemini CLI、Codex CLI、Grok Build、GitHub Copilot、OpenCode、Rovo Dev、Qoder、Trae 等。

从使用体验上看，它更像是一套跨 Agent 的设计协作协议。用户不再只对 AI 说“做得高级一点”，而是可以用明确命令表达意图，比如审查、打磨、降噪、增强、排版、布局、动画、适配和上线前检查。

## 初始化：先让 AI 理解产品

Impeccable 推荐从项目根目录安装：

```bash
npx impeccable install
```

然后在 AI 编程工具里运行：

```text
/impeccable init
```

`init` 会询问当前项目属于品牌类界面，还是产品类界面。

品牌类更偏官网、落地页、作品集；产品类更偏应用 UI、仪表盘和工具界面。确认后，它会生成 `PRODUCT.md` 和可选的 `DESIGN.md`，记录受众、产品定位、语气、反向参考、颜色、字体和组件方向。

这一步很关键。

很多 AI 页面之所以模板感强，是因为模型缺少稳定上下文。它不知道这个产品面向谁、需要克制还是大胆、是 B 端工具还是营销页面，只能调用训练数据里最常见的套路。

有了产品和设计上下文后，后续命令就不再是孤立的修改，而是围绕同一套设计判断持续迭代。

## 命令体系

Impeccable 的 23 个命令覆盖了从设计规划到上线前打磨的多个阶段。

几个典型命令：

- `/impeccable shape`：写代码前规划 UX/UI
- `/impeccable craft`：完整的 shape-then-build 流程
- `/impeccable critique`：从层级、清晰度和情绪表达做设计评审
- `/impeccable audit`：检查可访问性、性能和响应式问题
- `/impeccable polish`：最终打磨，确认设计系统一致性和发布状态
- `/impeccable harden`：补齐错误处理、国际化、文本溢出和边界状态
- `/impeccable layout`：修布局、间距和视觉节奏
- `/impeccable typeset`：修字体选择、层级和字号
- `/impeccable bolder`：让无聊的设计更有张力
- `/impeccable quieter`：把过度设计收回来
- `/impeccable live`：在浏览器里做视觉变体迭代

这些命令的价值在于，把模糊的审美反馈拆成可执行动作。

比如“页面太普通”可以交给 `bolder`；“太花了”可以交给 `quieter`；“信息层级乱”可以交给 `typeset` 或 `layout`；“准备上线”可以跑 `audit` 和 `polish`。

## 反 AI 味规则

Impeccable 特别强调要避免一些 AI 生成界面里的高频问题：

- 不要过度依赖 Arial、Inter 和系统默认字体
- 不要在彩色背景上放灰色文字
- 不要只使用纯黑、纯灰
- 不要把所有内容都包进卡片
- 不要卡片套卡片
- 不要滥用过时的弹跳动效

这些规则看似细碎，但很实用。

AI 生成页面最常见的问题，不一定是代码报错，而是“看起来能用，但没有产品判断”。Impeccable 把这些设计坏味道变成检测规则和命令，降低了用户反复口头纠偏的成本。

## 适用场景

Impeccable 适合这些场景：

- 用 AI 快速生成落地页
- 打磨 SaaS、CRM、后台和仪表盘界面
- 给已有项目补设计规范
- 对 AI 生成 UI 做上线前审查
- 统一多人或多 Agent 生成的界面风格
- 做浏览器实时视觉迭代

它不替代设计师，也不替代成熟设计系统。更准确地说，它适合放在 AI 编码流程中，作为“设计判断层”和“质量闸门”。

## 总结

Impeccable 代表了 AI 前端开发里一个很重要的方向：从“生成页面”走向“生成能发布的页面”。

当 AI 已经能快速完成代码实现后，真正拉开差距的往往是审美判断、信息层级、响应式细节、可访问性、文案清晰度和设计一致性。

Impeccable 把这些问题整理成上下文文件、命令体系和检测规则，让 AI 更容易沿着正确方向迭代。

如果你经常让 AI 写前端，又不想每次都得到一套熟悉的模板味页面，这个项目值得试试。
