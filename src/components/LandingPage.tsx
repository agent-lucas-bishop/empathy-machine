import type { Persona } from '../types'
import './LandingPage.css'

interface Props {
  personas: Persona[]
  onSelect: (persona: Persona) => void
}

const icons: Record<string, string> = {
  'single-mom': '🌅',
  'er-nurse': '🏥',
  'taxi-driver': '🚕',
  'ceo': '🏛️',
  'farmer': '🌾',
  'astronaut': '🚀',
  'delivery-driver': '📦',
  'refugee': '🌍',
  'teacher': '📚',
}

export default function LandingPage({ personas, onSelect }: Props) {
  return (
    <div className="landing">
      <header className="landing-hero">
        <div className="landing-hero-inner">
          <p className="landing-label">An Interactive Experience</p>
          <h1 className="landing-title">The Empathy Machine</h1>
          <p className="landing-subtitle">
            Walk through someone else's entire day — hour by hour.<br />
            Make their choices. Feel their constraints.<br />
            Understand their world.
          </p>
          <div className="landing-scroll-hint">
            <span>Choose a life below</span>
            <div className="scroll-arrow">↓</div>
          </div>
        </div>
      </header>

      <section className="personas-section">
        <div className="personas-grid">
          {personas.map((persona) => (
            <button
              key={persona.id}
              className="persona-card"
              onClick={() => onSelect(persona)}
            >
              <div className="persona-icon">{icons[persona.id] || '👤'}</div>
              <div className="persona-info">
                <h3 className="persona-role">{persona.role}</h3>
                <p className="persona-name">{persona.name}, {persona.age} — {persona.location}</p>
                <p className="persona-tagline">{persona.tagline}</p>
              </div>
              <div className="persona-arrow">→</div>
            </button>
          ))}
        </div>
      </section>

      <footer className="landing-footer">
        <p>No right answers. No wrong choices. Just perspective.</p>
      </footer>
    </div>
  )
}
