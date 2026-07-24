export default defineNuxtPlugin(() => {
  const router = useRouter()
  let settleTimer: ReturnType<typeof window.setTimeout> | undefined

  const clearRouteMotion = () => {
    if (settleTimer) window.clearTimeout(settleTimer)
    settleTimer = window.setTimeout(() => {
      document.documentElement.classList.remove('is-route-changing')
    }, 260)
  }

  router.beforeEach(() => {
    if (settleTimer) window.clearTimeout(settleTimer)
    document.documentElement.classList.add('is-route-changing')
  })

  router.afterEach(clearRouteMotion)
  router.onError(clearRouteMotion)
})
