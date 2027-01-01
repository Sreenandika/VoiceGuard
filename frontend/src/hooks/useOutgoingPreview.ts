import { useEffect, useState } from 'react'
import type { OutgoingPreviewState } from '../types/calls'

export default function useOutgoingPreview(onAnswer: () => void) {
  const [status, setStatus] = useState<OutgoingPreviewState>('connecting')

  useEffect(() => {
    if (status !== 'connecting') return
    const timeout = window.setTimeout(() => setStatus('ringing'), 1000)
    return () => window.clearTimeout(timeout)
  }, [status])

  function simulate(outcome: 'answered' | 'declined' | 'unanswered') {
    if (status !== 'connecting' && status !== 'ringing') return
    if (outcome === 'answered') onAnswer()
    else setStatus(outcome)
  }

  return { status, simulate }
}
