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
  const listRef = useRef<HTMLUListElement>(null)

  // Jump to the contact form and prefill its subject with this service
  const handleCardClick = useCallback((subject?: string) => {
    document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' })
    if (subject) {
      window.dispatchEvent(new CustomEvent('service-inquiry', { detail: { subject } }))
    }
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      if (!listRef.current) return
      gsap.fromTo(
        listRef.current.querySelectorAll('.service-row'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="section services-section" id="services" ref={sectionRef}>
      <div className="container">
        <SectionHeading index="06" miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <ul className="services-list" ref={listRef}>
          {allService?.map((item, index) => (
            <li key={index}>
              <button
                type="button"
                className="service-row"
                data-cursor-text="Inquire"
                onClick={() => handleCardClick(item.subject)}
              >
                <span className="service-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="service-icon" aria-hidden="true">
                  <Icon icon={item.icon} />
                </span>
                <span className="service-title">{item.title}</span>
                <span className="service-desc">{item.subTitle}</span>
                <span className="service-arrow">
                  <span className="sr-only">Ask about {item.title}</span>
                  <Icon icon="bi:arrow-right" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
