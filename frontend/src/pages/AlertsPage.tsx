import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ShieldAlert, TriangleAlert } from 'lucide-react'
import ContactAvatar from '../components/common/ContactAvatar'
import WarningCopy from '../components/warnings/WarningCopy'
import useRecordFocus from '../hooks/useRecordFocus'
import { markPreviewAlertReviewed, usePreviewHistory, useReviewedPreviewAlerts } from '../services/previewHistory'
import { warningDetails } from '../services/securityWarnings'
import { usePreferences } from '../services/preferences'
import { dateGroup, dateGroups, formatHistoryDate } from '../utils/history'
import type { WarningCode } from '../types/security'
import '../styles/history.css'

export default function AlertsPage() {
  const entries = usePreviewHistory()
  const reviewed = useReviewedPreviewAlerts()
  const { showReviewedAlerts } = usePreferences()
  const [params, setParams] = useSearchParams()
  const detail = useRecordFocus(params.get('alert'))
  const [severity, setSeverity] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const alerts = entries.flatMap(({ session, contact, protection }) => protection.warnings.flatMap((event) =>
    [...new Set(event.warning_codes)].map((code) => ({
      key: `${event.event_id}:${code}`, code, event, contact, call: session.session_id, details: warningDetails[code],
    })))).filter((alert) => (!severity || alert.details.tone === severity) && (!category || alert.code === category)
      && (!date || dateGroup(alert.event.emitted_at) === date) && (showReviewedAlerts || !reviewed.has(alert.key)))
    .sort((a, b) => b.event.emitted_at.localeCompare(a.event.emitted_at))
  const selected = alerts.find((alert) => alert.key === params.get('alert')) ?? alerts[0]

  return (
    <>
      <header className="vg-workspace-header"><div>
        <p className="vg-preview-label">Development preview</p><h1>Security Alerts</h1>
        <p className="muted">Review sample warnings and those triggered in your preview calls.</p>
      </div></header>
      <div className="vg-record-filters">
        <label>Severity<select value={severity} onChange={(event) => setSeverity(event.currentTarget.value)}>
          <option value="">All alerts</option><option value="high">High-risk alerts</option><option value="caution">Caution alerts</option>
        </select></label>
        <label>Warning category<select value={category} onChange={(event) => setCategory(event.currentTarget.value)}>
          <option value="">Any category</option>
          {(Object.keys(warningDetails) as WarningCode[]).map((code) => <option key={code} value={code}>{warningDetails[code].title}</option>)}
        </select></label>
        <label>Date<select value={date} onChange={(event) => setDate(event.currentTarget.value)}>
          <option value="">Any date</option>{dateGroups.map((group) => <option key={group}>{group}</option>)}
        </select></label>
      </div>
      {selected ? <div className="vg-record-grid">
        <section className="vg-workspace-panel vg-record-group" aria-labelledby="recent-alerts">
          <h2 id="recent-alerts">Recent alerts</h2>
          <ul>{alerts.map((alert) => {
            const Icon = alert.details.tone === 'high' ? ShieldAlert : TriangleAlert
            return <li key={alert.key}><button className="vg-record-select" type="button" aria-pressed={alert.key === selected.key}
              onClick={() => setParams({ alert: alert.key }, { replace: true })}>
              <Icon size={20} className="vg-alert-icon" data-tone={alert.details.tone} aria-hidden="true" />
              <span><strong>{alert.details.title}</strong><small>{alert.contact.name} · {alert.details.tone === 'high' ? 'High risk' : 'Caution'}</small></span>
              <span className="vg-record-time"><small>{formatHistoryDate(alert.event.emitted_at)}</small>
                {reviewed.has(alert.key) && <small>Reviewed</small>}</span>
            </button></li>
          })}</ul>
        </section>
        <section ref={detail} tabIndex={-1} className="vg-workspace-panel vg-record-detail" aria-labelledby="alert-details-heading">
          <h2 id="alert-details-heading">Alert details</h2>
          <div className="vg-record-person"><ContactAvatar initials={selected.contact.initials} tone={selected.contact.tone} /><strong>{selected.contact.name}</strong></div>
          <p className="muted">{formatHistoryDate(selected.event.emitted_at)}</p>
          <div className="vg-security-warning" data-tone={selected.details.tone}><WarningCopy code={selected.code} /></div>
          <div className="button-row vg-record-action">
            <Link className="button button--secondary" to={`/history?call=${encodeURIComponent(selected.call)}`}>View call details</Link>
            <button className="button button--primary" type="button" disabled={reviewed.has(selected.key)}
              onClick={() => markPreviewAlertReviewed(selected.key)}>{reviewed.has(selected.key) ? 'Reviewed' : 'Mark as reviewed'}</button>
          </div>
        </section>
      </div> : <section className="vg-workspace-panel vg-record-empty">
        <h2>No matching alerts</h2><p className="muted">Choose a different severity, category, or date.</p>
        <button className="button button--secondary" type="button" onClick={() => { setSeverity(''); setCategory(''); setDate('') }}>Clear filters</button>
      </section>}
    </>
  )
}
