import { useState } from 'react'
import { Phone, Search, Star, Users } from 'lucide-react'
import Button from '../components/common/Button'
import ContactAvatar from '../components/common/ContactAvatar'
import { previewContacts } from '../fixtures/communicationPreview'
import type { PreviewContact } from '../types/preview'

const filters = {
  all: () => true,
  favourites: (contact: PreviewContact) => contact.favourite,
  online: (contact: PreviewContact) => contact.online,
  offline: (contact: PreviewContact) => !contact.online,
}

export default function ContactsPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<keyof typeof filters>('all')
  const [selectedId, setSelectedId] = useState<string>()
  const [callContact, setCallContact] = useState<PreviewContact>()

  const search = query.trim().toLowerCase()
  const matches = previewContacts.filter((contact) => contact.name.toLowerCase().includes(search) && filters[filter](contact))
  const selected = matches.find((contact) => contact.id === selectedId) ?? matches[0]

  return (
    <>
      <header className="vg-workspace-header">
        <div><p className="vg-preview-label">Development preview</p><h1>Contacts</h1>
          <p className="muted">Find people to call and see their preview availability.</p>
        </div>
      </header>
      <div className="vg-contact-tools">
        <div className="vg-workspace-search">
          <label htmlFor="contacts-search">Search contacts</label>
          <div className="vg-search-box">
            <Search size={18} aria-hidden="true" />
            <input id="contacts-search" type="search" placeholder="Search by name" value={query}
              onChange={(event) => setQuery(event.currentTarget.value)} />
          </div>
        </div>
        <label className="vg-contact-filter" htmlFor="contacts-filter">Filter contacts
          <select id="contacts-filter" value={filter} onChange={(event) => setFilter(event.currentTarget.value as keyof typeof filters)}>
            <option value="all">All contacts</option>
            <option value="favourites">Favourites</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </label>
      </div>
      <div className="vg-workspace-notice" role="status">
        {callContact && `Calling ${callContact.name} will be available when voice calling is connected.`}
      </div>
      {selected ? <div className="vg-contacts-grid">
        <section className="vg-workspace-panel" aria-labelledby="contact-list-title">
          <h2 id="contact-list-title">Contact list</h2>
          <ul className="vg-contact-list">
            {matches.map((contact) => <li key={contact.id}>
              <button type="button" className="vg-contact-select" aria-pressed={selected.id === contact.id}
                onClick={() => setSelectedId(contact.id)}>
                <ContactAvatar initials={contact.initials} tone={contact.tone} online={contact.online} />
                <span><strong>{contact.name}</strong>{' '}
                  <small>{contact.online ? 'Online' : 'Offline'}{contact.favourite && ' · Favourite'}</small>
                </span>
              </button>
              <Button variant="secondary" onClick={() => setCallContact(contact)} aria-label={`Call ${contact.name}`}>
                <Phone size={16} aria-hidden="true" />
              </Button>
            </li>)}
          </ul>
        </section>
        <section className="vg-workspace-panel vg-contact-detail" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title">Contact details</h2>
          <ContactAvatar initials={selected.initials} tone={selected.tone} online={selected.online} />
          <h3>{selected.name}</h3>
          <dl>
            <div><dt>Connection</dt><dd>{selected.role}</dd></div>
            <div><dt>Availability</dt><dd>{selected.online ? 'Online' : 'Offline'}</dd></div>
            {selected.favourite && <div><dt>Contact list</dt><dd><Star size={14} aria-hidden="true" /> Favourite</dd></div>}
          </dl>
          <Button onClick={() => setCallContact(selected)}><Phone size={16} aria-hidden="true" /> Call</Button>
        </section>
      </div> : <section className="vg-workspace-panel vg-contacts-empty">
        <Users size={24} aria-hidden="true" />
        <h2>No contacts found</h2><p>Try another name or change the filter.</p>
        <Button variant="secondary" onClick={() => { setQuery(''); setFilter('all') }}>Clear search and filters</Button>
      </section>}
    </>
  )
}
