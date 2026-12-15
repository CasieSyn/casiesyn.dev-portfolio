'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@iconify/react'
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
  const textRef = useRef<HTMLQuoteElement>(null)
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
    <figure className="testimonial-card">
      <div className="testimonial-quote-icon" aria-hidden="true">&ldquo;</div>
      <blockquote
        id={id}
        ref={textRef}
        className={`t-text${expanded ? '' : ' is-clamped'}${showToggle ? ' has-toggle' : ''}`}
      >
        {item.reviewText}
      </blockquote>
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
      <figcaption className="t-person">
        <p className="t-name">{item.avatarName}</p>
        <span>{item.avatarCompany}</span>
      </figcaption>
    </figure>
  )
}

export default function Testimonial({ data }: TestimonialProps) {
  const { sectionHeading, allTestimonial } = data
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = allTestimonial ?? []

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        {/* No label beside the number: it would only repeat the title */}
        <SectionHeading title={sectionHeading.title} index="05" />
        <div
          className={`testimonials-grid count-${items.length}${openIndex !== null ? ' has-expanded' : ''}`}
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
