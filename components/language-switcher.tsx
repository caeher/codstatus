'use client'

import { useLanguage } from '@/lib/language-context'
import type { Lang } from '@/lib/i18n'
import { useTranslation } from '@/lib/i18n'
import { alpha } from '@/lib/utils'

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()
  const t = useTranslation(lang)

  function renderButton(target: Lang, label: string) {
    const isActive = lang === target
    return (
      <button
        type="button"
        onClick={() => setLang(target)}
        aria-pressed={isActive}
        aria-label={label}
        className="px-2.5 py-1 transition-colors"
        style={
          isActive
            ? { background: alpha('var(--primary)', 9), color: 'var(--primary)' }
            : { color: 'var(--muted-foreground)' }
        }
      >
        {target.toUpperCase()}
      </button>
    )
  }

  return (
    <div
      className="flex items-center rounded-lg border overflow-hidden text-xs font-mono"
      style={{ borderColor: 'var(--border)' }}
      role="group"
      aria-label={t.language.groupLabel}
    >
      {renderButton('en', t.language.en)}
      <div style={{ width: 1, height: 14, background: 'var(--border)' }} aria-hidden="true" />
      {renderButton('es', t.language.es)}
    </div>
  )
}
