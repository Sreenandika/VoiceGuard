import { useState } from 'react'
import type { FormEvent } from 'react'
import AuthLayout from '../components/auth/AuthLayout'
import Button from '../components/common/Button'
import TextField from '../components/forms/TextField'
import { emailError, focusInvalidField } from '../utils/authValidation'

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string>()
  const [notice, setNotice] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.elements.namedItem('email') as HTMLInputElement
    const message = emailError(email)
    setError(message)
    if (message) {
      setNotice('')
      focusInvalidField(form, 'email')
      return
    }
    setNotice('Password reset is pending authentication integration. No email was sent.')
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Enter the email address associated with your VoiceGuard account."
      backTo="/login" backLabel="Back to Login">
      <form className="vg-login-form" onSubmit={submit} noValidate>
        <TextField label="Email address" name="email" type="email" autoComplete="email"
          required error={error} onChange={() => { setError(undefined); setNotice('') }} />
        <Button className="vg-login-submit" type="submit">Send Reset Link</Button>
      </form>
      <div className="vg-login-notice" role="status">{notice}</div>
    </AuthLayout>
  )
}
