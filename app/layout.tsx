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

export const metadata: Metadata = {
  title: {
    default: 'Casey Sinoy - Personal Portfolio',
    template: '%s | Casey Sinoy',
  },
  description:
    'Casey Sinoy - Junior Software Developer | PHP Developer | Web Developer | BAU Manager. Computer Science graduate specialized in PHP development, system implementation, and digital marketing solutions.',
  keywords: [
    'PHP Developer',
    'Web Developer',
    'Software Developer',
    'Portfolio',
    'Casey Sinoy',
    'Junior Developer',
    'BAU Manager',
    'Next.js',
    'React',
  ],
  authors: [{ name: 'Casey Sinoy' }],
  creator: 'Casey Sinoy',
  icons: {
    icon: '/images/cs-logo.png',
    apple: '/images/cs-logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Casey Sinoy Portfolio',
    title: 'Casey Sinoy - Junior Software Developer',
    description:
      'Computer Science graduate working as Junior Software Developer and BAU Unit Manager. Specialized in PHP, JavaScript, and modern web technologies.',
    images: [
      {
        url: '/images/home-banner.png',
        width: 1200,
        height: 630,
        alt: 'Casey Sinoy Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casey Sinoy - Junior Software Developer',
    description:
      'Computer Science graduate working as Junior Software Developer and BAU Unit Manager.',
    images: ['/images/home-banner.png'],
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
    <html lang="en" className={spaceGrotesk.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AOSProvider>{children}</AOSProvider>
      </body>
    </html>
  )
}
