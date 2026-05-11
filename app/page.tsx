'use client'

import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import About from '@/components/about'
import Team from '@/components/team'
import Schedule from '@/components/schedule'
import News from '@/components/news'
import Gallery from '@/components/gallery'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <Schedule />
        <News />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}