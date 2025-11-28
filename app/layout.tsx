import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import AOSProvider from '@/components/providers/AOSProvider'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'slick-carousel/slick/slick.css'
import './globals.scss'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://casiesyn.dev'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Hire Software Developer | Casey Sinoy - PHP & Web Developer',
    template: '%s | Casey Sinoy',
  },
  description:
    'Hire Casey Sinoy - Junior Software Developer | PHP Developer | Web Developer | BAU Manager. Computer Science graduate specialized in PHP development, system implementation, and digital marketing solutions.',
  keywords: [
    'Hire Software Developer',
    'PHP Developer',
    'Web Developer',
    'Software Developer',
    'Portfolio',
    'Casey Sinoy',
    'Junior Developer',
    'BAU Manager',
    'Next.js',
    'React',
    'Freelance Developer',
    'Web Development Services',
  ],
  authors: [{ name: 'Casey Sinoy' }],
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
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    siteName: 'Casey Sinoy Portfolio',
    title: 'Hire Software Developer | Casey Sinoy - PHP & Web Developer',
    description:
      'Hire Casey Sinoy - Computer Science graduate working as Junior Software Developer and BAU Unit Manager. Specialized in PHP, JavaScript, and modern web technologies.',
    images: [
      {
        url: '/images/home-banner.png',
        width: 1200,
        height: 630,
        alt: 'Casey Sinoy - Hire Software Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Software Developer | Casey Sinoy',
    description:
      'Hire Casey Sinoy - Computer Science graduate working as Junior Software Developer and BAU Unit Manager.',
    images: ['/images/home-banner.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your Google Search Console verification code here when you have it
    // google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AOSProvider>{children}</AOSProvider>
      </body>
    </html>
  )
}
