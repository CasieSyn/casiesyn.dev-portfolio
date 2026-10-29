'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { MOTION_OK, prefersReducedMotion } from '@/lib/motion'
import SocialBtns from '@/components/ui/SocialBtns'
import type { HeroData, SocialButton } from '@/types'

interface HeroProps {
  data: HeroData
  socialData: SocialButton[]
}

export default function Hero({ data, socialData }: HeroProps) {
  const { imgUrl, name, heading, typingText, description, statusBadge, location, buttons } = data

  const sectionRef = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const headlineRef = useRef<HTMLParagraphElement>(null)
  const locationRef = useRef<HTMLParagraphElement>(null)
  const roleRef = useRef<HTMLParagraphElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const btnBarRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  // Get the role titles from typingText (filter out numbers)
  const roles = typingText.filter((item): item is string => typeof item === 'string')
  const currentRoleRef = useRef(0)
  const roleTextRef = useRef<HTMLSpanElement>(null)

  // Hero entrance animation (deferred to reduce TBT)
  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    // Defer to yield to main thread
    const timeoutId = setTimeout(() => {
      mm.add(MOTION_OK, () => {
        gsap.set([nameRef.current, headlineRef.current, locationRef.current, roleRef.current, descRef.current, badgeRef.current, btnBarRef.current, socialRef.current], {
          y: 40,
          opacity: 0,
        })
        gsap.set(imageRef.current, { scale: 0.9, opacity: 0 })
        gsap.set(glowRef.current, { scale: 0.5, opacity: 0 })

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.to(nameRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.2)
          .to(headlineRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.35)
          .to(locationRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.42)
          .to(roleRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.5)
          .to(descRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.65)
          .to(badgeRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.8)
          .to(btnBarRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.9)
          .to(socialRef.current, { y: 0, opacity: 1, duration: 0.6 }, 1.0)
          .to(glowRef.current, { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' }, 0.3)
          .to(imageRef.current, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.2)' }, 0.5)
      })
    }, 0)

    return () => {
      clearTimeout(timeoutId)
      mm.revert()
    }
  }, [])

  // Role text scramble/cycle animation
  useEffect(() => {
    if (!roleTextRef.current || roles.length === 0 || prefersReducedMotion()) return

    const animateRole = () => {
      const el = roleTextRef.current
      if (!el) return

      const nextRole = roles[currentRoleRef.current]

      // Animate out
      gsap.to(el, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          el.textContent = nextRole
          // Animate in
          gsap.fromTo(el,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
          )
        }
      })

      currentRoleRef.current = (currentRoleRef.current + 1) % roles.length
    }

    // Set initial role
    roleTextRef.current.textContent = roles[0]

    const interval = setInterval(animateRole, 3000)
    return () => clearInterval(interval)
  }, [roles])

  // Mouse parallax effect (desktop only)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || prefersReducedMotion()) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return

      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window

      const x = (clientX / innerWidth - 0.5) * 2
      const y = (clientY / innerHeight - 0.5) * 2

      // Parallax for glow rings
      gsap.to('.glow-ring-1', { x: x * 15, y: y * 15, duration: 0.5, ease: 'power2.out' })
      gsap.to('.glow-ring-2', { x: x * 25, y: y * 25, duration: 0.5, ease: 'power2.out' })
      gsap.to('.glow-ring-3', { x: x * 35, y: y * 35, duration: 0.5, ease: 'power2.out' })

      // Subtle parallax for image
      gsap.to('.hero-image', { x: x * -10, y: y * -10, duration: 0.5, ease: 'power2.out' })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleScrollTo = (target: string) => {
    const element = document.querySelector(target)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="home-section" id="home" data-scroll-index={0} ref={sectionRef}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hs-text-box">
              <h1 className="sr-only">{name} &mdash; {heading}</h1>

              <p className="hero-intro" ref={nameRef}>
                Hi, I&apos;m
              </p>
              <h2 className="hero-name" ref={headlineRef}>
                {name}
              </h2>
              {location && (
                <p className="hero-location" ref={locationRef}>
                  <Icon icon="bi:geo-alt-fill" />
                  {location}
                </p>
              )}
              <p className="hero-typing" ref={roleRef}>
                <span ref={roleTextRef} className="role-text">{roles[0]}</span>
              </p>
              <p className="text" ref={descRef}>
                {description}
              </p>
              {statusBadge && (
                <div className="hero-status-badge" ref={badgeRef}>
                  <span className="status-dot"></span>
                  {statusBadge}
                </div>
              )}
              <div
                className="btn-bar d-flex align-items-sm-center flex-column flex-sm-row flex-wrap gap-2"
                ref={btnBarRef}
              >
                {buttons &&
                  buttons.map((button, index) =>
                    button.isDownload ? (
                      <a
                        key={index}
                        href={button.url}
                        download
                        className={`px-btn ${button.type === 'secondary' ? 'px-btn-secondary' : ''}`}
                        data-cursor-text="Download"
                      >
                        <span>{button.text}</span>{' '}
                        <i className="d-flex">
                          <Icon icon="bi:download" />
                        </i>
                      </a>
                    ) : button.isRoute ? (
                      <Link
                        key={index}
                        href={button.url}
                        className={`px-btn ${button.type === 'secondary' ? 'px-btn-secondary' : ''}`}
                        data-cursor-text="View"
                      >
                        <span>{button.text}</span>{' '}
                        <i className="d-flex">
                          <Icon icon="bi:arrow-right" />
                        </i>
                      </Link>
                    ) : (
                      <button
                        key={index}
                        onClick={() => handleScrollTo(`#${button.url}`)}
                        className={`px-btn ${button.type === 'secondary' ? 'px-btn-secondary' : ''}`}
                        data-cursor-text="View"
                      >
                        <span>{button.text}</span>{' '}
                        <i className="d-flex">
                          <Icon icon="bi:arrow-right" />
                        </i>
                      </button>
                    )
                  )}
              </div>
              <div className="mt-4" ref={socialRef}>
                <SocialBtns
                  socialBtns={socialData}
                  variant="d-flex justify-content-center justify-content-sm-start"
                />
              </div>
            </div>
          </div>
          <div className="col-lg-6 hs-banner-col">
            <div className="hs-banner" ref={imageRef}>
              {/* Animated glow effect behind image */}
              <div className="hero-glow" ref={glowRef}>
                <div className="glow-ring glow-ring-1"></div>
                <div className="glow-ring glow-ring-2"></div>
                <div className="glow-ring glow-ring-3"></div>
              </div>
              <Image
                src={imgUrl}
                alt="Casey Sinoy"
                width={896}
                height={1152}
                priority
                sizes="(max-width: 991px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADQAQCdASoIAAgAAkA4JZQCdAEO/hepgAAA/vxGuf/YLDf/xKD/5mLn/7jQv/VJn/+2gj/9b6AAAA=="
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
