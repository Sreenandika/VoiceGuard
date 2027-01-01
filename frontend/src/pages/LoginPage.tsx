import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import Brand from '../components/common/Brand'
import Button from '../components/common/Button'
import PasswordField from '../components/forms/PasswordField'
import TextField from '../components/forms/TextField'
import LoginIllustration from '../components/auth/LoginIllustration'
import '../styles/login.css'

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

    if (!email.value.trim()) nextErrors.email = 'Enter your email address.'
    else if (email.validity.typeMismatch) nextErrors.email = 'Enter a valid email address.'
    if (!password.value) nextErrors.password = 'Enter your password.'

    setErrors(nextErrors)
    if (nextErrors.email || nextErrors.password) {
      setNotice('')
      const firstInvalid = nextErrors.email ? email : password
      requestAnimationFrame(() => firstInvalid.focus())
      return
    }

    setNotice('Authentication integration is pending. Sign-in is unavailable in this development preview.')
  }

  return (
    <main className="vg-login">
      <section className="vg-login-brand">
        <Link className="brand-link" to="/"><Brand /></Link>
        <div className="vg-login-brand-story">
          <h2>Safer conversations start here.</h2>
          <p>VoiceGuard helps you spot suspicious requests and potentially AI-generated voices during internet calls.</p>
          <LoginIllustration />
        </div>
      </section>
      <section className="vg-login-form-pane" aria-labelledby="login-heading">
        <div className="vg-login-form-inner">
          <Link to="/" className="vg-login-home"><ArrowLeft size={16} aria-hidden="true" /> Back to Home</Link>
          <header className="vg-login-form-header">
            <h1 id="login-heading">Welcome back</h1>
            <p>Sign in to your VoiceGuard account.</p>
          </header>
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
            <button type="button" className="vg-login-text-action" aria-label="Sign up, coming soon"
              onClick={() => setNotice('Account registration is coming soon.')}>Sign up</button>
          </p>
          <div className="vg-login-notice" role="status">{notice}</div>
        </div>
      </section>
    </main>
  )
}
