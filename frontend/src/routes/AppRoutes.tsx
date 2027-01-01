import { lazy, Suspense } from 'react'
import { Link, Route, Routes } from 'react-router'
import AppLayout from '../components/layout/AppLayout'
import SystemStatus from '../pages/SystemStatus'

const DesignPreview = import.meta.env.DEV ? lazy(() => import('../pages/DesignPreview')) : null

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<SystemStatus />} />
        {DesignPreview && <Route path="preview" element={
          <Suspense fallback={<p role="status">Loading preview…</p>}><DesignPreview /></Suspense>
        } />}
        <Route path="*" element={<div className="page-intro">
          <h1>Page unavailable</h1>
          <Link className="button button--secondary" to="/">Return to system status</Link>
        </div>} />
      </Route>
    </Routes>
  )
}
