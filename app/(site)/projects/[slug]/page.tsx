import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { homePageData } from '@/data/homePageData'
import { normalizePersonalProject, normalizeClientProject } from '@/lib/normalizeProjects'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://caseysinoy.dev'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

function findProject(slug: string) {
  const personal = homePageData.personalProjects.allProjects.find((p) => p.id === slug)
  if (personal) return normalizePersonalProject(personal)

  const client = homePageData.projects.allProjects.find((p) => p.id === slug)
  if (client) return normalizeClientProject(client)

  return null
}

export async function generateStaticParams() {
  const personalSlugs = homePageData.personalProjects.allProjects.map((p) => ({
    slug: p.id,
  }))
  const clientSlugs = homePageData.projects.allProjects.map((p) => ({
    slug: p.id,
  }))
  return [...personalSlugs, ...clientSlugs]
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = findProject(slug)

  if (!project) {
    return { title: 'Project Not Found' }
  }

  const projectUrl = `${SITE_URL}/projects/${project.id}`
  const imageUrl = project.thumbUrl ? `${SITE_URL}${project.thumbUrl}` : `${SITE_URL}/images/og-image.png`

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url: projectUrl,
      type: 'article',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [imageUrl],
    },
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = findProject(slug)

  if (!project) {
    notFound()
  }

  // Clean HTML from fullDescription for display
  const cleanDescription = project.fullDescription
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<strong>/gi, '')
    .replace(/<\/strong>/gi, '')
    .replace(/<[^>]*>/g, '')

  return (
    <div className="project-detail-page" style={{ paddingTop: '140px' }}>
      <div className="container">
        <Link href="/projects" className="detail-back-link">
          <Icon icon="bi:arrow-left" />
          Back to Projects
        </Link>

        {project.thumbUrl && (
          <div className="detail-hero-image">
            <Image
              src={project.thumbUrl}
              alt={project.title}
              width={1200}
              height={600}
            />
          </div>
        )}

        <div className="detail-header">
          <h1>{project.title}</h1>
          <span className="detail-status-badge">
            {project.status || project.category}
          </span>
        </div>

        <div className="detail-tech-tags">
          {project.techStack.map((tech, idx) => (
            <span key={idx} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="detail-content">
          <div className="detail-main">
            {project.challenge && (
              <div className="detail-section">
                <h2 className="section-title">
                  <span className="title-accent" />
                  The Challenge
                </h2>
                <p className="section-text">{project.challenge}</p>
              </div>
            )}

            <div className="detail-section">
              <h2 className="section-title">
                <span className="title-accent" />
                Overview
              </h2>
              <p className="section-text">{project.description}. {cleanDescription}</p>
            </div>

            {project.approach && (
              <div className="detail-section">
                <h2 className="section-title">
                  <span className="title-accent" />
                  My Approach
                </h2>
                <p className="section-text">{project.approach}</p>
              </div>
            )}

            {project.features.length > 0 && (
              <div className="detail-section">
                <h2 className="section-title">
                  <span className="title-accent" />
                  {project.category === 'Side Project' ? 'Key Features' : 'Solution Delivered'}
                </h2>
                <div className="detail-features-grid">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <Icon icon="bi:check-circle-fill" className="feature-icon" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.impact && (
              <div className="detail-section">
                <h2 className="section-title">
                  <span className="title-accent" />
                  The Impact
                </h2>
                <p className="section-text">{project.impact}</p>
              </div>
            )}
          </div>

          <div className="detail-sidebar">
            <div className="detail-actions">
              {project.liveUrl && project.status !== 'Offline' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn primary"
                >
                  <Icon icon="bi:box-arrow-up-right" />
                  Live Demo
                </a>
              )}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn secondary"
                >
                  <Icon icon="bi:github" />
                  Source Code
                </a>
              ) : (
                <button type="button" className="action-btn secondary" disabled>
                  <Icon icon="bi:github" />
                  Source Code
                </button>
              )}
            </div>

            {/* Show project meta for client projects */}
            {project.category === 'Client Work' && (
              <div className="detail-meta">
                <h3>Project Info</h3>
                {project.role && (
                  <div className="meta-item">
                    <Icon icon="bi:person-badge" />
                    <span className="meta-label">Role</span>
                    <span className="meta-value">{project.role}</span>
                  </div>
                )}
                {project.platform && (
                  <div className="meta-item">
                    <Icon icon="bi:layers" />
                    <span className="meta-label">Platform</span>
                    <span className="meta-value">{project.platform}</span>
                  </div>
                )}
                {project.country && (
                  <div className="meta-item">
                    <Icon icon="bi:geo-alt" />
                    <span className="meta-label">Country</span>
                    <span className="meta-value">{project.country}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
