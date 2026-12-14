'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import parser from 'html-react-parser'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import SocialBtns from '@/components/ui/SocialBtns'
import ContactInfo from '@/components/ui/ContactInfo'
import ContactForm from '@/components/ui/ContactForm'
import LotFrame from '@/components/ui/LotFrame'
import type { ContactData, SocialButton } from '@/types'

interface ContactProps {
  data: ContactData
  socialData: SocialButton[]
}

export default function Contact({ data, socialData }: ContactProps) {
  const { sectionHeading, contactImg, contactInfo } = data
  const fallbackEmail = contactInfo.find((item) => item.email)?.email
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Form reveal
      gsap.fromTo(
        formRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="contactus" className="section contactus-section" ref={sectionRef}>
      <div className="container">
        <div className="contactus-box">
          <div className="contactus-aside">
            <LotFrame
              className="contact-banner"
              points={[
                [6, 0],
                [100, 6],
                [92, 100],
                [0, 92],
              ]}
            >
              <Image
                src={contactImg}
                alt="Casey Sinoy"
                width={400}
                height={514}
                sizes="(max-width: 991px) 0px, 300px"
              />
            </LotFrame>
            <ContactInfo contactInfoData={contactInfo} />
            <SocialBtns socialBtns={socialData} />
          </div>
          <div className="contactus-main">
            <div className="contactus-title" ref={titleRef}>
              <p className="mini-title">
                <span className="mini-index">07</span>
                <span>Contact</span>
              </p>
              <h2>{parser(sectionHeading.title)}</h2>
              <p className="contactus-sub">{sectionHeading.subTitle}</p>
            </div>
            <div className="contact-form" ref={formRef}>
              <ContactForm fallbackEmail={fallbackEmail} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
