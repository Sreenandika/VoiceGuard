import { ShieldCheck } from 'lucide-react'
import type { CallProtectionSnapshot, ScamDetectionResult, VoiceAuthenticityResult } from '../../types/security'
import SecurityWarnings from './SecurityWarnings'

function describeResult(result: VoiceAuthenticityResult | ScamDetectionResult | null, waiting: boolean) {
  if (!result || result.status === 'error') return { text: 'Analysis unavailable', tone: 'neutral' }
  if (result.status === 'unavailable') return {
    text: result.error?.code === 'insufficient_audio' ? 'Insufficient audio' : 'Analysis unavailable',
    tone: 'neutral',
  }
  if (result.status === 'pending') return {
    text: waiting ? 'Waiting for speech' : 'Analyzing incoming audio',
    tone: 'normal',
  }
  if ('label' in result && result.label === 'likely_synthetic') {
    return { text: 'Possible AI-generated voice', tone: 'caution' }
  }
  if ('assessment' in result && result.assessment === 'suspicious') {
    return { text: 'Suspicious conversation detected', tone: 'caution' }
  }
  if (('label' in result && result.label === 'likely_human') || ('assessment' in result && result.assessment === 'no_indicators')) {
    return { text: 'No current risk indicators', tone: 'normal' }
  }
  return { text: 'Analysis inconclusive', tone: 'neutral' }
}

export default function ProtectionPanel({ snapshot, preview, onEnd }: {
  snapshot: CallProtectionSnapshot
  preview?: boolean
  onEnd: () => void
}) {
  const voice = describeResult(snapshot.voice, snapshot.waitingForSpeech)
  const scam = describeResult(snapshot.scam, snapshot.waitingForSpeech)
  const multiple = snapshot.warnings.some((event) => event.warning_codes.includes('multiple_risks'))

  return (
    <aside className="vg-active-protection" aria-labelledby="active-protection-title">
      <h2 id="active-protection-title"><ShieldCheck size={20} aria-hidden="true" /> VoiceGuard protection</h2>
      {preview && <p className="vg-protection-preview">Sample analysis</p>}
      <dl aria-live="polite">
        <div><dt>AI voice analysis</dt><dd data-tone={voice.tone}>{voice.text}</dd></div>
        <div><dt>Scam language analysis</dt><dd data-tone={scam.tone}>{scam.text}</dd></div>
        {multiple && <div><dt>Combined analysis</dt><dd data-tone="high">Multiple risk indicators</dd></div>}
      </dl>
      <SecurityWarnings events={snapshot.warnings} onEnd={onEnd} />
    </aside>
  )
}
