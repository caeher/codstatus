'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  type HttpStatusCode,
  type StatusFamily_,
  getFamilyColor,
  HTTP_STATUS_CODES,
} from '@/lib/http-status-data'
import { RequestFlow } from '@/components/request-flow'
import { HttpExample, HttpResponse } from '@/components/code-block'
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

const TYPE_LABELS: Record<string, string> = {
  success: 'Success',
  redirect: 'Redirection',
  info: 'Informational',
  'client-error': 'Client Error',
  'server-error': 'Server Error',
}

export function StatusDetailClient({
  status,
  color,
  familyMeta,
  prev,
  next,
  allCodes,
}: StatusDetailClientProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Lightbulb size={13} /> },
    { id: 'request', label: 'HTTP Examples', icon: <Code2 size={13} /> },
    { id: 'tips', label: 'Tips & Use Cases', icon: <CheckCircle2 size={13} /> },
    { id: 'demo', label: 'Live Demo', icon: <Play size={13} /> },
  ]

  // Group all codes by family for the sidebar
  const families = ['1xx', '2xx', '3xx', '4xx', '5xx'] as const

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <ChevronLeft size={15} />
              <span className="hidden sm:inline">All Codes</span>
            </Link>
            <div className="w-px h-4 bg-border" />
            <span className="text-xs text-muted-foreground font-mono">{status.family}</span>
            <div className="w-px h-4 bg-border" />
            <span
              className="text-sm font-semibold font-mono"
              style={{ color }}
            >
              {status.code}
            </span>
          </div>

          <div className="flex items-center gap-2">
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
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">
        {/* Sidebar — code navigator */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <div className="sticky top-24 space-y-4">
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest px-1">
              All Codes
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
                            ? { background: `${famColor}15`, color: famColor, fontWeight: 600 }
                            : { color: '#5a6a80' }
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

        {/* Main content */}
        <main className="flex-1 min-w-0 space-y-6">
          {/* Header card */}
          <div
            className="rounded-2xl border p-6 relative overflow-hidden"
            style={{ borderColor: `${color}30`, background: `${color}06` }}
          >
            {/* Background code number */}
            <div
              className="absolute -right-4 -top-4 text-[120px] font-bold font-mono select-none pointer-events-none opacity-[0.04]"
              style={{ color }}
            >
              {status.code}
            </div>

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {/* Family badge */}
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold uppercase tracking-wider"
                  style={{ color, borderColor: `${color}40`, background: `${color}12` }}
                >
                  {familyMeta.id} {familyMeta.label}
                </span>
                {/* Type badge */}
                <span
                  className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border"
                  style={{ color: '#a0aec0', borderColor: '#1e2638' }}
                >
                  {TYPE_ICONS[status.animationType]}
                  {TYPE_LABELS[status.animationType]}
                </span>
              </div>

              <div className="flex items-baseline gap-4 mb-2">
                <span
                  className="text-5xl sm:text-6xl font-bold font-mono leading-none"
                  style={{ color }}
                >
                  {status.code}
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-foreground">
                  {status.name}
                </span>
              </div>

              <p className="text-base text-muted-foreground italic mb-4">
                &ldquo;{status.tagline}&rdquo;
              </p>

              <div
                className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg border"
                style={{ borderColor: '#1e2638', color: '#5a6a80' }}
              >
                <Code2 size={11} />
                Use case: {status.useCase}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-all relative -mb-px"
                style={
                  activeTab === tab.id
                    ? { color, borderBottom: `2px solid ${color}` }
                    : { color: '#5a6a80' }
                }
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="animate-slide-up">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Description */}
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Lightbulb size={14} style={{ color }} />
                    What is {status.code} {status.name}?
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {status.description}
                  </p>
                </div>

                {/* Scenario */}
                <div
                  className="rounded-xl border p-5"
                  style={{ borderColor: `${color}25`, background: `${color}05` }}
                >
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
                      style={{ background: `${color}20`, color }}
                    >
                      ▶
                    </span>
                    Real-world Scenario
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {status.scenario}
                  </p>
                </div>

                {/* Quick request preview */}
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    Quick Look — HTTP Exchange
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <HttpExample
                      method={status.requestExample.method}
                      path={status.requestExample.path}
                      headers={status.requestExample.headers}
                      body={status.requestExample.body}
                      label="REQUEST"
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
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    HTTP Request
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
                    HTTP Response — {status.code} {status.name}
                  </h3>
                  <HttpResponse
                    statusCode={status.code}
                    statusName={status.name}
                    headers={status.responseExample.headers}
                    body={status.responseExample.body}
                    color={color}
                  />
                </div>

                {/* fetch() code */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    Handle in JavaScript / TypeScript
                  </h3>
                  <FetchCodeExample status={status} color={color} />
                </div>

                {/* curl example */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Code2 size={14} style={{ color }} />
                    cURL Command
                  </h3>
                  <CurlExample status={status} color={color} />
                </div>
              </div>
            )}

            {activeTab === 'tips' && (
              <div className="space-y-5">
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <CheckCircle2 size={14} style={{ color }} />
                    Best Practices & Tips
                  </h3>
                  <ul className="space-y-3">
                    {status.tips.map((tip, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed animate-slide-up"
                        style={{ animationDelay: `${i * 80}ms` }}
                      >
                        <span
                          className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5"
                          style={{ background: `${color}15`, color }}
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
                  style={{ borderColor: `${color}25`, background: `${color}05` }}
                >
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Lightbulb size={14} style={{ color }} />
                    Common Use Cases
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {status.useCase.split(',').map((uc, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1.5 rounded-lg border font-mono"
                        style={{ color, borderColor: `${color}30`, background: `${color}10` }}
                      >
                        {uc.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Related codes */}
                <RelatedCodes status={status} allCodes={[]} />
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="space-y-6">
                <RequestFlow status={status} color={color} />
                <TimelineDemo status={status} color={color} />
              </div>
            )}
          </div>

          {/* Prev / Next navigation */}
          <div className="flex gap-3 pt-4 border-t border-border">
            {prev ? (
              <Link
                href={`/status/${prev.code}`}
                className="flex-1 flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/30 transition-colors group"
              >
                <ArrowLeft size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                <div>
                  <div className="text-[10px] text-muted-foreground mb-0.5">Previous</div>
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
                  <div className="text-[10px] text-muted-foreground mb-0.5">Next</div>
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

// ─── Sub-components ────────────────────────────────────────────────────────────

function FetchCodeExample({ status, color }: { status: HttpStatusCode; color: string }) {
  const { method, path } = status.requestExample
  const hasBody = !!status.requestExample.body

  const code = `async function fetchData() {
  const response = await fetch('https://api.example.com${path}', {
    method: '${method}',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_TOKEN',
    },${hasBody ? `
    body: JSON.stringify({
      // request body here
    }),` : ''}
  })

  if (response.status === ${status.code}) {
    ${status.animationType === 'success'
      ? `const data = await response.json()
    console.log('${status.code} ${status.name}:', data)
    return data`
      : status.animationType === 'redirect'
      ? `// Browser follows redirect automatically
    // For manual redirect handling:
    const location = response.headers.get('Location')
    console.log('Redirect to:', location)`
      : status.animationType === 'client-error'
      ? `const error = await response.json()
    console.error('Client error:', error.message)
    throw new Error(\`${status.code}: \${error.message}\`)`
      : `const error = await response.json()
    console.error('Server error:', error.message)
    // Consider retrying with exponential backoff`
    }
  }

  if (!response.ok) {
    throw new Error(\`HTTP error: \${response.status}\`)
  }

  return response.json()
}`

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-[#0f1218]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
          <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
          <div className="w-3 h-3 rounded-full bg-[#22c55e]/60" />
        </div>
        <span className="text-xs font-mono text-muted-foreground">fetchData.ts</span>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
          style={{ color, borderColor: `${color}40`, background: `${color}10` }}
        >
          TYPESCRIPT
        </span>
      </div>
      <div className="overflow-x-auto bg-[#090b10]">
        <pre className="code-block p-4 text-xs leading-relaxed">
          <code className="text-[#e8ecf4]">
            {code.split('\n').map((line, i) => (
              <div key={i}>
                <HighlightedLine line={line} statusCode={status.code} color={color} />
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}

function HighlightedLine({ line, statusCode, color }: { line: string; statusCode: number; color: string }) {
  const isStatusLine = line.includes(`response.status === ${statusCode}`)

  if (isStatusLine) {
    return (
      <span>
        {line.replace(String(statusCode), '')}
        <span style={{ color, fontWeight: 700 }}>{statusCode}</span>
        {')'}
        {' {'}
      </span>
    )
  }

  // Basic keyword highlighting
  const highlighted = line
    .replace(/\b(async|await|const|function|return|if|throw|new)\b/g, `<kw>$1</kw>`)
    .replace(/\b(true|false|null|undefined)\b/g, `<bool>$1</bool>`)
    .replace(/'([^']*)'/g, `<str>'$1'</str>`)
    .replace(/`([^`]*)`/g, `<tmpl>\`$1\`</tmpl>`)
    .replace(/\/\/.+/g, `<cmt>$&</cmt>`)

  return (
    <span
      dangerouslySetInnerHTML={{
        __html: highlighted
          .replace(/<kw>/g, '<span style="color:#7c6af7">')
          .replace(/<\/kw>/g, '</span>')
          .replace(/<bool>/g, '<span style="color:#7c6af7">')
          .replace(/<\/bool>/g, '</span>')
          .replace(/<str>/g, '<span style="color:#22c55e">')
          .replace(/<\/str>/g, '</span>')
          .replace(/<tmpl>/g, '<span style="color:#22c55e">')
          .replace(/<\/tmpl>/g, '</span>')
          .replace(/<cmt>/g, '<span style="color:#3a4a5e">')
          .replace(/<\/cmt>/g, '</span>'),
      }}
    />
  )
}

function CurlExample({ status, color }: { status: HttpStatusCode; color: string }) {
  const { method, path, headers, body } = status.requestExample

  const lines = [`curl -X ${method} \\`, `  'https://api.example.com${path}' \\`]
  if (headers) {
    for (const [k, v] of Object.entries(headers)) {
      lines.push(`  -H '${k}: ${v}' \\`)
    }
  }
  if (body) {
    lines.push(`  -d '${body.split('\n').join(' ')}'`)
  } else {
    // Remove trailing backslash from last line
    lines[lines.length - 1] = lines[lines.length - 1].replace(' \\', '')
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-[#0f1218]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
          <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
          <div className="w-3 h-3 rounded-full bg-[#22c55e]/60" />
        </div>
        <span className="text-xs font-mono text-muted-foreground">terminal</span>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
          style={{ color, borderColor: `${color}40`, background: `${color}10` }}
        >
          BASH
        </span>
      </div>
      <div className="overflow-x-auto bg-[#090b10]">
        <pre className="code-block p-4 text-xs leading-relaxed">
          <code>
            {lines.map((line, i) => {
              const isCurl = line.startsWith('curl')
              const isHeader = line.trim().startsWith('-H')
              const isData = line.trim().startsWith('-d')
              const isUrl = line.trim().startsWith("'https")
              return (
                <div key={i}>
                  {isCurl && (
                    <>
                      <span style={{ color }}className="font-semibold">curl</span>
                      <span className="text-[#7c6af7]"> -X</span>
                      <span className="text-[#f59e0b]"> {method}</span>
                      <span className="text-muted-foreground"> \</span>
                    </>
                  )}
                  {isUrl && (
                    <>
                      <span className="text-muted-foreground">{'  '}</span>
                      <span className="text-[#22c55e]">{line.trim().replace(' \\', '')}</span>
                      {line.includes('\\') && <span className="text-muted-foreground"> \</span>}
                    </>
                  )}
                  {isHeader && (
                    <>
                      <span className="text-muted-foreground">{'  '}</span>
                      <span className="text-[#7c6af7]">-H</span>
                      <span className="text-[#22c55e]"> {line.trim().replace('-H ', '').replace(' \\', '')}</span>
                      {line.includes('\\') && <span className="text-muted-foreground"> \</span>}
                    </>
                  )}
                  {isData && (
                    <>
                      <span className="text-muted-foreground">{'  '}</span>
                      <span className="text-[#7c6af7]">-d</span>
                      <span className="text-[#a78bfa]"> {line.trim().replace('-d ', '')}</span>
                    </>
                  )}
                </div>
              )
            })}
          </code>
        </pre>
      </div>
    </div>
  )
}

function TimelineDemo({ status, color }: { status: HttpStatusCode; color: string }) {
  const steps = getTimelineSteps(status)

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
        <Play size={14} style={{ color }} />
        Request Timeline
      </h3>
      <div className="space-y-0">
        {steps.map((step, i) => (
          <div
            key={i}
            className="flex items-start gap-4 pb-4 animate-slide-up"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold z-10"
                style={{ background: step.isKey ? `${color}20` : '#161b26', color: step.isKey ? color : '#5a6a80', border: `1px solid ${step.isKey ? color + '40' : '#1e2638'}` }}
              >
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className="w-px flex-1 min-h-4 mt-1" style={{ background: '#1e2638' }} />
              )}
            </div>

            <div className="pt-1 pb-2">
              <div
                className="text-xs font-semibold mb-0.5"
                style={{ color: step.isKey ? color : '#e8ecf4' }}
              >
                {step.label}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.detail}</p>
              {step.code && (
                <code
                  className="text-[10px] font-mono px-2 py-0.5 rounded mt-1.5 inline-block"
                  style={{ background: `${color}10`, color, border: `1px solid ${color}20` }}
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

function getTimelineSteps(status: HttpStatusCode) {
  const base = [
    {
      label: 'Client prepares request',
      detail: `The client builds a ${status.requestExample.method} request to ${status.requestExample.path}`,
      code: `${status.requestExample.method} ${status.requestExample.path}`,
      isKey: false,
    },
    {
      label: 'Request sent over TCP/IP',
      detail: 'The HTTP request is serialized and sent through the network to the server.',
      code: null,
      isKey: false,
    },
    {
      label: 'Server receives & routes',
      detail: 'The server parses the request, matches it to a handler, and begins processing.',
      code: null,
      isKey: false,
    },
  ]

  const middle =
    status.animationType === 'success'
      ? [{ label: 'Handler executes successfully', detail: 'Business logic runs without error. Data is retrieved or created.', code: null, isKey: false }]
      : status.animationType === 'redirect'
      ? [{ label: 'Redirect decision made', detail: `The server determines the resource is at a different location.`, code: `Location: ${(status.responseExample.headers as Record<string,string>)?.Location ?? '/new-url'}`, isKey: false }]
      : status.animationType === 'client-error'
      ? [{ label: 'Request validation fails', detail: `The server inspects the request and finds an issue originating from the client.`, code: null, isKey: false }]
      : [{ label: 'Server-side error occurs', detail: 'An unexpected condition prevents the server from fulfilling the request.', code: null, isKey: false }]

  const end = [
    {
      label: `Response: ${status.code} ${status.name}`,
      detail: `The server serializes and sends the HTTP response back to the client.`,
      code: `HTTP/1.1 ${status.code} ${status.name}`,
      isKey: true,
    },
    {
      label: 'Client handles response',
      detail:
        status.animationType === 'success'
          ? 'The client parses the response body and updates the UI.'
          : status.animationType === 'redirect'
          ? 'The client follows the Location header and makes a new request.'
          : 'The client parses the error and shows an appropriate message to the user.',
      code: null,
      isKey: false,
    },
  ]

  return [...base, ...middle, ...end]
}

function RelatedCodes({ status }: { status: HttpStatusCode; allCodes: HttpStatusCode[] }) {
  // Manually curated related codes
  const related: Record<number, number[]> = {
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

  const relatedCodes = (related[status.code] ?? [])
    .map((code) => HTTP_STATUS_CODES.find((s) => s.code === code))
    .filter(Boolean) as HttpStatusCode[]

  if (relatedCodes.length === 0) return null

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Related Status Codes</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {relatedCodes.map((r) => {
          const c = getFamilyColor(r.family)
          return (
            <Link
              key={r.code}
              href={`/status/${r.code}`}
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/30 transition-colors group"
            >
              <span
                className="text-lg font-bold font-mono"
                style={{ color: c }}
              >
                {r.code}
              </span>
              <div>
                <div className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                  {r.name}
                </div>
                <div className="text-[10px] text-muted-foreground">{r.tagline}</div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
