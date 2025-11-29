'use client'

import { Icon } from '@iconify/react'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation'
import { Link as ScrollLink } from 'react-scroll'
import SocialBtns from '@/components/ui/SocialBtns'
import type { HeroData, SocialButton } from '@/types'

interface HeroProps {
  data: HeroData
  socialData: SocialButton[]
}

export default function Hero({ data, socialData }: HeroProps) {
  const { imgUrl, name, heading, typingText, description, statusBadge, buttons } = data

  return (
    <section className="home-section" id="home" data-scroll-index={0}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hs-text-box">
              {/* SEO H1 - Hidden visually but crawlable by search engines */}
              <h1 className="sr-only">{heading}</h1>

              <h6 data-aos="fade-up" data-aos-duration="400">
                <span>{name}</span>
              </h6>

              <p className="hero-headline" aria-hidden="true" data-aos="fade-up" data-aos-duration="400">
                Hire me as
              </p>
              <p className="hero-typing" aria-hidden="true" data-aos="fade-up" data-aos-duration="400">
                <TypeAnimation sequence={typingText} speed={1} repeat={Infinity} />
              </p>
              <p
                className="text"
                data-aos="fade-up"
                data-aos-duration="400"
              >
                {description}
              </p>
              {statusBadge && (
                <div
                  className="status-badge mb-3"
                  data-aos="fade-up"
                  data-aos-duration="400"
                  style={{
                    display: 'inline-block',
                    padding: '8px 16px',
                    backgroundColor: 'rgba(46, 213, 115, 0.1)',
                    border: '1px solid rgba(46, 213, 115, 0.3)',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#2ed573',
                  }}
                >
                  {statusBadge}
                </div>
              )}
              <div
                className="btn-bar d-flex align-items-sm-center flex-column flex-sm-row flex-wrap gap-2"
                data-aos="fade-up"
                data-aos-duration="400"
              >
                {buttons &&
                  buttons.map((button, index) =>
                    button.isDownload ? (
                      <a
                        key={index}
                        href={button.url}
                        download
                        className={`px-btn ${button.type === 'secondary' ? 'px-btn-secondary' : ''}`}
                      >
                        <span>{button.text}</span>{' '}
                        <i className="d-flex">
                          <Icon icon="bi:download" />
                        </i>
                      </a>
                    ) : (
                      <ScrollLink
                        key={index}
                        to={button.url}
                        spy={true}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        className={`px-btn ${button.type === 'secondary' ? 'px-btn-secondary' : ''}`}
                      >
                        <span>{button.text}</span>{' '}
                        <i className="d-flex">
                          <Icon icon="bi:arrow-right" />
                        </i>
                      </ScrollLink>
                    )
                  )}
              </div>
              <div
                className="mt-3"
                data-aos="fade-up"
                data-aos-duration="400"
              >
                <SocialBtns
                  socialBtns={socialData}
                  variant="d-flex justify-content-center justify-content-sm-start"
                />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="hs-banner">
              {/* Animated glow effect behind image */}
              <div className="hero-glow">
                <div className="glow-ring glow-ring-1"></div>
                <div className="glow-ring glow-ring-2"></div>
                <div className="glow-ring glow-ring-3"></div>
              </div>
              <Image
                src={imgUrl}
                alt="Casey Sinoy"
                width={600}
                height={600}
                priority
                style={{ width: '100%', height: 'auto' }}
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
