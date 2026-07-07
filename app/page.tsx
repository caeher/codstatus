'use client'

import { useEffect } from 'react'
import { SUPPORTED_LANGS, type Lang } from '@/lib/i18n'

export default function RootPage() {
  useEffect(() => {
    const saved = localStorage.getItem('preferred-lang')
    const lang: Lang =
      saved && SUPPORTED_LANGS.includes(saved as Lang) ? (saved as Lang) : 'en'
    // Replace history entry so the user can't back-navigate to this blank redirect
    window.location.replace(`/${lang}`)
  }, [])

  // Render nothing — redirect happens immediately on mount
  return null
}
