'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Icon } from '@iconify/react'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Blog', href: '/blog' },
]

export default function Header() {
  const [mobileToggle, setMobileToggle] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    handleScroll()
    // passive: the handler never blocks scrolling
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!mobileToggle) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileToggle(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileToggle])

  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header
      className={`header-top-fixed${
        mobileToggle ? ' menu-open' : ''
      }${scrolled ? ' scrolled' : ''}`}
    >
      <div className="header-inner">
        <div className="header-content">
          <div className="logo">
            <Link className="navbar-brand" href="/" aria-label="Casey Sinoy, home">
              <Image
                className="logo-light"
                alt=""
                src="/images/cs-logo.png"
                width={44}
                height={44}
                priority
                style={{ maxHeight: '44px', width: 'auto' }}
              />
            </Link>
          </div>
          <nav aria-label="Main navigation">
            <ul className="main-menu" id="main-menu">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileToggle(false)}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {/* Phone only: the two header buttons are hidden there, so repeat them in the menu */}
              <li className="d-lg-none">
                <a href="/resume/casey-sinoy-resume.pdf" target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </li>
              <li className="d-lg-none">
                <Link href="/#contactus" onClick={() => setMobileToggle(false)}>
                  Let&apos;s Talk
                </Link>
              </li>
            </ul>
          </nav>
          <div className="header-actions">
            <a
              href="/resume/casey-sinoy-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-btn-resume d-none d-lg-inline-flex"
            >
              Resume
              <Icon icon="bi:arrow-up-right" aria-hidden="true" />
            </a>
            <Link
              href="/#contactus"
              onClick={() => setMobileToggle(false)}
              className="nav-cta d-none d-lg-inline-flex"
            >
              Let&apos;s Talk
            </Link>
            <button
              type="button"
              className="toggler-menu d-lg-none"
              onClick={() => setMobileToggle(!mobileToggle)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileToggle}
              aria-controls="main-menu"
            >
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
