export function useTheme() {
  const isDark = useState('theme-dark', () => false)

  const apply = () => {
    if (!import.meta.client) return
    document.documentElement.dataset.theme = isDark.value ? 'dark' : 'light'
    localStorage.setItem('blog-theme', isDark.value ? 'dark' : 'light')
  }

  const initialize = () => {
    if (!import.meta.client) return
    const saved = localStorage.getItem('blog-theme')
    isDark.value = saved
      ? saved === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
    apply()
  }

  const toggle = () => {
    isDark.value = !isDark.value
    apply()
  }

  return { isDark, initialize, toggle }
}
