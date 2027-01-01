import type { CommonAnalysisResult, ScamDetectionResult, VoiceAuthenticityResult } from '../types/security'

export const dateGroups = ['Today', 'Yesterday', 'Earlier'] as const
export type DateGroup = typeof dateGroups[number]

export function dateGroup(timestamp: string): DateGroup {
  const date = new Date(timestamp).toDateString()
  const yesterday = new Date()
  const today = yesterday.toDateString()
  yesterday.setDate(yesterday.getDate() - 1)
  if (date === today) return 'Today'
  return date === yesterday.toDateString() ? 'Yesterday' : 'Earlier'
}

const dateTime = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function formatHistoryDate(value: string | null) {
  return value ? dateTime.format(new Date(value)) : '—'
}

export function formatCallDuration(start: string | null, end: string | null) {
  if (!start || !end) return '—'
  const seconds = Math.max(0, Math.floor((Date.parse(end) - Date.parse(start)) / 1000))
  return `${Math.floor(seconds / 60)} min ${seconds % 60} sec`
}

export function analysisSummary(result: CommonAnalysisResult | null, completed: string | undefined) {
  if (!result || result.status === 'error') return 'Analysis unavailable'
  if (result.status === 'pending') return 'Analysis incomplete'
  if (result.status === 'unavailable') return result.error?.code === 'insufficient_audio' ? 'Insufficient audio' : 'Analysis unavailable'
  return completed ?? 'Inconclusive'
}

export function voiceSummary(result: VoiceAuthenticityResult | null) {
  const label = result?.label
  return analysisSummary(result, label === 'likely_synthetic' ? 'Possible synthetic voice' :
    label === 'likely_human' ? 'No current risk indicators' : undefined)
}

export function scamSummary(result: ScamDetectionResult | null) {
  const assessment = result?.assessment
  return analysisSummary(result, assessment === 'suspicious' ? 'Suspicious conversation detected' :
    assessment === 'no_indicators' ? 'No current risk indicators' : undefined)
}
