import type { HealthResponse } from '../types/health'

const apiUrl = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '')

export async function checkBackendHealth(signal: AbortSignal): Promise<void> {
  const response = await fetch(`${apiUrl}/health`, { signal, cache: 'no-store' })
  if (!response.ok) throw new Error('Health request failed')

  const health: Partial<HealthResponse> | null = await response.json()
  if (health?.status !== 'ok' || health.service !== 'VoiceGuard Backend') {
    throw new Error('Unexpected health response')
  }
}
