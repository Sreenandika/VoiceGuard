import { Link, useNavigate, useParams } from 'react-router'
import ActiveCall from '../components/calls/ActiveCall'
import CallLayout from '../components/calls/CallLayout'
import IncomingCall from '../components/calls/IncomingCall'
import { previewContacts } from '../fixtures/communicationPreview'
import type { CallPhase } from '../types/calls'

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

  return (
    <CallLayout>
      {phase === 'incoming' ? <IncomingCall participant={participant}
        onAccept={() => navigate(`/call-preview/active/${participant.id}`, { replace: true })} onDecline={leave} />
        : <ActiveCall participant={participant} onEnd={leave} />}
    </CallLayout>
  )
}
