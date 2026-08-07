'use client'

import Link from 'next/link'
import { Code2 } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

export default function NotFound() {
  const { lang } = useLanguage()
  const t = useTranslation(lang)

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
        <Code2 size={28} className="text-primary" />
      </div>
      <p className="text-6xl font-bold font-mono text-primary mb-2">404</p>
      <h1 className="text-xl font-semibold text-foreground mb-2">
        {t.notFound.title}
      </h1>
      <p className="text-sm text-muted-foreground max-w-md mb-8">
        {t.notFound.description}
      </p>
      <Link
        href="/"
        className="px-4 py-2 rounded-lg border border-primary/30 bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
      >
        {t.notFound.backHome}
      </Link>
    </div>
  )
}
