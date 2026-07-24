import type {
  ArchiveYear,
  BlogPost,
  PaginationResult,
  TaxonomySummary,
} from '../types/blog'

const byNewest = (left: BlogPost, right: BlogPost) =>
  new Date(right.date).getTime() - new Date(left.date).getTime()

const toSlug = (value: string) => encodeURIComponent(value.trim())

export function getPublishedPosts(posts: BlogPost[]): BlogPost[] {
  return posts.filter(post => !post.draft).toSorted(byNewest)
}

export function paginatePosts(
  posts: BlogPost[],
  requestedPage = 1,
  pageSize = 10,
): PaginationResult {
  const safeSize = Math.max(1, Math.floor(pageSize))
  const pageCount = Math.max(1, Math.ceil(posts.length / safeSize))
  const page = Math.min(pageCount, Math.max(1, Math.floor(requestedPage)))
  const start = (page - 1) * safeSize

  return {
    items: posts.slice(start, start + safeSize),
    page,
    pageSize: safeSize,
    pageCount,
    total: posts.length,
    hasPrevious: page > 1,
    hasNext: page < pageCount,
  }
}

function summarize(values: string[]): TaxonomySummary[] {
  const counts = new Map<string, number>()
  for (const value of values.map(value => value.trim()).filter(Boolean)) {
    counts.set(value, (counts.get(value) || 0) + 1)
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ name, slug: toSlug(name), count }))
    .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name, 'zh-CN'))
}

export function getCategorySummaries(posts: BlogPost[]): TaxonomySummary[] {
  return summarize(posts.map(post => post.category))
}

export function getTagSummaries(posts: BlogPost[]): TaxonomySummary[] {
  return summarize(posts.flatMap(post => [...new Set(post.tags)]))
}

export function getArchiveGroups(posts: BlogPost[]): ArchiveYear[] {
  const years = new Map<number, Map<number, BlogPost[]>>()

  for (const post of posts.toSorted(byNewest)) {
    const date = new Date(post.date)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const months = years.get(year) || new Map<number, BlogPost[]>()
    months.set(month, [...(months.get(month) || []), post])
    years.set(year, months)
  }

  return [...years.entries()]
    .sort(([left], [right]) => right - left)
    .map(([year, months]) => ({
      year,
      count: [...months.values()].reduce((total, posts) => total + posts.length, 0),
      months: [...months.entries()]
        .sort(([left], [right]) => right - left)
        .map(([month, posts]) => ({
          month,
          label: `${month} 月`,
          posts,
        })),
    }))
}

export function getReadingMinutes(text: string): number {
  const chineseCharacters = (text.match(/[\u3400-\u9fff]/g) || []).length
  const latinWords = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length
  return Math.max(1, Math.ceil(chineseCharacters / 400 + latinWords / 220))
}

export function formatPostDate(value: string): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(value))
}
