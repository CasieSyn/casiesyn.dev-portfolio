import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import AnimationProvider from '@/components/providers/AnimationProvider'
import JsonLd from '@/components/seo/JsonLd'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'slick-carousel/slick/slick.css'
import './globals.scss'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://casiesyn-dev-portfolio.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Hire Software Developer | Casey Sinoy - PHP & WordPress Developer for Hire',
    template: '%s | Casey Sinoy',
  },
  description:
    'Hire Casey Sinoy - Software Developer available for remote work. PHP Developer | WordPress Expert | Flutter & AI Developer. Builder of Sahod.io (Philippine salary tracker) and EatEase (AI-powered ingredient detection & recipe recommendation app). CS graduate (Cum Laude) with experience delivering websites for Australian businesses. Open to freelance, contract, and full-time positions.',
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
    'Laravel Developer',
    'React Developer',
    'Next.js Developer',
    'Casey Sinoy',
    'Web Developer Available',
    'Hire Software Developer',
    'Remote Developer Philippines',
    'Upwork PHP Developer',
    'Contract Web Developer',
    'Philippine Salary Tracker',
    'Sahod.io',
    'SSS PhilHealth Pag-IBIG Calculator',
    'Filipino Salary App',
    'AI Ingredient Detection App',
    'EatEase',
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
    siteName: 'Casey Sinoy - Software Developer Portfolio',
    title: 'Hire Casey Sinoy | PHP & WordPress Developer Available for Remote Work',
    description:
      'Looking to hire a Software Developer? Casey Sinoy builds web apps, WordPress sites, and AI-powered mobile apps. Creator of Sahod.io and EatEase. Specialized in PHP, WordPress, React, Next.js, Flutter, and Python. Available for freelance and remote positions.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Casey Sinoy - Hire Software Developer',
      },
    ],
    firstName: 'Casey',
    lastName: 'Sinoy',
    username: 'casiesyn',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Casey Sinoy | Software Developer Available',
    description:
      'PHP Developer, WordPress Expert, Flutter & AI Developer available for remote work. Creator of Sahod.io and EatEase. Open to freelance and full-time opportunities.',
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
    <html lang="en" className={spaceGrotesk.variable} suppressHydrationWarning>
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
