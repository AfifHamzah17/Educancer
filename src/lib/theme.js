import { useCallback, useState } from 'react'
import { save } from './storage.js'

const apply = (t) => { document.documentElement.dataset.theme = t }

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const set = useCallback((t) => { apply(t); save('theme', t); setTheme(t) }, [])
  const toggle = useCallback(() => set(theme === 'dark' ? 'light' : 'dark'), [theme, set])
  return { theme, set, toggle }
}
