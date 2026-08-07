'use client'

import { type HttpStatusCode } from '@/lib/http-status-data'
import { DEMO_API_BASE } from '@/lib/constants'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { TerminalWindow } from '@/components/terminal-window'

interface CurlExampleProps {
  status: HttpStatusCode
  color: string
}

export function CurlExample({ status, color }: CurlExampleProps) {
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const ex = t.detail.codeExamples
  const { method, path, headers, body } = status.requestExample

  const lines = [`curl -X ${method} \\`, `  '${DEMO_API_BASE}${path}' \\`]
  if (headers) {
    for (const [k, v] of Object.entries(headers)) lines.push(`  -H '${k}: ${v}' \\`)
  }
  if (body) {
    lines.push(`  -d '${body.split('\n').join(' ')}'`)
  } else {
    lines[lines.length - 1] = lines[lines.length - 1].replace(' \\', '')
  }

  return (
    <TerminalWindow title={ex.terminal} badge={ex.bash} badgeColor={color}>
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
                      <span style={{ color }} className="font-semibold">
                        curl
                      </span>
                      <span className="text-[#7c6af7]"> -X</span>
                      <span className="text-[#f59e0b]"> {method}</span>
                      <span className="text-muted-foreground"> \</span>
                    </>
                  )}
                  {isUrl && (
                    <>
                      <span className="text-muted-foreground">{'  '}</span>
                      <span className="text-[#22c55e]">
                        {line.trim().replace(' \\', '')}
                      </span>
                      {line.includes('\\') && (
                        <span className="text-muted-foreground"> \</span>
                      )}
                    </>
                  )}
                  {isHeader && (
                    <>
                      <span className="text-muted-foreground">{'  '}</span>
                      <span className="text-[#7c6af7]">-H</span>
                      <span className="text-[#22c55e]">
                        {' '}
                        {line.trim().replace('-H ', '').replace(' \\', '')}
                      </span>
                      {line.includes('\\') && (
                        <span className="text-muted-foreground"> \</span>
                      )}
                    </>
                  )}
                  {isData && (
                    <>
                      <span className="text-muted-foreground">{'  '}</span>
                      <span className="text-[#7c6af7]">-d</span>
                      <span className="text-[#a78bfa]">
                        {' '}
                        {line.trim().replace('-d ', '')}
                      </span>
                    </>
                  )}
                </div>
              )
            })}
          </code>
        </pre>
      </div>
    </TerminalWindow>
  )
}
