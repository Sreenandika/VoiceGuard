import type { ProfileUpdate, UserProfile } from '../types/account'
import type { CallSession } from '../types/calls'
import type { DirectoryContact } from '../types/contacts'
import type { CallDirection, CallHistoryEntry } from '../types/history'
import type { CallProtectionSnapshot, SecurityWarningEvent, WarningCode } from '../types/security'

// These ports describe proposed integration boundaries. No network adapters are wired yet.
export interface AuthSession {
  userId: string
  accessToken: string
  expiresAt: string
}

export interface AuthService {
  signIn(input: { email: string; password: string; remember: boolean }): Promise<AuthSession>
  register(input: { fullName: string; email: string; password: string }): Promise<{ confirmationRequired: boolean }>
  requestPasswordReset(email: string): Promise<void>
  signOut(): Promise<void>
}

export interface ProfileService {
  get(signal?: AbortSignal): Promise<UserProfile>
  update(profile: ProfileUpdate): Promise<UserProfile>
}

export interface ContactsService {
  list(query?: string, signal?: AbortSignal): Promise<readonly DirectoryContact[]>
}

export type CallAction = 'accept' | 'decline' | 'cancel' | 'end'

export interface CallService {
  create(contactId: string): Promise<CallSession>
  get(sessionId: string, signal?: AbortSignal): Promise<CallSession>
  transition(sessionId: string, action: CallAction): Promise<CallSession>
  getRoomToken(sessionId: string): Promise<{ url: string; token: string; expiresAt: string }>
}

export interface AnalysisSubscription {
  onAnalysis(snapshot: CallProtectionSnapshot): void
  onWarning(event: SecurityWarningEvent): void
  onUnavailable(): void
}

export interface CallEventService {
  subscribe(sessionId: string, listener: AnalysisSubscription): () => void
}

export interface HistoryFilters {
  cursor?: string
  from?: string
  to?: string
}

export interface HistoryPageResult<Item> {
  items: readonly Item[]
  nextCursor: string | null
}

export interface SecurityAlertRecord {
  event: SecurityWarningEvent
  code: WarningCode
  reviewedAt: string | null
}

export interface HistoryService {
  calls(filters: HistoryFilters & { name?: string; direction?: CallDirection }): Promise<HistoryPageResult<CallHistoryEntry>>
  call(sessionId: string): Promise<CallHistoryEntry>
  alerts(filters: HistoryFilters & { severity?: 'caution' | 'high'; category?: WarningCode }): Promise<HistoryPageResult<SecurityAlertRecord>>
  reviewAlert(eventId: string, code: WarningCode): Promise<SecurityAlertRecord>
}
