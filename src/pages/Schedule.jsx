import { useEffect, useState } from 'react'
import './ContentPages.css'

const fallbackUpcoming = [
  { id: '1', dateLabel: 'Apr 16', game: 'Valorant', opponent: 'Nova Prime', event: 'Masters Qualifier' },
  { id: '2', dateLabel: 'Apr 18', game: 'CS2', opponent: 'Ironclad', event: 'Pro League' },
  { id: '3', dateLabel: 'Apr 20', game: 'LoL', opponent: 'Frost Wolves', event: 'Regional Finals' },
]

const fallbackResults = [
  { id: '1', dateLabel: 'Apr 11', game: 'Valorant', resultLabel: 'W 3-1', opponent: 'Titan Squad' },
  { id: '2', dateLabel: 'Apr 10', game: 'CS2', resultLabel: 'W 2-0', opponent: 'Hydra Core' },
  { id: '3', dateLabel: 'Apr 8', game: 'LoL', resultLabel: 'L 1-2', opponent: 'Skyline' },
]

const fallbackBrackets = [
  {
    id: '1',
    event: 'Valorant Masters',
    bracketTitle: 'Upper Bracket - Semifinals',
    bracketBody: 'H2K advances after sweeping the quarterfinal match 2-0.',
  },
  {
    id: '2',
    event: 'Pro League CS2',
    bracketTitle: 'Group Stage - 2nd Place',
    bracketBody: 'One win secures playoff qualification this week.',
  },
]

function Schedule() {
  const [upcomingMatches, setUpcomingMatches] = useState(fallbackUpcoming)
  const [pastResults, setPastResults] = useState(fallbackResults)
  const [brackets, setBrackets] = useState(fallbackBrackets)

  useEffect(() => {
    let cancelled = false
    fetch('/api/matches')
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data.success || !data.matches?.length) return
        const m = data.matches
        const up = m
          .filter((x) => x.section === 'upcoming')
          .map((x) => ({
            id: x._id,
            dateLabel: x.dateLabel,
            game: x.game,
            opponent: x.opponent,
            event: x.event,
            status: x.status,
            scoreTeam: x.scoreTeam,
            scoreOpponent: x.scoreOpponent,
          }))
        const past = m
          .filter((x) => x.section === 'result')
          .map((x) => ({
            id: x._id,
            dateLabel: x.dateLabel,
            game: x.game,
            opponent: x.opponent,
            resultLabel: x.resultLabel,
            status: x.status,
            scoreTeam: x.scoreTeam,
            scoreOpponent: x.scoreOpponent,
          }))
        const br = m
          .filter((x) => x.section === 'bracket')
          .map((x) => ({
            id: x._id,
            event: x.event,
            bracketTitle: x.bracketTitle,
            bracketBody: x.bracketBody,
          }))
        if (up.length) setUpcomingMatches(up)
        if (past.length) setPastResults(past)
        if (br.length) setBrackets(br)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="content-page">
      <header className="content-page-header">
        <h1>Match Schedule</h1>
        <p>Track upcoming fixtures, recent results, and current tournament bracket placement.</p>
      </header>

      <h2 className="section-title">Upcoming Matches</h2>
      <div className="content-grid">
        {upcomingMatches.map((match) => (
          <article key={match.id} className="content-card">
            <p className="content-eyebrow">{match.dateLabel}</p>
            <h3>
              {match.game} vs {match.opponent}
              {match.status === 'live' && (
                <span className="badge" style={{ marginLeft: 8, background: 'rgba(239,68,68,0.25)' }}>
                  LIVE
                </span>
              )}
            </h3>
            <p>{match.event}</p>
            {match.status === 'live' && match.scoreTeam != null && match.scoreOpponent != null && (
              <p style={{ marginTop: '0.5rem', fontWeight: 700 }}>
                {match.scoreTeam} — {match.scoreOpponent}
              </p>
            )}
          </article>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: '1.5rem' }}>
        Past Results
      </h2>
      <table className="content-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Game</th>
            <th>Opponent</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {pastResults.map((match) => (
            <tr key={match.id}>
              <td>{match.dateLabel}</td>
              <td>{match.game}</td>
              <td>{match.opponent}</td>
              <td>
                <span className="badge">{match.resultLabel}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="section-title" style={{ marginTop: '1.5rem' }}>
        Tournament Brackets
      </h2>
      <div className="content-grid">
        {brackets.map((b) => (
          <article key={b.id} className="content-card">
            <p className="content-eyebrow">{b.event}</p>
            <h3>{b.bracketTitle}</h3>
            <p>{b.bracketBody}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Schedule
