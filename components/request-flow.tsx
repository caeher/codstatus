'use client'

import { useState, useEffect, useRef } from 'react'
import { type HttpStatusCode } from '@/lib/http-status-data'
import { METHOD_COLORS } from '@/lib/constants'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { alpha } from '@/lib/utils'

interface RequestFlowProps {
  status: HttpStatusCode
  color: string
}

type AnimationState = 'idle' | 'sending' | 'processing' | 'responding' | 'done'

export function RequestFlow({ status, color }: RequestFlowProps) {
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const rf = t.requestFlow
  const [animState, setAnimState] = useState<AnimationState>('idle')
  const [packetPos, setPacketPos] = useState(0)
  const [responsePos, setResponsePos] = useState(0)
  const [dots, setDots] = useState('')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const isError = status.animationType === 'client-error' || status.animationType === 'server-error'
  const isRedirect = status.animationType === 'redirect'
  const isInfo = status.animationType === 'info'

  function clearTimer() {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  function runAnimation() {
    clearTimer()
    setAnimState('idle')
    setPacketPos(0)
    setResponsePos(0)

    timerRef.current = setTimeout(() => {
      setAnimState('sending')
      let pos = 0
      const sendInterval = setInterval(() => {
        pos += 4
        setPacketPos(pos)
        if (pos >= 100) {
          clearInterval(sendInterval)
          setAnimState('processing')
          timerRef.current = setTimeout(() => {
            setAnimState('responding')
            let rpos = 0
            const responseInterval = setInterval(() => {
              rpos += 4
              setResponsePos(rpos)
              if (rpos >= 100) {
                clearInterval(responseInterval)
                setAnimState('done')
              }
            }, 20)
          }, isError ? 800 : isInfo ? 400 : 600)
        }
      }, 20)
    }, 300)
  }

  useEffect(() => {
    runAnimation()
    return () => clearTimer()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.code])

  useEffect(() => {
    if (animState !== 'processing') return
    const id = setInterval(() => setDots((d) => (d.length >= 3 ? '' : d + '.')), 400)
    return () => clearInterval(id)
  }, [animState])

  const statusColor = isError ? 'var(--status-5xx)' : isRedirect ? 'var(--status-3xx)' : isInfo ? 'var(--status-1xx)' : 'var(--status-2xx)'
  const mc = METHOD_COLORS[status.requestExample.method] ?? 'var(--secondary-foreground)'

  const doneMessage = isError
    ? rf.error(status.name)
    : isRedirect
      ? rf.redirect(
          (status.responseExample.headers as Record<string, string>)?.Location ?? 'new location',
        )
      : isInfo
        ? rf.informational(status.name)
        : rf.success(status.name)

  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground tracking-wide uppercase">
          {rf.title}
        </h3>
        <button
          onClick={runAnimation}
          className="text-xs px-3 py-1 rounded-md border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-colors"
        >
          {rf.replay}
        </button>
      </div>

      <div className="relative flex items-center gap-0 h-24">
        <div
          className="flex-shrink-0 w-24 h-16 rounded-lg border flex flex-col items-center justify-center gap-1 transition-all duration-300"
          style={{
            borderColor: animState === 'done' ? (isError ? alpha('var(--status-5xx)', 25) : alpha('var(--status-2xx)', 25)) : 'var(--border)',
            background: animState === 'done' ? (isError ? alpha('var(--status-5xx)', 4) : alpha('var(--status-2xx)', 4)) : 'var(--card)',
          }}
        >
          <div className="text-2xl select-none" aria-hidden="true">💻</div>
          <span className="text-[10px] font-mono text-muted-foreground">{rf.client}</span>
        </div>

        <div className="flex-1 relative h-8 mx-1">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-3" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-border translate-y-2" />

          {(animState === 'sending' || animState === 'processing' || animState === 'responding' || animState === 'done') && (
            <div
              className="absolute -translate-y-5 transition-none"
              style={{ left: `${Math.min(packetPos, 100)}%`, transform: `translateX(-50%) translateY(-12px)` }}
            >
              <div
                className="text-[10px] font-mono px-2 py-0.5 rounded-full border whitespace-nowrap flex items-center gap-1"
                style={{ borderColor: alpha(mc, 31), color: mc, background: alpha(mc, 8) }}
              >
                <span style={{ color: mc }}>{status.requestExample.method}</span>
                <span className="text-muted-foreground truncate max-w-[80px]">{status.requestExample.path}</span>
              </div>
              {animState === 'sending' && (
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-muted-foreground text-[10px]">›</div>
              )}
            </div>
          )}

          {(animState === 'responding' || animState === 'done') && (
            <div
              className="absolute transition-none"
              style={{ right: `${Math.min(responsePos, 100)}%`, transform: `translateX(50%) translateY(4px)` }}
            >
              <div
                className="text-[10px] font-mono px-2 py-0.5 rounded-full border whitespace-nowrap"
                style={{ borderColor: alpha(statusColor, 31), color: statusColor, background: alpha(statusColor, 8) }}
              >
                {status.code} {status.name}
              </div>
            </div>
          )}
        </div>

        <div
          className="flex-shrink-0 w-24 h-16 rounded-lg border flex flex-col items-center justify-center gap-1 transition-all duration-300"
          style={{
            borderColor: animState === 'processing' ? alpha(statusColor, 38) : animState === 'done' ? (isError ? alpha('var(--status-5xx)', 25) : alpha('var(--status-2xx)', 25)) : 'var(--border)',
            background: animState === 'processing' ? alpha(statusColor, 3) : 'var(--card)',
          }}
        >
          {animState === 'processing' ? (
            <>
              <div className="text-2xl motion-safe:animate-spin-slow select-none" aria-hidden="true">⚙️</div>
              <span className="text-[10px] font-mono" style={{ color: statusColor }}>
                {dots || '.'}
              </span>
            </>
          ) : (
            <>
              <div className="text-2xl select-none" aria-hidden="true">🖥️</div>
              <span className="text-[10px] font-mono text-muted-foreground">{rf.server}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-1 border-t border-border">
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-mono font-semibold"
          style={{ background: alpha(statusColor, 8), color: statusColor, border: `1px solid ${alpha(statusColor, 19)}` }}
        >
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ background: statusColor, boxShadow: animState === 'done' ? `0 0 6px ${statusColor}` : 'none' }}
          />
          {status.code}
        </div>
        <div className="text-sm text-muted-foreground">
          {animState === 'idle' && rf.waiting}
          {animState === 'sending' && rf.sending}
          {animState === 'processing' && `${rf.processing}${dots}`}
          {animState === 'responding' && rf.responding}
          {animState === 'done' && <span style={{ color: statusColor }}>{doneMessage}</span>}
        </div>
      </div>
    </div>
  )
}
