import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found-label">Sheet not found</p>
      <h1>404</h1>
      <p className="not-found-text">This page could not be found.</p>
      <Link href="/" className="px-btn">
        Back to Home
      </Link>
    </main>
  )
}
