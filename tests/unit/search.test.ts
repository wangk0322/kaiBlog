import { describe, expect, it } from 'vitest'
import { toSearchDocument } from '../../app/utils/search'
import type { BlogPost } from '../../app/types/blog'

describe('toSearchDocument', () => {
  it('exposes only searchable public fields', () => {
    const post = {
      path: '/posts/example', title: 'Example', description: '<b>Useful</b>', date: '2026-01-01',
      category: 'AI', tags: ['MCP'], cover: '/cover.png', draft: false, featured: false, sitemap: true,
    } satisfies BlogPost

    expect(toSearchDocument(post)).toEqual({
      id: '/posts/example', path: '/posts/example', title: 'Example', description: 'Useful',
      category: 'AI', tags: ['MCP'], date: '2026-01-01',
    })
  })
})
