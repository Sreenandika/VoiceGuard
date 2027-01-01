import type { PreviewContact } from '../../types/preview'
import '../../styles/contact-avatar.css'

interface ContactAvatarProps {
  initials: string
  tone?: PreviewContact['tone']
  online?: boolean
  imageUrl?: string
}

export default function ContactAvatar({ initials, tone = 'mint', online, imageUrl }: ContactAvatarProps) {
  return (
    <span className="vg-contact-avatar" data-tone={tone} aria-hidden="true">
      {imageUrl ? <img src={imageUrl} alt="" /> : initials}
      {online !== undefined && <i data-online={online} />}
    </span>
  )
}
