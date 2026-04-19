import User from '../models/User.js'
import Player from '../models/Player.js'
import GameMatch from '../models/Match.js'
import NewsPost from '../models/NewsPost.js'

const teams = {
  Valorant: [
    { name: 'Jett', role: 'Duelist', achievements: ['VCT 2024 Champion', 'Masters Winner'] },
    { name: 'Sage', role: 'Sentinel', achievements: ['VCT 2024 Champion', 'Masters Winner'] },
    { name: 'Omen', role: 'Controller', achievements: ['VCT 2024 Champion', 'Masters Winner'] },
    { name: 'Sova', role: 'Initiator', achievements: ['VCT 2024 Champion', 'Masters Winner'] },
    { name: 'Brimstone', role: 'Controller', achievements: ['VCT 2024 Champion', 'Masters Winner'] },
    { name: 'Coach Viper', role: 'Coach', achievements: ['Strategic Mastermind', 'Multiple Championship Wins'] },
  ],
  'CS 2': [
    { name: 'AWP', role: 'AWPer', achievements: ['Major 2024 Winner', 'ESL Pro League Champion'] },
    { name: 'Rifler', role: 'Rifler', achievements: ['Major 2024 Winner', 'ESL Pro League Champion'] },
    { name: 'IGL', role: 'In-Game Leader', achievements: ['Major 2024 Winner', 'ESL Pro League Champion'] },
    { name: 'Lurker', role: 'Lurker', achievements: ['Major 2024 Winner', 'ESL Pro League Champion'] },
    { name: 'Support', role: 'Support', achievements: ['Major 2024 Winner', 'ESL Pro League Champion'] },
    { name: 'Coach CS', role: 'Coach', achievements: ['Strategic Mastermind', 'Multiple Championship Wins'] },
  ],
  'Marvel Rivals': [
    { name: 'Spider-Man', role: 'DPS', achievements: ['Launch Tournament Winner', 'Season 1 Champion'] },
    { name: 'Iron Man', role: 'DPS', achievements: ['Launch Tournament Winner', 'Season 1 Champion'] },
    { name: 'Hulk', role: 'Tank', achievements: ['Launch Tournament Winner', 'Season 1 Champion'] },
    { name: 'Black Widow', role: 'Support', achievements: ['Launch Tournament Winner', 'Season 1 Champion'] },
    { name: 'Doctor Strange', role: 'Support', achievements: ['Launch Tournament Winner', 'Season 1 Champion'] },
    { name: 'Coach Marvel', role: 'Coach', achievements: ['Strategic Mastermind', 'Multiple Championship Wins'] },
  ],
  'League of Legends': [
    { name: 'Dhokla', role: 'Top Lane', achievements: ['Worlds 2024 Winner', 'MSI Champion'] },
    { name: 'Gryffinn', role: 'Jungle', achievements: ['Worlds 2024 Winner', 'MSI Champion'] },
    { name: 'Insanity', role: 'Mid Lane', achievements: ['Worlds 2024 Winner', 'MSI Champion'] },
    { name: 'Massu', role: 'Bot Lane', achievements: ['Worlds 2024 Winner', 'MSI Champion'] },
    { name: 'Virutsuo', role: 'Support', achievements: ['Worlds 2024 Winner', 'MSI Champion'] },
    { name: 'Coach LoL', role: 'Coach', achievements: ['Strategic Mastermind', 'Multiple Championship Wins'] },
  ],
}

export async function seedCms() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@h2k.local'
  const adminPassword = process.env.ADMIN_PASSWORD || 'changeme'

  const userCount = await User.countDocuments()
  if (userCount === 0) {
    const passwordHash = await User.hashPassword(adminPassword)
    await User.create({
      email: adminEmail,
      passwordHash,
      role: 'admin',
      name: 'Site Admin',
    })
    console.log(`Seeded admin user: ${adminEmail} (change ADMIN_PASSWORD in production)`)
  }

  const playerCount = await Player.countDocuments()
  if (playerCount === 0) {
    let order = 0
    const docs = []
    for (const [game, roster] of Object.entries(teams)) {
      roster.forEach((p) => {
        docs.push({
          game,
          name: p.name,
          role: p.role,
          imageEmoji: '👤',
          achievements: p.achievements,
          sortOrder: order++,
        })
      })
    }
    await Player.insertMany(docs)
    console.log(`Seeded ${docs.length} players`)
  }

  const matchCount = await GameMatch.countDocuments()
  if (matchCount === 0) {
    await GameMatch.insertMany([
      {
        section: 'upcoming',
        dateLabel: 'Apr 16',
        game: 'Valorant',
        opponent: 'Nova Prime',
        event: 'Masters Qualifier',
        status: 'upcoming',
        sortOrder: 0,
      },
      {
        section: 'upcoming',
        dateLabel: 'Apr 18',
        game: 'CS2',
        opponent: 'Ironclad',
        event: 'Pro League',
        status: 'upcoming',
        sortOrder: 1,
      },
      {
        section: 'upcoming',
        dateLabel: 'Apr 20',
        game: 'LoL',
        opponent: 'Frost Wolves',
        event: 'Regional Finals',
        status: 'upcoming',
        sortOrder: 2,
      },
      {
        section: 'result',
        dateLabel: 'Apr 11',
        game: 'Valorant',
        opponent: 'Titan Squad',
        resultLabel: 'W 3-1',
        status: 'finished',
        sortOrder: 0,
      },
      {
        section: 'result',
        dateLabel: 'Apr 10',
        game: 'CS2',
        opponent: 'Hydra Core',
        resultLabel: 'W 2-0',
        status: 'finished',
        sortOrder: 1,
      },
      {
        section: 'result',
        dateLabel: 'Apr 8',
        game: 'LoL',
        opponent: 'Skyline',
        resultLabel: 'L 1-2',
        status: 'finished',
        sortOrder: 2,
      },
      {
        section: 'bracket',
        game: 'Valorant',
        bracketTitle: 'Upper Bracket - Semifinals',
        bracketBody: 'H2K advances after sweeping the quarterfinal match 2-0.',
        event: 'Valorant Masters',
        sortOrder: 0,
      },
      {
        section: 'bracket',
        game: 'CS2',
        bracketTitle: 'Group Stage - 2nd Place',
        bracketBody: 'One win secures playoff qualification this week.',
        event: 'Pro League CS2',
        sortOrder: 1,
      },
    ])
    console.log('Seeded matches')
  }

  const newsCount = await NewsPost.countDocuments()
  if (newsCount === 0) {
    await NewsPost.insertMany([
      {
        category: 'Announcement',
        title: 'H2K Partners with Apex Energy',
        excerpt:
          'A new long-term partnership focused on player performance and fan activations.',
        publishedAt: new Date(),
      },
      {
        category: 'Match Recap',
        title: 'Reverse Sweep Sends H2K to Grand Finals',
        excerpt:
          "From 0-2 down to 3-2 up, the team delivers one of the season's best comebacks.",
        publishedAt: new Date(),
      },
      {
        category: 'Player Spotlight',
        title: "Inside Nova's Pre-Match Routine",
        excerpt: 'Our CS2 star shares training habits and how he keeps confidence under pressure.',
        publishedAt: new Date(),
      },
    ])
    console.log('Seeded news posts')
  }
}
