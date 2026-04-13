import { Link } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import './Home.css'

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const carouselRef = useRef(null)

  const creators = [
    {
      id: 1,
      avatar: '🎮',
      name: 'StreamerPro',
      platform: 'Twitch',
      followers: '250K+ Followers',
      links: [
        { name: 'Twitch', url: '#' },
        { name: 'YouTube', url: '#' }
      ]
    },
    {
      id: 2,
      avatar: '📹',
      name: 'GameMaster',
      platform: 'YouTube',
      followers: '180K+ Subscribers',
      links: [
        { name: 'YouTube', url: '#' },
        { name: 'Twitter', url: '#' }
      ]
    },
    {
      id: 3,
      avatar: '🎯',
      name: 'ProGamer',
      platform: 'Twitch',
      followers: '320K+ Followers',
      links: [
        { name: 'Twitch', url: '#' },
        { name: 'Instagram', url: '#' }
      ]
    },
    {
      id: 4,
      avatar: '⚡',
      name: 'EliteStream',
      platform: 'YouTube',
      followers: '150K+ Subscribers',
      links: [
        { name: 'YouTube', url: '#' },
        { name: 'TikTok', url: '#' }
      ]
    }
  ]

  const minSwipeDistance = 50

  const onTouchStart = (e) => {
    setTouchEnd(0)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe && currentIndex < creators.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
    if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === creators.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? creators.length - 1 : prev - 1))
  }

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.style.transform = `translateX(-${currentIndex * 100}%)`
    }
  }, [currentIndex])

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">H2K GAMING</span>
          </h1>
          <p className="hero-subtitle">Champions of the Arena</p>
          <p className="hero-description">
            Competing at the highest level across multiple esports titles. 
            Join us on our journey to greatness.
          </p>
          <div className="hero-buttons">
            <Link to="/team" className="btn btn-primary">
              Meet the Team
            </Link>
            <Link to="/store" className="btn btn-secondary">
              Visit Store
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <img 
              src="/images/valorant.webp" 
              alt="Valorant" 
              className="card-image"
            />
            <div className="game-card-overlay">
              <span className="game-title">Valorant</span>
            </div>
          </div>
          <div className="floating-card card-2">
            <img 
              src="/images/cs2.webp" 
              alt="CS 2" 
              className="card-image"
            />
            <div className="game-card-overlay">
              <span className="game-title">CS 2</span>
            </div>
          </div>
          <div className="floating-card card-3">
            <img 
              src="/images/marvel-rivals.webp" 
              alt="Marvel Rivals" 
              className="card-image"
            />
            <div className="game-card-overlay">
              <span className="game-title">Marvel Rivals</span>
            </div>
          </div>
          <div className="floating-card card-4">
            <img 
              src="/images/league-of-legends.webp" 
              alt="League of Legends" 
              className="card-image"
            />
            <div className="game-card-overlay">
              <span className="game-title">League of Legends</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Support H2K Gaming</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Championship Winners</h3>
              <p>Multiple tournament victories and consistent top-tier performance</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Elite Players</h3>
              <p>World-class talent competing at the highest level</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎮</div>
              <h3>Multiple Titles</h3>
              <p>Competing across various esports disciplines</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌟</div>
              <h3>Global Community</h3>
              <p>Join thousands of fans supporting our journey</p>
            </div>
          </div>
        </div>
      </section>

      <section className="creators-section">
        <div className="container">
          <h2 className="section-title">Our Creators</h2>
          <p className="creators-subtitle">
            Follow our talented content creators and streamers
          </p>
          <div className="creators-carousel-wrapper">
            <button className="carousel-btn carousel-btn-prev" onClick={prevSlide}>
              ‹
            </button>
            <div 
              className="creators-carousel"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div className="creators-carousel-track" ref={carouselRef}>
                {creators.map((creator) => (
                  <div key={creator.id} className="creator-card">
                    <div className="creator-avatar">{creator.avatar}</div>
                    <h3 className="creator-name">{creator.name}</h3>
                    <p className="creator-platform">{creator.platform}</p>
                    <p className="creator-followers">{creator.followers}</p>
                    <div className="creator-links">
                      {creator.links.map((link, idx) => (
                        <a 
                          key={idx}
                          href={link.url} 
                          className="creator-link" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          {link.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button className="carousel-btn carousel-btn-next" onClick={nextSlide}>
              ›
            </button>
          </div>
          <div className="carousel-dots">
            {creators.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${currentIndex === index ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to Support the Team?</h2>
          <p>Check out our official merchandise and gear up with H2K Gaming</p>
          <Link to="/store" className="btn btn-primary btn-large">
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
