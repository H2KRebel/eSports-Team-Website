import './ContentPages.css'

function Gallery() {
  const mediaItems = [
    {
      id: 1,
      type: 'Photo Set',
      title: 'Bootcamp Day 5',
      description: 'Practice room moments, strategy sessions, and fan meet-up photos.'
    },
    {
      id: 2,
      type: 'Video Highlight',
      title: 'Top 10 Clutches - Spring Split',
      description: 'Best frag moments and teamfight turnarounds from recent matches.'
    },
    {
      id: 3,
      type: 'Live Stream',
      title: 'Weekly Team Q&A',
      description: 'Watch player interviews and behind-the-scenes recaps every Friday.'
    }
  ]

  return (
    <section className="content-page">
      <header className="content-page-header">
        <h1>Media Gallery</h1>
        <p>Browse photos, watch highlight reels, and jump into live streams.</p>
      </header>

      <div className="content-grid">
        {mediaItems.map((item) => (
          <article key={item.id} className="content-card">
            <p className="content-eyebrow">{item.type}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="content-links">
              <a href="#">Open</a>
              <a href="#">Share</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Gallery
