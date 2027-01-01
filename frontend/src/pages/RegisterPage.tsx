import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import AuthLayout from '../components/auth/AuthLayout'
import Button from '../components/common/Button'
import PasswordField from '../components/forms/PasswordField'
import TextField from '../components/forms/TextField'
import { emailError, focusInvalidField } from '../utils/authValidation'

type Field = 'name' | 'email' | 'password' | 'confirmation'
type Errors = Partial<Record<Field, string>>
const minimumLength = 8

function estimateStrength(value: string) {
  if (!value) return 0
  if (value.length < minimumLength) return 1
  return value.length >= 14 || (value.length >= 12 && /\d/.test(value) && /[^\p{L}\d\s]/u.test(value)) ? 3 : 2
}

export default function RegisterPage() {
  const [errors, setErrors] = useState<Errors>({})
  const [strength, setStrength] = useState(0)
  const [notice, setNotice] = useState('')

  function clearFeedback(field: Field) {
    setErrors((previous) => ({ ...previous, [field]: undefined }))
    setNotice('')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const email = form.elements.namedItem('email') as HTMLInputElement
    const password = String(data.get('password') ?? '')
    const confirmation = String(data.get('confirmation') ?? '')
    const nextErrors: Errors = {}
    if (!String(data.get('name') ?? '').trim()) nextErrors.name = 'Enter your full name.'
    const emailMessage = emailError(email)
    if (emailMessage) nextErrors.email = emailMessage
    if (password.length < minimumLength) nextErrors.password = 'Use at least 8 characters.'
    if (!confirmation) nextErrors.confirmation = 'Confirm your password.'
    else if (confirmation !== password) nextErrors.confirmation = 'Passwords must match.'

    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      setNotice('')
      focusInvalidField(form, firstInvalid)
      return
    }
    setNotice('Account creation is pending authentication integration.')
  }

  return (
    <AuthLayout title="Create your account" subtitle="Get started with VoiceGuard.">
      <form className="vg-login-form" onSubmit={submit} noValidate>
        <TextField label="Full name" name="name" autoComplete="name" required error={errors.name}
          onChange={() => clearFeedback('name')} />
        <TextField label="Email address" name="email" type="email" autoComplete="email" required error={errors.email}
          onChange={() => clearFeedback('email')} />
        <PasswordField label="Password" name="password" autoComplete="new-password" required error={errors.password}
          aria-describedby="registration-password-strength" onChange={(event) => {
            setStrength(estimateStrength(event.currentTarget.value))
            setErrors((previous) => ({ ...previous, password: undefined, confirmation: undefined }))
            setNotice('')
          }} />
        <div id="registration-password-strength" className="vg-password-strength">
          <label htmlFor="registration-strength-meter">Estimated password strength: {['Enter a password', 'Weak', 'Fair', 'Strong'][strength]}</label>
          <meter id="registration-strength-meter" min={0} max={3} value={strength} low={2} high={3} optimum={3} />
          <span>Use at least 8 characters. A longer passphrase is preferable.</span>
        </div>
        <PasswordField label="Confirm password" name="confirmation" autoComplete="new-password" required
          error={errors.confirmation} onChange={() => clearFeedback('confirmation')} />
        <Button className="vg-login-submit" type="submit">Create Account</Button>
      </form>
      <p className="vg-login-signup">Already have an account?{' '}
        <Link className="vg-login-text-action" to="/login">Sign in</Link>
      </p>
      <div className="vg-login-notice" role="status">{notice}</div>
    </AuthLayout>
  )
}
