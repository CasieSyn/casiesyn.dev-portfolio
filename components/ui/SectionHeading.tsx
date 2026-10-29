'use client'

import { useEffect, useRef } from 'react'
import parser from 'html-react-parser'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'

interface SectionHeadingProps {
  miniTitle: string
  title: string
  variant?: string
}

export default function SectionHeading({ miniTitle, title, variant }: SectionHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(headingRef)
    mm.add(MOTION_OK, () => {
      const miniEl = headingRef.current?.querySelector('.mini-title')
      const h2 = headingRef.current?.querySelector('h2')

      // Single ScrollTrigger for both elements
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })

      if (miniEl) {
        tl.fromTo(
          miniEl,
          { x: variant === 'text-center' ? 0 : -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
          0
        )
      }

      if (h2) {
        tl.fromTo(
          h2,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          0.1
        )
      }
    })

    return () => mm.revert()
  }, [variant])

  return (
    <div className={`section-heading ${variant ? variant : ''}`} ref={headingRef}>
      <p className="mini-title">
        <span>{miniTitle}</span>
      </p>
      <h2>{parser(title)}</h2>
    </div>
  )
}
