'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface SplashProps {
  onComplete: () => void
}

const BOOT_STEPS = [
  { loading: 'Compiling TypeScript...', done: 'TypeScript compiled', tag: 'Next.js 15' },
  { loading: 'Building React components...', done: 'Components ready', tag: 'React 19' },
  { loading: 'Processing SCSS modules...', done: 'Styles compiled', tag: 'SCSS' },
  { loading: 'Initializing animations...', done: 'GSAP loaded', tag: 'GSAP' },
  { loading: 'Generating static pages...', done: 'Deployed to Vercel', tag: 'Vercel' },
]

export default function Splash({ onComplete }: SplashProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)
  const commandRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement[]>([])
  const nameRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const [commandText, setCommandText] = useState('')

  useEffect(() => {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          gsap.to(overlayRef.current, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.inOut',
            onComplete,
          })
        },
      })

      // Phase 0: Terminal window fades in
      tl.fromTo(
        terminalRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5 }
      )

      // Phase 1: Type command "init portfolio"
      const fullCommand = 'init portfolio'
      fullCommand.split('').forEach((char, i) => {
        tl.add(() => {
          setCommandText((prev) => prev + char)
        }, 0.6 + i * 0.04)
      })

      // Phase 2: Boot steps appear sequentially
      BOOT_STEPS.forEach((_, stepIndex) => {
        const stepDelay = 1.2 + stepIndex * 0.4
        const stepEl = stepsRef.current[stepIndex]
        if (!stepEl) return

        // Show loading state
        tl.add(() => {
          stepEl.classList.add('splash-step--loading')
        }, stepDelay)

        tl.fromTo(
          stepEl,
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.3 },
          stepDelay
        )

        // Switch to done state
        tl.add(() => {
          stepEl.classList.remove('splash-step--loading')
          stepEl.classList.add('splash-step--done')
        }, stepDelay + 0.3)
      })

      // Phase 3: Hide cursor, show name and title
      const revealTime = 1.2 + BOOT_STEPS.length * 0.4 + 0.5

      tl.to(cursorRef.current, { opacity: 0, duration: 0.1 }, revealTime - 0.2)

      tl.fromTo(
        nameRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6 },
        revealTime
      )

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6 },
        revealTime + 0.15
      )

      // Phase 4: Hold for a moment before fading out
      tl.addPause(revealTime + 1.2)
      tl.play()
    }, overlayRef)

    return () => ctx.revert()
  }, [onComplete])

  return (
    <div className="splash-overlay" ref={overlayRef}>
      <div className="splash-terminal" ref={terminalRef}>
        <div className="splash-titlebar">
          <div className="splash-dots">
            <span className="splash-dot splash-dot--red" />
            <span className="splash-dot splash-dot--yellow" />
            <span className="splash-dot splash-dot--green" />
          </div>
          <span className="splash-titlebar-text">casey@portfolio</span>
        </div>

        <div className="splash-body">
          <div className="splash-command" ref={commandRef}>
            <span className="splash-prompt">$</span>
            <span className="splash-typed">{commandText}</span>
            <span className="splash-cursor" ref={cursorRef}>|</span>
          </div>

          <div className="splash-steps">
            {BOOT_STEPS.map((step, index) => (
              <div
                key={index}
                className="splash-step"
                ref={(el) => {
                  if (el) stepsRef.current[index] = el
                }}
              >
                <span className="splash-step-icon splash-step-spinner">&#10227;</span>
                <span className="splash-step-icon splash-step-check">&#10003;</span>
                <span className="splash-step-loading">{step.loading}</span>
                <span className="splash-step-done">{step.done}</span>
                {step.tag && <span className="splash-step-tag">[{step.tag}]</span>}
              </div>
            ))}
          </div>

          <div className="splash-identity">
            <div className="splash-name" ref={nameRef}>
              Casey Sinoy
            </div>
            <div className="splash-title" ref={titleRef}>
              Full Stack Developer
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
