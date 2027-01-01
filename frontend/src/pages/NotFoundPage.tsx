import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import Brand from '../components/common/Brand'

export default function NotFoundPage() {
  return (
    <main className="page">
      <Link className="brand-link" to="/"><Brand /></Link>
      <section className="surface mt-8" aria-labelledby="not-found-heading">
        <p className="muted mb-2 text-sm font-semibold">404</p>
        <h1 id="not-found-heading">Page unavailable</h1>
        <p className="muted mt-3 mb-6">This address doesn’t match an available VoiceGuard page.</p>
        <div className="button-row">
          <Link className="button button--primary" to="/"><ArrowLeft size={17} aria-hidden="true" /> Back to Home</Link>
          {import.meta.env.DEV && <Link className="button button--secondary" to="/dashboard">Preview Dashboard</Link>}
        </div>
      </section>
    </main>
  )
}
