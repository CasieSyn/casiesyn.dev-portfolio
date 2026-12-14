import type { ReactNode } from 'react'

interface LotFrameProps {
  // Corner points as percentages of the box, clockwise: [[x, y], ...]
  points: [number, number][]
  children: ReactNode
  className?: string
}

// Clips its content to a surveyed-lot shape and draws the boundary line with
// numbered corner marks. The same frame the hero portrait stands in.
export default function LotFrame({ points, children, className }: LotFrameProps) {
  const clipPath = `polygon(${points.map(([x, y]) => `${x}% ${y}%`).join(', ')})`

  return (
    <div className={`lot-frame${className ? ` ${className}` : ''}`}>
      <div className="lot-frame-media" style={{ clipPath }}>
        {children}
      </div>
      <svg
        className="lot-frame-outline"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon points={points.map(([x, y]) => `${x},${y}`).join(' ')} />
      </svg>
      {points.map(([x, y], i) => (
        <span key={i} className="lot-corner" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
          <b>{i + 1}</b>
        </span>
      ))}
    </div>
  )
}
