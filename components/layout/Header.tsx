'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Link as ScrollLink } from 'react-scroll'

export default function Header() {
  const [mobileToggle, setMobileToggle] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      if (scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div
      className={`header-top-fixed one-page-nav ${
        mobileToggle ? 'menu-open menu-open-desk' : ''
      } ${scrolled ? 'fixed-header' : ''}`}
    >
      <div className="container">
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
            <li role="none">
              <ScrollLink
                to="home"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setMobileToggle(false)}
                role="menuitem"
              >
                Home
              </ScrollLink>
            </li>
            <li role="none">
              <ScrollLink
                to="personal-projects"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setMobileToggle(false)}
                role="menuitem"
              >
                Projects
              </ScrollLink>
            </li>
            <li role="none">
              <ScrollLink
                to="about"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setMobileToggle(false)}
                role="menuitem"
              >
                About Me
              </ScrollLink>
            </li>
            <li role="none">
              <ScrollLink
                to="services"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setMobileToggle(false)}
                role="menuitem"
              >
                Services
              </ScrollLink>
            </li>
            <li role="none">
              <ScrollLink
                to="contactus"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setMobileToggle(false)}
                role="menuitem"
              >
                Contact
              </ScrollLink>
            </li>
          </ul>
        </nav>
        <div className="d-flex">
          <ScrollLink
            to="contactus"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            onClick={() => setMobileToggle(false)}
            className="px-btn d-none d-lg-inline-flex"
          >
            Lets&apos; Talk
          </ScrollLink>
          <button
            className="toggler-menu d-lg-none"
            onClick={() => setMobileToggle(!mobileToggle)}
          >
            <span />
          </button>
        </div>
      </div>
    </div>
  )
}
