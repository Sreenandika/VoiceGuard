import { useSyncExternalStore } from 'react'
import { previewProfile } from '../fixtures/communicationPreview'
import type { ProfileUpdate, UserProfile } from '../types/account'

type PreviewProfile = UserProfile & { localAvatarUrl?: string }

let profile: PreviewProfile = previewProfile
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function usePreviewProfile() {
  return useSyncExternalStore(subscribe, () => profile)
}

export function savePreviewProfile(update: ProfileUpdate, picture?: File) {
  const previousUrl = profile.localAvatarUrl
  const localAvatarUrl = picture ? URL.createObjectURL(picture) : previousUrl
  profile = { ...profile, ...update, localAvatarUrl }
  if (previousUrl && previousUrl !== localAvatarUrl) URL.revokeObjectURL(previousUrl)
  listeners.forEach((listener) => listener())
}

export function profileInitials(fullName: string) {
  return fullName.trim().split(/\s+/).slice(0, 2).map((word) => [...word][0]?.toUpperCase()).join('')
}
