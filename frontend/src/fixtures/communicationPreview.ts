import type { DirectoryContact } from '../types/contacts'

export const previewProfile = { id: 'local-preview', fullName: 'Ananya Rao', email: 'ananya@example.test' }

export const previewContacts: readonly DirectoryContact[] = [
  { id: 'meera', name: 'Meera Nair', initials: 'MN', role: 'Project teammate', online: true, favourite: true, tone: 'mint' },
  { id: 'arjun', name: 'Arjun Menon', initials: 'AM', role: 'Classmate', online: true, favourite: true, tone: 'blue' },
  { id: 'diya', name: 'Diya Shah', initials: 'DS', role: 'Friend', online: false, favourite: true, tone: 'peach' },
  { id: 'rohan', name: 'Rohan Iyer', initials: 'RI', role: 'Classmate', online: false, favourite: false, tone: 'violet' },
  { id: 'zoya', name: 'Zoya Khan', initials: 'ZK', role: 'Project teammate', online: true, favourite: false, tone: 'mint' },
  { id: 'nisha', name: 'Nisha Patel', initials: 'NP', role: 'Friend', online: false, favourite: false, tone: 'blue' },
]

export const previewCalls = [
  { id: 'call-1', contact: previewContacts[0], direction: 'Incoming', time: 'Jan 1 · 10:42 AM', duration: '4 min' },
  { id: 'call-2', contact: previewContacts[1], direction: 'Outgoing', time: 'Dec 31 · 5:10 PM', duration: '8 min' },
  { id: 'call-3', contact: previewContacts[2], direction: 'Missed', time: 'Dec 31 · 2:15 PM', duration: '—' },
] as const

export const previewWarnings = [
  { title: 'Possible verification code request', detail: 'Pause before sharing a one-time code.' },
  { title: 'Possible urgent payment request', detail: 'Verify the request using a trusted number.' },
]
