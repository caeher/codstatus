import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import type { Lang } from '@/lib/i18n'
import { SUPPORTED_LANGS, useTranslation } from '@/lib/i18n'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
})

// Extract lang from the first path segment
function getLangFromPath(pathname?: string): Lang {
  if (!pathname) return 'en'
  const seg = pathname.split('/')[1]
  return SUPPORTED_LANGS.includes(seg as Lang) ? (seg as Lang) : 'en'
}

interface RootLayoutProps {
  children: React.ReactNode
  params: Promise<Record<string, string>>
}

export async function generateMetadata({ params }: { params: Promise<Record<string, string>> }): Promise<Metadata> {
  const p = await params
  const lang = (SUPPORTED_LANGS.includes(p.lang as Lang) ? p.lang : 'en') as Lang
  const t = useTranslation(lang)
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#090b10',
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const p = await params
  const lang = (SUPPORTED_LANGS.includes(p.lang as Lang) ? p.lang : 'en') as Lang

  return (
    <html lang={lang} className="bg-background">
      <body className={`${spaceGrotesk.className} ${jetbrainsMono.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
