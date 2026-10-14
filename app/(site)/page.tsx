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

function WaveDivider({ flip }: { flip?: boolean }) {
  return (
    <div className="wave-divider" style={flip ? { transform: 'scaleY(-1)' } : undefined}>
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,60 C240,100 480,0 720,50 C960,100 1200,20 1440,60 L1440,100 L0,100 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  )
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
      <Hero data={hero} socialData={socialBtns} />
      <WaveDivider />
      <Brands data={brands} />
      <WaveDivider flip />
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
      <WaveDivider />
      <Testimonial data={testimonial} />
      <Service data={service} />
      <Contact data={contact} socialData={socialBtns} />
    </>
  )
}
