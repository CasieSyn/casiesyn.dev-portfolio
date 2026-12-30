import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { homePageData } from '@/data/homePageData'
import {
  normalizePersonalProject,
  normalizeClientProject,
  getAllUnifiedProjects,
} from '@/lib/normalizeProjects'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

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
          // size is stated only for the site's own 1200x630 card; project
          // covers have other sizes, and a wrong size is worse than none
          ...(project.thumbUrl ? {} : { width: 1200, height: 630 }),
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

  // Same order as the Projects list, so "Next project" walks that list and
  // wraps from the last project back to the first.
  const allProjects = getAllUnifiedProjects(
    homePageData.personalProjects.allProjects,
    homePageData.projects.allProjects
  )
  const position = allProjects.findIndex((p) => p.id === project.id)
  const nextProject = allProjects[(position + 1) % allProjects.length]

  // Every project tells its story in the same order. A section with no data
  // is left out.
  const sections: { title: string; body: React.ReactNode }[] = []
  sections.push({
    title: 'Overview',
    body: (
      <p className="section-text">
        {/* A side project opens with its tagline. Client work does not: its
            short line is only "industry, country", which the page already shows. */}
        {project.category === 'Side Project' ? `${project.description}. ` : ''}
        {cleanDescription}
      </p>
    ),
  })
  if (project.challenge) {
    sections.push({
      title: 'The Challenge',
      body: <p className="section-text">{project.challenge}</p>,
    })
  }
  if (project.approach) {
    sections.push({
      title: 'My Approach',
      body: <p className="section-text">{project.approach}</p>,
    })
  }
  if (project.features.length > 0) {
    sections.push({
      title: project.category === 'Side Project' ? 'Key Features' : 'Solution Delivered',
      body: (
        <ul className="detail-features-grid">
          {project.features.map((feature, idx) => (
            <li key={idx} className="feature-item">
              <Icon icon="bi:check-circle-fill" className="feature-icon" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      ),
    })
  }
  if (project.impact) {
    sections.push({
      title: 'The Impact',
      body: <p className="section-text">{project.impact}</p>,
    })
  }

  const hasMeta = Boolean(project.platform || project.country)
  const hasLive = Boolean(project.liveUrl) && project.status !== 'Offline'
  const hasRepo = Boolean(project.githubUrl)
  // 14 of the 15 projects have no public repository. They used to show a
  // greyed-out "Source Code" button that could never be pressed; now a link
  // is only shown when it leads somewhere.
  const hasActions = hasLive || hasRepo
  const hasSidebar = hasActions || hasMeta

  return (
    <div className="project-detail-page" style={{ paddingTop: '140px' }}>
      <div className="container">
        <Breadcrumbs
          className="detail-breadcrumbs"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
            { label: project.title },
          ]}
        />

        {project.thumbUrl && (
          <div className="detail-hero-image">
            <Image
              src={project.thumbUrl}
              alt={project.title}
              width={1200}
              height={600}
              // First big thing on the page: load it straight away, and tell the
              // browser how wide it is shown so a phone does not fetch the
              // largest version.
              priority
              sizes="(max-width: 1240px) 100vw, 1180px"
            />
          </div>
        )}

        <div className="detail-header">
          <h1>{project.title}</h1>
          <span
            className={`detail-status-badge${
              project.status ? ` status-${project.status.toLowerCase().replace(/\s+/g, '-')}` : ''
            }`}
          >
            <span className="status-dot" aria-hidden="true" />
            {project.status || project.category}
          </span>
        </div>

        {/* Casey's part in the project, stated before anything else */}
        {project.role && (
          <p className="detail-role">
            <span className="detail-role-label">Role</span>
            <span className="detail-role-value">{project.role}</span>
          </p>
        )}

        <ul className="detail-tech-tags" aria-label="Technologies used">
          {project.techStack.map((tech, idx) => (
            <li key={idx} className="tech-tag">{tech}</li>
          ))}
        </ul>

        <div className={`detail-content${hasSidebar ? '' : ' detail-content--single'}`}>
          <div className="detail-main">
            {sections.map((section) => (
              <div className="detail-section" key={section.title}>
                <h2 className="section-title">{section.title}</h2>
                {section.body}
              </div>
            ))}
          </div>

          {hasSidebar && (
            <div className="detail-sidebar">
              {hasActions && (
                <div className="detail-actions">
                  {hasLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn primary"
                    >
                      <Icon icon="bi:box-arrow-up-right" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                  {hasRepo && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn secondary"
                    >
                      <Icon icon="bi:github" aria-hidden="true" />
                      Source Code
                    </a>
                  )}
                </div>
              )}

              {hasMeta && (
                <div className="detail-meta">
                  <h3>Project Info</h3>
                  {project.platform && (
                    <div className="meta-item">
                      <Icon icon="bi:layers" aria-hidden="true" />
                      <span className="meta-label">Platform</span>
                      <span className="meta-value">{project.platform}</span>
                    </div>
                  )}
                  {project.country && (
                    <div className="meta-item">
                      <Icon icon="bi:geo-alt" aria-hidden="true" />
                      <span className="meta-label">Country</span>
                      <span className="meta-value">{project.country}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* The page used to stop after the last section. This gives a next step. */}
        <nav className="detail-next" aria-label="More projects">
          <Link href={`/projects/${nextProject.id}`} className="detail-next-link">
            <span className="detail-next-title">Next: {nextProject.title}</span>
            <span className="detail-next-desc">{nextProject.description}</span>
            <Icon icon="bi:arrow-right" className="detail-next-arrow" aria-hidden="true" />
          </Link>
          <Link href="/projects" className="detail-next-all">
            All projects
          </Link>
        </nav>
      </div>
    </div>
  )
}
