import { lazy, Suspense } from 'react'
import { Link, Outlet, Route, Routes } from 'react-router'
import AppLayout from '../components/layout/AppLayout'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import ForgotPasswordPage from '../pages/ForgotPasswordPage'
import SystemStatus from '../pages/SystemStatus'

const DesignPreview = import.meta.env.DEV ? lazy(() => import('../pages/DesignPreview')) : null
const CommunicationLayout = import.meta.env.DEV ? lazy(() => import('../components/layout/CommunicationLayout')) : null
const DashboardPage = import.meta.env.DEV ? lazy(() => import('../pages/DashboardPage')) : null
const ContactsPage = import.meta.env.DEV ? lazy(() => import('../pages/ContactsPage')) : null
const HistoryPage = import.meta.env.DEV ? lazy(() => import('../pages/HistoryPage')) : null
const AlertsPage = import.meta.env.DEV ? lazy(() => import('../pages/AlertsPage')) : null
const ProfilePage = import.meta.env.DEV ? lazy(() => import('../pages/ProfilePage')) : null
const SettingsPage = import.meta.env.DEV ? lazy(() => import('../pages/SettingsPage')) : null
const CallPreviewPage = import.meta.env.DEV ? lazy(() => import('../pages/CallPreviewPage')) : null
const CallPreviewHome = import.meta.env.DEV ? lazy(() => import('../pages/CallPreviewHome')) : null

export default function AppRoutes() {
  return (
    <Routes>
      <Route index element={<LandingPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="forgot-password" element={<ForgotPasswordPage />} />
      {CallPreviewPage && <Route element={<Suspense fallback={<p role="status">Loading call preview…</p>}><Outlet /></Suspense>}>
        {CallPreviewHome && <Route path="call-preview" element={<CallPreviewHome />} />}
        <Route path="call-preview/incoming/:contactId" element={<CallPreviewPage phase="incoming" />} />
        <Route path="call-preview/outgoing/:contactId" element={<CallPreviewPage phase="outgoing" />} />
        <Route path="call-preview/active/:contactId" element={<CallPreviewPage phase="active" />} />
      </Route>}
      {CommunicationLayout && DashboardPage && <Route element={
        <Suspense fallback={<p role="status">Loading development preview…</p>}><CommunicationLayout /></Suspense>
      }>
        <Route path="dashboard" element={<DashboardPage />} />
        {ContactsPage && <Route path="contacts" element={<ContactsPage />} />}
        {HistoryPage && <Route path="history" element={<HistoryPage />} />}
        {AlertsPage && <Route path="alerts" element={<AlertsPage />} />}
        {ProfilePage && <Route path="profile" element={<ProfilePage />} />}
        {SettingsPage && <Route path="settings" element={<SettingsPage />} />}
      </Route>}
      <Route element={<AppLayout />}>
        <Route path="system-status" element={<SystemStatus />} />
        {DesignPreview && <Route path="design-preview" element={
          <Suspense fallback={<p role="status">Loading preview…</p>}><DesignPreview /></Suspense>
        } />}
        <Route path="*" element={<div className="page-intro">
          <h1>Page unavailable</h1>
          <Link className="button button--secondary" to="/system-status">Return to system status</Link>
        </div>} />
      </Route>
    </Routes>
  )
}
