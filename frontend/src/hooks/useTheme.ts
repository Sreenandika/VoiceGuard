import { useLayoutEffect } from 'react'
import { usePreferences } from '../services/preferences'

export default function useTheme() {
  const { theme } = usePreferences()

  useLayoutEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    function applyTheme() {
      document.documentElement.dataset.theme = theme === 'system' ? media?.matches ? 'dark' : 'light' : theme
    }
    applyTheme()
    if (theme === 'system') media?.addEventListener('change', applyTheme)
    return () => media?.removeEventListener('change', applyTheme)
  }, [theme])
}
