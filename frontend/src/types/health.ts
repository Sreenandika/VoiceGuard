export interface HealthResponse {
  status: 'ok'
  service: 'VoiceGuard Backend'
}

export type BackendStatus = 'Checking…' | 'Connected' | 'Unavailable'
