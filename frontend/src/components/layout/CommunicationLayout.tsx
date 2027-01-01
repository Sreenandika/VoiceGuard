import { BellRing, History, LayoutDashboard, LogOut, Settings, UserRound, Users } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router'
import { profileInitials, usePreviewProfile } from '../../services/previewProfile'
import Brand from '../common/Brand'
import ContactAvatar from '../common/ContactAvatar'
import '../../styles/communication.css'

const pendingDestinations = [
  { label: 'Settings', icon: Settings },
]

export default function CommunicationLayout() {
  const profile = usePreviewProfile()
  return (
    <div className="vg-workspace">
      <a className="skip-link" href="#workspace-content">Skip to content</a>
      <aside className="vg-workspace-sidebar">
        <Link className="brand-link" to="/"><Brand /></Link>
        <nav aria-label="Application navigation">
          <NavLink to="/dashboard"><LayoutDashboard size={18} aria-hidden="true" /> Dashboard</NavLink>
          <NavLink to="/contacts"><Users size={18} aria-hidden="true" /> Contacts</NavLink>
          <NavLink to="/history"><History size={18} aria-hidden="true" /> Call History</NavLink>
          <NavLink to="/alerts"><BellRing size={18} aria-hidden="true" /> Security Alerts</NavLink>
          <NavLink to="/profile"><UserRound size={18} aria-hidden="true" /> Profile</NavLink>
          {pendingDestinations.map(({ label, icon: Icon }) => (
            <span key={label} aria-disabled="true" aria-label={`${label}, coming soon`} title="Coming soon">
              <Icon size={18} aria-hidden="true" /> {label}
            </span>
          ))}
        </nav>
        <div className="vg-workspace-profile">
          <ContactAvatar initials={profileInitials(profile.fullName)} imageUrl={profile.localAvatarUrl} />
          <span><strong>{profile.fullName}</strong><small>Preview profile</small></span>
          <Link className="vg-exit-preview" to="/login" aria-label="Log out of preview" title="Log out of preview">
            <LogOut size={18} aria-hidden="true" />
          </Link>
        </div>
      </aside>
      <main id="workspace-content" className="vg-workspace-main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
