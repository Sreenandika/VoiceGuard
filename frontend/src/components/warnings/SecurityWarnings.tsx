import { useState } from 'react'
import Button from '../common/Button'
import WarningCopy from './WarningCopy'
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

      return (
        <div className="vg-security-warning" data-tone={warning.tone} key={`${event.event_id}:${code}`}>
          <div role="alert"><WarningCopy code={code} /></div>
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
