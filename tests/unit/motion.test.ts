import { describe, expect, it, vi } from 'vitest'
import {
  getNextTypingPhraseIndex,
  getRevealDelay,
  getTypewriterText,
  observeReveal,
  shouldUseSolidHeader,
} from '../../app/utils/motion'

describe('shouldUseSolidHeader', () => {
  it('keeps the homepage header transparent only at the top', () => {
    expect(shouldUseSolidHeader('/', 0)).toBe(false)
    expect(shouldUseSolidHeader('/', 80)).toBe(true)
    expect(shouldUseSolidHeader('/about', 0)).toBe(true)
  })
})

describe('observeReveal', () => {
  it('reveals once and disconnects the observer', () => {
    const add = vi.fn()
    const element = { classList: { add } } as unknown as HTMLElement
    const observe = vi.fn()
    const disconnect = vi.fn()
    let callback: IntersectionObserverCallback = () => undefined
    const factory = vi.fn((next: IntersectionObserverCallback) => {
      callback = next
      return { observe, disconnect } as unknown as IntersectionObserver
    })

    observeReveal(element, factory)
    callback([
      { isIntersecting: true, target: element } as unknown as IntersectionObserverEntry,
    ], {} as IntersectionObserver)

    expect(observe).toHaveBeenCalledWith(element)
    expect(add).toHaveBeenCalledWith('is-revealed')
    expect(disconnect).toHaveBeenCalledOnce()
  })
})

describe('getRevealDelay', () => {
  it('creates a short stagger and caps long lists', () => {
    expect(getRevealDelay(0)).toBe('0ms')
    expect(getRevealDelay(3)).toBe('210ms')
    expect(getRevealDelay(12)).toBe('280ms')
  })
})

describe('getNextTypingPhraseIndex', () => {
  it('cycles through multiple hero subtitles', () => {
    expect(getNextTypingPhraseIndex(0, 4)).toBe(1)
    expect(getNextTypingPhraseIndex(3, 4)).toBe(0)
    expect(getNextTypingPhraseIndex(0, 0)).toBe(0)
  })
})

describe('getTypewriterText', () => {
  it('returns the visible part of a phrase for the current cursor', () => {
    expect(getTypewriterText('把探索写成答案', 0)).toBe('')
    expect(getTypewriterText('把探索写成答案', 3)).toBe('把探索')
    expect(getTypewriterText('把探索写成答案', 99)).toBe('把探索写成答案')
  })
})
