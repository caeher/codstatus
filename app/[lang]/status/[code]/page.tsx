import { notFound } from 'next/navigation'
import {
  getStatusByCode,
  HTTP_STATUS_CODES,
  getFamilyColor,
  getFamilyMeta,
} from '@/lib/http-status-data'
import { SUPPORTED_LANGS, type Lang } from '@/lib/i18n'
import { StatusDetailClient } from './status-detail-client'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ lang: Lang; code: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params
  const status = getStatusByCode(Number(code))
  if (!status) return { title: 'Not Found' }
  return {
    title: `${status.code} ${status.name} — HTTP Status Codes`,
    description: status.tagline,
  }
}

export async function generateStaticParams() {
  return SUPPORTED_LANGS.flatMap((lang) =>
    HTTP_STATUS_CODES.map((s) => ({ lang, code: String(s.code) }))
  )
}

export default async function StatusDetailPage({ params }: PageProps) {
  const { lang, code } = await params
  const status = getStatusByCode(Number(code))
  if (!status) notFound()

  const color = getFamilyColor(status.family)
  const familyMeta = getFamilyMeta(status.family)

  // Adjacent codes (prev/next in family)
  const familyCodes = HTTP_STATUS_CODES.filter((s) => s.family === status.family)
  const idx = familyCodes.findIndex((s) => s.code === status.code)
  const prev = idx > 0 ? familyCodes[idx - 1] : null
  const next = idx < familyCodes.length - 1 ? familyCodes[idx + 1] : null

  return (
    <StatusDetailClient
      status={status}
      color={color}
      familyMeta={familyMeta}
      prev={prev}
      next={next}
      allCodes={HTTP_STATUS_CODES}
      lang={lang}
    />
  )
}
