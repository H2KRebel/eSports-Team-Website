import './ContentPages.css'

function Schedule() {
  const upcomingMatches = [
    { id: 1, date: 'Apr 16', game: 'Valorant', opponent: 'Nova Prime', event: 'Masters Qualifier' },
    { id: 2, date: 'Apr 18', game: 'CS2', opponent: 'Ironclad', event: 'Pro League' },
    { id: 3, date: 'Apr 20', game: 'LoL', opponent: 'Frost Wolves', event: 'Regional Finals' }
  ]

  const pastResults = [
    { id: 1, date: 'Apr 11', game: 'Valorant', result: 'W 3-1', opponent: 'Titan Squad' },
    { id: 2, date: 'Apr 10', game: 'CS2', result: 'W 2-0', opponent: 'Hydra Core' },
    { id: 3, date: 'Apr 8', game: 'LoL', result: 'L 1-2', opponent: 'Skyline' }
  ]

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
            <p className="content-eyebrow">{match.date}</p>
            <h3>{match.game} vs {match.opponent}</h3>
            <p>{match.event}</p>
          </article>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: '1.5rem' }}>Past Results</h2>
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
              <td>{match.date}</td>
              <td>{match.game}</td>
              <td>{match.opponent}</td>
              <td><span className="badge">{match.result}</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="section-title" style={{ marginTop: '1.5rem' }}>Tournament Brackets</h2>
      <div className="content-grid">
        <article className="content-card">
          <p className="content-eyebrow">Valorant Masters</p>
          <h3>Upper Bracket - Semifinals</h3>
          <p>H2K advances after sweeping the quarterfinal match 2-0.</p>
        </article>
        <article className="content-card">
          <p className="content-eyebrow">Pro League CS2</p>
          <h3>Group Stage - 2nd Place</h3>
          <p>One win secures playoff qualification this week.</p>
        </article>
      </div>
    </section>
  )
}

export default Schedule
