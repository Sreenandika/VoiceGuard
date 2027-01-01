import { useEffect, useState } from 'react'
import { createPreviewSession } from '../services/callPreview'
import type { AudioControls, CallParticipant } from '../types/calls'

export default function useActiveCallPreview(participant: CallParticipant) {
  const [session, setSession] = useState(() => createPreviewSession(participant))
  const [durationSeconds, setDurationSeconds] = useState(0)
  const [audio, setAudio] = useState<AudioControls>({ muted: false, speaker: false })

  useEffect(() => {
    if (session.status !== 'active' || !session.started_at) return
    const startedAt = Date.parse(session.started_at)
    const interval = window.setInterval(() => {
      setDurationSeconds(Math.max(0, Math.floor((Date.now() - startedAt) / 1000)))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [session.status, session.started_at])

  function end() {
    setSession((current) => ({ ...current, ended_at: new Date().toISOString(), status: 'ended' }))
    setDurationSeconds(0)
  }

  return {
    session,
    durationSeconds,
    audio,
    toggleMute: () => setAudio((current) => ({ ...current, muted: !current.muted })),
    toggleSpeaker: () => setAudio((current) => ({ ...current, speaker: !current.speaker })),
    end,
  }
}
