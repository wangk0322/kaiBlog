---
title: 眨个眼就看懂 Career-Ops：AI 求职作战台
description: 用本地 AI 编程 CLI 分析职位、定制简历、维护投递记录并准备面试材料的开源求职工作流。
date: 2026-07-17
category: 开源项目
tags:
  - AI
  - 求职
  - 开源
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/santifer/career-ops

现在找工作，早就不是“打开招聘软件、海投一百份、然后等缘分”的年代了。

公司有 ATS、关键词筛选、自动化流程，候选人如果还只靠表格和记忆硬扛，多少有点吃亏。Career-Ops 这个项目的思路就挺有意思：把你的 AI 编程 CLI 变成一个本地求职指挥中心。

注意，它不是“一键乱投”工具。

它更像一个求职参谋：帮你看职位、评估匹配度、生成定制简历、整理投递记录、准备面试材料，最后再提醒你一句：要不要投，还是你自己决定。

## 它是干嘛的

Career-Ops 是一个开源的 AI 求职工作流，支持 Codex、Claude Code、OpenCode、Qwen、Kimi、Grok Build CLI 等工具。

你把职位链接或 JD 文本丢给它，它会结合你的 `cv.md`、个人配置和目标方向，生成职位分析、匹配评分、申请策略和材料建议。

它能做的事情大概有这些：

- 扫描招聘网站和公司职位页
- 给岗位做 A-F 评级
- 生成 ATS 友好的定制 PDF 简历
- 维护投递追踪表
- 生成求职信、邮件和 LinkedIn 话术
- 准备面试 STAR 故事
- 检查岗位是否像幽灵职位或诈骗职位

核心不是让你投更多，而是让你少投烂岗位。

## 怎么跑起来

最快方式是：

```bash
npx @santifer/career-ops init
cd career-ops
codex
```

如果你想手动安装，也可以：

```bash
git clone https://github.com/santifer/career-ops.git
cd career-ops
npm install
npx playwright install chromium
```

然后准备好 `cv.md`，再配置你的职业目标、偏好公司、想避开的岗位类型等信息。

这里不要糊弄。它后面分析得准不准，很大程度取决于你给它的个人上下文够不够真实。

## 怎么用

在 AI CLI 里，你可以直接说：

```text
Evaluate this JD with career-ops auto-pipeline: 职位链接
```

它会围绕这个岗位生成一份评估报告：岗位要求是什么、你的经历哪里匹配、差距在哪、简历该突出什么、面试该准备哪些故事。

如果你攒了一堆职位，也可以让它批量处理。先筛掉低价值岗位，再人工精修高分岗位，这比无脑海投靠谱多了。

## 适合谁

- 会用 AI CLI，不害怕终端
- 求职方向比较明确
- 愿意整理自己的简历和经历
- 想系统管理投递进度
- 不指望工具替自己做最终决定

如果你想要一个漂亮网页，点一下自动投 100 家，那它可能不适合你。

但如果你愿意把求职当成一个可以迭代优化的项目，Career-Ops 就很值得看看。

## 总结

Career-Ops 最打动我的点，不是“AI 帮你写简历”，而是“AI 帮你少浪费时间”。

它把找职位、判断值不值得投、改简历、记进度、准备面试这几件事串成了一条流水线。求职不一定因此变简单，但至少会更有秩序。

对正在认真找工作、又刚好会用 Codex 或 Claude Code 的朋友来说，花半小时跑起来试试，不亏。
