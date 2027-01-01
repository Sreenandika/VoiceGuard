import { Link } from 'react-router'
import { setPreference, usePreferences } from '../services/preferences'
import '../styles/account.css'

const notifications = [
  { key: 'incomingNotifications', label: 'Incoming call notifications' },
  { key: 'securityNotifications', label: 'Security alert notifications' },
  { key: 'callSound', label: 'Call notification sound' },
] as const

const themes = [
  { value: 'light', title: 'Light mode' },
  { value: 'dark', title: 'Dark mode' },
  { value: 'system', title: 'System preference' },
] as const

export default function SettingsPage() {
  const preferences = usePreferences()

  return (
    <>
      <header className="vg-workspace-header"><div>
        <p className="vg-preview-label">Development preview</p><h1>Settings</h1>
        <p className="muted">Manage your appearance and interface preferences on this browser.</p>
      </div></header>
      <div className="vg-settings">
        <section className="vg-workspace-panel" aria-labelledby="appearance-heading">
          <h2 id="appearance-heading">Appearance</h2>
          <fieldset className="vg-settings-options">
            <legend>Colour theme</legend>
            {themes.map(({ value, title }) => <label key={value}>
              <input type="radio" name="theme" checked={preferences.theme === value}
                onChange={() => setPreference('theme', value)} /> {title}
            </label>)}
          </fieldset>
        </section>
        <section className="vg-workspace-panel" aria-labelledby="notifications-heading">
          <h2 id="notifications-heading">Notifications</h2>
          <p className="muted">Preferences are saved locally. Call notifications and sounds require integration.</p>
          <div className="vg-settings-options">
            {notifications.map(({ key, label }) => <label key={key}><input type="checkbox" checked={preferences[key]}
              onChange={(event) => setPreference(key, event.currentTarget.checked)} /> {label}</label>)}
          </div>
        </section>
        <section className="vg-workspace-panel" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading">Security and privacy</h2>
          <dl className="vg-settings-info">
            <div><dt>Voice authenticity</dt><dd>A future service will assess characteristics of incoming speech.</dd></div>
            <div><dt>Scam language</dt><dd>A separate service will look for suspicious requests in conversational context.</dd></div>
            <div><dt>Audio processing</dt><dd>This preview uses illustrative waveforms and sample results. It collects no microphone audio or transcripts.</dd></div>
          </dl>
          <div className="vg-settings-options">
            <label><input type="checkbox" checked={preferences.showReviewedAlerts}
              onChange={(event) => setPreference('showReviewedAlerts', event.currentTarget.checked)} /> Show reviewed alerts in history</label>
          </div>
        </section>
        <section className="vg-workspace-panel" aria-labelledby="audio-heading">
          <h2 id="audio-heading">Audio settings</h2>
          <p className="muted">Device selection will be available once calling is connected.</p>
          <div className="vg-audio-options">
            <label>Microphone<select disabled><option>Unavailable in preview</option></select></label>
            <label>Speaker<select disabled><option>Unavailable in preview</option></select></label>
          </div>
        </section>
        <section className="vg-workspace-panel" aria-labelledby="account-heading">
          <h2 id="account-heading">Account</h2>
          <p className="muted">Changing your password requires account integration.</p>
          <div className="button-row vg-account-actions">
            <Link className="button button--secondary" to="/profile">Edit profile</Link>
            <button className="button button--secondary" type="button" disabled>Change password</button>
            <Link className="button button--secondary" to="/login">Log out of preview</Link>
          </div>
        </section>
      </div>
    </>
  )
}
