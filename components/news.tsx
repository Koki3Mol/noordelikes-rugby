'use client'

import { newsItems } from '@/constants/data'
import Image from 'next/image'

export default function News() {
  // Sort news by date descending (most recent first)
  const sortedNews = [...newsItems].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <section id="news" className="news">
      <h2>Latest News</h2>
      <div className="news-grid">
        {sortedNews.map((item) => (
          <div key={item.title} className="news-card fade-in">
            <Image src={item.image} alt={item.title} width={400} height={200} style={{ objectFit: 'cover' }} />
            <div className="news-content">
              <span className="news-date">
                {new Date(item.date).toLocaleDateString('en-ZA', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}{' '}
                • {item.source}
              </span>
              <h3>{item.title}</h3>
              <p>{item.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}