import Link from 'next/link'
import { Icon } from '@iconify/react'
import SectionHeading from '@/components/ui/SectionHeading'
import type { Education, Experience } from '@/types'

interface ExperiencePreviewProps {
  experience: Experience[]
  education?: Education
}

// Home page snapshot: the latest roles plus the main degree, linking to /experience
export default function ExperiencePreview({ experience, education }: ExperiencePreviewProps) {
  const roles = experience.slice(0, 3)

  return (
    <section className="section experience-preview-section" id="experience-preview">
      <div className="container">
        <SectionHeading miniTitle="Experience" title={"WHERE I'VE <span>WORKED</span>"} />
        <ol className="experience-preview-list">
          {roles.map((role) => {
            // company reads like "FALCON MEDIA AUSTRALIA | REMOTE"
            const [company, workMode] = role.company.split(' | ')
            return (
              <li className="experience-preview-item" key={`${role.designation}-${role.duration}`}>
                <span className="experience-preview-dot" />
                <div className="experience-preview-main">
                  <h3>{role.designation}</h3>
                  <p className="experience-preview-company">
                    {company}
                    {workMode && <span className="experience-preview-mode">{workMode}</span>}
                  </p>
                </div>
                <span className="experience-preview-duration">{role.duration}</span>
              </li>
            )
          })}
        </ol>

        {education && (
          <div className="education-preview-card">
            <Icon icon="bi:mortarboard-fill" className="education-preview-icon" />
            <div>
              <h3>{education.degree}</h3>
              <p>
                {education.school} · {education.duration}
              </p>
              <div className="education-preview-tags">
                {education.honors && <span>{education.honors}</span>}
                {education.award && <span>{education.award}</span>}
              </div>
            </div>
          </div>
        )}

        <div className="preview-view-all">
          <Link href="/experience" className="px-btn">
            <span>View Full Experience</span>{' '}
            <i className="d-flex">
              <Icon icon="bi:arrow-right" />
            </i>
          </Link>
        </div>
      </div>
    </section>
  )
}
