'use client'

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/motion'

// Register GSAP plugins once globally.
// Reduced motion is handled per component (see lib/motion.ts). Don't stop GSAP's
// global timeline here: fromTo() reveals would then stay stuck at opacity 0.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface AnimationContextType {
  lenis: Lenis | null
  isReady: boolean
}

const AnimationContext = createContext<AnimationContextType>({
  lenis: null,
  isReady: false,
})

export const useAnimation = () => useContext(AnimationContext)

interface AnimationProviderProps {
  children: ReactNode
}

export default function AnimationProvider({ children }: AnimationProviderProps) {
  const [isReady, setIsReady] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    // Set ScrollTrigger defaults synchronously (needed before any ScrollTrigger use)
    ScrollTrigger.defaults({
      scroller: document.documentElement,
    })

    // Reduced motion: keep native scrolling instead of Lenis smoothing
    if (prefersReducedMotion()) return

    // Defer Lenis initialization to reduce main-thread blocking
    const scheduleInit = window.requestIdleCallback || ((cb: () => void) => setTimeout(cb, 1))
    const idleId = scheduleInit(() => {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 2,
      })

      lenisRef.current = lenis

      // Sync Lenis with GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update)

      // Add Lenis to GSAP ticker for smooth animation
      const rafCallback = (time: number) => {
        lenis.raf(time * 1000)
      }
      gsap.ticker.add(rafCallback)

      setIsReady(true)

      // Handle anchor links with smooth scroll
      const handleAnchorClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement
        const anchor = target.closest('a[href^="#"]')
        if (anchor) {
          const href = anchor.getAttribute('href')
          if (href && href !== '#') {
            e.preventDefault()
            const targetEl = document.querySelector(href)
            if (targetEl instanceof HTMLElement) {
              lenis.scrollTo(targetEl, { offset: -80 })
              // preventDefault above also cancels the browser's own jump, which is
              // what moves keyboard focus to the target. Do that part by hand, or
              // the next Tab press starts again from the link that was clicked.
              if (!targetEl.hasAttribute('tabindex')) targetEl.setAttribute('tabindex', '-1')
              targetEl.focus({ preventScroll: true })
            }
          }
        }
      }

      document.addEventListener('click', handleAnchorClick)

      // Store cleanup references
      cleanupRef.current = () => {
        document.removeEventListener('click', handleAnchorClick)
        gsap.ticker.remove(rafCallback)
        lenis.destroy()
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      }
    })

    return () => {
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(idleId as number)
      }
      cleanupRef.current?.()
    }
  }, [])

  return (
    <AnimationContext.Provider value={{ lenis: lenisRef.current, isReady }}>
      {children}
    </AnimationContext.Provider>
  )
}
