import { useState } from 'react'

type Theme = 'light' | 'dark'

// The inline script in index.html reads the same key before the first paint.
const STORAGE_KEY = 'theme'

/** Starts from the theme that the inline script in index.html applied. */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  function setTheme(next: Theme) {
    setThemeState(next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage is blocked: the theme still applies until the page reloads.
    }
  }

  return { theme, setTheme }
}
