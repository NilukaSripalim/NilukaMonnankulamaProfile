import type { Metadata } from 'next'
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { siteUrl } from '@/lib/site'
import './globals.css'

const sans = Inter({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-sans' })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Niluka Monnankulama — QA Automation Lead | SDET | Quality Engineering',
  description:
    '9+ years of experience in QA Automation, Playwright, Cypress, Selenium, API testing, CI/CD pipelines, cloud testing, and AI-assisted QA. Portfolio of Niluka Monnankulama.',
  metadataBase: new URL(siteUrl),

  openGraph: {
    title: 'Niluka Monnankulama — QA Automation Lead | SDET',
    description:
      'Portfolio of Niluka Monnankulama. 9+ years building scalable automation frameworks and AI-driven QA systems.',
    url: siteUrl,
    siteName: 'Niluka Monnankulama Portfolio',
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Niluka Monnankulama — QA Automation Lead',
    description:
      '9+ years in QA automation, CI/CD pipelines, and test engineering.',
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide [data-reveal] content only when JS is available to reveal it */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  )
}