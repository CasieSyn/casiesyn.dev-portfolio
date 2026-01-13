'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeading from '@/components/ui/SectionHeading'
import type { PersonalProjectsData } from '@/types'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface PersonalProjectsProps {
  data: PersonalProjectsData
}

export default function PersonalProjects({ data }: PersonalProjectsProps) {
  const { sectionHeading, allProjects } = data
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardRef.current) {
        const card = cardRef.current
        const image = card.querySelector('.personal-project-image')
        const content = card.querySelector('.personal-project-content')
        const features = card.querySelectorAll('.feature-item')
        const techTags = card.querySelectorAll('.tech-tag')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        })

        tl.fromTo(
          card,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
        )
          .fromTo(
            image,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' },
            '-=0.4'
          )
          .fromTo(
            content,
            { x: 30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
            '-=0.3'
          )
          .fromTo(
            features,
            { x: 20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
            '-=0.2'
          )
          .fromTo(
            techTags,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'back.out(2)' },
            '-=0.3'
          )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="section personal-projects-section"
      id="personal-projects"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="personal-projects-grid">
          {allProjects?.map((project) => (
            <div className="personal-project-card" key={project.id} ref={cardRef}>
              <div className="personal-project-card-glow" />
              <div className="personal-project-card-border" />
              <div className="personal-project-card-inner">
                <div className="personal-project-image">
                  <div className="image-wrapper">
                    <Image
                      src={project.thumbUrl}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="project-thumb"
                    />
                    <div className="status-badge">
                      <span className="status-dot" />
                      {project.status}
                    </div>
                  </div>
                </div>
                <div className="personal-project-content">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-features">
                    {project.features.map((feature, idx) => (
                      <div className="feature-item" key={idx}>
                        <Icon icon="bi:check-circle-fill" className="feature-icon" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="project-tech">
                    {project.techStack.map((tech, idx) => (
                      <span className="tech-tag" key={idx}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-live-demo"
                    >
                      <Icon icon="bi:box-arrow-up-right" />
                      View Live Demo
                    </a>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-github"
                      >
                        <Icon icon="bi:github" />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
