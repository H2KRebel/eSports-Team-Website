import './ContentPages.css'

function Achievements() {
  const trophies = [
    { id: 1, title: 'Valorant Spring Invitational', year: '2026', note: 'Champions' },
    { id: 2, title: 'CS2 Winter Masters', year: '2025', note: 'Champions' },
    { id: 3, title: 'LoL Regional Cup', year: '2025', note: 'Champions' }
  ]

  const highlights = [
    '47 map win streak across all divisions',
    'Most watched regional final in franchise history',
    '3 MVP awards for H2K players in one season'
  ]

  return (
    <section className="content-page">
      <header className="content-page-header">
        <h1>Achievements</h1>
        <p>Explore our trophy case, key tournament wins, and team milestones.</p>
      </header>

      <h2 className="section-title">Trophy Case</h2>
      <div className="content-grid">
        {trophies.map((trophy) => (
          <article key={trophy.id} className="content-card">
            <p className="content-eyebrow">{trophy.year}</p>
            <h3>{trophy.title}</h3>
            <p><span className="badge">{trophy.note}</span></p>
          </article>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: '1.5rem' }}>Highlights</h2>
      <div className="content-grid">
        {highlights.map((highlight) => (
          <article key={highlight} className="content-card">
            <h3>Milestone</h3>
            <p>{highlight}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Achievements
