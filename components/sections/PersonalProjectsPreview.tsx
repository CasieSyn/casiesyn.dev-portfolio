import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import SectionHeading from '@/components/ui/SectionHeading'
import type { PersonalProjectsData } from '@/types'

interface PersonalProjectsPreviewProps {
  data: PersonalProjectsData
  // Keyed by "owner/repo"; empty when GitHub counts aren't available
  commitCounts?: Record<string, number>
}

export default function PersonalProjectsPreview({ data, commitCounts = {} }: PersonalProjectsPreviewProps) {
  const { sectionHeading, allProjects } = data

  // Same four projects as the data lists. The wide lead card goes to the first
  // one that is featured and still live, so the section never opens on an
  // offline project; the rest keep their data order.
  const homeProjects = allProjects.filter((p) => !p.hiddenFromHome).slice(0, 4)
  const lead = homeProjects.find((p) => p.featured && p.status === 'Live') ?? homeProjects[0]
  const previewProjects = lead ? [lead, ...homeProjects.filter((p) => p !== lead)] : []

  return (
    <section
      className="section personal-projects-preview-section"
      id="personal-projects-preview"
    >
      <div className="container">
        <SectionHeading index="02" miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="preview-projects-grid">
          {previewProjects.map((project, index) => {
            const isLead = index === 0
            const commits = project.githubRepo ? commitCounts[project.githubRepo] : 0
            // Lead card has room for the problem the project solves
            const summary = isLead ? project.challenge || project.description.split('\n')[0] : ''
            const statusClass = project.status
              ? ` status-${project.status.toLowerCase().replace(/\s+/g, '-')}`
              : ''
            const hasMeta = Boolean(project.status || project.featured)

            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className={`preview-project-card${isLead ? ' preview-project-card--lead' : ''}`}
                data-cursor-text="View"
              >
                <div className="preview-card-image">
                  {project.thumbUrl ? (
                    <Image
                      src={project.thumbUrl}
                      alt={`${project.title} screenshot`}
                      width={isLead ? 960 : 640}
                      height={isLead ? 600 : 400}
                      sizes={isLead ? '(max-width: 991px) 100vw, 60vw' : '(max-width: 767px) 100vw, 50vw'}
                    />
                  ) : (
                    <div className="project-thumb-placeholder">
                      <Icon icon="bi:image" />
                      <span>Preview Coming Soon</span>
                    </div>
                  )}
                </div>
                <div className="preview-card-body">
                  {hasMeta && (
                    <p className="preview-card-meta">
                      {project.status && (
                        <span className={`status-badge${statusClass}`}>
                          <span className="status-dot" aria-hidden="true" />
                          {project.status}
                        </span>
                      )}
                      {project.featured && <span className="featured-badge">Featured</span>}
                    </p>
                  )}
                  <h3 className="preview-card-title">{project.title}</h3>
                  <p className="preview-card-tagline">{project.tagline}</p>
                  {summary && <p className="preview-card-summary">{summary}</p>}
                  <div className="preview-card-tags">
                    {project.techStack.slice(0, isLead ? 6 : 4).map((tech, idx) => (
                      <span className="tech-tag" key={idx}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="preview-card-foot">
                    <span className="preview-card-link">
                      View details <Icon icon="bi:arrow-right" aria-hidden="true" />
                    </span>
                    {commits > 0 && (
                      <span className="preview-card-commits">
                        <Icon icon="bi:git" aria-hidden="true" />
                        {commits.toLocaleString('en-US')} commits
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
        <div className="preview-view-all">
          <Link href="/projects" className="px-btn px-btn-secondary">
            <span>View all projects</span>
            <i>
              <Icon icon="bi:arrow-right" aria-hidden="true" />
            </i>
          </Link>
        </div>
      </div>
    </section>
  )
}
