'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import parser from 'html-react-parser'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeading from '@/components/ui/SectionHeading'
import type { ExperienceData } from '@/types'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ExperienceProps {
  data: ExperienceData
}

export default function Experience({ data }: ExperienceProps) {
  const { sectionHeading, allExperience } = data
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  // Extract technologies from description
  const extractTechnologies = (description: string): string[] => {
    const techMatch = description.match(/Technologies?:\s*([^<]+)/i)
    if (techMatch) {
      return techMatch[1].split(',').map(t => t.trim()).slice(0, 4)
    }
    return []
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll('.timeline-item')

        // Animate timeline line
        gsap.fromTo(
          '.experience-timeline::before',
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )

        // Animate each timeline item
        items.forEach((item) => {
          const icon = item.querySelector('.timeline-icon')
          const card = item.querySelector('.timeline-card')
          const techTags = item.querySelectorAll('.tech-tag')

          // Icon animation
          gsap.fromTo(
            icon,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          )

          // Card animation
          gsap.fromTo(
            card,
            { x: 50, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              delay: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          )

          // Tech tags stagger
          if (techTags.length > 0) {
            gsap.fromTo(
              techTags,
              { y: 10, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.3,
                stagger: 0.05,
                delay: 0.3,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 85%',
                  toggleActions: 'play none none none',
                },
              }
            )
          }
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section gray-bg" id="experience" ref={sectionRef}>
      <div className="container">
        <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="experience-timeline" ref={timelineRef}>
          {allExperience?.map((item, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-icon">
                <Icon icon="bi:briefcase" />
              </div>
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div className="timeline-card-title">
                    <h4>{item.designation}</h4>
                    <span className="company-name">
                      <Icon icon="bi:building" /> {item.company}
                    </span>
                  </div>
                  <div className="timeline-card-meta">
                    <span className="duration">
                      <Icon icon="bi:calendar3" /> {item.duration}
                    </span>
                    <span className="job-type">{item.jobType}</span>
                  </div>
                </div>
                <div className="timeline-card-body">
                  <p>{parser(item.companyDescription.replace(/•\s*Technologies?:[^<]+/i, ''))}</p>
                  {extractTechnologies(item.companyDescription).length > 0 && (
                    <div className="timeline-technologies">
                      <span className="tech-label">
                        <Icon icon="bi:code-slash" /> Technologies & Skills
                      </span>
                      <div className="tech-tags">
                        {extractTechnologies(item.companyDescription).map((tech, i) => (
                          <span key={i} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
