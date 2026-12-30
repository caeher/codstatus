export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'preferred-theme'

export const THEME_COLORS: Record<Theme, string> = {
  light: '#f7f9fc',
  dark: '#090b10',
}

/**
 * Runs inline in <head> before first paint to avoid a flash of the wrong theme.
 * Falls back to the system preference when nothing valid is stored.
 */
export const THEME_INIT_SCRIPT = `(function(){var t;try{t=localStorage.getItem('${THEME_STORAGE_KEY}')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.classList.add(t)})()`

export function getStoredTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

export function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (e.g. private mode); the theme still applies.
  }
}

export function applyTheme(theme: Theme): void {
  const { classList } = document.documentElement
  classList.toggle('light', theme === 'light')
  classList.toggle('dark', theme === 'dark')
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', THEME_COLORS[theme]))
}
