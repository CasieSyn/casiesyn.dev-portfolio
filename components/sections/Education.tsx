import { Icon } from '@iconify/react'
import SectionHeading from '@/components/ui/SectionHeading'
import type { EducationData } from '@/types'

interface EducationProps {
  data: EducationData
  // Two-digit section number for the heading, e.g. "04"
  index?: string
}

export default function Education({ data, index }: EducationProps) {
  const { sectionHeading, allEducation } = data

  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading index={index} miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="education-grid">
          {allEducation?.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-card-icon">
                <Icon icon={item.icon ?? 'bi:mortarboard-fill'} />
              </div>
              <div className="education-card-content">
                <div className="education-header">
                  <h3 className="degree">{item.degree}</h3>
                  {item.honors && (
                    <span className="honors-badge">
                      <Icon icon="bi:award-fill" />
                      {item.honors}
                    </span>
                  )}
                </div>
                <div className="school-info">
                  <span className="school">
                    <Icon icon="bi:building" />
                    {item.school}
                  </span>
                  {item.location && (
                    <span className="location">
                      <Icon icon="bi:geo-alt" />
                      {item.location}
                    </span>
                  )}
                </div>
                <div className="education-meta">
                  <span className="duration">
                    <Icon icon="bi:calendar3" />
                    {item.duration}
                  </span>
                  {item.gwa && (
                    <span className="gwa">
                      <Icon icon="bi:graph-up-arrow" />
                      GWA: {item.gwa}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="education-description">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
