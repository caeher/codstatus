'use client'

import type { ReactNode } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { ALLOWED_HTTP_METHODS, type AllowedHttpMethod } from '@/lib/constants'
import { HTTP_STATUS_CODES, isIdempotentStatus, type HttpStatusCode } from '@/lib/http-status-data'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

export interface AdvancedFilterState {
  method: AllowedHttpMethod | 'any'
  cacheable: boolean
  idempotent: boolean
}

export const NO_ADVANCED_FILTERS: AdvancedFilterState = {
  method: 'any',
  cacheable: false,
  idempotent: false,
}

export function hasAdvancedFilters(filters: AdvancedFilterState): boolean {
  return filters.method !== 'any' || filters.cacheable || filters.idempotent
}

export function matchesAdvancedFilters(
  status: HttpStatusCode,
  { method, cacheable, idempotent }: AdvancedFilterState,
): boolean {
  return (
    (method === 'any' || status.methods.includes(method)) &&
    (!cacheable || status.cacheable) &&
    (!idempotent || isIdempotentStatus(status))
  )
}

/** Only offer methods that at least one status code lists */
const METHOD_OPTIONS = ALLOWED_HTTP_METHODS.filter((method) =>
  HTTP_STATUS_CODES.some((status) => status.methods.includes(method)),
)

function FilterToggle({
  active,
  onClick,
  title,
  children,
}: {
  active: boolean
  onClick: () => void
  title: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={title}
      className={cn(
        'px-3 py-1.5 rounded-lg border transition-colors cursor-pointer',
        active
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border text-muted-foreground hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}

interface AdvancedFiltersProps {
  value: AdvancedFilterState
  onChange: (value: AdvancedFilterState) => void
}

export function AdvancedFilters({ value, onChange }: AdvancedFiltersProps) {
  const { lang } = useLanguage()
  const t = useTranslation(lang)

  return (
    <div
      role="group"
      aria-label={t.filter.advanced}
      className="flex flex-wrap items-center gap-2 text-xs font-mono"
    >
      <SlidersHorizontal size={13} className="text-muted-foreground" aria-hidden="true" />
      <label className="flex items-center gap-2 text-muted-foreground">
        {t.filter.method}
        <select
          value={value.method}
          onChange={(e) =>
            onChange({ ...value, method: e.target.value as AdvancedFilterState['method'] })
          }
          className={cn(
            'bg-card border rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary/40',
            value.method === 'any' ? 'border-border text-foreground' : 'border-primary text-primary',
          )}
        >
          <option value="any">{t.filter.anyMethod}</option>
          {METHOD_OPTIONS.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </label>
      <FilterToggle
        active={value.cacheable}
        onClick={() => onChange({ ...value, cacheable: !value.cacheable })}
        title={t.properties.cacheableHint}
      >
        {t.properties.cacheable}
      </FilterToggle>
      <FilterToggle
        active={value.idempotent}
        onClick={() => onChange({ ...value, idempotent: !value.idempotent })}
        title={t.properties.idempotentHint}
      >
        {t.properties.idempotent}
      </FilterToggle>
      {hasAdvancedFilters(value) && (
        <button
          type="button"
          onClick={() => onChange(NO_ADVANCED_FILTERS)}
          className="px-2 py-1.5 text-muted-foreground hover:text-foreground underline underline-offset-2 cursor-pointer"
        >
          {t.filter.clear}
        </button>
      )}
    </div>
  )
}
