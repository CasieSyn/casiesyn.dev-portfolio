'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
}

// Fades a block up as it scrolls into view. For pages that are rendered on the
// server (the project page), which cannot run animation code themselves.
// Nothing is hidden unless motion is allowed and this script has run.
export default function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(ref)
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  )
}
