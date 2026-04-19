import { useEffect, useMemo, useState } from 'react'
import { publicUrl } from '../api/client'
import './Team.css'

const fallbackTeams = {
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

function Team() {
  const [activeGame, setActiveGame] = useState('Valorant')
  const [teams, setTeams] = useState(fallbackTeams)
  const [gameTabOrder, setGameTabOrder] = useState(() => Object.keys(fallbackTeams))

  useEffect(() => {
    let cancelled = false
    fetch('/api/players')
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data.success || !data.players?.length) return
        const sorted = [...data.players].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        const grouped = {}
        const order = []
        for (const p of sorted) {
          if (!grouped[p.game]) {
            grouped[p.game] = []
            order.push(p.game)
          }
          grouped[p.game].push({
            id: p._id,
            name: p.name,
            role: p.role,
            imageUrl: p.imageUrl || '',
            imageEmoji: p.imageEmoji || '👤',
            achievements: p.achievements || [],
          })
        }
        setTeams(grouped)
        setGameTabOrder(order)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const games = useMemo(() => gameTabOrder.filter((g) => teams[g]?.length), [gameTabOrder, teams])

  useEffect(() => {
    if (games.length && !games.includes(activeGame)) {
      setActiveGame(games[0])
    }
  }, [games, activeGame])

  const currentTeam = teams[activeGame] || []

  const teamStatsByGame = {
    Valorant: [
      { value: '4', label: 'VCT Stage Wins' },
      { value: '68%', label: 'Map Win Rate (2026)' },
      { value: '12', label: 'Playoff Appearances' },
      { value: '2', label: 'International LAN Titles' }
    ],
    'CS 2': [
      { value: '5', label: 'Tournament Wins' },
      { value: '1.12', label: 'Team Rating (HLTV-style)' },
      { value: '58%', label: 'Pistol Round Win %' },
      { value: '9', label: 'Top-4 Finishes' }
    ],
    'Marvel Rivals': [
      { value: '3', label: 'Season Finals' },
      { value: '72%', label: 'Match Win Rate' },
      { value: '18', label: 'Hero Pool Wins' },
      { value: '1', label: 'Launch Invitational Win' }
    ],
    'League of Legends': [
      { value: '7', label: 'Split Playoff Runs' },
      { value: '62%', label: 'Game Win Rate' },
      { value: '4', label: 'MSI / Worlds Appearances' },
      { value: '2', label: 'Domestic Titles' }
    ]
  }

  const currentStats = teamStatsByGame[activeGame] || []
  const statsHeadingId = `stats-heading-${activeGame.replace(/\s+/g, '-').toLowerCase()}`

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
                  <div className="player-avatar">
                    {player.imageUrl ? (
                      <img className="player-photo" src={publicUrl(player.imageUrl)} alt="" />
                    ) : (
                      player.imageEmoji || player.image || '👤'
                    )}
                  </div>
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

          <section className="team-stats team-stats-per-game" aria-labelledby={statsHeadingId}>
            <h2 className="team-stats-heading" id={statsHeadingId}>
              {activeGame} — team statistics
            </h2>
            <div className="stats-grid">
              {currentStats.map((stat, idx) => (
                <div key={`${activeGame}-${idx}`} className="stat-card">
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Team
