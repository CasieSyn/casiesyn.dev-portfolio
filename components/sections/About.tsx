'use client'

import { Icon } from '@iconify/react'
import Image from 'next/image'
import parser from 'html-react-parser'
import { Link as ScrollLink } from 'react-scroll'
import type { AboutData } from '@/types'

interface AboutProps {
  data: AboutData
}

export default function About({ data }: AboutProps) {
  const { imgSrc, miniTitle, title, description, funfacts, btnText, btnUrl } = data

  return (
    <section className="about-section section" id="about">
      <div className="container">
        <div className="effect-1">
          <Image
            src="/images/effect-1.svg"
            alt="Shape"
            width={200}
            height={200}
            data-aos="zoom-in"
            data-aos-duration="400"
          />
        </div>
        <div className="effect-2">
          <Image
            src="/images/effect-2.svg"
            alt="Shape"
            width={200}
            height={200}
            data-aos="zoom-in"
            data-aos-duration="400"
          />
        </div>
        <div className="row align-items-center justify-content-center gy-5">
          <div
            className="col-lg-6 col-xl-5"
            data-aos="fade-right"
            data-aos-duration="400"
          >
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
            <div
              className="about-text"
              data-aos="fade-up"
              data-aos-duration="400"
            >
              <div className="section-heading">
                {miniTitle && (
                  <h6>
                    <span>{miniTitle}</span>
                  </h6>
                )}

                {title && <h2>{parser(title)}</h2>}
              </div>
              <p>{description}</p>
              <div className="review-box">
                {funfacts?.map((item, index) => (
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
                <ScrollLink
                  to={btnUrl}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={300}
                  className="px-btn"
                >
                  <span>{btnText}</span>{' '}
                  <i>
                    <Icon icon="bi:arrow-right" />
                  </i>
                </ScrollLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
