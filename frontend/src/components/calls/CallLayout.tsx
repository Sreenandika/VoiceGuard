import type { ReactNode } from 'react'
import { Link } from 'react-router'
import Brand from '../common/Brand'
import '../../styles/calls.css'

export default function CallLayout({ children }: { children: ReactNode }) {
  return (
    <div className="vg-call-shell">
      <header className="vg-call-header">
        <Link className="brand-link" to="/dashboard" aria-label="VoiceGuard dashboard"><Brand /></Link>
        <span className="vg-call-preview-label">Development preview</span>
      </header>
      <main className="vg-call-main">{children}</main>
    </div>
  )
}
