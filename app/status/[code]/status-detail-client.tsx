'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useMemo, useId } from 'react'
import {
  type HttpStatusCode,
  type StatusFamily_,
  getFamilyColor,
  getLocalizedStatus,
  getLocalizedFamily,
} from '@/lib/http-status-data'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { LanguageSwitcher } from '@/components/language-switcher'
import { StatusProperties } from '@/components/status-properties'
import { ThemeToggle } from '@/components/theme-toggle'
import { RequestFlow } from '@/components/request-flow'
import { HttpExample, HttpResponse } from '@/components/code-block'
import { FetchCodeExample } from '@/components/fetch-code-example'
import { CurlExample } from '@/components/curl-example'
import { TimelineDemo } from '@/components/timeline-demo'
import { RelatedCodes } from '@/components/related-codes'
import { FavoriteButton } from '@/components/favorite-button'
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Code2,
  Lightbulb,
  Play,
  Shield,
  Wifi,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react'
import { useFavorites } from '@/lib/favorites-context'
import { alpha } from '@/lib/utils'

interface StatusDetailClientProps {
  status: HttpStatusCode
  color: string
  familyMeta: StatusFamily_
  prev: HttpStatusCode | null
  next: HttpStatusCode | null
  allCodes: HttpStatusCode[]
}

type Tab = 'overview' | 'request' | 'tips' | 'demo'

const TYPE_ICONS: Record<string, React.ReactNode> = {
  success: <CheckCircle2 size={14} />,
  redirect: <ArrowRight size={14} />,
  info: <Wifi size={14} />,
  'client-error': <AlertTriangle size={14} />,
  'server-error': <Shield size={14} />,
}

