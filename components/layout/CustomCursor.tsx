'use client'

import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion } from '@/lib/motion'

interface CursorState {
  isHovering: boolean
  isHidden: boolean
  text: string
}

export default function CustomCursor() {
  const [isDisabled, setIsDisabled] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<CursorState>({
    isHovering: false,
    isHidden: false,
    text: '',
  })

  // No custom cursor on touch screens, or when the visitor asked for reduced motion
  useEffect(() => {
    setIsDisabled(window.matchMedia('(pointer: coarse)').matches || prefersReducedMotion())
  }, [])

  const mousePos = useRef({ x: 0, y: 0 })
  const cursorPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (isDisabled) return

    const cursor = cursorRef.current
    const cursorDot = cursorDotRef.current
    if (!cursor || !cursorDot) return

    // Mouse move tracking
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    // Animation loop for smooth following
    let frameId = 0
    const animate = () => {
      // Smooth interpolation
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.15
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.15

      // Apply transform
      cursor.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`
      cursorDot.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`

      frameId = requestAnimationFrame(animate)
    }

    // Hover detection
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const cursorText = target.dataset.cursorText || target.closest('[data-cursor-text]')?.getAttribute('data-cursor-text')

      // Check for interactive elements
      const isLink = target.closest('a, button, [role="button"], .px-btn, .social-icon, .project-card-action, .project-card-link')
      const isInput = target.closest('input, textarea, select')
      const isHidden = target.closest('[data-cursor-hide]')

      if (isHidden || isInput) {
        setState(prev => ({ ...prev, isHidden: true, isHovering: false, text: '' }))
      } else if (cursorText) {
        setState({ isHovering: true, isHidden: false, text: cursorText })
      } else if (isLink) {
        setState({ isHovering: true, isHidden: false, text: '' })
      } else {
        setState({ isHovering: false, isHidden: false, text: '' })
      }
    }

    // Handle mouse enter/leave document
    const handleMouseEnter = () => {
      gsap.to([cursor, cursorDot], { opacity: 1, duration: 0.3 })
    }

    const handleMouseLeave = () => {
      gsap.to([cursor, cursorDot], { opacity: 0, duration: 0.3 })
    }

    // Start animation loop
    animate()

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(frameId)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isDisabled])

  // Animate cursor state changes
  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    if (state.isHidden) {
      gsap.to(cursor, {
        scale: 0,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
      })
    } else if (state.isHovering) {
      gsap.to(cursor, {
        scale: state.text ? 2.5 : 1.8,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      })
    } else {
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }, [state])

  if (isDisabled) return null

  return (
    <>
      <div
        ref={cursorRef}
        className={`custom-cursor ${state.isHovering ? 'is-hovering' : ''} ${state.text ? 'has-text' : ''}`}
      >
        {state.text && <span className="cursor-text">{state.text}</span>}
      </div>
      <div ref={cursorDotRef} className="custom-cursor-dot" />
    </>
  )
}
