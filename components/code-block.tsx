'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { METHOD_COLORS } from '@/lib/constants'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { TerminalWindow } from '@/components/terminal-window'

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
    .replace(/"([^"\\]*(\\.[^"\\]*)*)"/g, '<span class="text-[#22c55e]">"$1"</span>')
    .replace(/\b(\d+)\b/g, '<span class="text-[#f59e0b]">$1</span>')
    .replace(/\b(true|false|null)\b/g, '<span class="text-[#7c6af7]">$1</span>')
    .replace(
      /\b(GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS|TRACE|CONNECT|PROPFIND|PROPPATCH|COPY|BREW)\b/g,
      '<span class="text-[#5b8dee] font-semibold">$1</span>',
    )
    .replace(/(<span[^>]*>[^<]+<\/span>)|("([^"]+)")\s*:/g, (match, sp, _full, key) => {
      if (sp) return sp
      return `<span class="text-[#a78bfa]">"${key}"</span>:`
    })
}

export function CodeBlock({ title, language = 'json', code, color }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const { lang } = useLanguage()
  const t = useTranslation(lang)

  async function copy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <TerminalWindow
      title={title}
      badge={language.toUpperCase()}
      badgeColor={color}
      headerBg={color ? `${color}08` : '#0f1218'}
      actions={
        <button
          onClick={copy}
          className="p-1 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          aria-label={t.codeBlock.copyCode}
        >
          {copied ? <Check size={13} className="text-[#22c55e]" /> : <Copy size={13} />}
        </button>
      }
    >
      <div className="overflow-x-auto bg-[#090b10]">
        <pre className="code-block p-4 text-[#e8ecf4] text-xs leading-relaxed">
          <code dangerouslySetInnerHTML={{ __html: syntaxHighlight(code) }} />
        </pre>
      </div>
    </TerminalWindow>
  )
}

interface HttpExampleProps {
  method: string
  path: string
  headers?: Record<string, string>
  body?: string
  color?: string
  label?: string
}

export function HttpExample({ method, path, headers, body, label }: HttpExampleProps) {
  const mc = METHOD_COLORS[method] ?? '#a0aec0'
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const labelText = label ?? t.codeBlock.request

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

  return (
    <TerminalWindow
      title={labelText}
      badge={method}
      badgeColor={mc}
    >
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
    </TerminalWindow>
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
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const responseColor = color ?? '#5b8dee'

  const lines: string[] = []
  if (headers) {
    for (const [k, v] of Object.entries(headers)) {
      if (k !== 'HTTP/1.1') lines.push(`${k}: ${v}`)
    }
  }

  return (
    <TerminalWindow
      title={t.codeBlock.response}
      badge={`${statusCode} ${statusName}`}
      badgeColor={responseColor}
      borderColor={`${responseColor}30`}
      headerBg={`${responseColor}08`}
    >
      <div className="overflow-x-auto bg-[#090b10]">
        <pre className="code-block p-4 text-xs leading-relaxed">
          <div>
            <span className="text-muted-foreground">HTTP/1.1 </span>
            <span className="font-semibold" style={{ color: responseColor }}>
              {statusCode} {statusName}
            </span>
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
    </TerminalWindow>
  )
}
