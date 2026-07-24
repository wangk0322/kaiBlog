# wangk0322 的知识库

基于 Nuxt 4 和 Nuxt Content 3 的全量静态个人博客，部署目标为 Netlify。

## 本地开发

```powershell
pnpm install
pnpm dev
```

## 内容写作

文章放在 `content/posts/`。必填 Frontmatter：`title`、`description`、`date`、`category`、`tags`。

## 验证与构建

```powershell
pnpm test:unit
pnpm typecheck
pnpm generate
```

复制 `.env.example` 为 `.env` 后填写正式域名和 Umami Website ID。Deploy Preview 建议不配置 Umami ID，避免污染生产统计。
