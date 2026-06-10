import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Unbounded, Manrope } from 'next/font/google'
import './globals.css'

const unbounded = Unbounded({
  variable: '--font-heading',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700', '800', '900'],
})
const manrope = Manrope({
  variable: '--font-body',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Ladies Who Tech — Комьюнити девушек в технологиях',
  description:
    'Русскоязычное сообщество для девушек, которые работают и развиваются в мире технологий.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${manrope.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
