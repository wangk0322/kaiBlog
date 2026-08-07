import { describe, expect, it } from 'vitest'
import {
  getArchiveGroups,
  getCategorySummaries,
  getPostBodyText,
  getPostReadingMinutes,
  getPublishedPosts,
  getReadingMinutes,
  getTagSummaries,
  paginatePosts,
} from '../../app/utils/blog'
import type { BlogPost } from '../../app/types/blog'

const makePost = (overrides: Partial<BlogPost>): BlogPost => ({
  path: '/posts/example',
  title: 'Example',
  description: 'Description',
  date: '2026-01-01',
  category: '开源项目',
  tags: [],
  cover: '/images/post-placeholder.webp',
  featured: false,
  draft: false,
  sitemap: true,
  ...overrides,
})

describe('getPublishedPosts', () => {
  it('removes drafts and sorts newest first', () => {
    const posts = getPublishedPosts([
      makePost({ title: 'Old', date: '2026-01-01' }),
      makePost({ title: 'Draft', date: '2026-07-24', draft: true }),
      makePost({ title: 'New', date: '2026-06-01' }),
    ])

    expect(posts.map(post => post.title)).toEqual(['New', 'Old'])
  })
})

describe('paginatePosts', () => {
  it('clamps page boundaries and reports navigation state', () => {
    const posts = Array.from({ length: 12 }, (_, index) => makePost({
      path: `/posts/${index}`,
      title: `Post ${index}`,
    }))

    expect(paginatePosts(posts, 0, 5).page).toBe(1)
    expect(paginatePosts(posts, 3, 5)).toMatchObject({
      page: 3,
      pageCount: 3,
      hasPrevious: true,
      hasNext: false,
    })
  })
})

describe('taxonomy summaries', () => {
  it('counts categories and de-duplicates tags within one post', () => {
    const posts = [
      makePost({ category: 'AI', tags: ['Agent', 'MCP', 'Agent'] }),
      makePost({ path: '/posts/second', category: 'AI', tags: ['MCP'] }),
    ]

    expect(getCategorySummaries(posts)).toEqual([{ name: 'AI', slug: 'AI', count: 2 }])
    expect(getTagSummaries(posts)).toEqual([
      { name: 'MCP', slug: 'MCP', count: 2 },
      { name: 'Agent', slug: 'Agent', count: 1 },
    ])
  })
})

describe('getArchiveGroups', () => {
  it('groups posts by year and month in descending order', () => {
    const groups = getArchiveGroups([
      makePost({ title: 'January', date: '2025-01-03' }),
      makePost({ path: '/posts/july', title: 'July', date: '2026-07-20' }),
      makePost({ path: '/posts/june', title: 'June', date: '2026-06-01' }),
    ])

    expect(groups.map(group => group.year)).toEqual([2026, 2025])
    expect(groups[0]?.months.map(month => month.month)).toEqual([7, 6])
  })
})

describe('getReadingMinutes', () => {
  it('returns at least one minute and counts Chinese characters', () => {
    expect(getReadingMinutes('')).toBe(1)
    expect(getReadingMinutes('文'.repeat(800))).toBeGreaterThan(1)
  })
})

describe('getPostBodyText / getPostReadingMinutes', () => {
  it('extracts plain text from the minimark body, skipping attributes', () => {
    const post = makePost({
      body: {
        type: 'minimark',
        value: [
          ['p', {}, '你好，这是一段正文。'],
          ['h2', { id: 'heading' }, '标题'],
          ['ul', {}, ['li', {}, '第一点。'], ['li', {}, '第二点。']],
          ['p', {}, '还有 ', ['strong', {}, '加粗'], ' 内容，以及 https://example.com 链接。'],
        ],
        toc: { links: [] },
      },
    })
    const text = getPostBodyText(post)
    expect(text).toContain('你好，这是一段正文。')
    expect(text).toContain('第一点。')
    expect(text).toContain('https://example.com')
    expect(text).not.toContain('heading')
  })

  it('falls back to the description when body text is unavailable', () => {
    expect(getPostBodyText(makePost({}))).toBe('Description')
  })

  it('computes reading minutes from the full body, not the short description', () => {
    const post = makePost({
      description: 'Short',
      body: {
        type: 'minimark',
        value: [['p', {}, '正'.repeat(800)]],
        toc: { links: [] },
      },
    })
    expect(getReadingMinutes(post.description)).toBe(1)
    expect(getPostReadingMinutes(post)).toBe(2)
  })
})
