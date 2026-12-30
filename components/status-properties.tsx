'use client'

import { Database, Repeat } from 'lucide-react'
import { METHOD_COLORS } from '@/lib/constants'
import { isIdempotentStatus, type HttpStatusCode } from '@/lib/http-status-data'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { alpha, cn } from '@/lib/utils'

const BADGE = 'flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border'
const BADGE_ON = 'border-status-2xx/30 bg-status-2xx/10 text-status-2xx'
const BADGE_OFF = 'border-border text-muted-foreground'

export function StatusProperties({ status }: { status: HttpStatusCode }) {
  const { lang } = useLanguage()
  const p = useTranslation(lang).properties
  const idempotent = isIdempotentStatus(status)

  return (
    <div className="flex flex-wrap items-center gap-2 mt-4">
      <span
        className={cn(BADGE, status.cacheable ? BADGE_ON : BADGE_OFF)}
        title={status.cacheable ? p.cacheableHint : p.notCacheableHint}
      >
        <Database size={10} aria-hidden="true" />
        {status.cacheable ? p.cacheable : p.notCacheable}
      </span>
      <span
        className={cn(BADGE, idempotent ? BADGE_ON : BADGE_OFF)}
        title={idempotent ? p.idempotentHint : p.notIdempotentHint}
      >
        <Repeat size={10} aria-hidden="true" />
        {idempotent ? p.idempotent : p.notIdempotent}
      </span>
      <span className="text-[10px] font-mono text-muted-foreground ml-1">{p.methods}:</span>
      {status.methods.map((method) => {
        const color = METHOD_COLORS[method]
        return (
          <span
            key={method}
            className={BADGE}
            style={{ color, borderColor: alpha(color, 25), background: alpha(color, 6) }}
          >
            {method}
          </span>
        )
      })}
    </div>
  )
}
