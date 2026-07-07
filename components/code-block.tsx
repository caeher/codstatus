'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

interface CodeBlockProps {
  title?: string
  language?: string
  code: string
  color?: string
}

function syntaxHighlight(code: string): string {
  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // Strings
    .replace(/"([^"\\]*(\\.[^"\\]*)*)"/g, '<span class="text-[#22c55e]">"$1"</span>')
    // Numbers
    .replace(/\b(\d+)\b/g, '<span class="text-[#f59e0b]">$1</span>')
    // Booleans + null
    .replace(/\b(true|false|null)\b/g, '<span class="text-[#7c6af7]">$1</span>')
    // HTTP methods
    .replace(/\b(GET|POST|PUT|DELETE|PATCH|BREW)\b/g, '<span class="text-[#5b8dee] font-semibold">$1</span>')
    // Keys
    .replace(/(<span[^>]*>[^<]+<\/span>)|("([^"]+)")\s*:/g, (match, sp, full, key) => {
      if (sp) return sp
      return `<span class="text-[#a78bfa]">"${key}"</span>:`
    })
}

export function CodeBlock({ title, language = 'json', code, color }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2 border-b border-border"
        style={{ background: color ? `${color}08` : '#0f1218' }}
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
            <div className="w-3 h-3 rounded-full bg-[#22c55e]/60" />
          </div>
          {title && (
            <span className="text-xs text-muted-foreground font-mono ml-2">{title}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {language && (
            <span
              className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
              style={
                color
                  ? { color, borderColor: `${color}40`, background: `${color}10` }
                  : { color: '#5a6a80', borderColor: '#1e2638' }
              }
            >
              {language.toUpperCase()}
            </span>
          )}
          <button
            onClick={copy}
            className="p-1 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Copy code"
          >
            {copied ? <Check size={13} className="text-[#22c55e]" /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      {/* Code */}
      <div className="overflow-x-auto bg-[#090b10]">
        <pre className="code-block p-4 text-[#e8ecf4] text-xs leading-relaxed">
          <code
            dangerouslySetInnerHTML={{
              __html: syntaxHighlight(code),
            }}
          />
        </pre>
      </div>
    </div>
  )
}

// HTTP request / response display
interface HttpExampleProps {
  method: string
  path: string
  headers?: Record<string, string>
  body?: string
  color?: string
  label?: string
}

export function HttpExample({ method, path, headers, body, color, label }: HttpExampleProps) {
  const methodColors: Record<string, string> = {
    GET: '#5b8dee',
    POST: '#22c55e',
    PUT: '#f59e0b',
    PATCH: '#a78bfa',
    DELETE: '#ef4444',
    BREW: '#f97316',
  }
  const mc = methodColors[method] ?? '#a0aec0'

  const lines: string[] = [`${method} ${path} HTTP/1.1`]
  if (headers) {
    for (const [k, v] of Object.entries(headers)) {
      lines.push(`${k}: ${v}`)
    }
  }
  if (body) {
    lines.push('')
    lines.push(body)
  }

  const { lang } = useLanguage()
  const labelText = label ?? (lang === 'es' ? 'PETICIÓN' : 'REQUEST')

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-[#0f1218]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
            <div className="w-3 h-3 rounded-full bg-[#22c55e]/60" />
          </div>
          <span className="text-xs text-muted-foreground font-mono ml-2">{labelText}</span>
        </div>
        <span
          className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full"
          style={{ color: mc, background: `${mc}18`, border: `1px solid ${mc}30` }}
        >
          {method}
        </span>
      </div>
      <div className="overflow-x-auto bg-[#090b10]">
        <pre className="code-block p-4 text-xs leading-relaxed">
          {lines.map((line, i) => {
            if (i === 0) {
              return (
                <div key={i}>
                  <span style={{ color: mc }} className="font-semibold">{method}</span>
                  <span className="text-[#a0aec0]"> {path}</span>
                  <span className="text-muted-foreground"> HTTP/1.1</span>
                </div>
              )
            }
            if (line === '') return <div key={i} className="h-3" />
            const colonIdx = line.indexOf(': ')
            if (colonIdx > -1) {
              const key = line.slice(0, colonIdx)
              const val = line.slice(colonIdx + 2)
              return (
                <div key={i}>
                  <span className="text-[#a78bfa]">{key}</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-[#22c55e]">{val}</span>
                </div>
              )
            }
            // Body lines
            return (
              <div
                key={i}
                className="text-[#e8ecf4]"
                dangerouslySetInnerHTML={{ __html: syntaxHighlight(line) }}
              />
            )
          })}
        </pre>
      </div>
    </div>
  )
}

export function HttpResponse({
  statusCode,
  statusName,
  headers,
  body,
  color,
}: {
  statusCode: number
  statusName: string
  headers?: Record<string, string>
  body?: string
  color?: string
}) {
  const lines: string[] = []
  if (headers) {
    for (const [k, v] of Object.entries(headers)) {
      if (k !== 'HTTP/1.1') lines.push(`${k}: ${v}`)
    }
  }

  const { lang } = useLanguage()
  const labelText = lang === 'es' ? 'RESPUESTA' : 'RESPONSE'

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: `${color}30` }}>
      <div
        className="flex items-center justify-between px-4 py-2 border-b"
        style={{ borderColor: `${color}20`, background: `${color}08` }}
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
            <div className="w-3 h-3 rounded-full bg-[#22c55e]/60" />
          </div>
          <span className="text-xs text-muted-foreground font-mono ml-2">{labelText}</span>
        </div>
        <span
          className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full"
          style={{ color, background: `${color}18`, border: `1px solid ${color}30` }}
        >
          {statusCode} {statusName}
        </span>
      </div>
      <div className="overflow-x-auto bg-[#090b10]">
        <pre className="code-block p-4 text-xs leading-relaxed">
          <div>
            <span className="text-muted-foreground">HTTP/1.1 </span>
            <span className="font-semibold" style={{ color }}>{statusCode} {statusName}</span>
          </div>
          {lines.map((line, i) => {
            const colonIdx = line.indexOf(': ')
            if (colonIdx > -1) {
              const key = line.slice(0, colonIdx)
              const val = line.slice(colonIdx + 2)
              return (
                <div key={i}>
                  <span className="text-[#a78bfa]">{key}</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-[#22c55e]">{val}</span>
                </div>
              )
            }
            return <div key={i} className="text-muted-foreground">{line}</div>
          })}
          {body && (
            <>
              <div className="h-3" />
              <div
                className="text-[#e8ecf4]"
                dangerouslySetInnerHTML={{ __html: syntaxHighlight(body) }}
              />
            </>
          )}
        </pre>
      </div>
    </div>
  )
}
