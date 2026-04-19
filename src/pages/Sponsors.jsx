import { useState } from 'react'
import './Sponsors.css'

const sponsorTiers = [
  {
    id: 'title-partners',
    name: 'Title Partners',
    description: 'Primary brand integrations across jerseys, streams, and events.',
    sponsors: ['NovaCore', 'Pulse Energy', 'HyperGrid'], 
  },
  {
    id: 'gold-sponsors',
    name: 'Gold Sponsors',
    description: 'Premium campaign placement across social content and team pages.',
    sponsors: ['SteelForge', 'ByteWave', 'Zenith PC']
  },
  {
    id: 'official-partners',
    name: 'Official Partners',
    description: 'Community activations, co-branded content, and tournament support.',
    sponsors: ['AimLab Pro', 'CloudNest', 'Arena Fuel', 'VeloNet']
  }
]

const initialForm = {
  company: '',
  contactName: '',
  email: '',
  budgetTier: '',
  message: ''
}

function Sponsors() {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitted(true)
    setFormData(initialForm)
  }

  return (
    <section className="sponsors-page">
      <header className="sponsors-header">
        <p className="content-eyebrow">Partnerships</p>
        <h1>Sponsors Showcase</h1>
        <p>
          Explore our current partner ecosystem, sponsorship tiers, and opportunities
          to collaborate with H2K Gaming.
        </p>
      </header>

      <div className="tier-grid">
        {sponsorTiers.map((tier) => (
          <article key={tier.id} className="tier-card">
            <h2>{tier.name}</h2>
            <p className="tier-description">{tier.description}</p>
            <div className="tier-logo-grid">
              {tier.sponsors.map((sponsor) => (
                <div key={sponsor} className="sponsor-logo-tile" aria-label={`${sponsor} logo`}>
                  {sponsor}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="partnership-sections">
        <article className="partner-card">
          <h2>Partnership & Sponsorship Inquiry</h2>
          <p>
            Tell us about your campaign goals and target audience. Our partnerships team
            will reply within 2 business days.
          </p>

          <form className="sponsor-form" onSubmit={handleSubmit}>
            <label htmlFor="company">Company Name</label>
            <input
              id="company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              required
            />

            <label htmlFor="contactName">Contact Name</label>
            <input
              id="contactName"
              name="contactName"
              type="text"
              value={formData.contactName}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Work Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="budgetTier">Estimated Budget</label>
            <select
              id="budgetTier"
              name="budgetTier"
              value={formData.budgetTier}
              onChange={handleChange}
              required
            >
              <option value="">Select one</option>
              <option value="10k-25k">$10k - $25k</option>
              <option value="25k-75k">$25k - $75k</option>
              <option value="75k-plus">$75k+</option>
            </select>

            <label htmlFor="message">Campaign Brief</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us your goals, timeline, and ideal deliverables."
              required
            />

            <button type="submit" className="btn btn-primary">
              Send Inquiry
            </button>
          </form>

          {isSubmitted && (
            <p className="success-note" role="status">
              Thanks for reaching out. Your inquiry has been submitted.
            </p>
          )}
        </article>

        <article className="partner-card media-kit-card">
          <h2>Media Kit</h2>
          <p>
            Download our media kit for audience demographics, social reach, past campaign
            highlights, and brand guidelines.
          </p>
          <a className="btn btn-secondary media-kit-button" href="/media-kit/H2K-Media-Kit.txt" download>
            Download Media Kit
          </a>
        </article>
      </div>
    </section>
  )
}

export default Sponsors
