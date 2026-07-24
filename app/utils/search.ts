import type { BlogPost } from '../types/blog'

export interface SearchDocument {
  id: string
  path: string
  title: string
  description: string
  category: string
  tags: string[]
  date: string
}

const stripMarkup = (value: string) => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

export function toSearchDocument(post: BlogPost): SearchDocument {
  return {
    id: post.path,
    path: post.path,
    title: post.title,
    description: stripMarkup(post.description),
    category: post.category,
    tags: post.tags,
    date: post.date,
  }
}
