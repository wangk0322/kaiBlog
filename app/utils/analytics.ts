export type BlogEventName = 'search_used' | 'taxonomy_opened' | 'social_link_opened'

const allowedProperties: Record<BlogEventName, string[]> = {
  search_used: ['resultCount'],
  taxonomy_opened: ['type', 'slug'],
  social_link_opened: ['provider'],
}

export function sanitizeAnalyticsEvent(name: string, properties: Record<string, unknown>) {
  if (!(name in allowedProperties)) return null
  const eventName = name as BlogEventName
  const safeProperties = Object.fromEntries(
    Object.entries(properties).filter(([key]) => allowedProperties[eventName].includes(key)),
  )
  return { name: eventName, properties: safeProperties }
}
