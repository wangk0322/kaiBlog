import { queryCollection } from '@nuxt/content/server'
import type { BlogPost } from '../../app/types/blog'
import { toSearchDocument } from '../../app/utils/search'

export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'posts').all()
  return (posts as unknown as BlogPost[])
    .filter(post => !post.draft)
    .map(toSearchDocument)
})
