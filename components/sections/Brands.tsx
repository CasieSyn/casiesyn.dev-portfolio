'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import type { Brand } from '@/types'

interface BrandsProps {
  data: Brand[]
}

export default function Brands({ data }: BrandsProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Pause marquee CSS animations when off-screen to reduce CPU/GPU work
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const marquees = section.querySelectorAll<HTMLElement>('.marquee-content')
    // Start paused
    marquees.forEach((el) => { el.style.animationPlayState = 'paused' })

    const observer = new IntersectionObserver(
      ([entry]) => {
        const state = entry.isIntersecting ? 'running' : 'paused'
        marquees.forEach((el) => { el.style.animationPlayState = state })
      },
      { threshold: 0 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const midpoint = Math.ceil(data.length / 2)
  const row1 = data.slice(0, midpoint)
  const row2 = data.slice(midpoint)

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
        </div>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            <div className="marquee-content">
              {[...row1, ...row1, ...row1].map((item, index) => (
                <div className="brand-item" key={index}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={60}
                    height={60}
                    style={{
                      maxHeight: '60px',
                      width: 'auto',
                      objectFit: 'contain',
                    }}
                    className="brand-icon"
                  />
                  <span className="brand-label">{item.alt}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="marquee-track marquee-reverse">
            <div className="marquee-content">
              {[...row2, ...row2, ...row2].map((item, index) => (
                <div className="brand-item" key={index}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={60}
                    height={60}
                    style={{
                      maxHeight: '60px',
                      width: 'auto',
                      objectFit: 'contain',
                    }}
                    className="brand-icon"
                  />
                  <span className="brand-label">{item.alt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
