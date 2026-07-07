'use client'

import { useState, useEffect, useRef } from 'react'
import { type HttpStatusCode } from '@/lib/http-status-data'
import { useLanguage } from '@/lib/language-context'

interface RequestFlowProps {
  status: HttpStatusCode
  color: string
}

type AnimationState = 'idle' | 'sending' | 'processing' | 'responding' | 'done'

export function RequestFlow({ status, color }: RequestFlowProps) {
  const { lang } = useLanguage()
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

  const statusColor = isError ? '#ef4444' : isRedirect ? '#f59e0b' : isInfo ? '#7c6af7' : '#22c55e'
  const methodColor: Record<string, string> = {
    GET: '#5b8dee',
    POST: '#22c55e',
    PUT: '#f59e0b',
    PATCH: '#a78bfa',
    DELETE: '#ef4444',
    BREW: '#f97316',
  }
  const mc = methodColor[status.requestExample.method] ?? '#a0aec0'

  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground tracking-wide uppercase">
          {lang === 'es' ? 'Flujo de Petición / Respuesta' : 'Request / Response Flow'}
        </h3>
        <button
          onClick={runAnimation}
          className="text-xs px-3 py-1 rounded-md border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-colors"
        >
          {lang === 'es' ? 'Reiniciar' : 'Replay'}
        </button>
      </div>

      {/* Diagram */}
      <div className="relative flex items-center gap-0 h-24">
        {/* Client box */}
        <div
          className="flex-shrink-0 w-24 h-16 rounded-lg border flex flex-col items-center justify-center gap-1 transition-all duration-300"
          style={{
            borderColor: animState === 'done' ? (isError ? '#ef444440' : '#22c55e40') : '#1e2638',
            background: animState === 'done' ? (isError ? '#ef44440a' : '#22c55e0a') : '#0f1218',
          }}
        >
          <div className="text-2xl select-none">💻</div>
          <span className="text-[10px] font-mono text-muted-foreground">{lang === 'es' ? 'CLIENTE' : 'CLIENT'}</span>
        </div>

        {/* Track */}
        <div className="flex-1 relative h-8 mx-1">
          {/* Track line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-3" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-border translate-y-2" />

          {/* Request packet */}
          {(animState === 'sending' || animState === 'processing' || animState === 'responding' || animState === 'done') && (
            <div
              className="absolute -translate-y-5 transition-none"
              style={{ left: `${Math.min(packetPos, 100)}%`, transform: `translateX(-50%) translateY(-12px)` }}
            >
              <div
                className="text-[10px] font-mono px-2 py-0.5 rounded-full border whitespace-nowrap flex items-center gap-1"
                style={{ borderColor: `${mc}50`, color: mc, background: `${mc}15` }}
              >
                <span style={{ color: mc }}>{status.requestExample.method}</span>
                <span className="text-muted-foreground truncate max-w-[80px]">{status.requestExample.path}</span>
              </div>
              {/* Arrow */}
              {animState === 'sending' && (
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-muted-foreground text-[10px]">›</div>
              )}
            </div>
          )}

          {/* Response packet */}
          {(animState === 'responding' || animState === 'done') && (
            <div
              className="absolute transition-none"
              style={{ right: `${Math.min(responsePos, 100)}%`, transform: `translateX(50%) translateY(4px)` }}
            >
              <div
                className="text-[10px] font-mono px-2 py-0.5 rounded-full border whitespace-nowrap"
                style={{ borderColor: `${statusColor}50`, color: statusColor, background: `${statusColor}15` }}
              >
                {status.code} {status.name}
              </div>
            </div>
          )}
        </div>

        {/* Server box */}
        <div
          className="flex-shrink-0 w-24 h-16 rounded-lg border flex flex-col items-center justify-center gap-1 transition-all duration-300"
          style={{
            borderColor: animState === 'processing' ? `${statusColor}60` : animState === 'done' ? (isError ? '#ef444440' : '#22c55e40') : '#1e2638',
            background: animState === 'processing' ? `${statusColor}08` : '#0f1218',
          }}
        >
          {animState === 'processing' ? (
            <>
              <div className="text-2xl animate-spin-slow select-none">⚙️</div>
              <span className="text-[10px] font-mono" style={{ color: statusColor }}>
                {dots || '.'}
              </span>
            </>
          ) : (
            <>
              <div className="text-2xl select-none">🖥️</div>
              <span className="text-[10px] font-mono text-muted-foreground">{lang === 'es' ? 'SERVIDOR' : 'SERVER'}</span>
            </>
          )}
        </div>
      </div>

      {/* Status display */}
      <div className="flex items-center gap-3 pt-1 border-t border-border">
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-mono font-semibold"
          style={{ background: `${statusColor}15`, color: statusColor, border: `1px solid ${statusColor}30` }}
        >
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ background: statusColor, boxShadow: animState === 'done' ? `0 0 6px ${statusColor}` : 'none' }}
          />
          {status.code}
        </div>
        <div className="text-sm text-muted-foreground">
          {animState === 'idle' && (lang === 'es' ? 'Esperando para enviar petición...' : 'Waiting to send request...')}
          {animState === 'sending' && (lang === 'es' ? 'Enviando petición al servidor...' : 'Sending request to server...')}
          {animState === 'processing' && (lang === 'es' ? `Servidor procesando${dots}` : `Server processing${dots}`)}
          {animState === 'responding' && (lang === 'es' ? 'Servidor enviando respuesta...' : 'Server sending response...')}
          {animState === 'done' && (
            <span style={{ color: statusColor }}>
              {isError
                ? `Error: ${status.name}`
                : isRedirect
                ? `${lang === 'es' ? 'Redirección' : 'Redirect'} → ${(status.responseExample.headers as Record<string, string>)?.Location ?? 'new location'}`
                : isInfo
                ? `${lang === 'es' ? 'Informativo' : 'Informational'}: ${status.name}`
                : `${lang === 'es' ? 'Éxito' : 'Success'}: ${status.name}`}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
