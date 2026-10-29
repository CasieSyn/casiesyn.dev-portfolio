'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'

interface PageHeroProps {
  title: string
  subtitle?: string
  projectCount?: number
  breadcrumbs?: { label: string; href?: string }[]
}

export default function PageHero({ title, subtitle, projectCount, breadcrumbs }: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const breadcrumbsRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const countRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = [
      breadcrumbsRef.current,
      titleRef.current,
      subtitleRef.current,
      countRef.current,
      lineRef.current,
    ].filter(Boolean)

    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      gsap.set(elements, { y: 30, opacity: 0 })

      elements.forEach((el, i) => {
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.15 + i * 0.12,
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="page-hero-section" ref={sectionRef}>
      <div className="container">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="page-hero-breadcrumbs" ref={breadcrumbsRef}>
            {breadcrumbs.map((crumb, i) => (
              <span key={i}>
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span className="current">{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 && <span className="separator">/</span>}
              </span>
            ))}
          </div>
        )}
        <h1 className="gradient-text" ref={titleRef}>{title}</h1>
        {subtitle && <p ref={subtitleRef}>{subtitle}</p>}
        {projectCount !== undefined && (
          <div className="page-hero-count" ref={countRef}>
            {projectCount} Projects
          </div>
        )}
        <div className="page-hero-accent-line" ref={lineRef} />
      </div>
    </section>
  )
}
