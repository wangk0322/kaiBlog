import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    posts: defineCollection({
      type: 'page',
      source: 'posts/**/*.md',
      schema: z.object({
        title: z.string().min(1).max(80),
        description: z.string().min(1).max(180),
        date: z.string(),
        updated: z.string().optional(),
        category: z.string().min(1),
        tags: z.array(z.string()).default([]),
        cover: z.string().default('/images/post-placeholder.webp'),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
        sitemap: z.boolean().default(true),
      }),
    }),
    pages: defineCollection({
      type: 'page',
      source: {
        include: 'pages/**/*.md',
        prefix: '',
      },
      schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      }),
    }),
  },
})
