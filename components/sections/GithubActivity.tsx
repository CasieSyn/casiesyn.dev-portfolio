'use client'

import dynamic from 'next/dynamic'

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
  return (
    <div className="py-5 github-activity-section">
      <div className="container">
        <div className="github-activity-heading">
          <div className="section-heading">
            <p className="mini-title">
              {index && <span className="mini-index">{index}</span>}
              <span>Open Source</span>
            </p>
            <h2>Code activity</h2>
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
  )
}
