'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Icon } from '@iconify/react'

interface TocItem {
  id: string
  title: string
}

interface BlogTableOfContentsProps {
  items: TocItem[]
}

export default function BlogTableOfContents({ items }: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('')
  const [stickyTop, setStickyTop] = useState<number | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const placeholderRef = useRef<HTMLDivElement>(null)

  const OFFSET_TOP = 120

  const update = useCallback(() => {
    // Track active heading
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[]

    const scrollY = window.scrollY + 180

    let current = ''
    for (const heading of headings) {
      if (heading.offsetTop <= scrollY) {
        current = heading.id
      }
    }
    setActiveId(current)

    // Sticky behavior via JS
    if (!placeholderRef.current || !navRef.current) return

    const placeholderTop = placeholderRef.current.getBoundingClientRect().top + window.scrollY
    if (window.scrollY + OFFSET_TOP >= placeholderTop) {
      setStickyTop(OFFSET_TOP)
    } else {
      setStickyTop(null)
    }
  }, [items])

  useEffect(() => {
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [update])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      const top = el.offsetTop - OFFSET_TOP
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  if (items.length === 0) return null

  const isFixed = stickyTop !== null

  return (
    <>
      <div ref={placeholderRef} style={isFixed ? { height: navRef.current?.offsetHeight } : undefined} />
      <nav
        ref={navRef}
        className="blog-toc"
        aria-label="Table of contents"
        style={
          isFixed
            ? { position: 'fixed', top: `${stickyTop}px`, width: placeholderRef.current?.offsetWidth }
            : undefined
        }
      >
        <div className="blog-toc-inner">
          <h3 className="blog-toc-title">
            <Icon icon="bi:list-ul" />
            Table of Contents
          </h3>
          <ul className="blog-toc-list">
            {items.map((item, idx) => (
              <li
                key={item.id}
                className={`blog-toc-item${activeId === item.id ? ' active' : ''}`}
              >
                <a href={`#${item.id}`} onClick={(e) => handleClick(e, item.id)}>
                  <span className="toc-number">{String(idx + 1).padStart(2, '0')}</span>
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  )
}
