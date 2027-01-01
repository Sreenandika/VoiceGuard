import type { CallDirection, CallHistoryEntry } from '../types/history'
import { previewContacts } from './communicationPreview'
import { previewProtection } from './callScenarios'
import type { CallScenario } from './callScenarios'

const sampleCalls: ReadonlyArray<{ scenario: CallScenario; direction: CallDirection; contactIndex: number }> = [
  { scenario: 'synthetic', direction: 'Incoming', contactIndex: 0 },
  { scenario: 'otp', direction: 'Outgoing', contactIndex: 1 },
  { scenario: 'transfer', direction: 'Incoming', contactIndex: 2 },
  { scenario: 'account', direction: 'Outgoing', contactIndex: 3 },
  { scenario: 'remote', direction: 'Incoming', contactIndex: 4 },
  { scenario: 'multiple', direction: 'Incoming', contactIndex: 5 },
  { scenario: 'unavailable', direction: 'Missed', contactIndex: 2 },
  { scenario: 'unavailable', direction: 'Missed', contactIndex: 5 },
]

export const sampleHistory = sampleCalls.map(({ scenario, direction, contactIndex }, index): CallHistoryEntry => {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(index / 2))
  const end = date.toISOString()
  const started = new Date(date.getTime() - (index + 1) * 60_000).toISOString()
  const contact = previewContacts[contactIndex]
  const session = {
    session_id: `sample-call-${index + 1}`,
    room_id: 'development-preview',
    participant_ids: ['local-preview', contact.id],
    created_at: direction === 'Missed' ? end : started,
    started_at: direction === 'Missed' ? null : started,
    ended_at: end,
    status: 'ended' as const,
    error: null,
  }

  return {
    session,
    contact,
    direction,
    protection: previewProtection(session, scenario),
  }
})
