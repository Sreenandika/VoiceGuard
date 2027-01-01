import type { CallParticipant } from '../../types/calls'
import ContactAvatar from '../common/ContactAvatar'

export default function CallParticipantDisplay({ participant, status, ringing }: {
  participant: CallParticipant
  status: string
  ringing?: boolean
}) {
  return (
    <div className="vg-call-identity">
      <p role="status" className="vg-call-status">{status}</p>
      <div className="vg-call-portrait" data-ringing={Boolean(ringing)}>
        <ContactAvatar initials={participant.initials} tone={participant.tone} />
      </div>
      <h1>{participant.name}</h1>
    </div>
  )
}
