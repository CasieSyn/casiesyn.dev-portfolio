'use client'

import { useEffect, useState, ReactNode } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

interface AOSProviderProps {
  children: ReactNode
}

export default function AOSProvider({ children }: AOSProviderProps) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Initialize AOS with optimized settings for faster animations
    AOS.init({
      once: true,
      duration: 400,
      offset: 0, // Trigger animation immediately when element enters viewport
      delay: 0,
      easing: 'ease-out',
      anchorPlacement: 'top-bottom',
    })

    // Mark as ready to show content
    setIsReady(true)

    // Refresh AOS to detect all elements
    AOS.refresh()
  }, [])

  // Show content immediately - AOS will animate when scrolled
  // The key fix: don't hide content before AOS initializes
  return (
    <>
      <style jsx global>{`
        /* Prevent flash of hidden content before AOS initializes */
        [data-aos] {
          pointer-events: auto !important;
        }

        /* When AOS hasn't initialized yet, show content immediately */
        .aos-loading [data-aos] {
          opacity: 1 !important;
          transform: none !important;
        }
      `}</style>
      <div className={isReady ? 'aos-ready' : 'aos-loading'}>
        {children}
      </div>
    </>
  )
}
