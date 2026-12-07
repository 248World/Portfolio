import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'theme'
const COLORS = { dark: '#15233D', light: '#F1F1E7' }
const Ctx = createContext(null)

// index.html applies the saved theme before first paint; this reads it back so React starts in sync.
const initial = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initial)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme])
  }, [theme])

  const toggle = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-anim') // short, subtle cross-fade of colors only
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem(KEY, next) } catch { /* storage unavailable */ }
      return next
    })
    window.setTimeout(() => root.classList.remove('theme-anim'), 450)
  }, [])

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useTheme = () => useContext(Ctx)
