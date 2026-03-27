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
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
        color: 'var(--px-white)',
      }}
    >
      <h1 style={{ fontSize: '6rem', fontWeight: 700, margin: 0, lineHeight: 1 }}>404</h1>
      <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.5)', marginTop: '1rem' }}>
        This page could not be found.
      </p>
      <Link
        href="/"
        style={{
          marginTop: '2rem',
          padding: '0.75rem 2rem',
          border: '2px solid var(--px-theme)',
          backgroundColor: 'var(--px-theme)',
          color: 'var(--px-white)',
          borderRadius: '30px',
          textDecoration: 'none',
          fontSize: '0.875rem',
          letterSpacing: '0.5px',
          fontWeight: 500,
        }}
      >
        Back to Home
      </Link>
    </div>
  )
}
