import type { Metadata } from 'next'
import { pageShare } from '@/lib/pageShare'
import { homePageData } from '@/data/homePageData'
import { getAllUnifiedProjects } from '@/lib/normalizeProjects'
import PageHero from '@/components/ui/PageHero'
import ProjectExplorer from '@/components/sections/ProjectExplorer'

const description =
  'Explore all projects by Casey Sinoy — personal side projects and client work across web development, WordPress, and full-stack applications.'

export const metadata: Metadata = {
  title: 'Projects',
  description,
  alternates: {
    canonical: '/projects',
  },
  ...pageShare({ title: 'Projects', description, path: '/projects' }),
}

export default function ProjectsPage() {
  const projects = getAllUnifiedProjects(
    homePageData.personalProjects.allProjects,
    homePageData.projects.allProjects
  )

  return (
    <>
      <PageHero
        title="All Projects"
        subtitle="Explore my personal and professional works."
        projectCount={projects.length}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
      />
      <ProjectExplorer projects={projects} />
    </>
  )
}
