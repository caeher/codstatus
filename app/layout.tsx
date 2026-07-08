import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'
import { FavoritesProvider } from '@/lib/favorites-context'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'HTTP Status Codes — Interactive Reference',
  description:
    'Learn HTTP status codes with animated request/response diagrams, real-world scenarios, and code examples.',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#090b10',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // lang="en" is the SSR default; LanguageProvider syncs it client-side via document.documentElement.lang
    <html lang="en" className="bg-background">
      <body className={`${spaceGrotesk.className} ${jetbrainsMono.variable} antialiased`}>
        <LanguageProvider>
          <FavoritesProvider>
            {children}
          </FavoritesProvider>
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
