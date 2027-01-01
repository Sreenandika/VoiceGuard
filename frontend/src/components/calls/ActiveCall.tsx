import { Mic, MicOff, PhoneOff, ShieldOff, Volume2, VolumeX } from 'lucide-react'
import Button from '../common/Button'
import type { AudioControls, CallParticipant } from '../../types/calls'
import CallParticipantDisplay from './CallParticipantDisplay'
import PreviewWaveform from './PreviewWaveform'

export default function ActiveCall({ participant, durationSeconds, audio, onToggleMute, onToggleSpeaker, onEnd }: {
  participant: CallParticipant
  durationSeconds: number
  audio: AudioControls
  onToggleMute: () => void
  onToggleSpeaker: () => void
  onEnd: () => void
}) {
  const minutes = Math.floor(durationSeconds / 60)
  const seconds = durationSeconds % 60
  const duration = [minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':')

  return (
    <section className="vg-active-call" aria-label="Active call">
      <div className="vg-call-stage-content">
        <CallParticipantDisplay participant={participant} status="Simulated call connected" />
        <time className="vg-active-timer" aria-label="Call duration" dateTime={`PT${durationSeconds}S`}>{duration}</time>
        <PreviewWaveform paused={audio.muted} />
        <div className="vg-call-controls">
          <Button className="vg-call-control vg-call-toggle" aria-label="Mute" aria-pressed={audio.muted} onClick={onToggleMute}>
            {audio.muted ? <MicOff size={21} aria-hidden="true" /> : <Mic size={21} aria-hidden="true" />}
            {audio.muted ? 'Muted' : 'Mute'}
          </Button>
          <Button className="vg-call-control vg-call-toggle" aria-label="Speaker" aria-pressed={audio.speaker} onClick={onToggleSpeaker}>
            {audio.speaker ? <Volume2 size={21} aria-hidden="true" /> : <VolumeX size={21} aria-hidden="true" />}
            Speaker
          </Button>
          <Button className="vg-call-control vg-call-danger" onClick={onEnd}>
            <PhoneOff size={22} aria-hidden="true" /> End call
          </Button>
        </div>
      </div>
      <aside className="vg-active-protection" aria-labelledby="active-protection-title">
        <h2 id="active-protection-title"><ShieldOff size={20} aria-hidden="true" /> VoiceGuard protection</h2>
        <dl>
          <div><dt>AI voice analysis</dt><dd>Unavailable</dd></div>
          <div><dt>Scam language analysis</dt><dd>Unavailable</dd></div>
        </dl>
      </aside>
    </section>
  )
}
