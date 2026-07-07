'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'
import { type Lang, SUPPORTED_LANGS } from './i18n'

interface LanguageContextType {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  // Read preference from localStorage on first mount (client-only)
  useEffect(() => {
    const saved = localStorage.getItem('preferred-lang')
    if (saved && SUPPORTED_LANGS.includes(saved as Lang)) {
      setLangState(saved as Lang)
    }
  }, [])

  // Sync <html lang="…"> attribute whenever language changes
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (newLang: Lang) => {
    localStorage.setItem('preferred-lang', newLang)
    setLangState(newLang)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
