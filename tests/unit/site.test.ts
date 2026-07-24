import { describe, expect, it } from 'vitest'
import {
  HERO_IMAGE,
  HERO_SCROLL_TARGET,
  HERO_SUBTITLE,
  SITE_AUTHOR,
  SITE_NAME,
} from '../../shared/constants/site'

describe('site identity', () => {
  it('uses the approved public name without extra whitespace', () => {
    expect(SITE_NAME).toBe('kai的知识库')
    expect(SITE_AUTHOR).toBe('kai')
  })

  it('defines the approved homepage hero contract', () => {
    expect(HERO_IMAGE).toBe('/images/brand/kai-study-hero.webp')
    expect(HERO_SCROLL_TARGET).toBe('#latest-posts')
    expect(HERO_SUBTITLE).toBe('把每一次探索，慢慢写成自己的答案。')
  })
})
