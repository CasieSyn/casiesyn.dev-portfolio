'use client'

import { useEffect, useRef, RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollRevealOptions {
  y?: number
  x?: number
  opacity?: number
  duration?: number
  delay?: number
  stagger?: number
  ease?: string
  start?: string
  end?: string
  scrub?: boolean | number
  once?: boolean
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
): RefObject<T | null> {
  const ref = useRef<T>(null)

  const {
    y = 50,
    x = 0,
    opacity = 0,
    duration = 0.8,
    delay = 0,
    stagger = 0,
    ease = 'power3.out',
    start = 'top 85%',
    once = true,
  } = options

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const children = stagger > 0 ? element.children : element

    gsap.set(children, { y, x, opacity })

    const animation = gsap.to(children, {
      y: 0,
      x: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease,
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
      },
    })

    return () => {
      animation.kill()
      ScrollTrigger.getAll()
        .filter((t) => t.trigger === element)
        .forEach((t) => t.kill())
    }
  }, [y, x, opacity, duration, delay, stagger, ease, start, once])

  return ref
}

interface ParallaxOptions {
  speed?: number
  direction?: 'vertical' | 'horizontal'
  start?: string
  end?: string
}

export function useParallax<T extends HTMLElement>(
  options: ParallaxOptions = {}
): RefObject<T | null> {
  const ref = useRef<T>(null)

  const {
    speed = 0.5,
    direction = 'vertical',
    start = 'top bottom',
    end = 'bottom top',
  } = options

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const distance = 100 * speed

    const animation = gsap.to(element, {
      [direction === 'vertical' ? 'y' : 'x']: -distance,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start,
        end,
        scrub: true,
      },
    })

    return () => {
      animation.kill()
      ScrollTrigger.getAll()
        .filter((t) => t.trigger === element)
        .forEach((t) => t.kill())
    }
  }, [speed, direction, start, end])

  return ref
}

interface TextRevealOptions {
  type?: 'chars' | 'words' | 'lines'
  duration?: number
  stagger?: number
  ease?: string
  start?: string
  y?: number
  opacity?: number
  delay?: number
}

export function useTextReveal<T extends HTMLElement>(
  options: TextRevealOptions = {}
): RefObject<T | null> {
  const ref = useRef<T>(null)

  const {
    duration = 0.6,
    stagger = 0.02,
    ease = 'power3.out',
    start = 'top 85%',
    y = 40,
    opacity = 0,
    delay = 0,
  } = options

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current

    // Dynamic import for split-type to avoid SSR issues
    const initSplit = async () => {
      const SplitType = (await import('split-type')).default
      const split = new SplitType(element, { types: 'chars,words,lines' })

      const targets = split.chars || split.words || [element]

      gsap.set(targets, { y, opacity })

      const animation = gsap.to(targets, {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease,
        delay,
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: 'play none none none',
        },
      })

      return () => {
        animation.kill()
        split.revert()
      }
    }

    const cleanup = initSplit()

    return () => {
      cleanup.then((fn) => fn?.())
    }
  }, [duration, stagger, ease, start, y, opacity, delay])

  return ref
}

// Stagger children animation
interface StaggerRevealOptions {
  y?: number
  opacity?: number
  duration?: number
  stagger?: number
  ease?: string
  start?: string
}

export function useStaggerReveal<T extends HTMLElement>(
  options: StaggerRevealOptions = {}
): RefObject<T | null> {
  const ref = useRef<T>(null)

  const {
    y = 30,
    opacity = 0,
    duration = 0.6,
    stagger = 0.1,
    ease = 'power3.out',
    start = 'top 85%',
  } = options

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const children = Array.from(element.children)

    if (children.length === 0) return

    gsap.set(children, { y, opacity })

    const animation = gsap.to(children, {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      ease,
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: 'play none none none',
      },
    })

    return () => {
      animation.kill()
      ScrollTrigger.getAll()
        .filter((t) => t.trigger === element)
        .forEach((t) => t.kill())
    }
  }, [y, opacity, duration, stagger, ease, start])

  return ref
}

// Scale reveal animation
interface ScaleRevealOptions {
  scale?: number
  opacity?: number
  duration?: number
  ease?: string
  start?: string
}

export function useScaleReveal<T extends HTMLElement>(
  options: ScaleRevealOptions = {}
): RefObject<T | null> {
  const ref = useRef<T>(null)

  const {
    scale = 0.9,
    opacity = 0,
    duration = 0.8,
    ease = 'power3.out',
    start = 'top 85%',
  } = options

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current

    gsap.set(element, { scale, opacity })

    const animation = gsap.to(element, {
      scale: 1,
      opacity: 1,
      duration,
      ease,
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: 'play none none none',
      },
    })

    return () => {
      animation.kill()
      ScrollTrigger.getAll()
        .filter((t) => t.trigger === element)
        .forEach((t) => t.kill())
    }
  }, [scale, opacity, duration, ease, start])

  return ref
}
