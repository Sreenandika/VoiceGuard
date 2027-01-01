import { useSyncExternalStore } from 'react'
import { sampleHistory } from '../fixtures/callHistoryPreview'
import type { CallHistoryEntry } from '../types/history'

let entries: readonly CallHistoryEntry[] = sampleHistory
let reviewedAlerts: ReadonlySet<string> = new Set()
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function usePreviewHistory() {
  return useSyncExternalStore(subscribe, () => entries)
}

export function useReviewedPreviewAlerts() {
  return useSyncExternalStore(subscribe, () => reviewedAlerts)
}

export function markPreviewAlertReviewed(alertId: string) {
  if (reviewedAlerts.has(alertId)) return
  reviewedAlerts = new Set(reviewedAlerts).add(alertId)
  listeners.forEach((listener) => listener())
}

export function recordPreviewCall(entry: CallHistoryEntry) {
  if (entries.some(({ session }) => session.session_id === entry.session.session_id)) return
  entries = [entry, ...entries]
  listeners.forEach((listener) => listener())
}
