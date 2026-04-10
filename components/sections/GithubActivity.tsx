'use client'

import { useEffect, useRef } from 'react'
import { GitHubCalendar } from 'react-github-calendar'
import gsap from 'gsap'

interface GithubActivityProps {
  username: string
}

// Brand-blue theme matching the site's --px-theme accents
// First color is the "empty day" — needs enough contrast against the card bg
const theme = {
  light: ['#1a2942', '#0e4a7a', '#1878c4', '#3ba9ff', '#7fd4ff'],
  dark: ['#1a2942', '#0e4a7a', '#1878c4', '#3ba9ff', '#7fd4ff'],
}

export default function GithubActivity({ username }: GithubActivityProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="py-5 github-activity-section" ref={sectionRef}>
      <div ref={contentRef}>
        <div className="container">
          <div className="github-activity-heading">
            <h6>
              <span>Open Source</span>
            </h6>
            <h3>
              Code <span>Activity</span>
            </h3>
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
