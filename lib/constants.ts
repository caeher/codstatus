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

/** Idempotent methods per RFC 9110 §9.2.2 and RFC 4918 (WebDAV) */
export const IDEMPOTENT_HTTP_METHODS: ReadonlySet<AllowedHttpMethod> = new Set<AllowedHttpMethod>([
  'GET',
  'HEAD',
  'PUT',
  'DELETE',
  'OPTIONS',
  'TRACE',
  'PROPFIND',
  'PROPPATCH',
  'COPY',
])

/** Theme-aware colors, defined in app/globals.css */
export const METHOD_COLORS: Record<string, string> = {
  GET: 'var(--primary)',
  POST: 'var(--status-2xx)',
  PUT: 'var(--status-3xx)',
  PATCH: 'var(--method-patch)',
  DELETE: 'var(--status-5xx)',
  HEAD: 'var(--method-head)',
  OPTIONS: 'var(--method-neutral)',
  TRACE: 'var(--method-neutral)',
  CONNECT: 'var(--method-neutral)',
  PROPFIND: 'var(--method-propfind)',
  PROPPATCH: 'var(--method-proppatch)',
  COPY: 'var(--method-copy)',
  BREW: 'var(--status-4xx)',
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
