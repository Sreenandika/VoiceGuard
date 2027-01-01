import { PhoneOff } from 'lucide-react'
import type { CallParticipant, OutgoingPreviewState } from '../../types/calls'
import Button from '../common/Button'
import CallParticipantDisplay from './CallParticipantDisplay'

const statusLabels: Record<OutgoingPreviewState, string> = {
  connecting: 'Simulating connection…',
  ringing: 'Simulated ringing',
  declined: 'Preview call declined',
  unanswered: 'Preview call unanswered',
}

export default function OutgoingCall({ participant, status, onCancel, onSimulate }: {
  participant: CallParticipant
  status: OutgoingPreviewState
  onCancel: () => void
  onSimulate: (outcome: 'answered' | 'declined' | 'unanswered') => void
}) {
  const dialing = status === 'connecting' || status === 'ringing'

  return (
    <section className="vg-call-stage-content" aria-label="Outgoing call">
      <CallParticipantDisplay participant={participant} status={statusLabels[status]} ringing={dialing} />
      <div className="vg-call-controls">
        <Button className={`vg-call-control ${dialing ? 'vg-call-danger' : 'vg-call-accept'}`} onClick={onCancel}>
          {dialing && <PhoneOff size={22} aria-hidden="true" />}
          {dialing ? 'Cancel call' : 'Return to dashboard'}
        </Button>
      </div>
      {dialing && <fieldset className="vg-call-dev">
        <legend>Development controls</legend>
        <div>
          <Button variant="secondary" onClick={() => onSimulate('answered')}>Simulate answered</Button>
          <Button variant="secondary" onClick={() => onSimulate('declined')}>Simulate declined</Button>
          <Button variant="secondary" onClick={() => onSimulate('unanswered')}>Simulate unanswered</Button>
        </div>
      </fieldset>}
    </section>
  )
}
