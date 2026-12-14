import dynamic from 'next/dynamic'
import { homePageData } from '@/data/homePageData'
import Hero from '@/components/sections/Hero'
import Brands from '@/components/sections/Brands'
import About from '@/components/sections/About'
import ExperienceLogos from '@/components/sections/ExperienceLogos'
import PersonalProjectsPreview from '@/components/sections/PersonalProjectsPreview'
import ExperiencePreview from '@/components/sections/ExperiencePreview'
import { getCommitCounts } from '@/lib/github'
const Service = dynamic(() => import('@/components/sections/Service'))
const Testimonial = dynamic(() => import('@/components/sections/Testimonial'))
const Contact = dynamic(() => import('@/components/sections/Contact'))

// Dashed boundary line with a station mark, between sections
function BoundaryRule() {
  return <div className="boundary-rule" aria-hidden="true" />
}

export default async function Home() {
  const {
    hero,
    socialBtns,
    brands,
    about,
    personalProjects,
    experience,
    education,
    service,
    testimonial,
    contact,
  } = homePageData

  const commitCounts = await getCommitCounts(
    personalProjects.allProjects.flatMap((p) => (p.githubRepo ? [p.githubRepo] : []))
  )

  return (
    <>
      <Hero
        data={hero}
        socialData={socialBtns}
        currentCompany={experience.allExperience[0]?.company.split(' | ')[0]}
      />
      <BoundaryRule />
      <Brands data={brands} />
      <BoundaryRule />
      <PersonalProjectsPreview data={personalProjects} commitCounts={commitCounts} />
      {experience.logos && (
        <ExperienceLogos
          variant="inline"
          inlineTagline="Teams I've shipped real work for"
          data={{
            sectionHeading: {
              miniTitle: 'Trusted By',
              title: '',
            },
            groups: experience.logos.groups.filter((g) => g.title === 'Companies'),
          }}
        />
      )}
      <ExperiencePreview
        experience={experience.allExperience}
        education={education.allEducation[0]}
      />
      <About data={about} techCount={brands.length} />
      <BoundaryRule />
      <Testimonial data={testimonial} />
      <Service data={service} />
      <Contact data={contact} socialData={socialBtns} />
    </>
  )
}
