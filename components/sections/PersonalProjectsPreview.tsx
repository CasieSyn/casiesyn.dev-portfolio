'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import SectionHeading from '@/components/ui/SectionHeading'
import type { PersonalProjectsData } from '@/types'

interface PersonalProjectsPreviewProps {
  data: PersonalProjectsData
  // Keyed by "owner/repo"; empty when GitHub counts aren't available
  commitCounts?: Record<string, number>
}

export default function PersonalProjectsPreview({ data, commitCounts = {} }: PersonalProjectsPreviewProps) {
  const { sectionHeading, allProjects } = data
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  // 4 so the 2-column tablet layout has full rows; CSS hides the 4th elsewhere
  const previewProjects = allProjects.filter((p) => !p.hiddenFromHome).slice(0, 4)

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.preview-project-card')
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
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
    <section
      className="section personal-projects-preview-section"
      id="personal-projects-preview"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="preview-projects-grid" ref={gridRef}>
          {previewProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={`preview-project-card${project.featured ? ' preview-project-card--featured' : ''}`}
            >
              <div className="preview-card-image">
                {project.thumbUrl ? (
                  <Image
                    src={project.thumbUrl}
                    alt={project.title}
                    width={400}
                    height={250}
                  />
                ) : (
                  <div className="project-thumb-placeholder">
                    <Icon icon="bi:image" />
                    <span>Preview Coming Soon</span>
                  </div>
                )}
                {project.featured && (
                  <div className="featured-badge">
                    <Icon icon="bi:star-fill" />
                    Featured
                  </div>
                )}
                <div
                  className={`status-badge${project.status ? ` status-${project.status.toLowerCase().replace(/\s+/g, '-')}` : ''}`}
                >
                  <span className="status-dot" />
                  {project.status}
                </div>
              </div>
              <div className="preview-card-body">
                <h3 className="preview-card-title">{project.title}</h3>
                <p className="preview-card-tagline">{project.tagline}</p>
                {project.githubRepo && commitCounts[project.githubRepo] > 0 && (
                  <p className="preview-card-commits">
                    <Icon icon="bi:git" />
                    {commitCounts[project.githubRepo].toLocaleString('en-US')} commits
                  </p>
                )}
                <div className="preview-card-tags">
                  {project.techStack.slice(0, 4).map((tech, idx) => (
                    <span className="tech-tag" key={idx}>
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="preview-card-link">
                  View Details <Icon icon="bi:arrow-right" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="preview-view-all">
          <Link href="/projects" className="px-btn">
            <span>View All Projects</span>{' '}
            <i className="d-flex">
              <Icon icon="bi:arrow-right" />
            </i>
          </Link>
        </div>
      </div>
    </section>
  )
}
