import { Phone, PhoneOff } from 'lucide-react'
import Button from '../common/Button'
import type { CallParticipant } from '../../types/calls'
import CallParticipantDisplay from './CallParticipantDisplay'

export default function IncomingCall({ participant, onAccept, onDecline }: {
  participant: CallParticipant
  onAccept: () => void
  onDecline: () => void
}) {
  return (
    <section className="vg-call-stage-content" aria-label="Incoming call">
      <CallParticipantDisplay participant={participant} status="Incoming voice call" ringing />
      <p className="vg-call-description">Accept or decline this simulated incoming call.</p>
      <div className="vg-call-controls">
        <Button className="vg-call-control vg-call-danger" onClick={onDecline}>
          <PhoneOff size={22} aria-hidden="true" /> Decline
        </Button>
        <Button className="vg-call-control vg-call-accept" onClick={onAccept}>
          <Phone size={22} aria-hidden="true" /> Accept
        </Button>
      </div>
    </section>
  )
}
