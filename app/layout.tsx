import type { Metadata } from 'next'
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import AnimationProvider from '@/components/providers/AnimationProvider'
import JsonLd from '@/components/seo/JsonLd'
import './globals.scss'

// Display and body: one variable font. The optical-size axis keeps it readable
// at small sizes and sharper at display sizes. The width axis is left out on
// purpose: it added 54 KB to the preloaded file.
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-bricolage',
  display: 'swap',
})

// Accent: only the italic, used for the emphasised word in headings
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument-serif',
  display: 'swap',
})

// Labels: dates, coordinates, status, tags
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://caseysinoy.dev'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Hire Casey Sinoy | Builder of LotAtlasPH & ASFWatchPH',
    template: '%s | Casey Sinoy',
  },
  description:
    'Philippines-based Full Stack Developer. Builder of LotAtlasPH, a map-first land marketplace, and ASFWatchPH, an African Swine Fever tracker. Open to remote work.',
  keywords: [
    'Hire PHP Developer',
    'Hire WordPress Developer',
    'PHP Developer for Hire',
    'WordPress Developer for Hire',
    'Freelance PHP Developer',
    'Freelance WordPress Developer',
    'Remote Web Developer',
    'PHP Developer Philippines',
    'Full Stack Developer for Hire',
    'React Developer',
    'Next.js Developer',
    'Casey Sinoy',
    'Web Developer Available',
    'Hire Full Stack Developer',
    'Remote Developer Philippines',
    'Upwork PHP Developer',
    'Contract Web Developer',
    'Philippine Salary Tracker',
    'Sahod.io',
    'SSS PhilHealth Pag-IBIG Calculator',
    'Filipino Salary App',
    'AI Ingredient Detection App',
    'EatEase',
    'ASFWatchPH',
    'LotAtlasPH',
    'Google Cloud Vision Ingredient Detection',
    'Flutter Developer for Hire',
    'Dart Developer',
    'Python Flask Developer',
    'TypeScript Developer',
    'Mobile App Developer Philippines',
    'WordPress Developer Australia',
    'Healthcare Website Developer',
    'Fitness Website Developer',
    'Small Business Website Developer',
    'Australian Business Web Developer',
  ],
  authors: [{ name: 'Casey Sinoy', url: 'https://www.linkedin.com/in/sinoycs/' }],
  creator: 'Casey Sinoy',
  publisher: 'Casey Sinoy',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/cs-logo.png',
    apple: '/images/cs-logo.png',
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: baseUrl,
    siteName: 'Casey Sinoy - Full Stack Developer Portfolio',
    title: 'Hire Casey Sinoy | Full Stack Developer Available for Remote Work',
    description:
      'Looking to hire a Full Stack Developer? Casey Sinoy builds web apps, WordPress sites, and AI-powered mobile apps. Creator of LotAtlasPH, ASFWatchPH, and EatEase. Specialized in PHP, WordPress, React, Next.js, Flutter, and Python. Available for freelance and remote positions.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Casey Sinoy - Full Stack Developer',
      },
    ],
    firstName: 'Casey',
    lastName: 'Sinoy',
    username: 'casiesyn',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Casey Sinoy | Full Stack Developer Available',
    description:
      'Full Stack Developer available for remote work. Creator of LotAtlasPH, ASFWatchPH, and EatEase. Open to freelance and full-time opportunities.',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    // Additional meta tags for recruiter platforms
    'profile:first_name': 'Casey',
    'profile:last_name': 'Sinoy',
    'profile:username': 'casiesyn',
    'og:profile:first_name': 'Casey',
    'og:profile:last_name': 'Sinoy',
  },
  verification: {
    google: 'zOZfTwMHe4uEymqcFpDTZRCndTJTW6-AUteTnEyh7xs',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd />
      </head>
      <body suppressHydrationWarning>
        <AnimationProvider>{children}</AnimationProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
