'use client'

import { useState } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Slider from 'react-slick'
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

  const handleProjectDetails = (item: Project, itemType: 'image' | 'details') => {
    setModalData(item)
    setModalType(itemType)
    setModal(!modal)
  }

  const settings = {
    dots: true,
    arrows: false,
    infinite: allProjects && allProjects.length > 3,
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
      <section className="project-section section gray-bg" id="project">
        <div className="container">
          <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
          <div
            className="full-width"
            data-aos="fade-up"
            data-aos-duration="400"
          >
            <Slider {...settings} className="slider-gap-24">
              {allProjects?.map((item, index) => (
                <div key={index} className="project-slide">
                  <div className="project-box">
                    <div className="project-media">
                      <Image
                        src={item.thumbUrl}
                        alt={item.title}
                        width={400}
                        height={300}
                        style={{ width: '100%', height: 'auto' }}
                      />
                      <span
                        className="gallery-link"
                        onClick={() => handleProjectDetails(item, 'image')}
                      >
                        <i>
                          <Icon icon="bi:plus" />
                        </i>
                      </span>
                    </div>
                    <div className="project-body">
                      <div className="text">
                        <h5>{item.title}</h5>
                        <span>{item.subTitle}</span>
                      </div>
                      <div className="link">
                        <span
                          className="p-link"
                          onClick={() => handleProjectDetails(item, 'details')}
                        >
                          <Icon icon="bi:arrow-right" />
                        </span>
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
        <div className="mfp-wrap">
          <div className="mfp-container">
            <div className="mfp-bg" onClick={() => setModal(!modal)}></div>
            <div className="mfp-content">
              <button type="button" className="mfp-close" onClick={() => setModal(!modal)}>
                ×
              </button>
              {modalType === 'image' ? (
                <Image
                  src={modalData.thumbUrl}
                  alt="Thumbnail"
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
