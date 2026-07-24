---
title: CAD Skills：当 AI Agent 开始处理工程文件
description: 一套面向 CAD、机器人描述、零件检索和 3D 打印交付的 Agent 技能库。
date: 2026-07-21
category: 开源项目
tags:
  - AI
  - CAD
  - Agent
  - 开源项目
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/earthtojake/text-to-cad

AI 生成图片已经不新鲜了。真正让我觉得有意思的是：如果 AI 不只是生成一张图，而是开始生成工程文件，会发生什么？

CAD Skills 就是在往这个方向走。它给 Codex、Claude Code 这类 Agent 加了一组 CAD、机器人和制造相关技能，让 AI 不只会写代码，也能参与建模、预览、检查和导出。

这件事听起来有点未来感，但它其实很具体：生成 STEP、导出 STL、找标准件、写 URDF、检查 DXF、预览 G-code。

## 它不是一个单点玩具

很多“文生 CAD”项目停在一个演示：输入一句话，生成一个看起来像模型的东西。

CAD Skills 更像一套工具箱。它覆盖的是从想法到工程文件之间的一段流程：

- 根据自然语言或图片生成 CAD 初稿。
- 导出 STEP、STL、3MF、GLB 等格式。
- 查询螺丝、轴承、电机、连接器等标准零件。
- 生成机器人相关的 URDF、SRDF、SDF 文件。
- 预览 CAD、G-code 和机器人描述文件。
- 检查 SendCutSend 上传前的 DXF / STEP。
- 对 3D 打印切片和 Bambu Lab 打印任务做本地操作。

它真正的价值不是“AI 能不能画一个模型”，而是让 Agent 能够进入硬件和制造工作流的一部分。

## 我会怎么理解它

如果把 AI Agent 看成一个工程助手，那过去它更擅长软件侧：写脚本、改配置、查文档、生成测试。

CAD Skills 把这个边界往物理世界推了一点。它让 Agent 有机会处理那些以前更像“专业软件里的文件”：几何模型、机器人结构、打印路径、加工前检查。

当然，这不意味着可以把工程判断交给 AI。尺寸、公差、材料、强度、装配关系，这些仍然需要人来审核。AI 适合先搭初稿、生成辅助文件、做重复检查，不适合替你承担工程责任。

## 适合谁尝试

我觉得它适合这些场景：

- 想快速做 3D 打印原型。
- 做机器人项目，需要频繁生成或修改描述文件。
- 想把标准件检索和建模初稿交给 Agent。
- 研究 AI Agent 如何进入 CAD / 制造流程。
- 已经会用 Codex 或 Claude Code，并愿意折腾本地工具链。

如果你只是想做严肃量产设计，它还不能替代专业 CAD 流程。但如果你想让 AI 帮你从想法走到一个可看的工程初稿，这个项目很值得观察。

## 使用方式

如果使用 Skills CLI，可以安装：

```bash
npx skills install earthtojake/text-to-cad
```

如果使用 Codex 插件，可以通过插件市场安装：

```bash
codex plugin marketplace add earthtojake/text-to-cad
codex plugin add cad@text-to-cad
```

安装后，就可以让 Agent 创建一个带通孔的校准块、一个简单支架，或者生成机器人仿真描述文件。

## 我的判断

CAD Skills 让我看到一个趋势：AI Agent 不会一直停在“写代码”里。它会慢慢进入更多专业工具链，成为把想法转成文件、把文件转成检查、把检查转成交付的中间层。

这条路不会一夜成熟，但方向很清楚。软件世界的 Agent，正在试着伸手碰到现实世界。
