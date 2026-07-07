'use client'

import Link from 'next/link'
import { type HttpStatusCode } from '@/lib/http-status-data'
import type { Lang } from '@/lib/i18n'
import { ArrowRight } from 'lucide-react'

interface StatusCardProps {
  status: HttpStatusCode
  color: string
  index?: number
  lang: Lang
}

export function StatusCard({ status, color, index = 0, lang }: StatusCardProps) {
  const isError =
    status.animationType === 'client-error' || status.animationType === 'server-error'
  const isSuccess = status.animationType === 'success'
  const isRedirect = status.animationType === 'redirect'

  const iconMap: Record<string, string> = {
    success: '✓',
    redirect: '→',
    info: 'i',
    'client-error': '✕',
    'server-error': '!!',
  }

  return (
    <Link
      href={`/${lang}/status/${status.code}`}
      className="group block animate-slide-up"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div
        className="h-full rounded-xl border bg-card p-5 transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5"
        style={{
          borderColor: '#1e2638',
          '--tw-shadow': `0 0 0 0 ${color}`,
        } as React.CSSProperties}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLDivElement).style.borderColor = `${color}50`
          ;(e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 24px -4px ${color}20`
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLDivElement).style.borderColor = '#1e2638'
          ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
        }}
      >
        {/* Top */}
        <div className="flex items-start justify-between mb-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
            style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
          >
            {iconMap[status.animationType]}
          </div>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full border"
            style={{ color, borderColor: `${color}30`, background: `${color}10` }}
          >
            {status.family}
          </span>
        </div>

        {/* Code + Name */}
        <div className="mb-2">
          <div
            className="text-3xl font-bold font-mono tracking-tight leading-none mb-1"
            style={{ color }}
          >
            {status.code}
          </div>
          <div className="text-sm font-semibold text-foreground">{status.name}</div>
        </div>

        {/* Tagline */}
        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
          {status.tagline}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-muted-foreground/60 uppercase tracking-wide">
            {status.useCase.split(',')[0].trim()}
          </span>
          <ArrowRight
            size={14}
            className="text-muted-foreground group-hover:translate-x-1 transition-transform"
            style={{ color: `${color}80` }}
          />
        </div>
      </div>
    </Link>
  )
}
