import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
  const { user, ready } = useAuth()
  const [cartCount, setCartCount] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const logoSrc = '/images/600px-H2k_Gaming_2016_allmode.png'

  // Listen for cart updates from localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0))
    }
    updateCartCount()
    window.addEventListener('storage', updateCartCount)
    const interval = setInterval(updateCartCount, 500)
    return () => {
      window.removeEventListener('storage', updateCartCount)
      clearInterval(interval)
    }
  }, [])

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          {!logoError ? (
            <img
              src={logoSrc}
              alt="H2K Gaming"
              className="nav-logo-image"
              onError={() => setLogoError(true)}
            />
          ) : (
            <>
              <span className="logo-text">H2K</span>
              <span className="logo-subtitle">GAMING</span>
            </>
          )}
        </Link>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
          <Link to="/team" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Roster
          </Link>
          <Link to="/schedule" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Schedule
          </Link>
          <Link to="/news" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            News
          </Link>
          <Link to="/achievements" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Achievements
          </Link>
          <Link to="/gallery" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Gallery
          </Link>
          <Link to="/sponsors" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Sponsors
          </Link>
          <Link to="/store" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Store
          </Link>
          {ready && user ? (
            <Link to="/admin" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Dashboard
            </Link>
          ) : (
            <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Sign in
            </Link>
          )}
          <Link 
            to="/store" 
            className="nav-link cart-link" 
            onClick={() => {
              setIsMenuOpen(false)
              // Dispatch custom event to open cart
              window.dispatchEvent(new CustomEvent('openCart'))
            }}
          >
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>

        <div 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
