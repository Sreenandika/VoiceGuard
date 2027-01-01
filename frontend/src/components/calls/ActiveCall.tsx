import { PhoneOff } from 'lucide-react'
import Button from '../common/Button'
import type { CallParticipant } from '../../types/calls'
import CallParticipantDisplay from './CallParticipantDisplay'

export default function ActiveCall({ participant, onEnd }: {
  participant: CallParticipant
  onEnd: () => void
}) {
  return (
    <section className="vg-call-stage-content" aria-label="Active call">
      <CallParticipantDisplay participant={participant} status="Simulated call connected" />
      <div className="vg-call-controls">
        <Button className="vg-call-control vg-call-danger" onClick={onEnd}>
          <PhoneOff size={22} aria-hidden="true" /> End call
        </Button>
      </div>
    </section>
  )
}
