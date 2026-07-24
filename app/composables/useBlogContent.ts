import type { BlogPost } from '../types/blog'
import { getPublishedPosts } from '../utils/blog'

export function usePublishedPosts() {
  return useAsyncData('published-posts', async () => {
    const posts = await queryCollection('posts').all()
    return getPublishedPosts(posts as unknown as BlogPost[])
  })
}
