export interface CallParticipant {
  id: string
  name: string
  initials: string
  tone?: 'mint' | 'blue' | 'peach' | 'violet'
}

export type CallPhase = 'incoming' | 'outgoing' | 'active'
export type OutgoingPreviewState = 'connecting' | 'ringing' | 'declined' | 'unanswered'

export interface AudioControls {
  muted: boolean
  speaker: boolean
}

export interface CallSession {
  session_id: string
  room_id: string
  participant_ids: string[]
  created_at: string
  started_at: string | null
  ended_at: string | null
  status: 'created' | 'active' | 'ended' | 'failed'
  error: { code: string; message: string; retryable: boolean } | null
}
