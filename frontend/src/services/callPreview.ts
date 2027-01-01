import type { CallParticipant, CallSession } from '../types/calls'

export function createPreviewSession(participant: CallParticipant): CallSession {
  const startedAt = new Date().toISOString()
  return {
    session_id: crypto.randomUUID(),
    room_id: 'development-preview',
    participant_ids: ['local-preview', participant.id],
    status: 'active',
    created_at: startedAt,
    started_at: startedAt,
    ended_at: null,
    error: null,
  }
}
