import {
  HTTP_STATUS_CODES,
  getLocalizedStatus,
  isIdempotentStatus,
  type HttpStatusCode,
} from './http-status-data'
import { SUPPORTED_LANGS } from './i18n'

export type ExportFormat = 'json' | 'csv'

const TEXT_FIELDS = ['name', 'tagline', 'description', 'scenario', 'useCase', 'tips'] as const

function pickTexts(status: HttpStatusCode) {
  return Object.fromEntries(TEXT_FIELDS.map((field) => [field, status[field]]))
}

export function buildJson(): string {
  const rows = HTTP_STATUS_CODES.map((status) => ({
    code: status.code,
    family: status.family,
    methods: status.methods,
    cacheable: status.cacheable,
    idempotent: isIdempotentStatus(status),
    requestExample: status.requestExample,
    responseExample: status.responseExample,
    translations: Object.fromEntries(
      SUPPORTED_LANGS.map((lang) => [lang, pickTexts(getLocalizedStatus(status, lang))]),
    ),
  }))
  return JSON.stringify(rows, null, 2)
}

function csvCell(value: unknown): string {
  const text = String(value ?? '')
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function buildCsv(): string {
  const header = [
    'code',
    'family',
    'methods',
    'cacheable',
    'idempotent',
    'request_method',
    'request_path',
    'request_headers',
    'request_body',
    'response_headers',
    'response_body',
    ...SUPPORTED_LANGS.flatMap((lang) => TEXT_FIELDS.map((field) => `${field}_${lang}`)),
  ]
  const rows = HTTP_STATUS_CODES.map((status) => {
    const { requestExample: req, responseExample: res } = status
    return [
      status.code,
      status.family,
      status.methods.join(' | '),
      status.cacheable,
      isIdempotentStatus(status),
      req.method,
      req.path,
      req.headers && JSON.stringify(req.headers),
      req.body,
      res.headers && JSON.stringify(res.headers),
      res.body,
      ...SUPPORTED_LANGS.flatMap((lang) => {
        const localized = getLocalizedStatus(status, lang)
        return TEXT_FIELDS.map((field) => {
          const value = localized[field]
          return Array.isArray(value) ? value.join(' | ') : value
        })
      }),
    ]
  })
  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}

export function downloadStatusCodes(format: ExportFormat): void {
  const blob =
    format === 'json'
      ? new Blob([buildJson()], { type: 'application/json;charset=utf-8' })
      : // The BOM makes Excel read accented characters as UTF-8
        new Blob(['\uFEFF', buildCsv()], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `http-status-codes.${format}`
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
