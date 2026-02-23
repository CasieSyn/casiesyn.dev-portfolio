'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import parser from 'html-react-parser'
import gsap from 'gsap'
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
    const ctx = gsap.context(() => {
      // Image parallax and reveal
      gsap.fromTo(
        imageRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Text content reveal
      gsap.fromTo(
        textRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Stats counter animation with stagger
      if (statsRef.current) {
        const statBoxes = statsRef.current.querySelectorAll('.r-box')
        gsap.fromTo(
          statBoxes,
          { y: 30, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )

        // Animate numbers
        statBoxes.forEach((box) => {
          const numberEl = box.querySelector('h3')
          if (numberEl) {
            const text = numberEl.textContent || ''
            const numberMatch = text.match(/\d+/)
            if (numberMatch) {
              const targetNumber = parseInt(numberMatch[0])
              gsap.fromTo(
                { val: 0 },
                { val: targetNumber },
                {
                  duration: 1.5,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: box,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                  },
                  onUpdate: function () {
                    const current = Math.round(this.targets()[0].val)
                    numberEl.innerHTML = text.replace(/\d+/, current.toString())
                  },
                }
              )
            }
          }
        })
      }

      // Decorative effects
      gsap.fromTo(
        '.effect-1 img, .effect-2 img',
        { scale: 0, opacity: 0, rotation: -180 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1,
          ease: 'back.out(1.7)',
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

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
          <Image
            src="/images/effect-1.svg"
            alt=""
            width={200}
            height={200}
          />
        </div>
        <div className="effect-2" aria-hidden="true">
          <Image
            src="/images/effect-2.svg"
            alt=""
            width={200}
            height={200}
          />
        </div>
        <div className="row align-items-center justify-content-center gy-5">
          <div className="col-lg-6 col-xl-5" ref={imageRef}>
            <div className="about-banner text-center">
              <Image
                src={imgSrc}
                alt="About Casey Sinoy"
                width={500}
                height={500}
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
          </div>
          <div className="col-lg-6 col-xl-5 px-lg-5">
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
      </div>
    </section>
  )
}
