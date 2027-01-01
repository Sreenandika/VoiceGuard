import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark' | 'system'

interface Preferences {
  theme: Theme
  incomingNotifications: boolean
  securityNotifications: boolean
  callSound: boolean
  showReviewedAlerts: boolean
}

const storageKey = 'voiceguard.interface-preferences'
const defaults: Preferences = {
  theme: 'light', incomingNotifications: true, securityNotifications: true, callSound: true, showReviewedAlerts: true,
}

function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!saved || typeof saved !== 'object') return defaults
    return {
      theme: saved.theme === 'dark' || saved.theme === 'system' ? saved.theme : defaults.theme,
      incomingNotifications: typeof saved.incomingNotifications === 'boolean' ? saved.incomingNotifications : defaults.incomingNotifications,
      securityNotifications: typeof saved.securityNotifications === 'boolean' ? saved.securityNotifications : defaults.securityNotifications,
      callSound: typeof saved.callSound === 'boolean' ? saved.callSound : defaults.callSound,
      showReviewedAlerts: typeof saved.showReviewedAlerts === 'boolean' ? saved.showReviewedAlerts : defaults.showReviewedAlerts,
    }
  } catch {
    return defaults
  }
}

let preferences = readPreferences()
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function usePreferences() {
  return useSyncExternalStore(subscribe, () => preferences)
}

export function setPreference<Key extends keyof Preferences>(name: Key, value: Preferences[Key]) {
  preferences = { ...preferences, [name]: value }
  try {
    localStorage.setItem(storageKey, JSON.stringify(preferences))
  } catch {
    // The preferences still apply for this tab when storage is unavailable.
  }
  listeners.forEach((listener) => listener())
}
