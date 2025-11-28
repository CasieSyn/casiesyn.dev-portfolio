import { Icon } from '@iconify/react';
import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Link as ScrollLink } from 'react-scroll';
import SocialBtns from './SocialBtns';

export default function Hero({ data, socialData }) {
  const { imgUrl, name, heading, typingText, description, statusBadge, buttons } =
    data;
  return (
    <section className="home-section" id="home" data-scroll-index={0}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="hs-text-box">
              <h6 data-aos="fade-up" data-aos-duration="1200">
                <span>{name}</span>
              </h6>

              <h1
                data-aos="fade-up"
                data-aos-duration="1200"
                data-aos-delay="100"
              >
                {heading}
              </h1>
              <h2
                data-aos="fade-up"
                data-aos-duration="1200"
                data-aos-delay="200"
              >
                <TypeAnimation
                  sequence={typingText}
                  speed={0}
                  repeat={Infinity}
                />
              </h2>
              <p
                className="text"
                data-aos="fade-up"
                data-aos-duration="1200"
                data-aos-delay="300"
              >
                {description}
              </p>
              {statusBadge && (
                <div
                  className="status-badge mb-3"
                  data-aos="fade-up"
                  data-aos-duration="1200"
                  data-aos-delay="350"
                  style={{
                    display: 'inline-block',
                    padding: '8px 16px',
                    backgroundColor: 'rgba(46, 213, 115, 0.1)',
                    border: '1px solid rgba(46, 213, 115, 0.3)',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#2ed573'
                  }}
                >
                  {statusBadge}
                </div>
              )}
              <div
                className="btn-bar d-flex align-items-sm-center flex-column flex-sm-row flex-wrap gap-3"
                data-aos="fade-up"
                data-aos-duration="1200"
                data-aos-delay="400"
              >
                {buttons && buttons.map((button, index) => (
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
                ))}
              </div>
              <div
                className="mt-4"
                data-aos="fade-up"
                data-aos-duration="1200"
                data-aos-delay="500"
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
              <img src={imgUrl} title alt="Admin" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
