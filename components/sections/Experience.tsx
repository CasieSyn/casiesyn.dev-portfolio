import { Icon } from '@iconify/react'
import parser from 'html-react-parser'
import SectionHeading from '@/components/ui/SectionHeading'
import type { ExperienceData } from '@/types'

interface ExperienceProps {
  data: ExperienceData
}

export default function Experience({ data }: ExperienceProps) {
  const { sectionHeading, allExperience } = data

  // Extract technologies from description
  const extractTechnologies = (description: string): string[] => {
    const techMatch = description.match(/Technologies?:\s*([^<]+)/i)
    if (techMatch) {
      return techMatch[1].split(',').map(t => t.trim()).slice(0, 4)
    }
    return []
  }

  return (
    <section className="section gray-bg" id="experience">
      <div className="container">
        <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="experience-timeline">
          {allExperience?.map((item, index) => (
            <div
              className="timeline-item"
              key={index}
              data-aos="fade-up"
              data-aos-duration="400"
            >
              <div className="timeline-icon">
                <Icon icon="bi:briefcase" />
              </div>
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div className="timeline-card-title">
                    <h4>{item.designation}</h4>
                    <span className="company-name">
                      <Icon icon="bi:building" /> {item.company}
                    </span>
                  </div>
                  <div className="timeline-card-meta">
                    <span className="duration">
                      <Icon icon="bi:calendar3" /> {item.duration}
                    </span>
                    <span className="job-type">{item.jobType}</span>
                  </div>
                </div>
                <div className="timeline-card-body">
                  <p>{parser(item.companyDescription.replace(/•\s*Technologies?:[^<]+/i, ''))}</p>
                  {extractTechnologies(item.companyDescription).length > 0 && (
                    <div className="timeline-technologies">
                      <span className="tech-label">
                        <Icon icon="bi:code-slash" /> Technologies & Skills
                      </span>
                      <div className="tech-tags">
                        {extractTechnologies(item.companyDescription).map((tech, i) => (
                          <span key={i} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
