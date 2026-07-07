'use client'

import { useLanguage } from '@/lib/language-context'
import type { Lang } from '@/lib/i18n'

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <div
      className="flex items-center rounded-lg border overflow-hidden text-xs font-mono"
      style={{ borderColor: '#1e2638' }}
    >
      <button
        onClick={() => setLang('en')}
        className="px-2.5 py-1 transition-colors"
        style={
          lang === 'en'
            ? { background: '#5b8dee18', color: '#5b8dee' }
            : { color: '#5a6a80' }
        }
      >
        EN
      </button>
      <div style={{ width: 1, height: 14, background: '#1e2638' }} />
      <button
        onClick={() => setLang('es')}
        className="px-2.5 py-1 transition-colors"
        style={
          lang === 'es'
            ? { background: '#5b8dee18', color: '#5b8dee' }
            : { color: '#5a6a80' }
        }
      >
        ES
      </button>
    </div>
  )
}
