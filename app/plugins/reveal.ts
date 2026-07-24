import { observeReveal } from '../utils/motion'

const cleanups = new WeakMap<HTMLElement, () => void>()

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) {
    nuxtApp.vueApp.directive('reveal', {
      getSSRProps() {
        return {}
      },
    })
    return
  }

  document.documentElement.classList.add('motion-ready')

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      return {}
    },
    mounted(element: HTMLElement) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.classList.add('is-revealed')
        return
      }

      cleanups.set(element, observeReveal(element))
    },
    unmounted(element: HTMLElement) {
      cleanups.get(element)?.()
      cleanups.delete(element)
    },
  })
})
