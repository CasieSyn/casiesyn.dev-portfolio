'use client'

import { useCallback } from 'react'
import { Icon } from '@iconify/react'
import SectionHeading from '@/components/ui/SectionHeading'
import type { ServiceData } from '@/types'

interface ServiceProps {
  data: ServiceData
}

export default function Service({ data }: ServiceProps) {
  const { sectionHeading, allService } = data

  // Jump to the contact form and prefill its subject with this service
  const handleCardClick = useCallback((subject?: string) => {
    document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' })
    if (subject) {
      window.dispatchEvent(new CustomEvent('service-inquiry', { detail: { subject } }))
    }
  }, [])

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading index="06" miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <ul className="services-list">
          {allService?.map((item, index) => (
            <li key={index}>
              <button
                type="button"
                className="service-row"
                data-cursor-text="Inquire"
                onClick={() => handleCardClick(item.subject)}
              >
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
