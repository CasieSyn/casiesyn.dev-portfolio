'use client'

import { useEffect, useRef } from 'react'
import Slider from 'react-slick'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Brand } from '@/types'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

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

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 1500,
    slidesToShow: 6,
    slidesToScroll: 1,
    initialSlide: 0,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  }

  return (
    <div className="py-4 py-md-5 brand-section gray-bg" style={{ position: 'relative', zIndex: 10 }} ref={sectionRef}>
      <div className="container" ref={contentRef}>
        <div className="text-center mb-4">
          <h6
            style={{
              color: '#666',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            <span>Technical Skills</span>
          </h6>
          <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#333' }}>
            Technologies & Tools I Work With
          </h3>
        </div>
        <Slider {...settings} className="slider-gap-50">
          {data.map((item, index) => (
            <div key={index}>
              <div
                className="pt-3 pb-3 text-center d-flex align-items-center justify-content-center w-100 brand-item"
                style={{ height: '80px' }}
              >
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
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  )
}
