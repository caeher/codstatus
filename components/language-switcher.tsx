'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Lang } from '@/lib/i18n'

interface LanguageSwitcherProps {
  lang: Lang
}

export function LanguageSwitcher({ lang }: LanguageSwitcherProps) {
  const pathname = usePathname()

  const getHref = (targetLang: Lang) => {
    if (!pathname) return `/${targetLang}`
    // pathname is e.g. /en/status/404 or /es
    const withoutLang = pathname.replace(/^\/(en|es)/, '')
    return `/${targetLang}${withoutLang}`
  }

  const handleSwitch = (targetLang: Lang) => {
    localStorage.setItem('preferred-lang', targetLang)
  }

  return (
    <div
      className="flex items-center rounded-lg border overflow-hidden text-xs font-mono"
      style={{ borderColor: '#1e2638' }}
    >
      <Link
        href={getHref('en')}
        onClick={() => handleSwitch('en')}
        className="px-2.5 py-1 transition-colors"
        style={
          lang === 'en'
            ? { background: '#5b8dee18', color: '#5b8dee' }
            : { color: '#5a6a80' }
        }
      >
        EN
      </Link>
      <div style={{ width: 1, height: 14, background: '#1e2638' }} />
      <Link
        href={getHref('es')}
        onClick={() => handleSwitch('es')}
        className="px-2.5 py-1 transition-colors"
        style={
          lang === 'es'
            ? { background: '#5b8dee18', color: '#5b8dee' }
            : { color: '#5a6a80' }
        }
      >
        ES
      </Link>
    </div>
  )
}
