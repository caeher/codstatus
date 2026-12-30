'use client'

import Link from 'next/link'
import { type HttpStatusCode } from '@/lib/http-status-data'
import { ANIMATION_TYPE_ICONS } from '@/lib/constants'
import { useLanguage } from '@/lib/language-context'
import { ArrowRight } from 'lucide-react'
import { useFavorites } from '@/lib/favorites-context'
import { useTranslation } from '@/lib/i18n'
import { FavoriteButton } from '@/components/favorite-button'
import { Highlight } from '@/components/highlight'
import { getMatchExcerpt } from '@/lib/search'
import { alpha } from '@/lib/utils'

interface StatusCardProps {
  status: HttpStatusCode
  color: string
  index?: number
  /** Active search text to highlight */
  query?: string
}

export function StatusCard({ status, color, index = 0, query = '' }: StatusCardProps) {
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const { isFavorite, toggleFavorite } = useFavorites()

  const isFav = isFavorite(status.code)
  // Cards omit the description, so show the part that made the card match
  const excerpt = getMatchExcerpt(status.description, query)

  return (
    <article
      className="group block motion-safe:animate-slide-up"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div
        className="h-full rounded-xl border bg-card p-5 transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5"
        style={{
          borderColor: 'var(--border)',
        }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLDivElement).style.borderColor = alpha(color, 31)
          ;(e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 24px -4px ${alpha(color, 13)}`
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'
          ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
        }}
      >
        <div className="flex items-start justify-between mb-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
            style={{ background: alpha(color, 8), color, border: `1px solid ${alpha(color, 19)}` }}
            aria-hidden="true"
          >
            {ANIMATION_TYPE_ICONS[status.animationType]}
          </div>

          <div className="flex items-center gap-2">
            <FavoriteButton
              isFavorite={isFav}
              onToggle={() => toggleFavorite(status.code)}
              addLabel={t.favorites.add}
              removeLabel={t.favorites.remove}
            />
            <span
              className="text-xs font-mono px-2 py-0.5 rounded-full border"
              style={{ color, borderColor: alpha(color, 19), background: alpha(color, 6) }}
            >
              {status.family}
            </span>
          </div>
        </div>

        <Link href={`/status/${status.code}`} className="block">
          <div className="mb-2">
            <div
              className="text-3xl font-bold font-mono tracking-tight leading-none mb-1"
              style={{ color }}
            >
              <Highlight text={String(status.code)} query={query} />
            </div>
            <div className="text-sm font-semibold text-foreground">
              <Highlight text={status.name} query={query} />
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
            <Highlight text={status.tagline} query={query} />
          </p>

          {excerpt && (
            <p className="text-xs text-muted-foreground leading-relaxed mb-4 pl-2 border-l-2 border-border">
              <Highlight text={excerpt} query={query} />
            </p>
          )}

          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-muted-foreground/60 uppercase tracking-wide">
              {status.useCase.split(',')[0].trim()}
            </span>
            <ArrowRight
              size={14}
              className="text-muted-foreground group-hover:translate-x-1 transition-transform"
              style={{ color: alpha(color, 50) }}
            />
          </div>
        </Link>
      </div>
    </article>
  )
}
