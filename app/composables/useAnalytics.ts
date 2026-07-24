import { sanitizeAnalyticsEvent, type BlogEventName } from '../utils/analytics'

declare global {
  interface Window {
    umami?: { track: (name: string, properties?: Record<string, unknown>) => void }
  }
}

export function useAnalytics() {
  const track = (name: BlogEventName, properties: Record<string, unknown> = {}) => {
    if (!import.meta.client) return
    const event = sanitizeAnalyticsEvent(name, properties)
    if (!event || !window.umami) return
    window.umami.track(event.name, event.properties)
  }

  return { track }
}
