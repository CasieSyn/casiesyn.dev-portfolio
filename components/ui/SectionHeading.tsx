'use client'

import { useEffect, useRef } from 'react'
import parser from 'html-react-parser'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'

interface SectionHeadingProps {
  miniTitle: string
  title: string
  variant?: string
  // Two-digit section number shown before the label, e.g. "02"
  index?: string
}

export default function SectionHeading({ miniTitle, title, variant, index }: SectionHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(headingRef)
    mm.add(MOTION_OK, () => {
      const targets = headingRef.current?.querySelectorAll('.mini-title, h2')
      if (!targets?.length) return

      gsap.fromTo(
        targets,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [variant])

  return (
    <div className={`section-heading ${variant ? variant : ''}`} ref={headingRef}>
      <p className="mini-title">
        {index && <span className="mini-index">{index}</span>}
        <span>{miniTitle}</span>
      </p>
      <h2>{parser(title)}</h2>
    </div>
  )
}
