import { Link, useNavigate, useParams } from 'react-router'
import ActiveCall from '../components/calls/ActiveCall'
import CallLayout from '../components/calls/CallLayout'
import IncomingCall from '../components/calls/IncomingCall'
import OutgoingCall from '../components/calls/OutgoingCall'
import { previewContacts } from '../fixtures/communicationPreview'
import useOutgoingPreview from '../hooks/useOutgoingPreview'
import useActiveCallPreview from '../hooks/useActiveCallPreview'
import { unavailableProtection } from '../services/securityWarnings'
import type { CallParticipant, CallPhase } from '../types/calls'

function OutgoingPreview({ participant, onAnswer, onLeave }: {
  participant: CallParticipant
  onAnswer: () => void
  onLeave: () => void
}) {
  const { status, simulate } = useOutgoingPreview(onAnswer)
  return <OutgoingCall participant={participant} status={status} onCancel={onLeave} onSimulate={simulate} />
}

function ActivePreview({ participant, onLeave }: { participant: CallParticipant; onLeave: () => void }) {
  const call = useActiveCallPreview(participant)
  return <ActiveCall participant={participant} durationSeconds={call.durationSeconds} audio={call.audio}
    protection={unavailableProtection} preview onToggleMute={call.toggleMute} onToggleSpeaker={call.toggleSpeaker}
    onEnd={() => { call.end(); onLeave() }} />
}

export default function CallPreviewPage({ phase }: { phase: CallPhase }) {
  const { contactId } = useParams()
  const navigate = useNavigate()
  const participant = previewContacts.find((contact) => contact.id === contactId)
  const leave = () => navigate('/dashboard', { replace: true })

  if (!participant) {
    return <CallLayout><section className="vg-call-stage-content">
      <h1>Contact unavailable</h1>
      <Link className="button button--secondary" to="/dashboard">Return to dashboard</Link>
    </section></CallLayout>
  }

  const answer = () => navigate(`/call-preview/active/${participant.id}`, { replace: true })

  return (
    <CallLayout>
      {phase === 'incoming' ? <IncomingCall participant={participant}
        onAccept={answer} onDecline={leave} /> : phase === 'outgoing'
        ? <OutgoingPreview key={participant.id} participant={participant} onAnswer={answer} onLeave={leave} />
        : <ActivePreview key={participant.id} participant={participant} onLeave={leave} />}
    </CallLayout>
  )
}
