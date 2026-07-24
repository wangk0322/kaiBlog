import { describe, expect, it } from 'vitest'
import { sanitizeAnalyticsEvent } from '../../app/utils/analytics'

describe('sanitizeAnalyticsEvent', () => {
  it('keeps allowed properties and removes private search text', () => {
    expect(sanitizeAnalyticsEvent('search_used', {
      resultCount: 4,
      query: 'private words',
    })).toEqual({ name: 'search_used', properties: { resultCount: 4 } })
  })

  it('rejects unknown event names', () => {
    expect(sanitizeAnalyticsEvent('unknown_event', {})).toBeNull()
  })
})
