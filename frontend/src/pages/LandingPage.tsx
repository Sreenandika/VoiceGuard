import { useState } from 'react'
import { ArrowDown, ArrowRight, AudioLines, MessageSquareWarning, Phone, ScanLine, ShieldAlert } from 'lucide-react'
import Brand from '../components/common/Brand'
import Button from '../components/common/Button'
import CallIllustration from '../components/calls/CallIllustration'
import '../styles/landing.css'

const features = [
  { title: 'AI Voice Detection', text: 'Get an indication when a voice may be synthetic.', icon: AudioLines },
  { title: 'Scam Language Detection', text: 'Spot suspicious requests, including pressure to share a code or send money.', icon: MessageSquareWarning },
  { title: 'Real-Time Security Alerts', text: 'See contextual warnings during the call, while you still have time to respond.', icon: ShieldAlert },
]

const steps = [
  { title: 'Start a call', text: 'Make or receive a VoiceGuard call.', icon: Phone },
  { title: 'Speech is analyzed', text: 'VoiceGuard checks incoming speech for potential risk indicators.', icon: ScanLine },
  { title: 'See a warning', text: 'Receive a contextual warning when a potential risk is detected.', icon: ShieldAlert },
]

function SectionLinks({ onNavigate }: { onNavigate?: () => void }) {
  return <>
    <a href="#home" onClick={onNavigate}>Home</a>
    <a href="#features" onClick={onNavigate}>Features</a>
    <a href="#how-it-works" onClick={onNavigate}>How It Works</a>
  </>
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  return (
    <div className="vg-landing" id="home">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="vg-header">
        <div className="vg-container vg-header-inner">
          <a className="brand-link" href="#home"><Brand /></a>
          <button className="vg-menu-toggle button button--secondary" type="button" aria-expanded={menuOpen}
            aria-controls="landing-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
          <nav className="vg-navigation" id="landing-navigation" data-open={menuOpen} aria-label="Main navigation">
            <div className="vg-nav-links"><SectionLinks onNavigate={() => setMenuOpen(false)} /></div>
            <div className="vg-nav-actions">
              <Button variant="secondary" aria-label="Login, coming soon" onClick={() => setNotice('Login is coming soon.')}>Login</Button>
              <Button aria-label="Get Started, coming soon" onClick={() => setNotice('Get Started is coming soon.')}>Get Started</Button>
            </div>
          </nav>
        </div>
        <div className="vg-notice" role="status">{notice && <>
          <span>{notice}</span><button type="button" onClick={() => setNotice('')}>Dismiss</button>
        </>}</div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="vg-container vg-hero" aria-labelledby="hero-heading">
          <div className="vg-hero-copy">
            <h1 id="hero-heading">Know who's<br className="vg-hero-break" /> really calling.</h1>
            <p>VoiceGuard helps you recognize AI-generated voices and suspicious requests during internet calls, giving you time to think before you act.</p>
            <div className="vg-hero-actions">
              <Button aria-label="Get Started, coming soon" onClick={() => setNotice('Get Started is coming soon.')}>Get Started <ArrowRight size={17} aria-hidden="true" /></Button>
              <a className="button button--secondary" href="#how-it-works">See How It Works <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <small className="vg-account-note">Login and account setup are coming soon.</small>
          </div>
          <CallIllustration />
        </section>
        <section id="features" className="vg-features" aria-labelledby="features-heading">
          <div className="vg-container vg-section">
            <h2 id="features-heading">Features</h2>
            <ul className="vg-feature-list">
              {features.map(({ title, text, icon: Icon }) => <li key={title}>
                <span className="vg-feature-icon"><Icon size={23} aria-hidden="true" /></span>
                <h3>{title}</h3><p>{text}</p>
              </li>)}
            </ul>
          </div>
        </section>
        <section id="how-it-works" className="vg-container vg-section" aria-labelledby="steps-heading">
          <h2 id="steps-heading">How VoiceGuard works</h2>
          <ol className="vg-steps">
            {steps.map(({ title, text, icon: Icon }) => <li key={title}>
              <span className="vg-feature-icon"><Icon size={22} aria-hidden="true" /></span>
              <h3>{title}</h3><p>{text}</p>
            </li>)}
          </ol>
        </section>
      </main>
      <footer className="vg-footer">
        <div className="vg-container vg-footer-inner">
          <a className="brand-link" href="#home"><Brand /></a>
          <nav aria-label="Footer navigation"><SectionLinks /></nav>
        </div>
      </footer>
    </div>
  )
}
