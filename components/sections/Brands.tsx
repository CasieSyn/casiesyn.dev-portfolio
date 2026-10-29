'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import type { SkillLogo } from '@/types'

interface BrandsProps {
  data: SkillLogo[]
}

export default function Brands({ data }: BrandsProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  // Group by category, keeping the order categories first appear in the data
  const categories = data.reduce<{ title: string; items: SkillLogo[] }[]>((groups, item) => {
    const group = groups.find((g) => g.title === item.category)
    if (group) group.items.push(item)
    else groups.push({ title: item.category, items: [item] })
    return groups
  }, [])

  return (
    <div className="py-4 py-md-5 brand-section gray-bg" ref={sectionRef}>
      <div ref={contentRef}>
        <div className="container">
          <div className="brand-heading">
            <h6>
              <span>Technical Skills</span>
            </h6>
            <h3>Technologies & Tools I Work With</h3>
          </div>
          <div className="skill-categories">
            {categories.map((category) => (
              <div className="skill-category" key={category.title}>
                <div className="skill-category-head">
                  <h4>{category.title}</h4>
                  <span className="skill-count">{category.items.length}</span>
                </div>
                <div className="skill-grid">
                  {category.items.map((item) => (
                    <div className="brand-item" key={item.alt}>
                      {/* The logo is a CSS mask so every icon gets the same theme gradient;
                          the visible label carries the name for screen readers */}
                      <span
                        className="brand-icon"
                        aria-hidden="true"
                        style={{ '--brand-icon': `url(${item.src})` } as React.CSSProperties}
                      />
                      <span className="brand-label">{item.alt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
