'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { applyTheme, getStoredTheme, storeTheme, type Theme } from '@/lib/theme'

export function ThemeToggle() {
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const [theme, setTheme] = useState<Theme>('dark')

  // Sync with the stored preference, or follow the system while there is none
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const sync = () => {
      const next = getStoredTheme() ?? (media.matches ? 'light' : 'dark')
      applyTheme(next)
      setTheme(next)
    }
    sync()
    media.addEventListener('change', sync)
    window.addEventListener('storage', sync)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    storeTheme(next)
    applyTheme(next)
    setTheme(next)
  }

  const label = theme === 'dark' ? t.theme.toLight : t.theme.toDark

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
    >
      {/* Icon is chosen in CSS so it is right before hydration */}
      <Sun size={13} className="hidden dark:block" aria-hidden="true" />
      <Moon size={13} className="dark:hidden" aria-hidden="true" />
    </button>
  )
}
