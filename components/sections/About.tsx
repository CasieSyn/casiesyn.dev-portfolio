'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import parser from 'html-react-parser'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import type { AboutData } from '@/types'

interface AboutProps {
  data: AboutData
  techCount?: number
}

export default function About({ data, techCount }: AboutProps) {
  const { imgSrc, miniTitle, title, description, philosophy, funfacts, btnText, btnUrl } = data

  // Make tech count dynamic if provided
  const dynamicFunfacts = funfacts.map((item) => {
    if (item.title === 'Technologies Used' && techCount) {
      return { ...item, number: techCount }
    }
    return item
  })

  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      // Single ScrollTrigger for section entrance (image + text + effects)
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })

      entranceTl
        .fromTo(imageRef.current, { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0)
        .fromTo(textRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.1)
        .fromTo('.effect-1 img, .effect-2 img', { scale: 0, opacity: 0, rotation: -180 }, { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: 'back.out(1.7)', stagger: 0.2 }, 0.2)

      // Stats area with its own ScrollTrigger
      if (statsRef.current) {
        const statBoxes = statsRef.current.querySelectorAll('.r-box')

        // Set initial state immediately
        gsap.set(statBoxes, { y: 30, opacity: 0, scale: 0.95 })

        const statsTl = gsap.timeline({
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        })

        statsTl.to(
          statBoxes,
          { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)' },
          0
        )

        // Number counter animations — use data directly, not DOM text
        dynamicFunfacts.forEach((item, i) => {
          const box = statBoxes[i]
          if (!box) return
          const numberEl = box.querySelector('h3')
          if (!numberEl) return

          const targetNumber = item.number
          const hasPlus = item.showPlus !== false
          let lastValue = -1

          statsTl.fromTo(
            { val: 0 },
            { val: targetNumber },
            {
              duration: 1.5,
              ease: 'power2.out',
              snap: { val: 1 },
              onUpdate: function () {
                const current = Math.round(this.targets()[0].val)
                if (current !== lastValue) {
                  lastValue = current
                  numberEl.innerHTML = `${current}${hasPlus ? '<span>+</span>' : ''}`
                }
              },
            },
            i * 0.1
          )
        })
      }

      // The counters write innerHTML, which mm.revert() can't undo. Put the real
      // numbers back if the animation is torn down (e.g. reduced motion turned on).
      return () => {
        statsRef.current?.querySelectorAll('.r-box h3').forEach((numberEl, i) => {
          const item = dynamicFunfacts[i]
          if (item) numberEl.innerHTML = `${item.number}${item.showPlus !== false ? '<span>+</span>' : ''}`
        })
      }
    })

    return () => mm.revert()
  }, [dynamicFunfacts])

  const handleScrollTo = (target: string) => {
    const element = document.querySelector(`#${target}`)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="about-section section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="effect-1" aria-hidden="true">
          <Image src="/images/effects/effect-1.svg" alt="" width={200} height={200} />
        </div>
        <div className="effect-2" aria-hidden="true">
          <Image src="/images/effects/effect-2.svg" alt="" width={200} height={200} />
        </div>
        <div className="about-grid">
          <div className="about-image-col" ref={imageRef}>
            <div className="about-banner">
              <Image
                src={imgSrc}
                alt="About Casey Sinoy"
                width={500}
                height={600}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
          <div className="about-content-col">
            <div className="about-text" ref={textRef}>
              <div className="section-heading">
                {miniTitle && (
                  <h6>
                    <span>{miniTitle}</span>
                  </h6>
                )}
                {title && <h2>{parser(title)}</h2>}
              </div>
              <p>{description}</p>
              {philosophy && (
                <p className="about-philosophy">
                  <em>{philosophy}</em>
                </p>
              )}
              <div className="btn-bar">
                <button
                  onClick={() => handleScrollTo(btnUrl)}
                  className="px-btn"
                  data-cursor-text="View"
                >
                  <span>{btnText}</span>{' '}
                  <i>
                    <Icon icon="bi:arrow-right" />
                  </i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="review-box" ref={statsRef}>
          {dynamicFunfacts?.map((item, index) => (
            <div className="r-box" key={index}>
              <h3>
                {item.number}
                {item.showPlus !== false && <span>+</span>}
              </h3>
              <label>{item.title}</label>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
