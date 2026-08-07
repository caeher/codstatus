import {
  HTTP_STATUS_CODES,
  STATUS_FAMILIES,
  STATUS_TRANSLATIONS,
  type HttpStatusCode,
  type StatusFamily,
} from './http-status-data'
import type { Lang } from './i18n'

export type ValidationSeverity = 'error' | 'warning'

export interface ValidationIssue {
  id: string
  severity: ValidationSeverity
  code?: number
  field?: string
  message: string
}

const REQUIRED_STRING_FIELDS: (keyof HttpStatusCode)[] = [
  'tagline',
  'description',
  'scenario',
  'useCase',
]

const REQUIRED_ES_FIELDS: (keyof HttpStatusCode)[] = [
  'tagline',
  'description',
  'scenario',
  'useCase',
]

const FAMILY_ANIMATION: Record<StatusFamily, HttpStatusCode['animationType'][]> = {
  '1xx': ['info'],
  '2xx': ['success'],
  '3xx': ['redirect'],
  '4xx': ['client-error'],
  '5xx': ['server-error'],
}

function isNonEmpty(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function validateStatusData(): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  for (const status of HTTP_STATUS_CODES) {
    for (const field of REQUIRED_STRING_FIELDS) {
      if (!isNonEmpty(status[field])) {
        issues.push({
          id: `missing-${status.code}-${field}`,
          severity: 'error',
          code: status.code,
          field: String(field),
          message: `Code ${status.code} is missing or empty field: ${field}`,
        })
      }
    }

    if (!status.requestExample?.method || !status.requestExample?.path) {
      issues.push({
        id: `missing-${status.code}-request`,
        severity: 'error',
        code: status.code,
        field: 'requestExample',
        message: `Code ${status.code} is missing requestExample.method or path`,
      })
    }

    if (!status.responseExample) {
      issues.push({
        id: `missing-${status.code}-response`,
        severity: 'error',
        code: status.code,
        field: 'responseExample',
        message: `Code ${status.code} is missing responseExample`,
      })
    }

    if (!Array.isArray(status.tips) || status.tips.length < 3) {
      issues.push({
        id: `tips-${status.code}`,
        severity: 'error',
        code: status.code,
        field: 'tips',
        message: `Code ${status.code} must have at least 3 tips (has ${status.tips?.length ?? 0})`,
      })
    }

    const allowedAnimations = FAMILY_ANIMATION[status.family]
    if (!allowedAnimations.includes(status.animationType)) {
      issues.push({
        id: `animation-${status.code}`,
        severity: 'warning',
        code: status.code,
        field: 'animationType',
        message: `Code ${status.code} animationType "${status.animationType}" may not match family ${status.family}`,
      })
    }
  }

  const esTranslations = STATUS_TRANSLATIONS.es
  for (const status of HTTP_STATUS_CODES) {
    const translation = esTranslations[status.code]
    if (!translation) {
      issues.push({
        id: `es-missing-${status.code}`,
        severity: 'error',
        code: status.code,
        field: 'STATUS_TRANSLATIONS.es',
        message: `Code ${status.code} has no Spanish translation entry`,
      })
      continue
    }

    for (const field of REQUIRED_ES_FIELDS) {
      if (!isNonEmpty(translation[field])) {
        issues.push({
          id: `es-missing-${status.code}-${field}`,
          severity: 'error',
          code: status.code,
          field: `es.${String(field)}`,
          message: `Code ${status.code} Spanish translation missing field: ${field}`,
        })
      }
    }

    if (!Array.isArray(translation.tips) || translation.tips.length < 3) {
      issues.push({
        id: `es-tips-${status.code}`,
        severity: 'error',
        code: status.code,
        field: 'es.tips',
        message: `Code ${status.code} Spanish translation must have at least 3 tips`,
      })
    }
  }

  for (const family of STATUS_FAMILIES) {
    const actual = HTTP_STATUS_CODES.filter((s) => s.family === family.id).length
    if (actual !== family.count) {
      issues.push({
        id: `family-count-${family.id}`,
        severity: 'error',
        field: 'STATUS_FAMILIES.count',
        message: `Family ${family.id} declares count ${family.count} but has ${actual} codes`,
      })
    }
  }

  const codes = HTTP_STATUS_CODES.map((s) => s.code)
  const duplicates = codes.filter((c, i) => codes.indexOf(c) !== i)
  if (duplicates.length > 0) {
    issues.push({
      id: 'duplicate-codes',
      severity: 'error',
      message: `Duplicate status codes found: ${[...new Set(duplicates)].join(', ')}`,
    })
  }

  return issues
}

export function formatValidationReport(issues: ValidationIssue[]): string {
  if (issues.length === 0) {
    return `✓ All ${HTTP_STATUS_CODES.length} status codes passed structural validation.`
  }

  const errors = issues.filter((i) => i.severity === 'error')
  const warnings = issues.filter((i) => i.severity === 'warning')

  const lines = [
    `Validation failed: ${errors.length} error(s), ${warnings.length} warning(s)`,
    '',
    ...errors.map((i) => `  ERROR  ${i.message}`),
    ...warnings.map((i) => `  WARN   ${i.message}`),
  ]

  return lines.join('\n')
}

export function assertValidStatusData(): void {
  const issues = validateStatusData()
  const errors = issues.filter((i) => i.severity === 'error')
  if (errors.length > 0) {
    throw new Error(formatValidationReport(issues))
  }
}

export const SUPPORTED_LANGS_FOR_VALIDATION: Lang[] = ['en', 'es']
