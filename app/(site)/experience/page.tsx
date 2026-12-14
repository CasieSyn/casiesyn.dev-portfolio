import type { Metadata } from 'next'
import { pageShare } from '@/lib/pageShare'
import { homePageData } from '@/data/homePageData'
import PageHero from '@/components/ui/PageHero'
import Experience from '@/components/sections/Experience'
import ExperienceLogos from '@/components/sections/ExperienceLogos'
import GithubActivity from '@/components/sections/GithubActivity'
import Education from '@/components/sections/Education'

const description =
  'Casey Sinoy\'s professional experience and education — Full Stack Developer, BAU Unit Manager, Software Developer, and Cum Laude CS graduate.'

export const metadata: Metadata = {
  title: 'Experience',
  description,
  alternates: {
    canonical: '/experience',
  },
  ...pageShare({ title: 'Experience', description, path: '/experience' }),
}

export default function ExperiencePage() {
  const { experience, education } = homePageData

  return (
    <>
      <PageHero
        title="Experience & Education"
        subtitle="My professional journey and academic background."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Experience' }]}
      />
      <Experience data={experience} index="01" />
      {experience.logos && <ExperienceLogos data={experience.logos} index="02" />}
      <GithubActivity username="CasieSyn" index="03" />
      <Education data={education} index="04" />
    </>
  )
}
