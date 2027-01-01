import { previewContacts } from '../fixtures/communicationPreview'

export function findPreviewContact(contactId: string | undefined) {
  return previewContacts.find((contact) => contact.id === contactId)
}

export function searchPreviewContacts(query: string) {
  const search = query.trim().toLowerCase()
  return previewContacts.filter((contact) => contact.name.toLowerCase().includes(search))
}
