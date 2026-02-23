'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import type { Project } from '@/types'

interface ModalProps {
  modalData: Project
}

export default function Modal({ modalData }: ModalProps) {
  const { thumbUrl, title: projectTitle, subTitle, details } = modalData
  const { title, description, type, languages, platform, url, challenge, approach, impact, role } = details
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [iframeError, setIframeError] = useState(false)

  const fullUrl = url ? (url.startsWith('http') ? url : `https://${url}`) : ''
  const isLive = subTitle.toLowerCase().includes('live') && fullUrl

  // Parse languages into array for tech tags
  const techTags = languages ? languages.split(', ').map(lang => lang.trim()) : []

  // Parse description sections
  const parseDescription = (desc: string) => {
    // Clean HTML and normalize
    const cleanDesc = desc
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<strong>/gi, '')
      .replace(/<\/strong>/gi, '')
      .replace(/<[^>]*>/g, '')

    let client = ''
    let challenge = ''
    let result = ''
    const features: string[] = []

    // Extract Client
    const clientMatch = cleanDesc.match(/Client:\s*([^\n]+)/i)
    if (clientMatch) client = clientMatch[1].trim()

    // Extract Challenge
    const challengeMatch = cleanDesc.match(/Challenge:\s*([^\n]+)/i)
    if (challengeMatch) challenge = challengeMatch[1].trim()

    // Extract Result
    const resultMatch = cleanDesc.match(/Result:\s*([^\n]+)/i)
    if (resultMatch) result = resultMatch[1].trim()

    // Extract bullet points (features)
    const bulletMatches = cleanDesc.match(/•\s*([^•\n]+)/g)
    if (bulletMatches) {
      bulletMatches.forEach(match => {
        const cleaned = match.replace(/•\s*/, '').trim()
        if (cleaned.length > 0 && cleaned.length < 100) {
          features.push(cleaned)
        }
      })
    }

    // Build overview
    const overviewParts = []
    if (client) overviewParts.push(client)
    if (challenge) overviewParts.push(challenge)
    const overview = overviewParts.join('. ') || cleanDesc.slice(0, 200)

    return { overview, features, result }
  }

  const { overview, features, result } = parseDescription(description || '')

  return (
    <div className="project-modal">
      {/* Live Preview / Image Section */}
      <div className="modal-preview">
        {isLive && !iframeError ? (
          <div className="preview-iframe-wrapper">
            {!iframeLoaded && (
              <div className="preview-loading">
                <Image
                  src={thumbUrl}
                  alt={projectTitle}
                  width={800}
                  height={450}
                  className="preview-fallback-img"
                />
                <div className="loading-indicator">
                  <Icon icon="svg-spinners:ring-resize" className="spinner" />
                  <span>Loading live preview...</span>
                </div>
              </div>
            )}
            <iframe
              src={fullUrl}
              title={title}
              className="preview-iframe"
              onLoad={() => setIframeLoaded(true)}
              onError={() => setIframeError(true)}
              style={{ opacity: iframeLoaded ? 1 : 0 }}
            />
          </div>
        ) : (
          <div className="preview-image-wrapper">
            <Image
              src={thumbUrl}
              alt={projectTitle}
              width={800}
              height={450}
              className="preview-img"
            />
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="modal-content-body">
        {/* Header */}
        <div className="modal-header-section">
          <h2 className="modal-title">{title}</h2>
          {type && <span className="modal-type-badge">{type}</span>}
        </div>

        {/* Tech Tags */}
        {techTags.length > 0 && (
          <div className="modal-tech-tags">
            {techTags.map((tech, idx) => (
              <span key={idx} className="tech-tag">{tech}</span>
            ))}
          </div>
        )}

        {/* Two Column Layout */}
        <div className="modal-columns">
          {/* Left Column - Case Study & Features */}
          <div className="modal-info-column">
            {/* The Challenge */}
            {(challenge || overview) && (
              <div className="modal-section">
                <h3 className="section-title">
                  <span className="title-accent" />
                  The Challenge
                </h3>
                <p className="section-text">{challenge || overview}</p>
              </div>
            )}

            {/* My Approach */}
            {approach && (
              <div className="modal-section">
                <h3 className="section-title">
                  <span className="title-accent" />
                  My Approach
                </h3>
                <p className="section-text">{approach}</p>
              </div>
            )}

            {/* Solution Delivered */}
            {features.length > 0 && (
              <div className="modal-section">
                <h3 className="section-title">
                  <span className="title-accent" />
                  Solution Delivered
                </h3>
                <div className="features-grid">
                  {features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <Icon icon="bi:check-circle-fill" className="feature-icon" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* The Impact */}
            {(impact || result) && (
              <div className="modal-section">
                <h3 className="section-title">
                  <span className="title-accent" />
                  The Impact
                </h3>
                <p className="section-text">{impact || result}</p>
              </div>
            )}

            {/* Platform & Role Info */}
            <div className="modal-meta">
              {role && (
                <div className="meta-item">
                  <Icon icon="bi:person-badge" />
                  <span>{role}</span>
                </div>
              )}
              {platform && (
                <div className="meta-item">
                  <Icon icon="bi:layers" />
                  <span>{platform}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Actions */}
          <div className="modal-actions-column">
            <h3 className="section-title">
              <span className="title-accent" />
              Actions
            </h3>
            <div className="action-buttons">
              {fullUrl && (
                <a
                  href={fullUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn primary"
                >
                  <Icon icon="bi:box-arrow-up-right" />
                  Live Demo
                </a>
              )}
              <button type="button" className="action-btn secondary" disabled>
                <Icon icon="bi:github" />
                Source Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