export function StatusDetailClient({
  status: initialStatus,
  color,
  familyMeta: initialFamilyMeta,
  prev: initialPrev,
  next: initialNext,
  allCodes: initialAllCodes,
}: StatusDetailClientProps) {
  const router = useRouter()
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const tabsId = useId()

  const { isFavorite, toggleFavorite } = useFavorites()

  const status = useMemo(() => getLocalizedStatus(initialStatus, lang), [initialStatus, lang])
  const familyMeta = useMemo(() => getLocalizedFamily(initialFamilyMeta, lang), [initialFamilyMeta, lang])
  const prev = useMemo(() => initialPrev ? getLocalizedStatus(initialPrev, lang) : null, [initialPrev, lang])
  const next = useMemo(() => initialNext ? getLocalizedStatus(initialNext, lang) : null, [initialNext, lang])
  const allCodes = useMemo(() => initialAllCodes.map((c) => getLocalizedStatus(c, lang)), [initialAllCodes, lang])

  const isFav = isFavorite(status.code)

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: t.detail.tabs.overview, icon: <Lightbulb size={13} /> },
    { id: 'request', label: t.detail.tabs.request, icon: <Code2 size={13} /> },
    { id: 'tips', label: t.detail.tabs.tips, icon: <CheckCircle2 size={13} /> },
    { id: 'demo', label: t.detail.tabs.demo, icon: <Play size={13} /> },
  ]

  const families = ['1xx', '2xx', '3xx', '4xx', '5xx'] as const

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ChevronLeft size={15} />
              <span className="hidden sm:inline">{t.detail.allCodes}</span>
            </Link>
            <div className="hidden sm:block w-px h-4 bg-border" />
            <span className="hidden sm:inline text-xs text-muted-foreground font-mono">{status.family}</span>
            <div className="w-px h-4 bg-border" />
            <span className="text-sm font-semibold font-mono" style={{ color }}>
              {status.code}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {prev && (
              <button
                onClick={() => router.push(`/status/${prev.code}`)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors font-mono"
              >
                <ArrowLeft size={11} />
                {prev.code}
              </button>
            )}
            {next && (
              <button
                onClick={() => router.push(`/status/${next.code}`)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors font-mono"
              >
                {next.code}
                <ArrowRight size={11} />
              </button>
            )}
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <div className="sticky top-24 space-y-4">
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest px-1">
              {t.detail.allCodes}
            </p>
            {families.map((fam) => {
              const famColor = getFamilyColor(fam)
              const codes = allCodes.filter((c) => c.family === fam)
              return (
                <div key={fam}>
                  <div
                    className="text-[10px] font-mono uppercase tracking-wider mb-1 px-1"
                    style={{ color: famColor }}
                  >
                    {fam}
                  </div>
                  <div className="space-y-0.5">
                    {codes.map((c) => (
                      <Link
                        key={c.code}
                        href={`/status/${c.code}`}
                        className="flex items-center gap-2 px-2 py-1 rounded-md text-xs transition-all"
                        style={
                          c.code === status.code
                            ? { background: alpha(famColor, 8), color: famColor, fontWeight: 600 }
                            : { color: 'var(--muted-foreground)' }
                        }
                      >
                        <span className="font-mono">{c.code}</span>
                        <span className="truncate text-[11px]">{c.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </aside>

        <main className="flex-1 min-w-0 space-y-6">
          <div
            className="rounded-2xl border p-6 relative overflow-hidden"
            style={{ borderColor: alpha(color, 19), background: alpha(color, 2) }}
          >
            <div
              className="absolute -right-4 -top-4 text-[120px] font-bold font-mono select-none pointer-events-none opacity-[0.04]"
              style={{ color }}
            >
              {status.code}
            </div>

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold uppercase tracking-wider"
                  style={{ color, borderColor: alpha(color, 25), background: alpha(color, 7) }}
                >
                  {familyMeta.id} {familyMeta.label}
                </span>
                <span
                  className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border"
                  style={{ color: 'var(--secondary-foreground)', borderColor: 'var(--border)' }}
                >
                  {TYPE_ICONS[status.animationType]}
                  {t.detail.typeLabels[status.animationType as keyof typeof t.detail.typeLabels]}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl sm:text-6xl font-bold font-mono leading-none" style={{ color }}>
                    {status.code}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-foreground">
                    {status.name}
                  </span>
                </div>

                <FavoriteButton
                  isFavorite={isFav}
                  onToggle={() => toggleFavorite(status.code)}
                  addLabel={t.favorites.add}
                  removeLabel={t.favorites.remove}
                  size="md"
                  showLabel
                />
              </div>

              <p className="text-base text-muted-foreground italic mb-4">
                &ldquo;{status.tagline}&rdquo;
              </p>

              <div
                className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg border"
                style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}
              >
                <Code2 size={11} />
                {t.detail.useCase} {status.useCase}
              </div>

              <StatusProperties status={status} />
            </div>
          </div>

          <div
            role="tablist"
            aria-label={t.detail.tabs.overview}
            className="flex gap-1 border-b border-border"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                id={`${tabsId}-tab-${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`${tabsId}-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-all relative -mb-px"
                style={
                  activeTab === tab.id
                    ? { color, borderBottom: `2px solid ${color}` }
                    : { color: 'var(--muted-foreground)' }
                }
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="motion-safe:animate-slide-up">
            {activeTab === 'overview' && (
              <div
                id={`${tabsId}-panel-overview`}
                role="tabpanel"
                aria-labelledby={`${tabsId}-tab-overview`}
                className="space-y-6"
              >
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Lightbulb size={14} style={{ color }} />
                    {t.detail.overview.whatIs(status.code, status.name)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{status.description}</p>
                </div>

                <div
                  className="rounded-xl border p-5"
                  style={{ borderColor: alpha(color, 15), background: alpha(color, 2) }}
                >
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
                      style={{ background: alpha(color, 13), color }}
                    >
                      ▶
                    </span>
                    {t.detail.overview.scenario}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{status.scenario}</p>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    {t.detail.overview.quickLook}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <HttpExample
                      method={status.requestExample.method}
                      path={status.requestExample.path}
                      headers={status.requestExample.headers}
                      body={status.requestExample.body}
                    />
                    <HttpResponse
                      statusCode={status.code}
                      statusName={status.name}
                      headers={status.responseExample.headers}
                      body={status.responseExample.body}
                      color={color}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'request' && (
              <div
                id={`${tabsId}-panel-request`}
                role="tabpanel"
                aria-labelledby={`${tabsId}-tab-request`}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    {t.detail.request.httpRequest}
                  </h3>
                  <HttpExample
                    method={status.requestExample.method}
                    path={status.requestExample.path}
                    headers={status.requestExample.headers}
                    body={status.requestExample.body}
                    label={`${status.requestExample.method} ${status.requestExample.path}`}
                  />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    {t.detail.request.httpResponse(status.code, status.name)}
                  </h3>
                  <HttpResponse
                    statusCode={status.code}
                    statusName={status.name}
                    headers={status.responseExample.headers}
                    body={status.responseExample.body}
                    color={color}
                  />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    {t.detail.request.handleJS}
                  </h3>
                  <FetchCodeExample status={status} color={color} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    {t.detail.request.curl}
                  </h3>
                  <CurlExample status={status} color={color} />
                </div>
              </div>
            )}

            {activeTab === 'tips' && (
              <div
                id={`${tabsId}-panel-tips`}
                role="tabpanel"
                aria-labelledby={`${tabsId}-tab-tips`}
                className="space-y-5"
              >
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <CheckCircle2 size={14} style={{ color }} />
                    {t.detail.tips.bestPractices}
                  </h3>
                  <ul className="space-y-3">
                    {status.tips.map((tip, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed motion-safe:animate-slide-up"
                        style={{ animationDelay: `${i * 80}ms` }}
                      >
                        <span
                          className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5"
                          style={{ background: alpha(color, 8), color }}
                        >
                          {i + 1}
                        </span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-xl border p-5"
                  style={{ borderColor: alpha(color, 15), background: alpha(color, 2) }}
                >
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Lightbulb size={14} style={{ color }} />
                    {t.detail.tips.commonUseCases}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {status.useCase.split(',').map((uc, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1.5 rounded-lg border font-mono"
                        style={{ color, borderColor: alpha(color, 19), background: alpha(color, 6) }}
                      >
                        {uc.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <RelatedCodes status={status} />
              </div>
            )}

            {activeTab === 'demo' && (
              <div
                id={`${tabsId}-panel-demo`}
                role="tabpanel"
                aria-labelledby={`${tabsId}-tab-demo`}
                className="space-y-6"
              >
                <RequestFlow status={status} color={color} />
                <TimelineDemo status={status} color={color} />
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4 border-t border-border">
            {prev ? (
              <Link
                href={`/status/${prev.code}`}
                className="flex-1 flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/30 transition-colors group"
              >
                <ArrowLeft size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                <div>
                  <div className="text-[10px] text-muted-foreground mb-0.5">{t.detail.previous}</div>
                  <div className="text-sm font-mono font-semibold" style={{ color: getFamilyColor(prev.family) }}>
                    {prev.code}
                  </div>
                  <div className="text-xs text-muted-foreground">{prev.name}</div>
                </div>
              </Link>
            ) : <div className="flex-1" />}

            {next ? (
              <Link
                href={`/status/${next.code}`}
                className="flex-1 flex items-center justify-end gap-3 p-4 rounded-xl border border-border hover:border-primary/30 transition-colors group text-right"
              >
                <div>
                  <div className="text-[10px] text-muted-foreground mb-0.5">{t.detail.next}</div>
                  <div className="text-sm font-mono font-semibold" style={{ color: getFamilyColor(next.family) }}>
                    {next.code}
                  </div>
                  <div className="text-xs text-muted-foreground">{next.name}</div>
                </div>
                <ArrowRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ) : <div className="flex-1" />}
          </div>
        </main>
      </div>
    </div>
  )
}
