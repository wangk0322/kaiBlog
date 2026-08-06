---
title: validator.js：把字符串校验和清洗交给一个成熟工具库
description: 一个成熟的 JavaScript 字符串校验与清洗工具库，适合处理邮箱、URL、UUID、JWT、日期、数字等常见输入格式。
date: 2026-08-04
category: 开源项目
tags:
  - JavaScript
  - Validator
  - 表单校验
  - 工具库
  - 开源项目
cover: /images/brand/kai-study-hero.webp
featured: false
draft: false
---

项目地址：https://github.com/validatorjs/validator.js

在业务系统里，字符串校验是一类很容易被低估的工作。

邮箱、URL、IP、UUID、日期、金额、JSON、Base64、JWT、信用卡号，这些字段看起来只是“判断一下格式”，但如果每个页面、每个接口都临时写一段正则，项目很快就会积累出大量重复逻辑。更麻烦的是，不同开发者写出的规则细节可能不一致，最后变成前端能通过、后端不能通过，或者导入数据时出现一批边界问题。

`validator.js` 解决的正是这个基础但高频的问题。它提供了一组字符串验证器和清洗器，可以在 Node.js、浏览器以及现代前端构建环境中使用。

## 它能做什么

validator.js 的核心能力可以分成两类。

第一类是 validators，也就是校验函数。它可以判断一个字符串是否符合邮箱、URL、IP、UUID、JWT、货币、日期、数字、十六进制颜色、JSON、Base64 等常见格式，也提供 `contains`、`equals`、`isEmpty`、`isLength` 等基础判断。对于表单输入、接口参数、CSV 导入、后台配置等场景，这类方法非常常用。

第二类是 sanitizers，也就是清洗函数。README 中列出的能力包括 `trim`、`escape`、`normalizeEmail`、`toInt`、`toFloat`、`toBoolean`、`toDate`、`whitelist`、`blacklist` 等。它们适合在数据进入业务逻辑之前，先做统一的格式整理。

## 基本使用方式

在 Node.js 项目里，可以直接安装：

```bash
npm install validator
```

然后在代码中使用：

```js
import validator from 'validator';

validator.isEmail('foo@bar.com');
validator.isURL('https://example.com');
```

如果只想导入某个方法，也可以按函数导入：

```js
import isEmail from 'validator/es/lib/isEmail';

isEmail('foo@bar.com');
```

这种方式更适合现代前端项目，有利于减少最终打包体积。

## 为什么值得放进项目基础设施

我觉得 validator.js 的价值，不在于它能替代业务规则，而在于它可以接管那些通用、重复、容易写错的底层判断。

比如“这个字段是不是邮箱”通常不是业务创新点，但如果每个模块都自己维护一段正则，就会让维护成本持续上升。使用成熟库之后，团队可以把注意力放回真正的业务规则上：这个邮箱是否允许公司域名、这个 URL 是否必须是 HTTPS、这个金额是否符合当前订单限制。

换句话说，validator.js 适合负责“格式是否像”，业务代码继续负责“规则是否对”。

## 使用边界

需要特别注意的是，validator.js 主要处理字符串校验和基础清洗，不应该被当作完整安全方案。

README 里也明确提示，XSS sanitization 已经从库中移除。如果项目需要处理富文本、HTML 片段或用户生成内容的安全过滤，应该选择 DOMPurify 这类专门工具，而不是依赖普通字符串清洗方法。

另外，validator.js 的很多方法都要求输入是字符串。如果传入非字符串，可能会抛出错误。实际项目里最好先在边界层做类型转换或类型判断，再调用校验函数。

## 适合哪些场景

- 前端表单校验：注册、登录、资料编辑、后台配置页面
- 后端接口入参校验：在业务逻辑前过滤明显非法的输入
- 数据导入：批量检查 CSV、Excel、第三方数据中的字段格式
- 全栈项目：尽量复用统一的校验语义，减少前后端不一致
- 工具脚本：快速检查配置、链接、邮箱列表等文本数据

## 总结

validator.js 不是一个复杂框架，而是一个非常典型的基础设施型工具库。

它把常见字符串校验和清洗能力收拢到一套稳定 API 里，帮助项目减少手写正则、重复判断和隐性不一致。对于任何需要处理用户输入的 JavaScript 项目，它都值得加入工具箱。
