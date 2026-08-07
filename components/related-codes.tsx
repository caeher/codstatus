'use client'

import Link from 'next/link'
import {
  HTTP_STATUS_CODES,
  getFamilyColor,
  getLocalizedStatus,
  type HttpStatusCode,
} from '@/lib/http-status-data'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

interface RelatedCodesProps {
  status: HttpStatusCode
}

const RELATED_MAP: Record<number, number[]> = {
  200: [201, 204, 206],
  201: [200, 204, 422],
  204: [200, 201],
  206: [200, 416],
  301: [302, 307, 308],
  302: [301, 307],
  304: [200, 206],
  307: [301, 302],
  400: [422, 401, 403],
  401: [403, 400],
  403: [401, 404],
  404: [400, 410],
  405: [400, 501],
  422: [400, 409],
  429: [503, 503],
  500: [502, 503, 504],
  502: [500, 503, 504],
  503: [500, 502, 429],
  504: [500, 502, 503],
  418: [400, 501],
}

export function RelatedCodes({ status }: RelatedCodesProps) {
  const { lang } = useLanguage()
  const t = useTranslation(lang)

  const relatedCodes = (RELATED_MAP[status.code] ?? [])
    .map((code) => HTTP_STATUS_CODES.find((s) => s.code === code))
    .filter(Boolean)
    .map((s) => getLocalizedStatus(s!, lang))

  if (relatedCodes.length === 0) return null

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">
        {t.detail.tips.relatedCodes}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {relatedCodes.map((r) => {
          const c = getFamilyColor(r.family)
          return (
            <Link
              key={r.code}
              href={`/status/${r.code}`}
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/30 transition-colors group"
            >
              <span className="text-lg font-bold font-mono" style={{ color: c }}>
                {r.code}
              </span>
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                {r.name}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
