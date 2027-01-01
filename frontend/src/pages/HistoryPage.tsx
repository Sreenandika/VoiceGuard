import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, Phone, PhoneMissed, ShieldAlert } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import ContactAvatar from '../components/common/ContactAvatar'
import WarningCopy from '../components/warnings/WarningCopy'
import useRecordFocus from '../hooks/useRecordFocus'
import { usePreviewHistory } from '../services/previewHistory'
import { warningDetails } from '../services/securityWarnings'
import type { CallHistoryEntry } from '../types/history'
import { dateGroup, dateGroups, formatCallDuration, formatHistoryDate, scamSummary, voiceSummary } from '../utils/history'
import '../styles/history.css'

const icons = { Incoming: ArrowDownLeft, Outgoing: ArrowUpRight, Missed: PhoneMissed }

function CallDetails({ entry, selectedId }: { entry: CallHistoryEntry; selectedId: string | null }) {
  const detail = useRecordFocus(selectedId)
  const { contact, session, direction, protection } = entry
  const warnings = [...new Set(protection.warnings.flatMap((event) => event.warning_codes))]
  return (
    <section ref={detail} tabIndex={-1} className="vg-workspace-panel vg-record-detail" aria-labelledby="call-details-heading">
      <h2 id="call-details-heading">Call details</h2>
      <div className="vg-record-person"><ContactAvatar initials={contact.initials} tone={contact.tone} /><strong>{contact.name}</strong></div>
      <dl>
        <div><dt>Call type</dt><dd>{direction}</dd></div>
        <div><dt>Start time</dt><dd>{formatHistoryDate(session.started_at)}</dd></div>
        <div><dt>End time</dt><dd>{formatHistoryDate(session.ended_at)}</dd></div>
        <div><dt>Duration</dt><dd>{formatCallDuration(session.started_at, session.ended_at)}</dd></div>
        <div><dt>Voice authenticity</dt><dd>{voiceSummary(protection.voice)}</dd></div>
        <div><dt>Scam language</dt><dd>{scamSummary(protection.scam)}</dd></div>
      </dl>
      <h3 className="vg-record-subtitle">Warnings and precautions</h3>
      {warnings.length ? warnings.map((code) => <div className="vg-security-warning" data-tone={warningDetails[code].tone} key={code}>
        <WarningCopy code={code} />
      </div>) : <p className="muted">No warnings were recorded for this preview call.</p>}
      <Link className="button button--primary vg-record-action" to={`/call-preview/outgoing/${encodeURIComponent(contact.id)}`}>
        <Phone size={17} aria-hidden="true" /> Call Again
      </Link>
    </section>
  )
}

export default function HistoryPage() {
  const entries = usePreviewHistory()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [direction, setDirection] = useState('')
  const [date, setDate] = useState('')
  const selectedId = params.get('call')
  const matches = entries.filter(({ contact, direction: type, session }) => contact.name.toLowerCase().includes(query.trim().toLowerCase())
    && (!direction || direction === type) && (!date || date === dateGroup(session.created_at)))
  const selected = matches.find(({ session }) => session.session_id === selectedId) ?? matches[0]

  return (
    <>
      <header className="vg-workspace-header">
        <div><p className="vg-preview-label">Development preview</p><h1>Call History</h1>
          <p className="muted">Sample calls and calls you finish in this preview session.</p>
        </div>
      </header>
      <div className="vg-record-filters">
        <label>Search calls<input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Contact name" /></label>
        <label>Call type<select value={direction} onChange={(event) => setDirection(event.currentTarget.value)}>
          <option value="">All call types</option>
          {Object.keys(icons).map((type) => <option key={type}>{type}</option>)}
        </select></label>
        <label>Date<select value={date} onChange={(event) => setDate(event.currentTarget.value)}>
          <option value="">Any date</option>
          {dateGroups.map((group) => <option key={group}>{group}</option>)}
        </select></label>
      </div>
      {selected ? <div className="vg-record-grid">
        <div className="vg-workspace-panel">
          {dateGroups.map((group) => {
            const calls = matches.filter(({ session }) => dateGroup(session.created_at) === group)
            if (!calls.length) return null
            return <section className="vg-record-group" key={group}>
              <h2>{group}</h2>
              <ul>{calls.map(({ contact, direction: type, session, protection }) => {
                const Icon = icons[type]
                const active = selected.session.session_id === session.session_id
                return <li key={session.session_id}><button type="button" className="vg-record-select" aria-pressed={active}
                  onClick={() => setParams({ call: session.session_id }, { replace: true })}>
                  <ContactAvatar initials={contact.initials} tone={contact.tone} />
                  <span><strong>{contact.name}</strong><small><Icon size={15} aria-hidden="true" /> {type}</small></span>
                  <span className="vg-record-time"><small>{formatHistoryDate(session.created_at)}</small>
                    <small>{formatCallDuration(session.started_at, session.ended_at)}</small>
                    {protection.warnings.length > 0 && <small><ShieldAlert size={15} aria-hidden="true" /> Warning</small>}
                  </span>
                </button></li>
              })}</ul>
            </section>
          })}
        </div>
        <CallDetails entry={selected} selectedId={selectedId} />
      </div> : <section className="vg-workspace-panel vg-record-empty">
        <h2>No matching calls</h2><p className="muted">Try a different name, call type, or date.</p>
        <button className="button button--secondary" type="button" onClick={() => { setQuery(''); setDirection(''); setDate('') }}>Clear filters</button>
      </section>}
    </>
  )
}
