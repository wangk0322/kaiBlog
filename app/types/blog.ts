export interface BlogPost {
  path: string
  title: string
  description: string
  date: string
  updated?: string
  category: string
  tags: string[]
  cover: string
  featured: boolean
  draft: boolean
  sitemap: boolean
  body?: unknown
}

export interface TaxonomySummary {
  name: string
  slug: string
  count: number
}

export interface PaginationResult {
  items: BlogPost[]
  page: number
  pageSize: number
  pageCount: number
  total: number
  hasPrevious: boolean
  hasNext: boolean
}

export interface ArchiveMonth {
  month: number
  label: string
  posts: BlogPost[]
}

export interface ArchiveYear {
  year: number
  months: ArchiveMonth[]
  count: number
}
