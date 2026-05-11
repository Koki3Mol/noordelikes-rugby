'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { upcomingMatches } from '@/constants/data'

const slides = [
  '/images/hero-bg.jpg',  
  '/images/hero.jpg', 
  '/images/logo.png',
  
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const nextMatch = upcomingMatches[0]

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).toUpperCase()
  }

  return (
    <section id="home" className="hero">
      {/* Slideshow background */}
      <div className="hero-slideshow">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ "--slide-bg": `url(${slide})` } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Dark overlay for readability */}
      <div className="hero-overlay"></div>

      {/* Hero content */}
      <div className="hero-content">
        <h1>NOORDELIKES RUGBY CLUB</h1>
        <p className="hero-event">🔥 {nextMatch.opponent} 🔥</p>
        <p className="hero-date">
          {formatDate(nextMatch.date)} | GATES {nextMatch.time}
        </p>
        <p className="hero-entry">{nextMatch.entry || 'Entry at the Gate'}</p>
        <Link href="#schedule" className="cta-button">
          View Schedule
        </Link>
      </div>
    </section>
  )
}