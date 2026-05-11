'use client'

import { galleryImages } from '@/constants/data'
import Image from 'next/image'

const isYouTubeUrl = (url: string) => {
  return url.includes('youtube.com/watch') || url.includes('youtu.be/')
}

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <h2>Club Gallery</h2>
      <div className="gallery-grid">
        {galleryImages.map((img, idx) => (
          <div key={idx} className="gallery-item fade-in">
            {isYouTubeUrl(img.src) ? (
              <a
                href={img.src}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', width: '100%', height: '100%', position: 'relative' }}
              >
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: '#333',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '3rem'
                }}>
                  <i className="fab fa-youtube"></i>
                </div>
                <div className="gallery-overlay">
                  <i className="fas fa-play"></i>
                </div>
              </a>
            ) : (
              <>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={300}
                  height={225}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
                <div className="gallery-overlay">
                  <i className="fas fa-search-plus"></i>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}