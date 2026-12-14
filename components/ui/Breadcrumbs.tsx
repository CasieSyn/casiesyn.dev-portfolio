import type { Ref } from 'react'
import Link from 'next/link'

export interface Crumb {
  label: string
  // No href means "you are here": shown as plain text, not a link
  href?: string
}

interface BreadcrumbsProps {
  items: Crumb[]
  className?: string
  ref?: Ref<HTMLElement>
}

// One breadcrumb for every page below the home page, so the way back up always
// looks and sits the same. Styles: styles/scss/sections/_page-hero.scss
export default function Breadcrumbs({ items, className, ref }: BreadcrumbsProps) {
  if (items.length === 0) return null

  return (
    <nav
      className={`page-hero-breadcrumbs${className ? ` ${className}` : ''}`}
      aria-label="Breadcrumb"
      ref={ref}
    >
      {items.map((crumb, i) => (
        <span key={i}>
          {crumb.href ? (
            <Link href={crumb.href}>{crumb.label}</Link>
          ) : (
            <span className="current" aria-current="page">
              {crumb.label}
            </span>
          )}
          {i < items.length - 1 && (
            <span className="separator" aria-hidden="true">
              /
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
