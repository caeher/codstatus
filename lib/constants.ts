/** Standard + dataset extension HTTP methods used in examples */
export const ALLOWED_HTTP_METHODS = [
  'GET',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'HEAD',
  'OPTIONS',
  'TRACE',
  'CONNECT',
  'PROPFIND',
  'PROPPATCH',
  'COPY',
  'BREW',
] as const

export type AllowedHttpMethod = (typeof ALLOWED_HTTP_METHODS)[number]

export const METHOD_COLORS: Record<string, string> = {
  GET: '#5b8dee',
  POST: '#22c55e',
  PUT: '#f59e0b',
  PATCH: '#a78bfa',
  DELETE: '#ef4444',
  HEAD: '#38bdf8',
  OPTIONS: '#94a3b8',
  TRACE: '#64748b',
  CONNECT: '#64748b',
  PROPFIND: '#06b6d4',
  PROPPATCH: '#14b8a6',
  COPY: '#84cc16',
  BREW: '#f97316',
}

export const FAMILY_ICONS: Record<string, string> = {
  '1xx': 'ℹ',
  '2xx': '✓',
  '3xx': '→',
  '4xx': '✕',
  '5xx': '!!',
}

export const ANIMATION_TYPE_ICONS: Record<string, string> = {
  success: '✓',
  redirect: '→',
  info: 'i',
  'client-error': '✕',
  'server-error': '!!',
}

export const DEMO_API_BASE = 'https://api.example.com'

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://caeher.github.io/codstatus'
