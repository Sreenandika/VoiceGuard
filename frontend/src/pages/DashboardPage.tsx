import { useRef, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, BellRing, Phone, PhoneMissed, Search, ShieldOff, Star } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import Button from '../components/common/Button'
import ContactAvatar from '../components/common/ContactAvatar'
import { previewCalls, previewContacts, previewWarnings } from '../fixtures/communicationPreview'
import { usePreviewProfile } from '../services/previewProfile'
import { searchPreviewContacts } from '../services/previewDirectory'
import type { DirectoryContact } from '../types/contacts'

const callIcons = { Incoming: ArrowDownLeft, Outgoing: ArrowUpRight, Missed: PhoneMissed }

export default function DashboardPage() {
  const profile = usePreviewProfile()
  const [query, setQuery] = useState('')
  const [choosing, setChoosing] = useState(false)
  const navigate = useNavigate()
  const searchRef = useRef<HTMLInputElement>(null)
  const matches = searchPreviewContacts(query)

  function previewCall(contact: DirectoryContact) {
    navigate(`/call-preview/outgoing/${contact.id}`)
  }

  return (
    <>
      <header className="vg-workspace-header">
        <div>
          <p className="vg-preview-label">Development preview</p>
          <h1>Welcome, {profile.fullName.split(/\s+/)[0]}</h1>
          <p className="muted">Your favourite contacts and recent call activity.</p>
        </div>
        <div className="button-row">
          {import.meta.env.DEV && <Link className="button button--secondary" to="/call-preview">Call Preview</Link>}
          <Button onClick={() => { setChoosing(true); searchRef.current?.focus() }}>
            <Phone size={17} aria-hidden="true" /> Start a Call
          </Button>
        </div>
      </header>
      <section className="vg-workspace-search" aria-label="Find a contact">
        <label htmlFor="dashboard-search">Search contacts</label>
        <div className="vg-search-box">
          <Search size={18} aria-hidden="true" />
          <input ref={searchRef} id="dashboard-search" type="search" value={query} placeholder="Search by name"
            onChange={(event) => setQuery(event.currentTarget.value)} />
        </div>
        {(choosing || query.trim()) && (
          matches.length ? <ul className="vg-search-results">
            {matches.map((contact) => <li key={contact.id}>
              <button type="button" onClick={() => previewCall(contact)}>
                <ContactAvatar initials={contact.initials} tone={contact.tone} />
                <span>{contact.name}</span><Phone size={15} aria-hidden="true" />
              </button>
            </li>)}
          </ul> : <p className="muted">No contacts match your search.</p>
        )}
      </section>
      <div className="vg-dashboard-grid">
        <div className="vg-dashboard-column">
          <section className="vg-workspace-panel" aria-labelledby="favourites-title">
            <h2 id="favourites-title"><Star size={18} aria-hidden="true" /> Favourite contacts</h2>
            <ul className="vg-favourites">
              {previewContacts.filter((person) => person.favourite).map((person) => <li key={person.id}>
                <button type="button" onClick={() => previewCall(person)} aria-label={`Preview call to ${person.name}`}>
                  <ContactAvatar initials={person.initials} tone={person.tone} online={person.online} />
                  <span>{person.name}</span>
                </button>
              </li>)}
            </ul>
          </section>
          <section className="vg-workspace-panel" aria-labelledby="calls-title">
            <h2 id="calls-title">Recent calls</h2>
            <ul className="vg-call-list">
              {previewCalls.map(({ id, contact, direction, time, duration }) => {
                const Icon = callIcons[direction]
                return <li key={id}>
                  <ContactAvatar initials={contact.initials} tone={contact.tone} />
                  <div className="vg-call-person"><strong>{contact.name}</strong>
                    <span className="vg-call-direction" data-missed={direction === 'Missed'}>
                      <Icon size={14} aria-hidden="true" /> {direction}
                    </span>
                  </div>
                  <div className="vg-call-time"><span>{time}</span><span>{duration}</span></div>
                </li>
              })}
            </ul>
          </section>
        </div>
        <div className="vg-dashboard-column">
          <section className="vg-workspace-panel vg-protection" aria-labelledby="protection-title">
            <h2 id="protection-title"><ShieldOff size={20} aria-hidden="true" /> VoiceGuard protection</h2>
            <strong>Analysis unavailable</strong>
            <p>Live voice and scam analysis will be available after integration.</p>
          </section>
          <section className="vg-workspace-panel" aria-labelledby="warnings-title">
            <h2 id="warnings-title"><BellRing size={18} aria-hidden="true" /> Recent security warnings</h2>
            <p className="vg-example-note">Examples for this preview</p>
            <ul className="vg-sample-warnings">
              {previewWarnings.map((warning) => <li key={warning.title}>
                <strong>{warning.title}</strong><p>{warning.detail}</p>
              </li>)}
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}
