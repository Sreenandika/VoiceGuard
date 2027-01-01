import { useSyncExternalStore } from 'react'
import { sampleHistory } from '../fixtures/callHistoryPreview'
import type { CallHistoryEntry } from '../types/history'

let entries: readonly CallHistoryEntry[] = sampleHistory
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function usePreviewHistory() {
  return useSyncExternalStore(subscribe, () => entries)
}

export function recordPreviewCall(entry: CallHistoryEntry) {
  if (entries.some(({ session }) => session.session_id === entry.session.session_id)) return
  entries = [entry, ...entries]
  listeners.forEach((listener) => listener())
}
