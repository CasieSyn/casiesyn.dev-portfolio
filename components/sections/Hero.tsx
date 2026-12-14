'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { prefersReducedMotion } from '@/lib/motion'
import SocialBtns from '@/components/ui/SocialBtns'
import type { HeroData, SocialButton } from '@/types'

interface HeroProps {
  data: HeroData
  socialData: SocialButton[]
  // Shown in the title block, e.g. "REALTY ONE GROUP PHILIPPINES (ROG PH)"
  currentCompany?: string
}

// The "lot" the portrait stands in: corner points as % of the figure box,
// clockwise from top-left. The portrait is clipped to the three lower corners
// only, so the head rises above the top boundary line.
const LOT: [number, number][] = [
  [4, 27],
  [93, 19],
  [100, 66],
  [80, 100],
  [0, 93],
]
// The figure box always has the photo's 896 x 1152 ratio, so the SVG uses the
// same units and nothing is stretched.
const VB_W = 896
const VB_H = 1152
const toVB = ([x, y]: [number, number]) => `${(x / 100) * VB_W},${(y / 100) * VB_H}`
const lotPoints = LOT.map(toVB).join(' ')
// right, bottom and left edges only (drawn in front of the portrait)
const lotOpenPath = `M${toVB(LOT[1])} L${toVB(LOT[2])} L${toVB(LOT[3])} L${toVB(LOT[4])} L${toVB(LOT[0])}`
const portraitClip = `polygon(0 0, 100% 0, ${LOT[2][0]}% ${LOT[2][1]}%, ${LOT[3][0]}% ${LOT[3][1]}%, ${LOT[4][0]}% ${LOT[4][1]}%)`

export default function Hero({ data, socialData, currentCompany }: HeroProps) {
  const { imgUrl, name, heading, description, statusBadge, location, buttons } = data
  const [firstName, ...restName] = name.split(' ')
  const lastName = restName.join(' ')

  const sectionRef = useRef<HTMLElement>(null)
  const lotRef = useRef<SVGSVGElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)

  // Pointer parallax (desktop only): the lot and the portrait drift a few
  // pixels at different rates, which reads as depth. quickTo reuses one tween
  // per property instead of creating new tweens on every mouse event.
  useEffect(() => {
    const section = sectionRef.current
    if (!section || !lotRef.current || !portraitRef.current) return
    if (window.matchMedia('(pointer: coarse)').matches || prefersReducedMotion()) return

    const opts = { duration: 0.6, ease: 'power2.out' }
    const lotX = gsap.quickTo(lotRef.current, 'x', opts)
    const lotY = gsap.quickTo(lotRef.current, 'y', opts)
    const portraitX = gsap.quickTo(portraitRef.current, 'x', opts)
    const portraitY = gsap.quickTo(portraitRef.current, 'y', opts)

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      lotX(x * 10)
      lotY(y * 10)
      portraitX(x * -6)
      portraitY(y * -6)
    }

    section.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => section.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleScrollTo = (target: string) => {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="home-section" id="home" data-scroll-index={0} ref={sectionRef}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow hero-rise" style={{ '--i': 0 } as React.CSSProperties}>
            <span>Sheet 01</span>
            <span>06°N 125°E</span>
            {location && <span>{location}</span>}
          </p>

          <h1 className="hero-name hero-rise" style={{ '--i': 1 } as React.CSSProperties}>
            <span className="hero-name-first">{firstName}</span>{' '}
            <span className="hero-name-last">{lastName}</span>
            <span className="sr-only"> &mdash; {heading}</span>
          </h1>

          <p className="hero-role hero-rise" style={{ '--i': 2 } as React.CSSProperties}>
            <span className="hero-role-key" aria-hidden="true">
              Role
            </span>
            {/* One fixed role. It used to cycle through four titles, which left
                a visitor unsure which one she is. */}
            <span className="role-text">{heading}</span>
          </p>

          <p className="hero-lede hero-rise" style={{ '--i': 3 } as React.CSSProperties}>
            {description}
          </p>

          <div className="hero-actions hero-rise" style={{ '--i': 4 } as React.CSSProperties}>
            {buttons?.map((button, index) => {
              const className = `px-btn ${button.type === 'secondary' ? 'px-btn-secondary' : ''}`
              if (button.isDownload) {
                return (
                  <a key={index} href={button.url} download className={className} data-cursor-text="Download">
                    <span>{button.text}</span>
                    <i>
                      <Icon icon="bi:download" aria-hidden="true" />
                    </i>
                  </a>
                )
              }
              if (button.isRoute) {
                return (
                  <Link key={index} href={button.url} className={className} data-cursor-text="View">
                    <span>{button.text}</span>
                    <i>
                      <Icon icon="bi:arrow-right" aria-hidden="true" />
                    </i>
                  </Link>
                )
              }
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleScrollTo(`#${button.url}`)}
                  className={className}
                  data-cursor-text="View"
                >
                  <span>{button.text}</span>
                  <i>
                    <Icon icon="bi:arrow-right" aria-hidden="true" />
                  </i>
                </button>
              )
            })}
          </div>

          <div className="hero-social hero-rise" style={{ '--i': 5 } as React.CSSProperties}>
            <SocialBtns socialBtns={socialData} />
          </div>
        </div>

        <div className="hero-figure-col">
          <div className="hero-figure">
            {/* The photo and its lot outline. Kept in their own box so the title
                block can sit below them on phones instead of on top. */}
            <div className="hero-figure-frame">
              {/* Behind the portrait: the lot's fill and its full boundary */}
              <svg
                className="hero-lot hero-lot--back"
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                aria-hidden="true"
                ref={lotRef}
              >
                <polygon points={lotPoints} />
              </svg>

              <div className="hero-portrait" style={{ clipPath: portraitClip }} ref={portraitRef}>
                <Image
                  src={imgUrl}
                  alt={name}
                  width={896}
                  height={1152}
                  priority
                  sizes="(max-width: 991px) 90vw, 40vw"
                  className="hero-image"
                />
              </div>

              {/* In front: the three edges the body crosses, drawn in on load */}
              <svg
                className="hero-lot hero-lot--front"
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                aria-hidden="true"
              >
                <path d={lotOpenPath} pathLength={1} />
              </svg>

              {LOT.map(([x, y], i) => (
                <span
                  key={i}
                  className="lot-corner"
                  style={{ left: `${x}%`, top: `${y}%` }}
                  aria-hidden="true"
                >
                  <b>{i + 1}</b>
                </span>
              ))}
            </div>

            {/* Title block, as on the corner of a survey plan */}
            <dl className="title-block">
              <div>
                <dt>Role</dt>
                <dd>{heading}</dd>
              </div>
              {currentCompany && (
                <div>
                  <dt>Currently</dt>
                  <dd>{currentCompany}</dd>
                </div>
              )}
              {location && (
                <div>
                  <dt>Base</dt>
                  <dd>{location}</dd>
                </div>
              )}
              {statusBadge && (
                <div>
                  <dt>Status</dt>
                  <dd className="title-block-status">
                    <span className="status-dot" aria-hidden="true" />
                    {statusBadge}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
