'use client'

import { useState } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import SectionHeading from '@/components/ui/SectionHeading'
import type { CertificatesData, Certificate } from '@/types'

interface CertificatesProps {
  data: CertificatesData
}

export default function Certificates({ data }: CertificatesProps) {
  const [modal, setModal] = useState(false)
  const [modalData, setModalData] = useState<Certificate | null>(null)
  const { sectionHeading, allCertificates } = data

  const handleCertificateClick = (item: Certificate) => {
    setModalData(item)
    setModal(!modal)
  }

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: false,
    autoplaySpeed: 4000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
    variableWidth: true,
  }

  return (
    <>
      <section className="certificates-section section gray-bg" id="certificates">
        <div className="container">
          <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
          <div
            className="full-width"
            data-aos="fade"
            data-aos-duration="400"
          >
            <Slider {...settings} className="slider-gap-24">
              {allCertificates?.map((item, index) => (
                <div key={index} style={{ width: '416px' }}>
                  <div className="certificate-box">
                    <div className="certificate-media">
                      <Image
                        src={item.thumbUrl}
                        alt={item.title}
                        width={400}
                        height={300}
                        style={{ width: '100%', height: 'auto' }}
                      />
                      <span
                        className="gallery-link"
                        onClick={() => handleCertificateClick(item)}
                      >
                        <i>
                          <Icon icon="bi:plus" />
                        </i>
                      </span>
                    </div>
                    <div className="certificate-body">
                      <div className="text">
                        <h5>{item.title}</h5>
                        <span className="issuer">{item.issuer}</span>
                        <span className="date">{item.date}</span>
                      </div>
                      {item.credentialUrl && (
                        <div className="link">
                          <a
                            href={item.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="verify-link"
                            title="Verify Certificate"
                          >
                            <Icon icon="bi:patch-check-fill" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
      {modal && modalData && (
        <div className="mfp-wrap">
          <div className="mfp-container">
            <div className="mfp-bg" onClick={() => setModal(!modal)}></div>
            <div className="mfp-content">
              <button type="button" className="mfp-close" onClick={() => setModal(!modal)}>
                ×
              </button>
              <div className="certificate-modal">
                <Image
                  src={modalData.thumbUrl}
                  alt={modalData.title}
                  width={600}
                  height={450}
                  style={{ width: '100%', height: 'auto' }}
                />
                <div className="certificate-details">
                  <h3>{modalData.title}</h3>
                  <p className="issuer">
                    <Icon icon="bi:building" /> {modalData.issuer}
                  </p>
                  <p className="date">
                    <Icon icon="bi:calendar-event" /> {modalData.date}
                  </p>
                  {modalData.credentialId && (
                    <p className="credential-id">
                      <Icon icon="bi:shield-check" /> Credential ID: {modalData.credentialId}
                    </p>
                  )}
                  {modalData.description && (
                    <p className="description">{modalData.description}</p>
                  )}
                  {modalData.credentialUrl && (
                    <a
                      href={modalData.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-btn px-btn-theme"
                    >
                      <Icon icon="bi:box-arrow-up-right" /> Verify Certificate
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
