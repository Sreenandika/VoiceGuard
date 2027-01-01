import { useState } from 'react'
import { ShieldAlert, TriangleAlert } from 'lucide-react'
import Button from '../common/Button'
import type { SecurityWarningEvent } from '../../types/security'
import { warningDetails } from '../../services/securityWarnings'

export default function SecurityWarnings({ events, onEnd }: {
  events: readonly SecurityWarningEvent[]
  onEnd: () => void
}) {
  const [dismissed, setDismissed] = useState<ReadonlySet<string>>(() => new Set())
  const uniqueEvents = new Map(events.map((event) => [event.event_id, event]))

  return Array.from(uniqueEvents.values(), (event) => {
    const codes = event.warning_codes.includes('multiple_risks') ? ['multiple_risks'] as const : new Set(event.warning_codes)
    if (dismissed.has(event.event_id)) return null

    return Array.from(codes, (code) => {
      const warning = warningDetails[code]
      const Icon = warning.tone === 'high' ? ShieldAlert : TriangleAlert

      return (
        <div className="vg-security-warning" data-tone={warning.tone} key={`${event.event_id}:${code}`}>
          <div role="alert" className="vg-warning-message">
            <Icon size={20} aria-hidden="true" />
            <div>
              <span>{warning.tone === 'high' ? 'High risk' : 'Caution'}</span>
              <h3>{warning.title}</h3>
              <p>{warning.message}</p>
            </div>
          </div>
          <div className="vg-warning-actions">
            <Button className="vg-warning-dismiss" variant="secondary"
              onClick={() => setDismissed((previous) => new Set(previous).add(event.event_id))}>Dismiss warning</Button>
            {warning.tone === 'high' && <Button className="vg-warning-end" onClick={onEnd}>End call</Button>}
          </div>
        </div>
      )
    })
  })
}
