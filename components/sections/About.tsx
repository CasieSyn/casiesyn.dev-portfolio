'use client'

import { Icon } from '@iconify/react'
import Image from 'next/image'
import SectionHeading from '@/components/ui/SectionHeading'
import LotFrame from '@/components/ui/LotFrame'
import type { AboutData } from '@/types'

interface AboutProps {
  data: AboutData
  techCount?: number
}

export default function About({ data, techCount }: AboutProps) {
  const { imgSrc, miniTitle, title, description, philosophy, funfacts, btnText, btnUrl } = data

  // "Technologies Used" follows the number of logos in the skills section
  const stats = funfacts.map((item) =>
    item.title === 'Technologies Used' && techCount ? { ...item, number: techCount } : item
  )

  const handleScrollTo = (target: string) => {
    const element = document.querySelector(`#${target}`)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="about-section section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-col">
            <LotFrame
              className="about-banner"
              points={[
                [0, 5],
                [94, 0],
                [100, 90],
                [8, 100],
              ]}
            >
              <Image
                src={imgSrc}
                alt="About Casey Sinoy"
                width={500}
                height={640}
                sizes="(max-width: 991px) 90vw, 40vw"
              />
            </LotFrame>
          </div>
          <div className="about-content-col">
            <div className="about-text">
              <SectionHeading index="04" miniTitle={miniTitle} title={title} />
              {/* A blank line in the data starts a new paragraph, so the text
                  reads as short chunks and not as one block. */}
              {description.split(/\n{2,}/).map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'about-lead' : undefined}>
                  {paragraph}
                </p>
              ))}
              {philosophy && (
                <blockquote className="about-philosophy">{philosophy}</blockquote>
              )}
              <div className="btn-bar">
                <button
                  type="button"
                  onClick={() => handleScrollTo(btnUrl)}
                  className="px-btn"
                  data-cursor-text="View"
                >
                  <span>{btnText}</span>
                  <i>
                    <Icon icon="bi:arrow-right" aria-hidden="true" />
                  </i>
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Exact counts, shown as they are: no "+" and no count-up */}
        <div className="review-box">
          {stats.map((item, index) => (
            <div className="r-box" key={index}>
              <p className="r-number">{item.number}</p>
              <p className="r-label">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
