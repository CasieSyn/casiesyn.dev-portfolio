'use client'

import { useState, useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import gsap from 'gsap'
import SectionHeading from '@/components/ui/SectionHeading'
import Modal from '@/components/ui/Modal'
import type { ProjectsData, Project } from '@/types'

interface ProjectsProps {
  data: ProjectsData
}

export default function Projects({ data }: ProjectsProps) {
  const [modal, setModal] = useState(false)
  const [modalType, setModalType] = useState<'image' | 'details'>('image')
  const [modalData, setModalData] = useState<Project | null>(null)
  const { sectionHeading, allProjects } = data

  const sectionRef = useRef<HTMLElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Slider reveal
      gsap.fromTo(
        sliderRef.current,
        { y: 50, opacity: 0 },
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleProjectDetails = (item: Project, itemType: 'image' | 'details') => {
    setModalData(item)
    setModalType(itemType)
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
    responsive: [
      {
        breakpoint: 576,
        settings: {
          variableWidth: false,
          slidesToShow: 1,
        },
      },
    ],
  }

  return (
    <>
      <section className="project-section section gray-bg" id="project" ref={sectionRef}>
        <div className="container">
          <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
          <div className="full-width" ref={sliderRef}>
            <Slider {...settings} className="slider-gap-24">
              {allProjects?.map((item) => (
                <div key={item.id} className="project-slide">
                  <div className="project-card" data-cursor-text="View">
                    <div className="project-card-media">
                      <Image
                        src={item.thumbUrl}
                        alt={item.title}
                        width={400}
                        height={200}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span className="project-card-badge">{item.details?.platform || 'Web'}</span>
                      {item.status === 'Live' && (
                        <div className="status-badge">
                          <span className="status-dot" />
                          LIVE
                        </div>
                      )}
                    </div>
                    <div className="project-card-body">
                      <div className="project-card-header">
                        <h5>{item.title}</h5>
                        <button
                          type="button"
                          className="project-card-link"
                          onClick={() => handleProjectDetails(item, 'details')}
                          aria-label={`View details for ${item.title}`}
                        >
                          <Icon icon="bi:box-arrow-up-right" />
                        </button>
                      </div>
                      <p className="project-card-desc">{item.subTitle}</p>
                      <div className="project-card-tags">
                        {item.details?.languages?.split(', ').slice(0, 3).map((tech) => (
                          <span key={tech} className="project-card-tag">
                            <Icon icon="bi:code-slash" /> {tech}
                          </span>
                        ))}
                      </div>
                      <div className="project-card-footer">
                        <button
                          type="button"
                          className="project-card-action"
                          onClick={() => handleProjectDetails(item, 'details')}
                        >
                          <Icon icon="bi:eye" /> View Details
                        </button>
                        {item.details?.url && (
                          <a
                            href={item.details.url.startsWith('http') ? item.details.url : `https://${item.details.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card-action"
                          >
                            <Icon icon="bi:box-arrow-up-right" /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
      {modal && modalData && (
        <div className="mfp-wrap" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="mfp-container">
            <button
              type="button"
              className="mfp-bg"
              onClick={() => setModal(false)}
              aria-label="Close modal"
            />
            <div className="mfp-content">
              <button type="button" className="mfp-close" onClick={() => setModal(false)} aria-label="Close">
                ×
              </button>
              {modalType === 'image' ? (
                <Image
                  src={modalData.thumbUrl}
                  alt={`${modalData.title} project screenshot`}
                  width={800}
                  height={600}
                  style={{ width: '100%', height: 'auto' }}
                />
              ) : (
                <Modal modalData={modalData} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
