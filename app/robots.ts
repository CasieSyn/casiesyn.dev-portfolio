import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://casiesyn-dev-portfolio.vercel.app'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/static/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
      },
      {
        // SignalHire crawler
        userAgent: 'SignalHireBot',
        allow: '/',
      },
      {
        // LinkedIn crawler
        userAgent: 'LinkedInBot',
        allow: '/',
      },
      {
        // Facebook crawler
        userAgent: 'facebookexternalhit',
        allow: '/',
      },
      {
        // Twitter crawler
        userAgent: 'Twitterbot',
        allow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
