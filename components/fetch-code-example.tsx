'use client'

import { type HttpStatusCode } from '@/lib/http-status-data'
import { DEMO_API_BASE } from '@/lib/constants'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { TerminalWindow } from '@/components/terminal-window'

interface FetchCodeExampleProps {
  status: HttpStatusCode
  color: string
}

function HighlightedLine({
  line,
  statusCode,
  color,
}: {
  line: string
  statusCode: number
  color: string
}) {
  const isStatusLine = line.includes(`response.status === ${statusCode}`)
  if (isStatusLine) {
    return (
      <span>
        {line.replace(String(statusCode), '')}
        <span style={{ color, fontWeight: 700 }}>{statusCode}</span>
        {')'}{' {'}
      </span>
    )
  }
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
          .replace(/<kw>/g, '<span style="color:var(--status-1xx)">')
          .replace(/<\/kw>/g, '</span>')
          .replace(/<bool>/g, '<span style="color:var(--status-1xx)">')
          .replace(/<\/bool>/g, '</span>')
          .replace(/<str>/g, '<span style="color:var(--status-2xx)">')
          .replace(/<\/str>/g, '</span>')
          .replace(/<tmpl>/g, '<span style="color:var(--status-2xx)">')
          .replace(/<\/tmpl>/g, '</span>')
          .replace(/<cmt>/g, '<span style="color:var(--code-comment)">')
          .replace(/<\/cmt>/g, '</span>'),
      }}
    />
  )
}

function buildFetchOptions(
  method: string,
  headers: Record<string, string> | undefined,
  hasBody: boolean,
  bodyPlaceholder: string,
): string {
  const headerEntries = Object.entries(headers ?? {})
  const parts: string[] = [`    method: '${method}',`]

  if (headerEntries.length > 0) {
    const headerLines = headerEntries
      .map(([k, v]) => `      '${k}': '${v.replace(/'/g, "\\'")}',`)
      .join('\n')
    parts.push(`    headers: {\n${headerLines}\n    },`)
  }

  if (hasBody) {
    parts.push(`    body: JSON.stringify({\n      ${bodyPlaceholder}\n    }),`)
  }

  return parts.join('\n')
}

export function FetchCodeExample({ status, color }: FetchCodeExampleProps) {
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const { method, path, headers } = status.requestExample
  const hasBody = !!status.requestExample.body
  const ex = t.detail.codeExamples
  const options = buildFetchOptions(method, headers, hasBody, ex.bodyPlaceholder)

  const code = `async function fetchData() {
  const response = await fetch('${DEMO_API_BASE}${path}', {
${options}
  })

  if (response.status === ${status.code}) {
    ${status.animationType === 'success'
      ? `const data = await response.json()
    console.log('${status.code} ${status.name}:', data)
    return data`
      : status.animationType === 'redirect'
        ? `${ex.redirectComment}
    const location = response.headers.get('Location')
    console.log('Redirect to:', location)`
        : status.animationType === 'client-error'
          ? `const error = await response.json()
    console.error('Client error:', error.message)
    throw new Error(\`${status.code}: \${error.message}\`)`
          : `const error = await response.json()
    console.error('Server error:', error.message)
    ${ex.retryComment}`}
  }

  if (!response.ok) {
    throw new Error(\`HTTP error: \${response.status}\`)
  }

  return response.json()
}`

  return (
    <TerminalWindow
      title={ex.fetchFileName}
      badge={ex.typescript}
      badgeColor={color}
    >
      <div className="overflow-x-auto bg-background">
        <pre className="code-block p-4 text-xs leading-relaxed">
          <code className="text-foreground">
            {code.split('\n').map((line, i) => (
              <div key={i}>
                <HighlightedLine line={line} statusCode={status.code} color={color} />
              </div>
            ))}
          </code>
        </pre>
      </div>
    </TerminalWindow>
  )
}
