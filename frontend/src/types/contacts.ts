import type { CallParticipant } from './calls'

export interface DirectoryContact extends CallParticipant {
  role: string
  online: boolean
  favourite: boolean
  tone: NonNullable<CallParticipant['tone']>
}
