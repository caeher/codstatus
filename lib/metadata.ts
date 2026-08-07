import type { Metadata } from 'next'
import { translations } from './i18n'
import { SITE_URL } from './constants'

const meta = translations.en.meta

export const rootMetadata: Metadata = {
  title: meta.title,
  description: meta.description,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    siteName: 'HTTP Codes',
  },
  twitter: {
    card: 'summary',
    title: meta.title,
    description: meta.description,
  },
}

export function statusPageMetadata(
  code: number,
  name: string,
  tagline: string,
): Metadata {
  const title = `${code} ${name} — HTTP Status Codes`
  return {
    title,
    description: tagline,
    openGraph: {
      title,
      description: tagline,
      type: 'article',
    },
    twitter: {
      card: 'summary',
      title,
      description: tagline,
    },
  }
}

export const notFoundMetadata: Metadata = {
  title: 'Not Found — HTTP Status Codes',
  description: 'The requested HTTP status code page could not be found.',
}
