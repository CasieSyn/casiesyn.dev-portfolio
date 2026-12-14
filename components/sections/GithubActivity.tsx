'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { MOTION_OK } from '@/lib/motion'

// The calendar reads window/matchMedia during render, so its server HTML never
// matches the client's — render it on the client only to avoid a hydration error.
const GitHubCalendar = dynamic(
  () => import('react-github-calendar').then((mod) => mod.GitHubCalendar),
  { ssr: false, loading: () => <div style={{ minHeight: 170 }} /> }
)

interface GithubActivityProps {
  username: string
  // Two-digit section number for the heading, e.g. "03"
  index?: string
}

// Brand-blue theme matching the site's --px-theme accents
// First color is the "empty day" — needs enough contrast against the card bg
const theme = {
  light: ['#1a2942', '#0e4a7a', '#1878c4', '#3ba9ff', '#7fd4ff'],
  dark: ['#1a2942', '#0e4a7a', '#1878c4', '#3ba9ff', '#7fd4ff'],
}

export default function GithubActivity({ username, index }: GithubActivityProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <div className="py-5 github-activity-section" ref={sectionRef}>
      <div ref={contentRef}>
        <div className="container">
          <div className="github-activity-heading">
            <div className="section-heading">
              <p className="mini-title">
                {index && <span className="mini-index">{index}</span>}
                <span>Open Source</span>
              </p>
              <h2>
                Code <span>activity</span>
              </h2>
            </div>
            <p className="github-activity-caption">
              Live from GitHub —{' '}
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{username}
              </a>
            </p>
          </div>
          <div className="github-activity-card">
            <GitHubCalendar
              username={username}
              colorScheme="dark"
              theme={theme}
              blockSize={12}
              blockMargin={4}
              fontSize={13}
              showColorLegend
              showMonthLabels
              showTotalCount
            />
          </div>
        </div>
      </div>
    </div>
  )
}
