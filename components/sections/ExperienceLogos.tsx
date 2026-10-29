'use client'

import { Fragment, useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import type { ExperienceLogo, ExperienceLogoGroup, SectionHeading } from '@/types'

interface ExperienceLogosProps {
  data: {
    sectionHeading: SectionHeading
    groups: ExperienceLogoGroup[]
  }
  hideGroupTitles?: boolean
  variant?: 'default' | 'inline'
  inlineTagline?: string
}

function LogoItem({ logo, keySuffix }: { logo: ExperienceLogo; keySuffix?: string }) {
  const inner = (
    <>
      <Image
        src={logo.src}
        alt={logo.alt}
        width={120}
        height={80}
        style={{
          maxHeight: '80px',
          width: 'auto',
          objectFit: 'contain',
        }}
        className="experience-logo-img"
      />
      <span className="experience-logo-label">{logo.alt}</span>
    </>
  )

  return logo.href ? (
    <a
      key={`${logo.src}-${keySuffix ?? ''}`}
      href={logo.href}
      target="_blank"
      rel="noopener noreferrer"
      className="experience-logo-item experience-logo-link"
      aria-label={`Visit ${logo.alt}`}
    >
      {inner}
    </a>
  ) : (
    <div className="experience-logo-item" key={`${logo.src}-${keySuffix ?? ''}`}>
      {inner}
    </div>
  )
}

export default function ExperienceLogos({
  data,
  hideGroupTitles,
  variant = 'default',
  inlineTagline,
}: ExperienceLogosProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  // Pause marquee animations when off-screen
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const marquees = section.querySelectorAll<HTMLElement>('.marquee-content')
    marquees.forEach((el) => { el.style.animationPlayState = 'paused' })

    const observer = new IntersectionObserver(
      ([entry]) => {
        const state = entry.isIntersecting ? 'running' : 'paused'
        marquees.forEach((el) => { el.style.animationPlayState = state })
      },
      { threshold: 0 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  if (variant === 'inline') {
    const flatLogos = data.groups.flatMap((g) => g.logos)
    return (
      <section ref={sectionRef} className="trusted-by-section py-5">
        <div ref={contentRef} className="container">
          <div className="trusted-by-card">
            <span className="trusted-by-glow" aria-hidden />
            <div className="trusted-by-label">
              <span className="trusted-by-eyebrow">{data.sectionHeading.miniTitle}</span>
              {inlineTagline && (
                <span className="trusted-by-tagline">{inlineTagline}</span>
              )}
            </div>
            <div className="trusted-by-rule" aria-hidden />
            <div className="trusted-by-logos">
              {flatLogos.map((logo, idx) => (
                <Fragment key={logo.src}>
                  {logo.href ? (
                    <a
                      href={logo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="trusted-by-logo"
                      aria-label={`Visit ${logo.alt}`}
                      title={logo.alt}
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={160}
                        height={56}
                        style={{ maxHeight: '56px', width: 'auto', objectFit: 'contain' }}
                      />
                    </a>
                  ) : (
                    <span className="trusted-by-logo" title={logo.alt}>
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={160}
                        height={56}
                        style={{ maxHeight: '56px', width: 'auto', objectFit: 'contain' }}
                      />
                    </span>
                  )}
                  {idx < flatLogos.length - 1 && (
                    <span className="trusted-by-divider" aria-hidden />
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <div className="py-5 experience-logos-section" ref={sectionRef}>
      <div ref={contentRef}>
        <div className="container">
          <div className="experience-logos-heading">
            <h6>
              <span>{data.sectionHeading.miniTitle}</span>
            </h6>
            <h3 dangerouslySetInnerHTML={{ __html: data.sectionHeading.title }} />
          </div>
        </div>
        {data.groups.map((group) => (
          <div className="experience-logos-group" key={group.title}>
            {!hideGroupTitles && (
              <div className="container">
                <h4 className="experience-logos-group-title">{group.title}</h4>
              </div>
            )}
            {group.marquee ? (
              <div className="marquee-wrapper experience-logos-marquee">
                <div className="marquee-track">
                  <div className="marquee-content">
                    {[...group.logos, ...group.logos, ...group.logos].map((logo, idx) => (
                      <LogoItem key={`${logo.src}-${idx}`} logo={logo} keySuffix={String(idx)} />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="container">
                <div className="experience-logos-grid">
                  {group.logos.map((logo) => (
                    <LogoItem key={logo.src} logo={logo} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
