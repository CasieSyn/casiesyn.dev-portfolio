'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import gsap from 'gsap'
import SectionHeading from '@/components/ui/SectionHeading'
import type { PersonalProjectsData, PersonalProject } from '@/types'

interface PersonalProjectsProps {
  data: PersonalProjectsData
}

export default function PersonalProjects({ data }: PersonalProjectsProps) {
  const { sectionHeading, allProjects } = data
  const sectionRef = useRef<HTMLElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  const [modal, setModal] = useState(false)
  const [modalData, setModalData] = useState<PersonalProject | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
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

  const handleViewDetails = (project: PersonalProject) => {
    setModalData(project)
    setModal(true)
  }

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: false,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
  }

  return (
    <>
      <section
        className="section personal-projects-section"
        id="personal-projects"
        ref={sectionRef}
      >
        <div className="container">
          <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
          <p className="section-description">
            Side projects where I experiment, learn, and build things that solve real problems — no client briefs, just curiosity and code.
          </p>
          <div className="personal-projects-slider" ref={sliderRef}>
            <Slider {...settings}>
              {allProjects?.map((project) => (
                <div key={project.id}>
                  <div
                    className={`personal-project-card${project.status === 'Coming Soon' ? ' coming-soon-card' : ''}${project.featured ? ' personal-project-card--featured' : ''}`}
                  >
                    <div className="personal-project-card-glow" />
                    <div className="personal-project-card-border" />
                    <div className="personal-project-card-inner">
                      <div className="personal-project-left">
                        <div className="personal-project-image">
                          <div className="image-wrapper">
                            {project.thumbUrl ? (
                              <Image
                                src={project.thumbUrl}
                                alt={project.title}
                                width={600}
                                height={400}
                                className="project-thumb"
                              />
                            ) : (
                              <div className="project-thumb-placeholder">
                                <Icon icon="bi:image" />
                                <span>Preview Coming Soon</span>
                              </div>
                            )}
                            {project.featured && (
                              <div className="featured-badge">
                                <Icon icon="bi:star-fill" />
                                Featured
                              </div>
                            )}
                            <div className={`status-badge${project.status === 'Coming Soon' ? ' status-coming-soon' : project.status === 'In Development' ? ' status-development' : project.status === 'Offline' ? ' status-offline' : ''}`}>
                              <span className="status-dot" />
                              {project.status}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="personal-project-content">
                        <div className="project-header">
                          <h3 className="project-title">{project.title}</h3>
                          <p className="project-tagline">{project.tagline}</p>
                          <p className="project-description">{project.description}</p>
                        </div>
                        <div className="project-tech">
                          {project.techStack.map((tech, idx) => (
                            <span className="tech-tag" key={idx}>
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="project-actions">
                          <button
                            type="button"
                            className="btn-view-details"
                            onClick={() => handleViewDetails(project)}
                          >
                            <Icon icon="bi:eye" />
                            View Details
                          </button>
                          {project.status !== 'Coming Soon' && project.status !== 'Offline' && project.liveUrl && project.liveUrl !== '#' ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-live-demo"
                            >
                              <Icon icon="bi:box-arrow-up-right" />
                              Live Demo
                            </a>
                          ) : project.status === 'Coming Soon' ? (
                            <span className="btn-coming-soon">
                              <Icon icon="bi:clock" />
                              Coming Soon
                            </span>
                          ) : project.status === 'Offline' ? (
                            <span className="btn-coming-soon">
                              <Icon icon="bi:x-circle" />
                              Offline
                            </span>
                          ) : null}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-github"
                            >
                              <Icon icon="bi:github" />
                              Source Code
                            </a>
                          )}
                        </div>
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
        <div className="mfp-wrap" role="dialog" aria-modal="true" aria-labelledby="pp-modal-title">
          <div className="mfp-container">
            <button
              type="button"
              className="mfp-bg"
              onClick={() => setModal(false)}
              aria-label="Close modal"
            />
            <div className="mfp-content">
              <button type="button" className="mfp-close" onClick={() => setModal(false)} aria-label="Close">
                &times;
              </button>
              <div className="project-modal">
                <div className="modal-preview">
                  {modalData.thumbUrl ? (
                    <div className="preview-image-wrapper">
                      <Image
                        src={modalData.thumbUrl}
                        alt={modalData.title}
                        width={800}
                        height={450}
                        className="preview-img"
                      />
                    </div>
                  ) : (
                    <div className="project-thumb-placeholder" style={{ height: '100%' }}>
                      <Icon icon="bi:image" />
                      <span>Preview Coming Soon</span>
                    </div>
                  )}
                </div>
                <div className="modal-content-body">
                  <div className="modal-header-section">
                    <h2 id="pp-modal-title" className="modal-title">{modalData.title}</h2>
                    <span className="modal-type-badge">
                      {modalData.status}
                    </span>
                  </div>
                  <div className="modal-tech-tags">
                    {modalData.techStack.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="modal-columns">
                    <div className="modal-info-column">
                      {/* The Challenge */}
                      {modalData.challenge && (
                        <div className="modal-section">
                          <h3 className="section-title">
                            <span className="title-accent" />
                            The Challenge
                          </h3>
                          <p className="section-text">{modalData.challenge}</p>
                        </div>
                      )}

                      {/* Overview */}
                      <div className="modal-section">
                        <h3 className="section-title">
                          <span className="title-accent" />
                          Overview
                        </h3>
                        <p className="section-text">{modalData.tagline}. {modalData.description}</p>
                      </div>

                      {/* My Approach */}
                      {modalData.approach && (
                        <div className="modal-section">
                          <h3 className="section-title">
                            <span className="title-accent" />
                            My Approach
                          </h3>
                          <p className="section-text">{modalData.approach}</p>
                        </div>
                      )}

                      {/* Key Features */}
                      <div className="modal-section">
                        <h3 className="section-title">
                          <span className="title-accent" />
                          Key Features
                        </h3>
                        <div className="features-grid">
                          {modalData.features.map((feature, idx) => (
                            <div key={idx} className="feature-item">
                              <Icon icon="bi:check-circle-fill" className="feature-icon" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* The Impact */}
                      {modalData.impact && (
                        <div className="modal-section">
                          <h3 className="section-title">
                            <span className="title-accent" />
                            The Impact
                          </h3>
                          <p className="section-text">{modalData.impact}</p>
                        </div>
                      )}
                    </div>
                    <div className="modal-actions-column">
                      <h3 className="section-title">
                        <span className="title-accent" />
                        Actions
                      </h3>
                      <div className="action-buttons">
                        {modalData.status !== 'Coming Soon' && modalData.status !== 'Offline' && modalData.liveUrl && modalData.liveUrl !== '#' && (
                          <a
                            href={modalData.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-btn primary"
                          >
                            <Icon icon="bi:box-arrow-up-right" />
                            Live Demo
                          </a>
                        )}
                        {modalData.githubUrl ? (
                          <a
                            href={modalData.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-btn secondary"
                          >
                            <Icon icon="bi:github" />
                            Source Code
                          </a>
                        ) : (
                          <button type="button" className="action-btn secondary" disabled>
                            <Icon icon="bi:github" />
                            Source Code
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
