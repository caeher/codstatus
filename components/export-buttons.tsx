'use client'

import { Download } from 'lucide-react'
import { downloadStatusCodes, type ExportFormat } from '@/lib/export-data'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

const FORMATS: ExportFormat[] = ['json', 'csv']

export function ExportButtons() {
  const { lang } = useLanguage()
  const t = useTranslation(lang)

  return (
    <div role="group" aria-label={t.exportData.label} className="flex items-center gap-2">
      <span>{t.exportData.label}</span>
      {FORMATS.map((format) => {
        const label = t.exportData.download(format.toUpperCase())
        return (
          <button
            key={format}
            type="button"
            onClick={() => downloadStatusCodes(format)}
            aria-label={label}
            title={label}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border font-mono hover:text-primary hover:border-primary/50 transition-colors cursor-pointer"
          >
            <Download size={11} aria-hidden="true" />
            {format.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
