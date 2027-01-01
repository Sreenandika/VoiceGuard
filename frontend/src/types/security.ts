export type AnalysisStatus = 'pending' | 'completed' | 'unavailable' | 'error'

export interface AnalysisError {
  code: string
  message: string
  retryable: boolean
}

export interface CommonAnalysisResult {
  result_id: string
  session_id: string
  track_id: string
  chunk_id: string
  processed_at: string | null
  status: AnalysisStatus
  processing_time_ms: number | null
  error: AnalysisError | null
}

export interface VoiceAuthenticityResult extends CommonAnalysisResult {
  model_version?: string
  label?: 'likely_synthetic' | 'likely_human' | 'inconclusive'
  synthetic_score?: number
}

export interface ScamDetectionResult extends CommonAnalysisResult {
  transcription_result_id?: string
  rules_version?: string
  assessment?: 'suspicious' | 'no_indicators' | 'inconclusive'
  indicator_codes?: string[]
}

export type WarningCode = 'synthetic_voice' | 'sensitive_information' | 'urgent_transfer'
  | 'account_threat' | 'remote_access' | 'multiple_risks'

type AnalysisReference = Pick<CommonAnalysisResult, 'status' | 'error'> & { result_id: string | null }

export interface SecurityWarningEvent {
  event_id: string
  session_id: string
  track_id: string
  chunk_id: string
  emitted_at: string
  severity: 'info' | 'warning'
  warning_codes: readonly WarningCode[]
  analysis: { voice: AnalysisReference; scam: AnalysisReference }
}

export interface CallProtectionSnapshot {
  waitingForSpeech: boolean
  voice: VoiceAuthenticityResult | null
  scam: ScamDetectionResult | null
  warnings: readonly SecurityWarningEvent[]
}
