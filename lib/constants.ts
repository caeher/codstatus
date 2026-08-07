export const METHOD_COLORS: Record<string, string> = {
  GET: '#5b8dee',
  POST: '#22c55e',
  PUT: '#f59e0b',
  PATCH: '#a78bfa',
  DELETE: '#ef4444',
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
export const DEMO_AUTH_TOKEN = 'YOUR_TOKEN'

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://caeher.github.io/codstatus'
