import { NavLink, Outlet } from 'react-router'
import Brand from '../common/Brand'

export default function AppLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand-link" to="/"><Brand /></NavLink>
          <nav aria-label="Main navigation">
            <NavLink to="/system-status">System status</NavLink>
            {import.meta.env.DEV && <NavLink to="/design-preview">Design preview</NavLink>}
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="page">
        <Outlet />
      </main>
    </>
  )
}
