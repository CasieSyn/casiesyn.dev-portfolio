import Breadcrumbs from '@/components/ui/Breadcrumbs'

interface PageHeroProps {
  title: string
  subtitle?: string
  projectCount?: number
  breadcrumbs?: { label: string; href?: string }[]
}

export default function PageHero({ title, subtitle, projectCount, breadcrumbs }: PageHeroProps) {
  return (
    <section className="page-hero-section">
      <div className="container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {projectCount !== undefined && (
          <div className="page-hero-count">{projectCount} Projects</div>
        )}
        <div className="page-hero-accent-line" />
      </div>
    </section>
  )
}
