'use client'

import { upcomingMatches, recentResults } from '@/constants/data'

// Helper to parse YYYY-MM-DD and compare with today
const isFutureOrToday = (dateStr: string) => {
  const matchDate = new Date(dateStr)
  const today = new Date()
  today.setHours(0, 0, 0, 0) // ignore time
  return matchDate >= today
}

const isPast = (dateStr: string) => {
  const matchDate = new Date(dateStr)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return matchDate < today
}

const formatDate = (dateStr: string, options?: Intl.DateTimeFormatOptions) => {
  return new Date(dateStr).toLocaleDateString('en-ZA', {
    day: 'numeric',
    month: 'short',
    year: options?.year ? 'numeric' : undefined,
  })
}

export default function Schedule() {
  // Filter and sort upcoming matches
  const futureMatches = upcomingMatches
    .filter(m => isFutureOrToday(m.date))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  // Filter and sort recent results (past only)
  const pastResults = recentResults
    .filter(r => isPast(r.date))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <section id="schedule" className="schedule">
      <h2>Match Schedule & Results</h2>
      <div className="schedule-container">
        <div className="upcoming-matches">
          <h3>Upcoming Matches</h3>
          <div className="matches-list">
            {futureMatches.length > 0 ? (
              futureMatches.map((match) => (
                <div key={match.date + match.opponent} className="match-item fade-in">
                  <div className="match-date">{formatDate(match.date, { year: 'numeric' })}</div>
                  <div className="match-details">
                    <h4>{match.opponent}</h4>
                    <p>
                      {match.location} • {match.time}
                      <br />
                      <small>{match.event}</small>
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p>No upcoming matches scheduled.</p>
            )}
          </div>
        </div>
        <div className="results">
          <h3>Recent Results</h3>
          <div className="results-list">
            {pastResults.length > 0 ? (
              pastResults.map((result) => (
                <div key={result.date + result.opponent} className="result-item fade-in">
                  <div className="result-date">{formatDate(result.date)}</div>
                  <div className="result-details">
                    <h4>{result.opponent}</h4>
                    <p>
                      <strong>{result.result}</strong>
                      <br />
                      {result.detail}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p>No recent results.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}