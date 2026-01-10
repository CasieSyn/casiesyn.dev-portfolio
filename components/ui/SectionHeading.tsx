'use client'

import { useEffect, useRef } from 'react'
import parser from 'html-react-parser'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface SectionHeadingProps {
  miniTitle: string
  title: string
  variant?: string
}

export default function SectionHeading({ miniTitle, title, variant }: SectionHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const h6 = headingRef.current?.querySelector('h6')
      const h2 = headingRef.current?.querySelector('h2')

      if (h6) {
        gsap.fromTo(
          h6,
          { x: variant === 'text-center' ? 0 : -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (h2) {
        gsap.fromTo(
          h2,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, headingRef)

    return () => ctx.revert()
  }, [variant])

  return (
    <div className={`section-heading ${variant ? variant : ''}`} ref={headingRef}>
      <h6>
        <span>{miniTitle}</span>
      </h6>
      <h2>{parser(title)}</h2>
    </div>
  )
}
