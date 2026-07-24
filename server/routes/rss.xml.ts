import { Feed } from 'feed'
import type { BlogPost } from '../../app/types/blog'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl).replace(/\/$/, '')
  const posts = await queryCollection(event, 'posts').all() as unknown as BlogPost[]
  const feed = new Feed({
    title: 'wangk0322 的知识库',
    description: '发现值得关注的开源项目，记录 AI 工具与工程实践。',
    id: siteUrl,
    link: siteUrl,
    language: 'zh-CN',
    image: `${siteUrl}/images/brand/avatar.png`,
    favicon: `${siteUrl}/images/brand/avatar.png`,
    copyright: `Copyright ${new Date().getFullYear()} wangk0322`,
    updated: new Date(),
    generator: 'Nuxt Content',
    feedLinks: { rss: `${siteUrl}/rss.xml` },
    author: { name: 'wangk0322', link: 'https://github.com/wangk0322' },
  })

  posts
    .filter(post => !post.draft)
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
    .forEach((post) => {
      feed.addItem({
        title: post.title,
        id: `${siteUrl}${post.path}`,
        link: `${siteUrl}${post.path}`,
        description: post.description,
        date: new Date(post.date),
        category: [post.category, ...post.tags].map(name => ({ name })),
      })
    })

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return feed.rss2()
})
