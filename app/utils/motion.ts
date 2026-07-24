export const shouldUseSolidHeader = (path: string, scrollY: number) => path !== '/' || scrollY > 48
export const getRevealDelay = (index: number) => `${Math.min(Math.max(index, 0), 4) * 70}ms`
export const getNextTypingPhraseIndex = (currentIndex: number, phraseCount: number) => {
  if (phraseCount <= 1) return 0
  return (currentIndex + 1) % phraseCount
}

export const getTypewriterText = (phrase: string, cursor: number) => Array.from(phrase).slice(0, Math.max(0, cursor)).join('')

type ObserverFactory = (callback: IntersectionObserverCallback) => IntersectionObserver

export const observeReveal = (
  element: HTMLElement,
  factory: ObserverFactory = callback => new IntersectionObserver(callback, { threshold: 0.12 }),
) => {
  const observer = factory((entries) => {
    if (entries.some(entry => entry.isIntersecting)) {
      element.classList.add('is-revealed')
      observer.disconnect()
    }
  })

  observer.observe(element)
  return () => observer.disconnect()
}
