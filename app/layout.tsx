import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Unbounded, Manrope } from 'next/font/google'
import './globals.css'
import { ToastProvider } from '@/components/toast'
import { SmoothScroll } from '@/components/smooth-scroll'
import { CustomCursor } from '@/components/custom-cursor'
import { ScrollProgress } from '@/components/scroll-progress'
import { NoiseOverlay } from '@/components/noise-overlay'

const unbounded = Unbounded({
  variable: '--font-heading',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
})
const manrope = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://devine.club'),
  title: 'Devine — AITU Women Club',
  description:
    'Devine is a women-led student community at Astana IT University, helping girls connect, grow, become more confident, and explore opportunities in tech, business, creativity, and leadership.',
  generator: 'v0.app',
  keywords: ['Devine', 'AITU', 'women club', 'Astana IT University', 'women in tech', 'student community', 'Kazakhstan'],
  authors: [{ name: 'Devine — AITU Women Club' }],
  openGraph: {
    title: 'Devine — AITU Women Club',
    description: 'A women-led student community at Astana IT University. Connect, grow, and explore opportunities in tech, business, creativity, and leadership.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Devine — AITU Women Club',
    images: [{ url: '/devine-final.png', width: 1200, height: 630, alt: 'Devine — AITU Women Club' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Devine — AITU Women Club',
    description: 'A women-led student community at Astana IT University.',
    images: ['/devine-final.png'],
  },
  icons: {
    icon: [
      { url: '/devine-final.png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/devine-white.png',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I join Devine?', acceptedAnswer: { '@type': 'Answer', text: 'Just reach out through our social media or fill in the form on this page. We welcome every AITU girl who wants to be part of the community.' } },
    { '@type': 'Question', name: 'Is it free to join?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Joining Devine is completely free. Some special programs or trips may have separate costs, but the community is open to all.' } },
    { '@type': 'Question', name: 'Who can become a member?', acceptedAnswer: { '@type': 'Answer', text: 'Any girl studying at Astana IT University who wants to connect, grow and explore tech, business, creativity or leadership.' } },
    { '@type': 'Question', name: 'Do I need a tech background?', acceptedAnswer: { '@type': 'Answer', text: 'Not at all. Devine is for everyone, whether you love coding, design, media, business or simply meeting new people.' } },
    { '@type': 'Question', name: 'How can my company collaborate?', acceptedAnswer: { '@type': 'Answer', text: 'We love partnerships! Message us on Instagram or email to discuss business talks, workshops, and joint events.' } },
  ],
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Devine — AITU Women Club',
  description: 'A women-led student community at Astana IT University.',
  url: 'https://devine.club',
  sameAs: [
    'https://instagram.com/devine.aitu',
    'https://t.me/devine_aitu',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${manrope.variable} bg-background`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ToastProvider>
          <SmoothScroll>
            <ScrollProgress />
            <CustomCursor />
            <NoiseOverlay />
            {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </SmoothScroll>
        </ToastProvider>
      </body>
    </html>
  )
}
