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

  // Start off-screen so nothing sits in the corner before the mouse first moves
  const mousePos = useRef({ x: -100, y: -100 })
  const cursorPos = useRef({ x: -100, y: -100 })
  const hasMoved = useRef(false)

  useEffect(() => {
    if (isDisabled) return

    const cursor = cursorRef.current
    const cursorDot = cursorDotRef.current
    if (!cursor || !cursorDot) return

    // GSAP owns the whole transform. Position (x, y) is written through its
    // setters so it combines with the scale tween further down. Writing
    // style.transform by hand here used to wipe the scale out every frame.
    gsap.set([cursor, cursorDot], { x: -100, y: -100 })
    const setRingX = gsap.quickSetter(cursor, 'x', 'px')
    const setRingY = gsap.quickSetter(cursor, 'y', 'px')
    const setDotX = gsap.quickSetter(cursorDot, 'x', 'px')
    const setDotY = gsap.quickSetter(cursorDot, 'y', 'px')

    // Mouse move tracking
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      // First move: jump straight to the pointer instead of sliding in from the corner
      if (!hasMoved.current) {
        hasMoved.current = true
        cursorPos.current = { x: e.clientX, y: e.clientY }
      }
    }

    // Animation loop for smooth following
    let frameId = 0
    const animate = () => {
      // Smooth interpolation
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.15
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.15

      setRingX(cursorPos.current.x)
      setRingY(cursorPos.current.y)
      setDotX(mousePos.current.x)
      setDotY(mousePos.current.y)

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
        // A labelled cursor is a small tag and keeps its size; a plain hover grows the ring
        scale: state.text ? 1 : 1.5,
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
