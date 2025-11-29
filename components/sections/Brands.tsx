'use client'

import Slider from 'react-slick'
import Image from 'next/image'
import type { Brand } from '@/types'

interface BrandsProps {
  data: Brand[]
}

export default function Brands({ data }: BrandsProps) {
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
    <div className="py-4 py-md-5 brand-section gray-bg" style={{ position: 'relative', zIndex: 10 }}>
      <div
        className="container"
        data-aos="fade-up"
        data-aos-duration="400"
      >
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
                className="pt-3 pb-3 text-center d-flex align-items-center justify-content-center w-100"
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
                    filter: 'grayscale(100%)',
                    opacity: '0.7',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.filter = 'grayscale(0%)'
                    target.style.opacity = '1'
                  }}
                  onMouseLeave={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.filter = 'grayscale(100%)'
                    target.style.opacity = '0.7'
                  }}
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  )
}
