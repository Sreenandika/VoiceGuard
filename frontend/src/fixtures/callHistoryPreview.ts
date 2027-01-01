import type { CallDirection, CallHistoryEntry } from '../types/history'
import { previewContacts } from './communicationPreview'
import { previewProtection } from './callScenarios'
import type { CallScenario } from './callScenarios'

const scenarios: CallScenario[] = ['synthetic', 'otp', 'transfer', 'account', 'remote', 'multiple']
const directions: CallDirection[] = ['Incoming', 'Outgoing', 'Missed']

export const sampleHistory = scenarios.map((scenario, index): CallHistoryEntry => {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(index / 2))
  const end = date.toISOString()
  const started = new Date(date.getTime() - (index + 1) * 60_000).toISOString()
  const direction = directions[index % directions.length]
  const contact = previewContacts[index]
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
    protection: previewProtection(session, direction === 'Missed' ? 'unavailable' : scenario),
  }
})

// Sample alerts from separate completed calls cover every supported category.
for (const [index, scenario] of [[2, 'transfer'], [5, 'multiple']] as const) {
  const source = sampleHistory[index]
  const session = { ...source.session, session_id: `${source.session.session_id}-answered`, started_at: source.session.created_at }
  sampleHistory.push({ ...source, session, direction: 'Incoming', protection: previewProtection(session, scenario) })
}
