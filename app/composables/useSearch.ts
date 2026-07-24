import type { SearchDocument } from '../utils/search'

export function useSearch() {
  const query = ref('')
  const results = ref<SearchDocument[]>([])
  const loading = ref(false)
  const error = ref(false)
  let engine: import('minisearch').default<SearchDocument> | undefined

  const ensureEngine = async () => {
    if (engine) return engine
    loading.value = true
    error.value = false
    try {
      const [{ default: MiniSearch }, documents] = await Promise.all([
        import('minisearch'),
        $fetch<SearchDocument[]>('/search-index.json'),
      ])
      engine = new MiniSearch<SearchDocument>({
        fields: ['title', 'description', 'category', 'tags'],
        storeFields: ['path', 'title', 'description', 'category', 'tags', 'date'],
        searchOptions: { boost: { title: 3, tags: 2 }, prefix: true, fuzzy: 0.2 },
      })
      engine.addAll(documents)
      return engine
    }
    catch {
      error.value = true
      return undefined
    }
    finally {
      loading.value = false
    }
  }

  const search = async (value: string) => {
    query.value = value
    if (!value.trim()) {
      results.value = []
      return
    }
    const miniSearch = await ensureEngine()
    results.value = (miniSearch?.search(value).slice(0, 10) || []) as unknown as SearchDocument[]
  }

  return { query, results, loading, error, ensureEngine, search }
}
