'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { Icon } from '@iconify/react'
import { MOTION_OK } from '@/lib/motion'
import SectionHeading from '@/components/ui/SectionHeading'
import type { Testimonial as TestimonialItem, TestimonialData } from '@/types'

interface TestimonialProps {
  data: TestimonialData
}

interface TestimonialCardProps {
  item: TestimonialItem
  id: string
  expanded: boolean
  onToggle: () => void
}

function TestimonialCard({ item, id, expanded, onToggle }: TestimonialCardProps) {
  const textRef = useRef<HTMLDivElement>(null)
  const [canExpand, setCanExpand] = useState(false)

  // Show the toggle only when the clamped text is actually cut off. Re-check on
  // resize, since the card width (and so the line count) changes at breakpoints.
  useEffect(() => {
    const el = textRef.current
    if (!el || expanded) return

    const check = () => setCanExpand(el.scrollHeight > el.clientHeight + 1)
    check()

    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [expanded, item.reviewText])

  const showToggle = canExpand || expanded

  return (
    <div className="testimonial-card">
      <div className="testimonial-quote-icon">&ldquo;</div>
      <div
        id={id}
        ref={textRef}
        className={`t-text${expanded ? '' : ' is-clamped'}${showToggle ? ' has-toggle' : ''}`}
      >
        {item.reviewText}
      </div>
      {showToggle && (
        <button
          type="button"
          className="t-toggle"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={onToggle}
        >
          {expanded ? 'Show less' : 'Read more'}
          <Icon icon="bi:chevron-down" aria-hidden="true" />
        </button>
      )}
      <div className="t-person">
        <h6>{item.avatarName}</h6>
        <span>{item.avatarCompany}</span>
      </div>
    </div>
  )
}

export default function Testimonial({ data }: TestimonialProps) {
  const { sectionHeading, allTestimonial } = data
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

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
        <div
          className={`testimonials-grid count-${items.length}${openIndex !== null ? ' has-expanded' : ''}`}
          ref={gridRef}
        >
          {items.map((item, index) => (
            <TestimonialCard
              key={index}
              item={item}
              id={`testimonial-text-${index}`}
              expanded={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
