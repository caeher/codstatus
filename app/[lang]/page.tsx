import type { Lang } from '@/lib/i18n'
import { SUPPORTED_LANGS } from '@/lib/i18n'
import { HomePage } from './home-client'

interface PageProps {
  params: Promise<{ lang: Lang }>
}

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }))
}

export default async function LangPage({ params }: PageProps) {
  const { lang } = await params
  return <HomePage lang={lang} />
}
