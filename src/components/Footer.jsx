import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h3>H2K Gaming</h3>
          <p>
            Professional esports organization competing globally across
            multiple titles.
          </p>

          <div className="footer-social">
            <a href="#" aria-label="X (Twitter)">X</a>
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="YouTube">YouTube</a>
            <a href="#" aria-label="Twitch">Twitch</a>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-column">
            <h4>Company</h4>
            <Link to="/">About</Link>
            <Link to="/team">Our Team</Link>
            <Link to="/store">Merchandise</Link>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <a href="#">Chat with Us</a>
            <a href="mailto:contact@h2kgaming.com">Contact Us</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {year} H2K Gaming. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
