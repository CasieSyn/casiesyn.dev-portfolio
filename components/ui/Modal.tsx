'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import parser from 'html-react-parser'
import type { Project } from '@/types'

interface ModalProps {
  modalData: Project
}

export default function Modal({ modalData }: ModalProps) {
  const { thumbUrl, details } = modalData
  const { title, description, type, languages, platform, country, url } = details
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const fullUrl = url ? (url.startsWith('http') ? url : `https://${url}`) : ''

  return (
    <div className="px-modal">
      <div className="single-project-box">
        <div className="row align-items-start">
          <div className="col-lg-7">
            {fullUrl ? (
              <div className={`live-preview-container ${isMobile ? 'mobile-view' : 'desktop-view'}`}>
                {!iframeLoaded && (
                  <div className="iframe-loading">
                    <Image
                      className="border"
                      src={thumbUrl}
                      alt="Thumbnail"
                      width={600}
                      height={400}
                      style={{ width: '100%', height: 'auto', opacity: 0.5 }}
                    />
                    <div className="loading-overlay">Loading live preview...</div>
                  </div>
                )}
                <iframe
                  src={fullUrl}
                  title={title}
                  className="live-preview-iframe"
                  onLoad={() => setIframeLoaded(true)}
                  style={{ display: iframeLoaded ? 'block' : 'none' }}
                />
              </div>
            ) : (
              <div className="mockup-preview-container">
                <Image
                  className="border mockup-image"
                  src={thumbUrl}
                  alt="Thumbnail"
                  width={600}
                  height={400}
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
            )}
          </div>
          <div className="col-lg-5 pt-4 pt-lg-0">
            {title && <h4>{parser(title)}</h4>}
            {description && <p>{parser(description)}</p>}
            <div className="about-content">
              <ul>
                {type && (
                  <li className="d-flex">
                    <span className="col-4 col-lg-3">Type:</span>
                    <span>{type}</span>
                  </li>
                )}
                {languages && (
                  <li className="d-flex">
                    <span className="col-4 col-lg-3">Languages:</span>
                    <span>{languages}</span>
                  </li>
                )}
                {platform && (
                  <li className="d-flex">
                    <span className="col-4 col-lg-3">Platform:</span>
                    <span>{platform}</span>
                  </li>
                )}
                {country && (
                  <li className="d-flex">
                    <span className="col-4 col-lg-3">Country:</span>
                    <span>{country}</span>
                  </li>
                )}
                {url && (
                  <li className="d-flex">
                    <span className="col-4 col-lg-3">Live URL:</span>
                    <a href={url.startsWith('http') ? url : `https://${url}`} target="_blank" rel="noopener noreferrer">{url}</a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
