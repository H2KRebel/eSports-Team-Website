import { useEffect, useState } from 'react'
import './ContentPages.css'

const fallbackPosts = [
  {
    id: '1',
    category: 'Announcement',
    title: 'H2K Partners with Apex Energy',
    excerpt: 'A new long-term partnership focused on player performance and fan activations.',
  },
  {
    id: '2',
    category: 'Match Recap',
    title: 'Reverse Sweep Sends H2K to Grand Finals',
    excerpt:
      "From 0-2 down to 3-2 up, the team delivers one of the season's best comebacks.",
  },
  {
    id: '3',
    category: 'Player Spotlight',
    title: "Inside Nova's Pre-Match Routine",
    excerpt: 'Our CS2 star shares training habits and how he keeps confidence under pressure.',
  },
]

function News() {
  const [posts, setPosts] = useState(fallbackPosts)

  useEffect(() => {
    let cancelled = false
    fetch('/api/news')
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data.success || !data.posts?.length) return
        setPosts(
          data.posts.map((p) => ({
            id: p._id,
            category: p.category,
            title: p.title,
            excerpt: p.excerpt,
          }))
        )
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="content-page">
      <header className="content-page-header">
        <h1>News / Blog</h1>
        <p>Official announcements, match recaps, and player spotlights from across H2K divisions.</p>
      </header>
      <div className="content-grid">
        {posts.map((post) => (
          <article key={post.id} className="content-card">
            <p className="content-eyebrow">{post.category}</p>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default News
