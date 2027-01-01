import type { CallParticipant, CallSession } from './calls'
import type { CallProtectionSnapshot } from './security'

export type CallDirection = 'Incoming' | 'Outgoing' | 'Missed'

export interface CallHistoryEntry {
  session: CallSession
  contact: CallParticipant
  direction: CallDirection
  protection: CallProtectionSnapshot
}
