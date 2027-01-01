import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import ActiveCall from '../components/calls/ActiveCall'
import CallLayout from '../components/calls/CallLayout'
import CallScenarioControls from '../components/calls/CallScenarioControls'
import IncomingCall from '../components/calls/IncomingCall'
import OutgoingCall from '../components/calls/OutgoingCall'
import { previewContacts } from '../fixtures/communicationPreview'
import { previewProtection } from '../fixtures/callScenarios'
import type { CallScenario } from '../fixtures/callScenarios'
import useOutgoingPreview from '../hooks/useOutgoingPreview'
import useActiveCallPreview from '../hooks/useActiveCallPreview'
import { recordPreviewCall } from '../services/previewHistory'
import type { CallParticipant, CallPhase } from '../types/calls'
import type { SecurityWarningEvent } from '../types/security'

function OutgoingPreview({ participant, onAnswer, onLeave }: {
  participant: CallParticipant
  onAnswer: () => void
  onLeave: () => void
}) {
  const { status, simulate } = useOutgoingPreview(onAnswer)
  return <OutgoingCall participant={participant} status={status} onCancel={onLeave} onSimulate={simulate} />
}

function ActivePreview({ participant, onLeave, incoming }: { participant: CallParticipant; onLeave: () => void; incoming: boolean }) {
  const call = useActiveCallPreview(participant)
  const [scenario, setScenario] = useState<CallScenario>('waiting')
  const [warnings, setWarnings] = useState<readonly SecurityWarningEvent[]>([])
  const protection = previewProtection(call.session, scenario)

  return <>
    <ActiveCall participant={participant} durationSeconds={call.durationSeconds} audio={call.audio}
      protection={protection} preview onToggleMute={call.toggleMute} onToggleSpeaker={call.toggleSpeaker}
      onEnd={() => {
        recordPreviewCall({
          session: { ...call.session, status: 'ended', ended_at: new Date().toISOString() },
          contact: participant, direction: incoming ? 'Incoming' : 'Outgoing',
          protection: { ...protection, warnings },
        })
        call.end()
        onLeave()
      }} />
    {import.meta.env.DEV && <CallScenarioControls scenario={scenario} onChange={(next) => {
      setScenario(next)
      const [event] = previewProtection(call.session, next).warnings
      if (event) setWarnings((seen) => seen.some((item) => item.event_id === event.event_id) ? seen : [...seen, event])
    }} />}
  </>
}

export default function CallPreviewPage({ phase }: { phase: CallPhase }) {
  const { contactId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const participant = previewContacts.find((contact) => contact.id === contactId)
  const leave = () => navigate('/dashboard', { replace: true })

  if (!participant) {
    return <CallLayout><section className="vg-call-stage-content">
      <h1>Contact unavailable</h1>
      <Link className="button button--secondary" to="/dashboard">Return to dashboard</Link>
    </section></CallLayout>
  }

  const answer = () => navigate(`/call-preview/active/${participant.id}`, { replace: true, state: { incoming: phase === 'incoming' } })

  return (
    <CallLayout>
      {phase === 'incoming' ? <IncomingCall participant={participant}
        onAccept={answer} onDecline={leave} /> : phase === 'outgoing'
        ? <OutgoingPreview key={participant.id} participant={participant} onAnswer={answer} onLeave={leave} />
        : <ActivePreview key={participant.id} participant={participant} incoming={location.state?.incoming === true} onLeave={leave} />}
    </CallLayout>
  )
}
