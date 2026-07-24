---
title: 眨个眼就看懂 CAD Skills：让 AI 开始画 CAD
description: 给 Codex、Claude Code 等 Agent 增加 CAD、机器人描述、零件检索、切片和制造交付能力的技能库。
date: 2026-07-21
category: 开源项目
tags:
  - AI
  - CAD
  - Agent
  - 开源
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/earthtojake/text-to-cad

以前我们说“文生图”，已经不稀奇了。你输入一句话，AI 给你画张图，最多就是手指多几根，大家也习惯了。

但如果把这件事放到 CAD、机器人和硬件设计里，味道就不一样了。

CAD Skills 这个项目做的就是这件事：给 AI Agent 装上一套 CAD 和硬件设计相关技能，让它不只是写代码、写文档，还能生成、检查、预览和交付工程文件。

## 它是干嘛的

CAD Skills 是一个面向 CAD、机器人和硬件设计的 Agent 技能库。

你可以把它理解成：给 Codex、Claude Code 这类 AI 编程助手加一套“工程制图工具箱”。

它支持的能力挺多：

- 根据自然语言或图片请求创建 CAD 模型
- 生成 STEP，并可导出 STL、3MF、GLB
- 在本地浏览器预览 CAD、G-code 和机器人文件
- 查找螺丝、轴承、电机、连接器等现成 STEP 零件
- 生成 2D DXF 图纸
- 编写 URDF、SRDF、SDF 等机器人和仿真文件
- 检查 SendCutSend 上传前的 DXF/STEP 文件
- 把网格文件切片成 3D 打印用 G-code
- 对 Bambu Lab 打印任务做本地上传和谨慎启动

翻译成人话就是：它不是单个“文生 CAD”玩具，而是一组从建模、检查、预览到制造交付的 Agent 工作流。

## 怎么用

如果你用 Skills CLI，可以直接安装：

```bash
npx skills install earthtojake/text-to-cad
```

如果你用 Codex 插件，也可以走插件市场：

```bash
codex plugin marketplace add earthtojake/text-to-cad
codex plugin add cad@text-to-cad
```

安装后，你就可以让 AI 按自然语言生成模型。比如让它创建一个带四个通孔的校准块、一个带螺栓孔阵列的圆形法兰，或者一个带加强筋的 L 型支架。

它的目标不是替代专业工程师，而是把“先搭个可看的初稿”“快速生成结构文件”“本地预览检查”这些重复工作交给 Agent。

## 适合谁

- 机械设计和硬件开发人员
- 想快速做 3D 打印原型的人
- 机器人方向开发者
- 需要生成 URDF、SDF 仿真文件的人
- 想研究 AI Agent + CAD 工作流的人
- 会用 Codex 或 Claude Code 的技术玩家

当然，工程文件不是随便生成就能直接量产。尺寸、公差、材料、强度、装配关系，这些关键点都需要人工审核。

## 总结

CAD Skills 最有意思的地方，不是“AI 能画个模型”，而是它把 CAD、机器人描述、零件检索、切片、预览和交付串成了一套技能库。

以前 AI Agent 更像一个会写代码的助手，现在它开始往“会做工程文件的助手”靠近了。

如果你对文本生成 CAD、机器人仿真文件或 3D 打印自动化感兴趣，这个项目值得收藏。
