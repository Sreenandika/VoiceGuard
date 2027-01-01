import { unavailableProtection } from '../services/securityWarnings'
import type { CallSession } from '../types/calls'
import type { CallProtectionSnapshot, CommonAnalysisResult, ScamDetectionResult, VoiceAuthenticityResult, WarningCode } from '../types/security'

export const callScenarioLabels = {
  waiting: 'Waiting for speech',
  analyzing: 'Analyzing incoming audio',
  normal: 'Normal conversation',
  synthetic: 'Possible AI-generated voice',
  otp: 'OTP or banking PIN request',
  transfer: 'Urgent money transfer',
  account: 'Account-blocking threat',
  remote: 'Remote access request',
  multiple: 'Multiple risk indicators',
  insufficient: 'Insufficient audio',
  unavailable: 'Analysis unavailable',
} as const

export type CallScenario = keyof typeof callScenarioLabels

const warningCodes: Partial<Record<CallScenario, WarningCode>> = {
  synthetic: 'synthetic_voice',
  otp: 'sensitive_information',
  transfer: 'urgent_transfer',
  account: 'account_threat',
  remote: 'remote_access',
  multiple: 'multiple_risks',
}

export function previewProtection(session: CallSession, scenario: CallScenario): CallProtectionSnapshot {
  if (scenario === 'unavailable') return unavailableProtection

  const pending = scenario === 'waiting' || scenario === 'analyzing'
  const insufficient = scenario === 'insufficient'
  const status = pending ? 'pending' : insufficient ? 'unavailable' : 'completed'
  const code = warningCodes[scenario]
  const chunk = `preview-${scenario}`
  const context = {
    session_id: session.session_id,
    track_id: 'preview-remote-track',
    chunk_id: chunk,
  }
  const base: Omit<CommonAnalysisResult, 'result_id'> = {
    ...context,
    processed_at: pending ? null : session.created_at,
    status,
    processing_time_ms: null,
    error: insufficient ? { code: 'insufficient_audio', message: 'Preview audio is insufficient.', retryable: true } : null,
  }
  const synthetic = scenario === 'synthetic' || scenario === 'multiple'
  const suspicious = Boolean(code) && scenario !== 'synthetic'
  const voice: VoiceAuthenticityResult = {
    ...base,
    result_id: `${chunk}-voice`,
    label: status === 'completed' ? synthetic ? 'likely_synthetic' : 'likely_human' : undefined,
  }
  const scam: ScamDetectionResult = {
    ...base,
    result_id: `${chunk}-scam`,
    assessment: status === 'completed' ? suspicious ? 'suspicious' : 'no_indicators' : undefined,
  }

  return {
    waitingForSpeech: scenario === 'waiting',
    voice,
    scam,
    warnings: code ? [{
      ...context,
      event_id: `${session.session_id}:${code}`,
      emitted_at: session.created_at,
      severity: 'warning',
      warning_codes: [code],
      analysis: {
        voice: { status: voice.status, result_id: voice.result_id, error: voice.error },
        scam: { status: scam.status, result_id: scam.result_id, error: scam.error },
      },
    }] : [],
  }
}
