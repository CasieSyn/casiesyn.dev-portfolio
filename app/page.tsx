import { homePageData } from '@/data/homePageData'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/layout/CustomCursor'
import Hero from '@/components/sections/Hero'
import Brands from '@/components/sections/Brands'
import About from '@/components/sections/About'
import PersonalProjects from '@/components/sections/PersonalProjects'
import Projects from '@/components/sections/Projects'
// import Certificates from '@/components/sections/Certificates'
import Service from '@/components/sections/Service'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Testimonial from '@/components/sections/Testimonial'
import Contact from '@/components/sections/Contact'

export default function Home() {
  const {
    hero,
    socialBtns,
    brands,
    about,
    personalProjects,
    projects,
    // certificates,
    service,
    experience,
    education,
    testimonial,
    contact,
  } = homePageData

  return (
    <>
      <Header />
      <main>
        <Hero data={hero} socialData={socialBtns} />
        <Brands data={brands} />
        <About data={about} techCount={brands.length} />
        <PersonalProjects data={personalProjects} />
        <Projects data={projects} />
        {/* <Certificates data={certificates} /> */}
        <Service data={service} />
        <Experience data={experience} />
        <Education data={education} />
        <Testimonial data={testimonial} />
        <Contact data={contact} socialData={socialBtns} />
      </main>
      <CustomCursor />
      <Footer />
    </>
  )
}
