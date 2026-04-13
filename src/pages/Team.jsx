import { useState } from 'react'
import './Team.css'

function Team() {
  const [activeGame, setActiveGame] = useState('Valorant')

  const teams = {
    Valorant: [
      {
        id: 1,
        name: 'Jett',
        role: 'Duelist',
        image: '👤',
        achievements: ['VCT 2024 Champion', 'Masters Winner']
      },
      {
        id: 2,
        name: 'Sage',
        role: 'Sentinel',
        image: '👤',
        achievements: ['VCT 2024 Champion', 'Masters Winner']
      },
      {
        id: 3,
        name: 'Omen',
        role: 'Controller',
        image: '👤',
        achievements: ['VCT 2024 Champion', 'Masters Winner']
      },
      {
        id: 4,
        name: 'Sova',
        role: 'Initiator',
        image: '👤',
        achievements: ['VCT 2024 Champion', 'Masters Winner']
      },
      {
        id: 5,
        name: 'Brimstone',
        role: 'Controller',
        image: '👤',
        achievements: ['VCT 2024 Champion', 'Masters Winner']
      },
      {
        id: 6,
        name: 'Coach Viper',
        role: 'Coach',
        image: '👤',
        achievements: ['Strategic Mastermind', 'Multiple Championship Wins']
      }
    ],
    'CS 2': [
      {
        id: 1,
        name: 'AWP',
        role: 'AWPer',
        image: '👤',
        achievements: ['Major 2024 Winner', 'ESL Pro League Champion']
      },
      {
        id: 2,
        name: 'Rifler',
        role: 'Rifler',
        image: '👤',
        achievements: ['Major 2024 Winner', 'ESL Pro League Champion']
      },
      {
        id: 3,
        name: 'IGL',
        role: 'In-Game Leader',
        image: '👤',
        achievements: ['Major 2024 Winner', 'ESL Pro League Champion']
      },
      {
        id: 4,
        name: 'Lurker',
        role: 'Lurker',
        image: '👤',
        achievements: ['Major 2024 Winner', 'ESL Pro League Champion']
      },
      {
        id: 5,
        name: 'Support',
        role: 'Support',
        image: '👤',
        achievements: ['Major 2024 Winner', 'ESL Pro League Champion']
      },
      {
        id: 6,
        name: 'Coach CS',
        role: 'Coach',
        image: '👤',
        achievements: ['Strategic Mastermind', 'Multiple Championship Wins']
      }
    ],
    'Marvel Rivals': [
      {
        id: 1,
        name: 'Spider-Man',
        role: 'DPS',
        image: '👤',
        achievements: ['Launch Tournament Winner', 'Season 1 Champion']
      },
      {
        id: 2,
        name: 'Iron Man',
        role: 'DPS',
        image: '👤',
        achievements: ['Launch Tournament Winner', 'Season 1 Champion']
      },
      {
        id: 3,
        name: 'Hulk',
        role: 'Tank',
        image: '👤',
        achievements: ['Launch Tournament Winner', 'Season 1 Champion']
      },
      {
        id: 4,
        name: 'Black Widow',
        role: 'Support',
        image: '👤',
        achievements: ['Launch Tournament Winner', 'Season 1 Champion']
      },
      {
        id: 5,
        name: 'Doctor Strange',
        role: 'Support',
        image: '👤',
        achievements: ['Launch Tournament Winner', 'Season 1 Champion']
      },
      {
        id: 6,
        name: 'Coach Marvel',
        role: 'Coach',
        image: '👤',
        achievements: ['Strategic Mastermind', 'Multiple Championship Wins']
      }
    ],
    'League of Legends': [
      {
        id: 1,
        name: 'Dhokla',
        role: 'Top Lane',
        image: '👤',
        achievements: ['Worlds 2024 Winner', 'MSI Champion']
      },
      {
        id: 2,
        name: 'Gryffinn',
        role: 'Jungle',
        image: '👤',
        achievements: ['Worlds 2024 Winner', 'MSI Champion']
      },
      {
        id: 3,
        name: 'Insanity',
        role: 'Mid Lane',
        image: '👤',
        achievements: ['Worlds 2024 Winner', 'MSI Champion']
      },
      {
        id: 4,
        name: 'Massu',
        role: 'Bot Lane',
        image: '👤',
        achievements: ['Worlds 2024 Winner', 'MSI Champion']
      },
      {
        id: 5,
        name: 'Virutsuo',
        role: 'Support',
        image: '👤',
        achievements: ['Worlds 2024 Winner', 'MSI Champion']
      },
      {
        id: 6,
        name: 'Coach LoL',
        role: 'Coach',
        image: '👤',
        achievements: ['Strategic Mastermind', 'Multiple Championship Wins']
      }
    ]
  }

  const games = ['Valorant', 'CS 2', 'Marvel Rivals', 'League of Legends']
  const currentTeam = teams[activeGame]

  return (
    <div className="team-page">
      <div className="team-hero">
        <div className="container">
          <h1 className="page-title">Our Teams</h1>
          <p className="page-subtitle">
            Meet the champions who represent H2K Gaming across multiple games
          </p>
        </div>
      </div>

      <div className="container">
        <div className="game-tabs">
          {games.map((game) => (
            <button
              key={game}
              className={`game-tab ${activeGame === game ? 'active' : ''}`}
              onClick={() => setActiveGame(game)}
            >
              {game}
            </button>
          ))}
        </div>

        <div className="team-section">
          <h2 className="team-game-title">{activeGame} Team</h2>
          <div className="team-grid">
            {currentTeam.map((player) => (
              <div key={player.id} className="player-card">
                <div className="player-image">
                  <div className="player-avatar">{player.image}</div>
                </div>
                <div className="player-info">
                  <h3 className="player-name">{player.name}</h3>
                  <p className="player-role">{player.role}</p>
                  <p className="player-game">{activeGame}</p>
                  <div className="player-achievements">
                    <h4>Achievements</h4>
                    <ul>
                      {player.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="team-stats">
        <div className="container">
          <h2 className="section-title">Team Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <div className="stat-label">Tournament Wins</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">3</div>
              <div className="stat-label">World Championships</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Top 3 Finishes</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100K+</div>
              <div className="stat-label">Fans Worldwide</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Team
