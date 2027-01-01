import { useState } from 'react'
import { AudioLines, PhoneIncoming, PhoneOutgoing } from 'lucide-react'
import { Link } from 'react-router'
import CallLayout from '../components/calls/CallLayout'
import { previewContacts } from '../fixtures/communicationPreview'

export default function CallPreviewHome() {
  const [contactId, setContactId] = useState(() => previewContacts[0]?.id ?? '')

  return (
    <CallLayout>
      <section className="vg-call-stage-content vg-call-hub" aria-labelledby="call-preview-heading">
        <h1 id="call-preview-heading">Call Preview</h1>
        <p className="vg-call-description">Explore simulated calls and sample security warnings.</p>
        <label htmlFor="call-contact">Preview contact</label>
        <select id="call-contact" value={contactId} onChange={(event) => setContactId(event.currentTarget.value)}>
          {previewContacts.map((contact) => <option key={contact.id} value={contact.id}>{contact.name}</option>)}
        </select>
        <div className="vg-call-controls">
          <Link className="button button--primary vg-call-accept" to={`/call-preview/incoming/${contactId}`}>
            <PhoneIncoming size={18} aria-hidden="true" /> Incoming call
          </Link>
          <Link className="button button--secondary vg-call-toggle" to={`/call-preview/outgoing/${contactId}`}>
            <PhoneOutgoing size={18} aria-hidden="true" /> Outgoing call
          </Link>
          <Link className="button button--secondary vg-call-toggle" to={`/call-preview/active/${contactId}`}>
            <AudioLines size={18} aria-hidden="true" /> Active call
          </Link>
        </div>
      </section>
    </CallLayout>
  )
}
