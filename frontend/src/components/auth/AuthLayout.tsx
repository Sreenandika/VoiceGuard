import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import Brand from '../common/Brand'
import LoginIllustration from './LoginIllustration'
import '../../styles/login.css'

interface AuthLayoutProps {
  title: string
  subtitle: string
  backTo?: string
  backLabel?: string
  children: ReactNode
}

export default function AuthLayout({ title, subtitle, backTo = '/', backLabel = 'Back to Home', children }: AuthLayoutProps) {
  return (
    <main className="vg-login">
      <section className="vg-login-brand">
        <Link className="brand-link" to="/"><Brand /></Link>
        <div className="vg-login-brand-story">
          <h2>Safer conversations start here.</h2>
          <p>VoiceGuard helps you spot suspicious requests and potentially AI-generated voices during internet calls.</p>
          <LoginIllustration />
        </div>
      </section>
      <section className="vg-login-form-pane" aria-labelledby="auth-heading">
        <div className="vg-login-form-inner">
          <Link to={backTo} className="vg-login-home"><ArrowLeft size={16} aria-hidden="true" /> {backLabel}</Link>
          <header className="vg-login-form-header">
            <h1 id="auth-heading">{title}</h1>
            <p>{subtitle}</p>
          </header>
          {children}
        </div>
      </section>
    </main>
  )
}
