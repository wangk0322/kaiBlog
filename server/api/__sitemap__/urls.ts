import { queryCollection } from '@nuxt/content/server'
import type { BlogPost } from '../../../app/types/blog'

export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'posts').all() as unknown as BlogPost[]
  const published = posts.filter(post => !post.draft && post.sitemap)
  const categories = [...new Set(published.map(post => post.category))]
  const tags = [...new Set(published.flatMap(post => post.tags))]

  return [
    { loc: '/', changefreq: 'weekly', priority: 1 },
    { loc: '/archives', changefreq: 'weekly', priority: 0.8 },
    { loc: '/categories', changefreq: 'weekly', priority: 0.7 },
    { loc: '/tags', changefreq: 'weekly', priority: 0.7 },
    { loc: '/about', changefreq: 'monthly', priority: 0.5 },
    ...published.map(post => ({ loc: post.path, lastmod: post.updated || post.date, priority: 0.9 })),
    ...categories.map(category => ({ loc: `/categories/${encodeURIComponent(category)}`, priority: 0.6 })),
    ...tags.map(tag => ({ loc: `/tags/${encodeURIComponent(tag)}`, priority: 0.5 })),
  ]
})
