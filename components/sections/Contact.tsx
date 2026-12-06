'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'
import SocialBtns from '@/components/ui/SocialBtns'
import ContactInfo from '@/components/ui/ContactInfo'
import ContactForm from '@/components/ui/ContactForm'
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
        { y: 30, opacity: 0 },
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
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.2,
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
        <div className="contactus-box rounded overflow-hidden gray-bg">
          <div className="row g-0 p-4 p-lg-5">
            <div className="col-lg-4" />
            <div className="col-lg-8">
              <div className="contactus-title" ref={titleRef}>
                <h5>{sectionHeading.title}</h5>
                <p className="m-0">{sectionHeading.subTitle}</p>
              </div>
            </div>
          </div>
          <div className="row g-0 contactus-form p-4 p-lg-5 flex-row-reverse" ref={formRef}>
            <div className="col-lg-8">
              <div className="contact-form">
                <ContactForm fallbackEmail={fallbackEmail} />
              </div>
            </div>
            <div className="col-lg-4 pe-md-5">
              <div className="contact-banner d-none d-lg-block">
                <Image
                  src={contactImg}
                  alt="Illustration of person working on laptop"
                  width={400}
                  height={400}
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              <ContactInfo contactInfoData={contactInfo} />
              <SocialBtns socialBtns={socialData} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
