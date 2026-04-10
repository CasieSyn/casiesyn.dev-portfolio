import type { Metadata } from 'next'
import { homePageData } from '@/data/homePageData'
import PageHero from '@/components/ui/PageHero'
import Experience from '@/components/sections/Experience'
import ExperienceLogos from '@/components/sections/ExperienceLogos'
import GithubActivity from '@/components/sections/GithubActivity'
import Education from '@/components/sections/Education'

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Casey Sinoy\'s professional experience and education — Software Developer, BAU Unit Manager, and Cum Laude CS graduate.',
  alternates: {
    canonical: '/experience',
  },
}

export default function ExperiencePage() {
  const { experience, education } = homePageData

  return (
    <>
      <PageHero
        title="Experience & Education"
        subtitle="My professional journey and academic background."
      />
      <Experience data={experience} />
      {experience.logos && <ExperienceLogos data={experience.logos} />}
      <GithubActivity username="CasieSyn" />
      <Education data={education} />
    </>
  )
}
