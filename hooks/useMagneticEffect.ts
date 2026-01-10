'use client'

import { useEffect, useRef, RefObject } from 'react'
import gsap from 'gsap'

interface MagneticOptions {
  strength?: number
  ease?: number
  scale?: number
}

export function useMagneticEffect<T extends HTMLElement>(
  options: MagneticOptions = {}
): RefObject<T | null> {
  const ref = useRef<T>(null)
  const { strength = 0.3, ease = 0.1, scale = 1.05 } = options

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    let bounds: DOMRect
    let animationId: number

    const handleMouseEnter = () => {
      bounds = element.getBoundingClientRect()
      gsap.to(element, { scale, duration: 0.3, ease: 'power2.out' })
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!bounds) return

      const x = e.clientX - bounds.left - bounds.width / 2
      const y = e.clientY - bounds.top - bounds.height / 2

      cancelAnimationFrame(animationId)
      animationId = requestAnimationFrame(() => {
        gsap.to(element, {
          x: x * strength,
          y: y * strength,
          duration: ease,
          ease: 'power2.out',
        })
      })
    }

    const handleMouseLeave = () => {
      cancelAnimationFrame(animationId)
      gsap.to(element, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      })
    }

    element.addEventListener('mouseenter', handleMouseEnter)
    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      element.removeEventListener('mouseenter', handleMouseEnter)
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [strength, ease, scale])

  return ref
}

// Hook for applying magnetic effect to multiple elements
export function useMagneticElements(
  selector: string,
  options: MagneticOptions = {}
) {
  const { strength = 0.3, ease = 0.1, scale = 1.02 } = options

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(selector)
    const cleanups: (() => void)[] = []

    elements.forEach((element) => {
      let bounds: DOMRect
      let animationId: number

      const handleMouseEnter = () => {
        bounds = element.getBoundingClientRect()
        gsap.to(element, { scale, duration: 0.3, ease: 'power2.out' })
      }

      const handleMouseMove = (e: MouseEvent) => {
        if (!bounds) return

        const x = e.clientX - bounds.left - bounds.width / 2
        const y = e.clientY - bounds.top - bounds.height / 2

        cancelAnimationFrame(animationId)
        animationId = requestAnimationFrame(() => {
          gsap.to(element, {
            x: x * strength,
            y: y * strength,
            duration: ease,
            ease: 'power2.out',
          })
        })
      }

      const handleMouseLeave = () => {
        cancelAnimationFrame(animationId)
        gsap.to(element, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: 'elastic.out(1, 0.3)',
        })
      }

      element.addEventListener('mouseenter', handleMouseEnter)
      element.addEventListener('mousemove', handleMouseMove)
      element.addEventListener('mouseleave', handleMouseLeave)

      cleanups.push(() => {
        cancelAnimationFrame(animationId)
        element.removeEventListener('mouseenter', handleMouseEnter)
        element.removeEventListener('mousemove', handleMouseMove)
        element.removeEventListener('mouseleave', handleMouseLeave)
      })
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [selector, strength, ease, scale])
}

// Mouse parallax effect for hero sections
interface MouseParallaxOptions {
  layers: {
    selector: string
    depth: number
  }[]
  ease?: number
}

export function useMouseParallax(options: MouseParallaxOptions) {
  const containerRef = useRef<HTMLElement>(null)
  const { layers, ease = 0.1 } = options

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    let animationId: number

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window

      // Normalize mouse position to -1 to 1
      const x = (clientX / innerWidth - 0.5) * 2
      const y = (clientY / innerHeight - 0.5) * 2

      cancelAnimationFrame(animationId)
      animationId = requestAnimationFrame(() => {
        layers.forEach(({ selector, depth }) => {
          const elements = container.querySelectorAll<HTMLElement>(selector)
          elements.forEach((el) => {
            gsap.to(el, {
              x: x * depth * 50,
              y: y * depth * 50,
              duration: ease,
              ease: 'power2.out',
            })
          })
        })
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [layers, ease])

  return containerRef
}
