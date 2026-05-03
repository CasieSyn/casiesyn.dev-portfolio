'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export default function Header() {
  const [mobileToggle, setMobileToggle] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Experience', href: '/experience' },
    { label: 'Blog', href: '/blog' },
  ]

  return (
    <header
      className={`header-top-fixed${
        mobileToggle ? ' menu-open' : ''
      }${scrolled ? ' scrolled' : ''}`}
    >
      <div className="header-inner">
        <div className="header-content">
          <div className="logo">
            <Link className="navbar-brand" href="/">
              <Image
                className="logo-light"
                title="Casey Sinoy"
                alt="Casey Sinoy Logo"
                src="/images/cs-logo.png"
                width={50}
                height={50}
                priority
                style={{ maxHeight: '50px', width: 'auto' }}
              />
            </Link>
          </div>
          <nav aria-label="Main navigation">
            <ul className="main-menu" role="menubar">
              {navItems.map((item) => (
                <li key={item.href} role="none">
                  <Link
                    href={item.href}
                    onClick={() => setMobileToggle(false)}
                    role="menuitem"
                    className={
                      item.href === '/'
                        ? pathname === '/' ? 'active' : ''
                        : pathname.startsWith(item.href) ? 'active' : ''
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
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
            </a>
            <Link
              href="/#contactus"
              onClick={() => setMobileToggle(false)}
              className="nav-cta d-none d-lg-inline-flex"
            >
              <span>Let&apos;s Talk</span>
            </Link>
            <button
              className="toggler-menu d-lg-none"
              onClick={() => setMobileToggle(!mobileToggle)}
              aria-label="Toggle navigation menu"
            >
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
