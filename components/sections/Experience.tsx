'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@iconify/react'
import parser from 'html-react-parser'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MOTION_OK } from '@/lib/motion'
import SectionHeading from '@/components/ui/SectionHeading'
import type { ExperienceData } from '@/types'

interface ExperienceProps {
  data: ExperienceData
  // Two-digit section number for the heading, e.g. "01"
  index?: string
}

// A role with more points than this starts folded to its first few
const MAX_OPEN = 5
const SHOWN_WHEN_FOLDED = 4

// The data stores each role as one string: "• point<br>• point<br>• Technologies: a, b".
// This turns it into separate points (the Technologies line is shown as tags
// instead). A point that opens with a short label, such as "Live (4):", gets
// that label in bold so the eye can find it.
function toBullets(description: string): string[] {
  return description
    .split(/<br\s*\/?>/i)
    .map((part) => part.replace(/^\s*•\s*/, '').trim())
    .filter((part) => part.length > 0 && !/^Technologies?:/i.test(part))
    .map((part) => part.replace(/^([A-Z][^:<]{1,40}:)(\s)/, '<strong>$1</strong>$2'))
}

export default function Experience({ data, index }: ExperienceProps) {
  const { sectionHeading, allExperience } = data
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  // Which roles are unfolded. All start folded.
  const [openRoles, setOpenRoles] = useState<Record<number, boolean>>({})

  const toggleRole = (roleIndex: number) => {
    setOpenRoles((prev) => ({ ...prev, [roleIndex]: !prev[roleIndex] }))
  }

  // Unfolding a role moves everything below it, so the scroll positions the
  // animations wait for have to be measured again.
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [openRoles])

  // Extract technologies from description
  const extractTechnologies = (description: string): string[] => {
    const techMatch = description.match(/Technologies?:\s*([^<]+)/i)
    if (techMatch) {
      return techMatch[1].split(',').map(t => t.trim())
    }
    return []
  }

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll('.timeline-item')

        // The accent line runs down the timeline as the page scrolls. (The old
        // code aimed at the line's ::before, which script cannot reach, so it
        // never ran.)
        gsap.fromTo(
          timelineRef.current.querySelector('.timeline-progress'),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 60%',
              end: 'bottom 60%',
              scrub: true,
            },
          }
        )

        // Animate each timeline item
        items.forEach((item) => {
          const icon = item.querySelector('.timeline-icon')
          const card = item.querySelector('.timeline-card')
          const techTags = item.querySelectorAll('.tech-tag')

          // Fill the role's marker once the line has reached it
          ScrollTrigger.create({
            trigger: item,
            start: 'top 60%',
            onEnter: () => item.classList.add('is-reached'),
            onLeaveBack: () => item.classList.remove('is-reached'),
          })

          // Icon animation
          gsap.fromTo(
            icon,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: 'power3.out',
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

        return () => items.forEach((item) => item.classList.remove('is-reached'))
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="section" id="experience" ref={sectionRef}>
      <div className="container">
        <SectionHeading
          index={index}
          miniTitle={sectionHeading.miniTitle}
          title={sectionHeading.title}
        />
        <div className="experience-timeline" ref={timelineRef}>
          <span className="timeline-progress" aria-hidden="true" />
          {allExperience?.map((item, roleIndex) => {
            const bullets = toBullets(item.companyDescription)
            const technologies = extractTechnologies(item.companyDescription)
            const canFold = bullets.length > MAX_OPEN
            const isOpen = !canFold || Boolean(openRoles[roleIndex])
            const listId = `role-points-${roleIndex}`

            return (
            <div className="timeline-item" key={roleIndex}>
              <div className="timeline-icon" aria-hidden="true">
                <Icon icon="bi:briefcase" />
              </div>
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div className="timeline-card-title">
                    <h3>{item.designation}</h3>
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
                  <ul className="timeline-points" id={listId}>
                    {bullets.map((bullet, i) => (
                      // Folded points stay in the page (hidden), so nothing is
                      // lost to search engines or to "Show all".
                      <li key={i} hidden={!isOpen && i >= SHOWN_WHEN_FOLDED}>
                        {parser(bullet)}
                      </li>
                    ))}
                  </ul>
                  {canFold && (
                    <button
                      type="button"
                      className="timeline-toggle"
                      aria-expanded={isOpen}
                      aria-controls={listId}
                      onClick={() => toggleRole(roleIndex)}
                    >
                      {isOpen ? 'Show fewer' : `Show all ${bullets.length}`}
                      <span className="sr-only">
                        {' '}
                        points for {item.designation} at {item.company.split(' | ')[0]}
                      </span>
                      <Icon icon="bi:chevron-down" aria-hidden="true" />
                    </button>
                  )}
                  {technologies.length > 0 && (
                    <div className="timeline-technologies">
                      <span className="tech-label">
                        <Icon icon="bi:code-slash" aria-hidden="true" /> Technologies & Skills
                      </span>
                      <ul className="tech-tags">
                        {technologies.map((tech, i) => (
                          <li key={i} className="tech-tag">{tech}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
