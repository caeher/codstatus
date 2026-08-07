import { notFound } from 'next/navigation'
import {
  getStatusByCode,
  HTTP_STATUS_CODES,
  getFamilyColor,
  getFamilyMeta,
} from '@/lib/http-status-data'
import { assertValidStatusData } from '@/lib/validate-status-data'
import { StatusDetailClient } from './status-detail-client'
import { statusPageMetadata, notFoundMetadata } from '@/lib/metadata'

interface PageProps {
  params: Promise<{ code: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { code } = await params
  const status = getStatusByCode(Number(code))
  if (!status) return notFoundMetadata
  return statusPageMetadata(status.code, status.name, status.tagline)
}

export async function generateStaticParams() {
  assertValidStatusData()
  return HTTP_STATUS_CODES.map((s) => ({ code: String(s.code) }))
}

export default async function StatusDetailPage({ params }: PageProps) {
  const { code } = await params
  const status = getStatusByCode(Number(code))
  if (!status) notFound()

  const color = getFamilyColor(status.family)
  const familyMeta = getFamilyMeta(status.family)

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
    />
  )
}
