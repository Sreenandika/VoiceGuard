import { useState } from 'react'
import { AudioLines, Mic, MicOff, Phone, PhoneOff, ShieldCheck, TriangleAlert } from 'lucide-react'

const waveform = [5, 9, 6, 15, 23, 11, 19, 30, 17, 34, 43, 25, 15, 31, 49, 34, 19, 28, 38, 24, 12, 29, 43, 31, 17, 23, 12, 19, 9, 14, 7, 5]

export default function CallIllustration() {
  const [muted, setMuted] = useState(false)
  const [ended, setEnded] = useState(false)

  return (
    <figure className="vg-call-stage" aria-labelledby="call-preview-caption">
      <figcaption className="vg-call-caption" id="call-preview-caption">
        <span><AudioLines size={15} aria-hidden="true" /> Call preview</span>
        <span>Illustrative demo</span>
      </figcaption>
      <div className="vg-call-card">
        <div className="vg-call-top">
          <span><i aria-hidden="true" /> {ended ? 'Demo ended' : 'Voice call'}</span>
          <span>02:34</span>
        </div>
        <div className="vg-caller">
          <svg className="vg-avatar" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="32" fill="#b7e2d4" />
            <path d="M9 60c2-14 12-19 23-19s21 5 23 19v4H9Z" fill="#29786e" />
            <path d="M19 28c-2-10 5-16 13-16 10 0 15 7 14 16l-3 12H22Z" fill="#183b39" />
            <path d="M24 25c4 1 10-1 14-4l4 6v6c0 7-5 12-10 12s-10-5-10-12v-6Z" fill="#e4ae8c" />
            <path d="M28 38c2 2 6 2 8 0" fill="none" stroke="#864a43" strokeLinecap="round" />
          </svg>
          <strong>Alex Morgan</strong>
        </div>
        <svg className="vg-waveform" data-quiet={muted || ended} viewBox="0 0 320 56" aria-hidden="true">
          <path d="M0 28h320" stroke="#284453" />
          {waveform.map((height, index) => <line key={index} x1={5 + index * 10} x2={5 + index * 10}
            y1={28 - height / 2} y2={28 + height / 2} />)}
        </svg>
        <div className="vg-call-actions">
          <button type="button" disabled={ended} onClick={() => setMuted(!muted)}
            aria-label="Mute preview microphone" aria-pressed={muted}>
            {muted ? <MicOff size={19} aria-hidden="true" /> : <Mic size={19} aria-hidden="true" />}
          </button>
          <button type="button" className={ended ? '' : 'vg-hangup'} aria-label={ended ? 'Restart preview' : 'End preview call'}
            onClick={() => { setEnded(!ended); setMuted(false) }}>
            {ended ? <Phone size={19} aria-hidden="true" /> : <PhoneOff size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className="vg-example">
        <div className="vg-analysis"><ShieldCheck size={17} aria-hidden="true" /><span>AI voice analysis</span><span>Example state</span></div>
        <div className="vg-warning">
          <TriangleAlert size={19} aria-hidden="true" />
          <div><strong>Possible verification code request</strong><p>Pause before sharing a one-time code.</p></div>
        </div>
      </div>
    </figure>
  )
}
