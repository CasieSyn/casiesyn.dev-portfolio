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
  // Two-digit section number for the heading, e.g. "02"
  index?: string
}

// Width and height props for a logo shown at a fixed height. They follow the
// file's real shape, so the image is never stretched and Next has nothing to
// warn about. Falls back to a square when the data has no size.
function logoSize(logo: ExperienceLogo, displayHeight: number) {
  const ratio = logo.width && logo.height ? logo.width / logo.height : 1
  return { width: Math.round(displayHeight * ratio), height: displayHeight }
}

function LogoItem({
  logo,
  keySuffix,
  decorative = false,
}: {
  logo: ExperienceLogo
  keySuffix?: string
  // Marquee copies exist only to make the loop seamless: hidden from screen readers
  decorative?: boolean
}) {
  const inner = (
    <>
      <Image
        src={logo.src}
        // The name is already in the visible label below (or in the link's
        // aria-label), so an alt here would make it read twice
        alt={decorative || !logo.href ? '' : logo.alt}
        {...logoSize(logo, 80)}
        className={`experience-logo-img${logo.mono ? ' experience-logo-img--mono' : ''}`}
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
      aria-hidden={decorative || undefined}
      tabIndex={decorative ? -1 : undefined}
    >
      {inner}
    </a>
  ) : (
    <div
      className="experience-logo-item"
      key={`${logo.src}-${keySuffix ?? ''}`}
      aria-hidden={decorative || undefined}
    >
      {inner}
    </div>
  )
}

export default function ExperienceLogos({
  data,
  hideGroupTitles,
  variant = 'default',
  inlineTagline,
  index,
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
                        {...logoSize(logo, 56)}
                      />
                    </a>
                  ) : (
                    <span className="trusted-by-logo" title={logo.alt}>
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        {...logoSize(logo, 56)}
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
          <div className="experience-logos-heading section-heading">
            <p className="mini-title">
              {index && <span className="mini-index">{index}</span>}
              <span>{data.sectionHeading.miniTitle}</span>
            </p>
            <h2 dangerouslySetInnerHTML={{ __html: data.sectionHeading.title }} />
          </div>
        </div>
        {data.groups.map((group) => (
          <div className="experience-logos-group" key={group.title}>
            {!hideGroupTitles && (
              <div className="container">
                <h3 className="experience-logos-group-title">{group.title}</h3>
              </div>
            )}
            {group.marquee ? (
              <div className="marquee-wrapper experience-logos-marquee">
                <div className="marquee-track">
                  <div className="marquee-content">
                    {[...group.logos, ...group.logos, ...group.logos].map((logo, idx) => (
                      <LogoItem
                        key={`${logo.src}-${idx}`}
                        logo={logo}
                        keySuffix={String(idx)}
                        decorative={idx >= group.logos.length}
                      />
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
