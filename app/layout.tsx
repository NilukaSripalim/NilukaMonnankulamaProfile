import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { siteUrl } from '@/lib/site'
import './globals.css'

// Fonts are stored in app/fonts, so builds don't depend on downloading them from Google.
const sans = localFont({ src: './fonts/inter-latin-wght-normal.woff2', weight: '100 900', variable: '--font-sans' })
const serif = localFont({
  src: [
    { path: './fonts/instrument-serif-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-serif',
})
const mono = localFont({ src: './fonts/jetbrains-mono-latin-wght-normal.woff2', weight: '100 800', variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Niluka Monnankulama — QA Automation Lead | SDET | Quality Engineering',
  description:
    '10+ years of experience in QA Automation, Playwright, Cypress, API testing, CI/CD pipelines, cloud testing, and AI-assisted QA. Portfolio of Niluka Monnankulama.',
  metadataBase: new URL(siteUrl),

  openGraph: {
    title: 'Niluka Monnankulama — QA Automation Lead | SDET',
    description:
      'Portfolio of Niluka Monnankulama. 10+ years building scalable automation frameworks and AI-driven QA systems.',
    url: siteUrl,
    siteName: 'Niluka Monnankulama Portfolio',
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Niluka Monnankulama — QA Automation Lead',
    description:
      '10+ years in QA automation, CI/CD pipelines, and test engineering.',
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