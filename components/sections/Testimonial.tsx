'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import SectionHeading from '@/components/ui/SectionHeading'
import type { TestimonialData } from '@/types'

interface TestimonialProps {
  data: TestimonialData
}

export default function Testimonial({ data }: TestimonialProps) {
  const { sectionHeading, allTestimonial } = data
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      if (!gridRef.current) return
      const cards = gridRef.current.querySelectorAll('.testimonial-card')
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  const items = allTestimonial ?? []

  return (
    <section className="section effect-section" ref={sectionRef}>
      <div className="effect-3">
        <Image src="/images/effects/effect-3.svg" alt="Effect" width={140} height={140} />
      </div>
      <div className="effect-4">
        <Image src="/images/effects/effect-4.svg" alt="Effect" width={200} height={450} />
      </div>
      <div className="container">
        <SectionHeading
          miniTitle={sectionHeading.miniTitle}
          title={sectionHeading.title}
          variant="text-center"
        />
        <div className={`testimonials-grid count-${items.length}`} ref={gridRef}>
          {items.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-quote-icon">&ldquo;</div>
              <div className="t-text">{item.reviewText}</div>
              <div className="t-person">
                <h6>{item.avatarName}</h6>
                <span>{item.avatarCompany}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
