import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import Button from '../components/common/Button'
import ContactAvatar from '../components/common/ContactAvatar'
import TextField from '../components/forms/TextField'
import { profileInitials, savePreviewProfile, usePreviewProfile } from '../services/previewProfile'
import { emailError, focusInvalidField } from '../utils/authValidation'
import '../styles/account.css'

export default function ProfilePage() {
  const profile = usePreviewProfile()
  const [editing, setEditing] = useState(false)
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})
  const [notice, setNotice] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const fullName = String(data.get('fullName') ?? '').trim()
    const email = form.elements.namedItem('profileEmail') as HTMLInputElement
    const picture = data.get('picture')
    const file = picture instanceof File && picture.size ? picture : undefined
    const nextErrors = {
      fullName: fullName.length < 2 ? 'Enter your full name.' : undefined,
      profileEmail: emailError(email),
      picture: file && (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 3_000_000)
        ? 'Choose a PNG, JPG, or WebP image under 3 MB.' : undefined,
    }
    setErrors(nextErrors)
    const invalid = Object.entries(nextErrors).find(([, message]) => message)
    if (invalid) {
      focusInvalidField(form, invalid[0])
      return
    }
    savePreviewProfile({ fullName, email: email.value.trim() }, file)
    setEditing(false)
    setNotice('Profile updated for this preview session.')
  }

  return (
    <>
      <header className="vg-workspace-header"><div><p className="vg-preview-label">Development preview</p><h1>Profile</h1>
        <p className="muted">Your profile changes last until this tab reloads.</p></div>
      </header>
      <section className="vg-workspace-panel vg-account-panel" aria-labelledby="profile-heading">
        <h2 id="profile-heading">Personal information</h2>
        <div className="vg-profile-identity">
          <ContactAvatar initials={profileInitials(profile.fullName)} imageUrl={profile.localAvatarUrl} />
          <div><strong>{profile.fullName}</strong><p className="muted">{profile.email}</p></div>
        </div>
        {editing ? <form className="vg-account-form" onSubmit={submit} noValidate>
          <TextField label="Full name" name="fullName" defaultValue={profile.fullName} required maxLength={80} error={errors.fullName} />
          <TextField label="Email address" type="email" name="profileEmail" defaultValue={profile.email} required error={errors.profileEmail} />
          <TextField label="Change profile picture" type="file" name="picture" accept="image/png,image/jpeg,image/webp"
            hint="PNG, JPG, or WebP, up to 3 MB. The image stays in this tab." error={errors.picture} />
          <div className="button-row">
            <Button type="submit">Save changes</Button>
            <Button variant="secondary" onClick={() => { setEditing(false); setErrors({}) }}>Cancel changes</Button>
          </div>
        </form> : <div className="button-row vg-account-actions">
          <Button onClick={() => { setEditing(true); setNotice('') }}>Edit profile</Button>
          <Link to="/settings" className="button button--secondary">Account settings</Link>
          <Link to="/login" className="button button--secondary">Log out of preview</Link>
        </div>}
        <p className="vg-workspace-notice" role="status">{notice}</p>
      </section>
    </>
  )
}
