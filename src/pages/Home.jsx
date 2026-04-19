import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const rosterSpotlight = [
    {
      id: 1,
      ign: 'Nova',
      role: 'Entry Fragger',
      game: 'CS2',
      stat: '1.27 KD'
    },
    {
      id: 2,
      ign: 'Astra',
      role: 'Controller',
      game: 'Valorant',
      stat: '78% KAST'
    },
    {
      id: 3,
      ign: 'Vortex',
      role: 'Jungle',
      game: 'League of Legends',
      stat: '6.9 KDA'
    }
  ]

  const latestNews = [
    {
      id: 1,
      title: 'H2K Clinches Spring Invitational Title',
      excerpt: 'A 3-1 grand final closes out a dominant playoff run.',
      date: 'Apr 11, 2026'
    },
    {
      id: 2,
      title: 'Roster Update: New Support Joins LoL Squad',
      excerpt: 'Veteran shot-caller "Rune" joins ahead of the major split.',
      date: 'Apr 8, 2026'
    },
    {
      id: 3,
      title: 'Behind the Scenes: Bootcamp Week 2',
      excerpt: 'Daily scrims, VOD reviews, and player interviews from camp.',
      date: 'Apr 5, 2026'
    }
  ]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-kicker">Elite Esports Organization</p>
          <h1 className="hero-title gradient-text">H2K GAMING</h1>
          <p className="hero-description">
            Team branding, championship ambition, and fan culture in one place.
            Track our roster, schedule, results, and highlights all season long.
          </p>
          <div className="hero-buttons">
            <Link to="/team" className="btn btn-primary">
              Explore Roster
            </Link>
            <Link to="/schedule" className="btn btn-secondary">
              View Match Schedule
            </Link>
          </div>
        </div>
        <div className="hero-metrics">
          <div className="metric-card">
            <span className="metric-value">4</span>
            <span className="metric-label">Active Divisions</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">22</span>
            <span className="metric-label">Upcoming Matches</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">15</span>
            <span className="metric-label">Trophies Won</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <h2 className="section-title">Roster Showcase</h2>
          <div className="roster-grid">
            {rosterSpotlight.map((player) => (
              <article key={player.id} className="home-card">
                <p className="home-card-kicker">{player.game}</p>
                <h3>{player.ign}</h3>
                <p>{player.role}</p>
                <p className="home-card-stat">{player.stat}</p>
              </article>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/team" className="btn btn-secondary">
              Full Team Profiles
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-section-alt">
        <div className="container">
          <h2 className="section-title">Latest News</h2>
          <div className="news-grid">
            {latestNews.map((item) => (
              <article key={item.id} className="home-card">
                <p className="home-card-kicker">{item.date}</p>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/news" className="btn btn-secondary">
              Read All News
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <h2 className="section-title">Explore Team Hub</h2>
          <div className="hub-grid">
            <div className="hub-link-card">
              <h3>Match Schedule</h3>
              <p>Upcoming fixtures, recent results, and bracket progress.</p>
              <Link to="/schedule">Open Schedule</Link>
            </div>
            <div className="hub-link-card">
              <h3>Achievements</h3>
              <p>Trophy case, championship wins, and signature milestones.</p>
              <Link to="/achievements">See Achievements</Link>
            </div>
            <div className="hub-link-card">
              <h3>Media Gallery</h3>
              <p>Photo sets, stream links, and match highlight reels.</p>
              <Link to="/gallery">Browse Media</Link>
            </div>
            <div className="hub-link-card">
              <h3>Merchandise Store</h3>
              <p>Team gear and fanwear with checkout-ready cart support.</p>
              <Link to="/store">Visit Store</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
