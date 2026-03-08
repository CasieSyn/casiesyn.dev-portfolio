import { homePageData } from '@/data/homePageData'
import Hero from '@/components/sections/Hero'
import Brands from '@/components/sections/Brands'
import About from '@/components/sections/About'
import PersonalProjectsPreview from '@/components/sections/PersonalProjectsPreview'
import Service from '@/components/sections/Service'
import Testimonial from '@/components/sections/Testimonial'
import Contact from '@/components/sections/Contact'

function WaveDivider() {
  return (
    <div className="wave-divider">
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

export default function Home() {
  const {
    hero,
    socialBtns,
    brands,
    about,
    personalProjects,
    service,
    testimonial,
    contact,
  } = homePageData

  return (
    <>
      <Hero data={hero} socialData={socialBtns} />
      <WaveDivider />
      <Brands data={brands} />
      <WaveDivider />
      <PersonalProjectsPreview data={personalProjects} />
      <About data={about} techCount={brands.length} />
      <WaveDivider />
      <Testimonial data={testimonial} />
      <Service data={service} />
      <Contact data={contact} socialData={socialBtns} />
    </>
  )
}
