'use client'

import { useCallback, useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import SectionHeading from '@/components/ui/SectionHeading'
import type { ServiceData } from '@/types'

interface ServiceProps {
  data: ServiceData
}

export default function Service({ data }: ServiceProps) {
  const { sectionHeading, allService } = data
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  const handleCardClick = useCallback((subject?: string) => {
    document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' })
    if (subject) {
      window.dispatchEvent(new CustomEvent('service-inquiry', { detail: { subject } }))
    }
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.service-card')

        gsap.fromTo(
          cards,
          { y: 80, opacity: 0, rotateX: -15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="section services-section" id="services" ref={sectionRef}>
      <div className="container">
        <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="services-grid" ref={cardsRef}>
          {allService?.map((item, index) => (
            <div
              className="service-card"
              key={index}
              data-cursor-text="Inquire"
              role="button"
              tabIndex={0}
              onClick={() => handleCardClick(item.subject)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleCardClick(item.subject) }}
            >
              <div className="service-card-glow" />
              <div className="service-card-border" />
              <div className="service-card-content">
                <div className="service-number">0{index + 1}</div>
                <div className="service-icon">
                  <div className="service-icon-inner">
                    <Icon icon={item.icon} />
                  </div>
                  <div className="service-icon-ring" />
                </div>
                <h4 className="service-title">{item.title}</h4>
                <p className="service-desc">{item.subTitle}</p>
                <div className="service-arrow">
                  <Icon icon="bi:arrow-right" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
