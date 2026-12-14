'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Icon } from '@iconify/react'
import gsap from 'gsap'
import { prefersReducedMotion } from '@/lib/motion'
import type { UnifiedProject, ProjectCategory } from '@/types'

interface ProjectExplorerProps {
  projects: UnifiedProject[]
}

type FilterType = 'all' | ProjectCategory

export default function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')
  const gridRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  const sideProjectCount = projects.filter((p) => p.category === 'Side Project').length
  const clientWorkCount = projects.filter((p) => p.category === 'Client Work').length

  // First load: the cards rise in one after another. After a filter change the
  // new set settles quickly, because the visitor is waiting for an answer.
  // (Before, both cases used the slow version: with 15 cards the last one
  // took 1.5 s to show, and on first load it was started twice.)
  const isFirstRun = useRef(true)

  useEffect(() => {
    const first = isFirstRun.current
    isFirstRun.current = false
    if (!gridRef.current || prefersReducedMotion()) return

    const cards = gridRef.current.querySelectorAll('.project-grid-card')
    const tween = gsap.fromTo(
      cards,
      { y: first ? 40 : 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: first ? 0.5 : 0.3,
        stagger: first ? 0.08 : 0.025,
        ease: 'power3.out',
        // hand the transform back to the stylesheet, so hover and pressed states work
        clearProps: 'transform',
      }
    )
    return () => {
      tween.kill()
    }
  }, [activeFilter])

  const handleFilterChange = (filter: FilterType) => {
    if (filter === activeFilter) return
    setActiveFilter(filter)
  }

  return (
    <div className="projects-grid-section">
      <div className="container">
        <div className="project-filter-bar">
          <button
            type="button"
            className={`filter-tab${activeFilter === 'all' ? ' active' : ''}`}
            aria-pressed={activeFilter === 'all'}
            onClick={() => handleFilterChange('all')}
          >
            All ({projects.length})
          </button>
          <button
            type="button"
            className={`filter-tab${activeFilter === 'Side Project' ? ' active' : ''}`}
            aria-pressed={activeFilter === 'Side Project'}
            onClick={() => handleFilterChange('Side Project')}
          >
            Side Projects ({sideProjectCount})
          </button>
          <button
            type="button"
            className={`filter-tab${activeFilter === 'Client Work' ? ' active' : ''}`}
            aria-pressed={activeFilter === 'Client Work'}
            onClick={() => handleFilterChange('Client Work')}
          >
            Client Work ({clientWorkCount})
          </button>
        </div>

        <div className="projects-grid" ref={gridRef}>
          {filteredProjects.map((project, cardIndex) => (
            <div
              key={project.id}
              className="project-grid-card"
              role="link"
              tabIndex={0}
              onClick={() => router.push(`/projects/${project.id}`)}
              onKeyDown={(e) => {
                // Key presses on the "live site" link inside the card bubble up to
                // here. Only act when the card itself has focus.
                if (e.target !== e.currentTarget) return
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  router.push(`/projects/${project.id}`)
                }
              }}
            >
              <div className="project-card-image">
                {project.thumbUrl ? (
                  <Image
                    src={project.thumbUrl}
                    alt={project.title}
                    width={400}
                    height={250}
                    // The first row is on screen at once, so it should not wait
                    // for the lazy loader.
                    priority={cardIndex < 3}
                  />
                ) : (
                  <div className="project-thumb-placeholder">
                    <Icon icon="bi:image" />
                    <span>Preview Coming Soon</span>
                  </div>
                )}
                <span
                  className={`card-category${project.category === 'Client Work' ? ' client' : ''}`}
                >
                  {project.category}
                </span>
                {project.status && (
                  <span
                    className={`card-status status-${project.status.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <span className="status-dot" />
                    {project.status}
                  </span>
                )}
              </div>

              <div className="project-card-body">
                <h2 className="project-card-title">{project.title}</h2>
                <p className="project-card-desc">{project.description}</p>
                <div className="project-card-tags">
                  {project.techStack.slice(0, 4).map((tech, idx) => (
                    <span className="tech-tag" key={idx}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <span className="view-details-link">
                    View Details <Icon icon="bi:arrow-right" />
                  </span>
                  {project.liveUrl && project.status !== 'Offline' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quick-action-link"
                      aria-label={`Visit ${project.title} live site`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Icon icon="bi:box-arrow-up-right" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
