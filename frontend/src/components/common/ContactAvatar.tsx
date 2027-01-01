import type { PreviewContact } from '../../types/preview'
import '../../styles/contact-avatar.css'

interface ContactAvatarProps {
  initials: string
  tone?: PreviewContact['tone']
  online?: boolean
}

export default function ContactAvatar({ initials, tone = 'mint', online }: ContactAvatarProps) {
  return (
    <span className="vg-contact-avatar" data-tone={tone} aria-hidden="true">
      {initials}
      {online !== undefined && <i data-online={online} />}
    </span>
  )
}
