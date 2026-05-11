'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
    document.body.classList.toggle('no-scroll', !isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
    document.body.classList.remove('no-scroll')
  }

  // Close menu on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">
        <Image
          src="/images/logo.png"
          alt="Noordelikes Rugby Club Logo"
          width={50}
          height={50}
        />
        <span className="club-name">NOORDELIKES</span>
      </div>

      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        {['Home', 'About', 'Team', 'Schedule', 'News', 'Gallery', 'Contact'].map((item) => (
          <li key={item}>
            <Link href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </Link>
          </li>
        ))}
      </ul>

      <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  )
}