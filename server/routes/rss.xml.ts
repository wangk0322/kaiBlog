import { Feed } from 'feed'
import { queryCollection } from '@nuxt/content/server'
import type { BlogPost } from '../../app/types/blog'
import { SITE_AUTHOR, SITE_DESCRIPTION, SITE_GITHUB_URL, SITE_NAME } from '../../shared/constants/site'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl).replace(/\/$/, '')
  const posts = await queryCollection(event, 'posts').all() as unknown as BlogPost[]
  const feed = new Feed({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    id: siteUrl,
    link: siteUrl,
    language: 'zh-CN',
    image: `${siteUrl}/images/brand/avatar.png`,
    favicon: `${siteUrl}/images/brand/avatar.png`,
    copyright: `Copyright ${new Date().getFullYear()} ${SITE_AUTHOR}`,
    updated: new Date(),
    generator: 'Nuxt Content',
    feedLinks: { rss: `${siteUrl}/rss.xml` },
    author: { name: SITE_AUTHOR, link: SITE_GITHUB_URL },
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
