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

const MOBILE_BREAKPOINT = 991

export default function BlogTableOfContents({ items }: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('')
  const [stickyTop, setStickyTop] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const placeholderRef = useRef<HTMLDivElement>(null)
  const boundaryRef = useRef<HTMLElement | null>(null)

  const OFFSET_TOP = 120

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    boundaryRef.current = document.querySelector<HTMLElement>('.blog-detail-content')
  }, [])

  const update = useCallback(() => {
    // Track active heading
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[]

    // A clicked heading stops 190px from the top: its 110px scroll-margin-top
    // (_blog.scss) plus the 80px offset in AnimationProvider. This line must sit
    // below that, or the item before the clicked one is highlighted.
    const scrollY = window.scrollY + 200

    let current = ''
    for (const heading of headings) {
      if (heading.offsetTop <= scrollY) {
        current = heading.id
      }
    }
    setActiveId(current)

    // Sticky behavior via JS — only on desktop
    if (isMobile || !placeholderRef.current || !navRef.current) {
      setStickyTop(null)
      return
    }

    const placeholderTop = placeholderRef.current.getBoundingClientRect().top + window.scrollY
    if (window.scrollY + OFFSET_TOP < placeholderTop) {
      setStickyTop(null)
      return
    }

    // Bound the sticky position so the TOC never extends below the article content
    let topPx = OFFSET_TOP
    if (boundaryRef.current) {
      const boundaryBottom = boundaryRef.current.getBoundingClientRect().bottom
      const maxTop = boundaryBottom - navRef.current.offsetHeight
      if (maxTop < OFFSET_TOP) {
        topPx = maxTop
      }
    }
    setStickyTop(topPx)
  }, [items, isMobile])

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
    if (isMobile) setIsOpen(false)
  }

  if (items.length === 0) return null

  const isFixed = stickyTop !== null

  return (
    <>
      <div ref={placeholderRef} style={isFixed ? { height: navRef.current?.offsetHeight } : undefined} />
      <nav
        ref={navRef}
        className={`blog-toc${isMobile ? ' blog-toc--mobile' : ''}`}
        aria-label="Table of contents"
        style={
          isFixed && !isMobile
            ? { position: 'fixed', top: `${stickyTop}px`, width: placeholderRef.current?.offsetWidth }
            : undefined
        }
      >
        <div className="blog-toc-inner">
          <h3
            className="blog-toc-title"
            onClick={() => isMobile && setIsOpen(!isOpen)}
            style={isMobile ? { cursor: 'pointer', marginBottom: isOpen ? undefined : 0, paddingBottom: isOpen ? undefined : 0, borderBottom: isOpen ? undefined : 'none' } : undefined}
          >
            <Icon icon="bi:list-ul" />
            Table of Contents
            {isMobile && (
              <Icon
                icon={isOpen ? 'bi:chevron-up' : 'bi:chevron-down'}
                className="toc-toggle-icon"
              />
            )}
          </h3>
          {(!isMobile || isOpen) && (
            <ul className="blog-toc-list">
              {items.map((item) => (
                <li
                  key={item.id}
                  className={`blog-toc-item${activeId === item.id ? ' active' : ''}`}
                >
                  <a href={`#${item.id}`} onClick={(e) => handleClick(e, item.id)}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </>
  )
}
