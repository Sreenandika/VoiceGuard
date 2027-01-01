import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import AuthLayout from '../components/auth/AuthLayout'
import Button from '../components/common/Button'
import PasswordField from '../components/forms/PasswordField'
import TextField from '../components/forms/TextField'
import { emailError, focusInvalidField } from '../utils/authValidation'

type LoginErrors = Partial<Record<'email' | 'password', string>>

export default function LoginPage() {
  const [errors, setErrors] = useState<LoginErrors>({})
  const [notice, setNotice] = useState('')

  function clearFeedback(field: keyof LoginErrors) {
    setErrors((previous) => ({ ...previous, [field]: undefined }))
    setNotice('')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.elements.namedItem('email') as HTMLInputElement
    const password = form.elements.namedItem('password') as HTMLInputElement
    const nextErrors: LoginErrors = {}

    nextErrors.email = emailError(email)
    if (!password.value) nextErrors.password = 'Enter your password.'

    setErrors(nextErrors)
    if (nextErrors.email || nextErrors.password) {
      setNotice('')
      focusInvalidField(form, nextErrors.email ? 'email' : 'password')
      return
    }

    setNotice('Authentication integration is pending. Sign-in is unavailable in this development preview.')
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your VoiceGuard account.">
          <form className="vg-login-form" onSubmit={submit} noValidate>
            <TextField label="Email address" name="email" type="email" autoComplete="username"
              required error={errors.email} onChange={() => clearFeedback('email')} />
            <PasswordField label="Password" name="password" autoComplete="current-password"
              required error={errors.password} onChange={() => clearFeedback('password')} />
            <div className="vg-login-options">
              <label><input type="checkbox" name="remember" /> Remember me</label>
              <button type="button" className="vg-login-text-action" aria-label="Forgot password, coming soon"
                onClick={() => setNotice('Password reset is coming soon.')}>Forgot password?</button>
            </div>
            <Button className="vg-login-submit" type="submit">Sign In</Button>
          </form>
          <p className="vg-login-signup">Don't have an account?{' '}
            <Link className="vg-login-text-action" to="/register">Sign up</Link>
          </p>
          <div className="vg-login-notice" role="status">{notice}</div>
    </AuthLayout>
  )
}
