'use client'

import { Play } from 'lucide-react'
import { type HttpStatusCode } from '@/lib/http-status-data'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { alpha } from '@/lib/utils'

interface TimelineDemoProps {
  status: HttpStatusCode
  color: string
}

export function TimelineDemo({ status, color }: TimelineDemoProps) {
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const tl = t.detail.timeline

  const base = [
    {
      label: tl.clientPreparesLabel,
      detail: tl.clientPrepares(status.requestExample.method, status.requestExample.path),
      code: `${status.requestExample.method} ${status.requestExample.path}`,
      isKey: false,
    },
    {
      label: tl.sentOverNetwork,
      detail: tl.sentOverNetworkDetail,
      code: null,
      isKey: false,
    },
    {
      label: tl.serverReceives,
      detail: tl.serverReceivesDetail,
      code: null,
      isKey: false,
    },
  ]

  const middle =
    status.animationType === 'success'
      ? [
          {
            label: tl.handlerSuccess,
            detail: tl.handlerSuccessDetail,
            code: null,
            isKey: false,
          },
        ]
      : status.animationType === 'redirect'
        ? [
            {
              label: tl.redirectDecision,
              detail: tl.redirectDecisionDetail,
              code: `Location: ${(status.responseExample.headers as Record<string, string>)?.Location ?? '/new-url'}`,
              isKey: false,
            },
          ]
        : status.animationType === 'client-error'
          ? [
              {
                label: tl.requestFails,
                detail: tl.requestFailsDetail,
                code: null,
                isKey: false,
              },
            ]
          : [
              {
                label: tl.serverError,
                detail: tl.serverErrorDetail,
                code: null,
                isKey: false,
              },
            ]

  const end = [
    {
      label: tl.responseLabel(status.code, status.name),
      detail: tl.responseDetail,
      code: `HTTP/1.1 ${status.code} ${status.name}`,
      isKey: true,
    },
    {
      label: tl.clientHandles,
      detail:
        status.animationType === 'success'
          ? tl.clientHandlesSuccess
          : status.animationType === 'redirect'
            ? tl.clientHandlesRedirect
            : tl.clientHandlesError,
      code: null,
      isKey: false,
    },
  ]

  const steps = [...base, ...middle, ...end]

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
        <Play size={14} style={{ color }} />
        {t.detail.demo.requestTimeline}
      </h3>
      <div className="space-y-0">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex items-start gap-4 pb-4 motion-safe:animate-slide-up"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold z-10"
                style={{
                  background: step.isKey ? alpha(color, 13) : 'var(--muted)',
                  color: step.isKey ? color : 'var(--muted-foreground)',
                  border: `1px solid ${step.isKey ? alpha(color, 25) : 'var(--border)'}`,
                }}
              >
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div
                  className="w-px flex-1 min-h-4 mt-1"
                  style={{ background: 'var(--border)' }}
                />
              )}
            </div>
            <div className="pt-1 pb-2">
              <div
                className="text-xs font-semibold mb-0.5"
                style={{ color: step.isKey ? color : 'var(--foreground)' }}
              >
                {step.label}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {step.detail}
              </p>
              {step.code && (
                <code
                  className="text-[10px] font-mono px-2 py-0.5 rounded mt-1.5 inline-block"
                  style={{
                    background: alpha(color, 6),
                    color,
                    border: `1px solid ${alpha(color, 13)}`,
                  }}
                >
                  {step.code}
                </code>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
