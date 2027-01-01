import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

function renderRegistration() {
  render(<MemoryRouter initialEntries={['/register']}><AppRoutes /></MemoryRouter>)
}

it('validates required fields, email format, and minimum password length', () => {
  renderRegistration()
  fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))
  expect(screen.getByText('Enter your full name.')).toBeTruthy()
  expect(screen.getByText('Enter your email address.')).toBeTruthy()
  expect(screen.getByText('Use at least 8 characters.')).toBeTruthy()
  expect(screen.getByText('Confirm your password.')).toBeTruthy()

  fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'invalid-email' } })
  fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))
  expect(screen.getByText('Enter a valid email address.')).toBeTruthy()
})

it('checks matching passwords and reports the pending integration on valid input', () => {
  renderRegistration()
  fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Preview User' } })
  fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'preview@example.com' } })
  fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'sample-passphrase' } })
  expect(screen.getByRole('meter').getAttribute('value')).toBe('3')

  const confirmation = screen.getByLabelText(/confirm password/i)
  fireEvent.change(confirmation, { target: { value: 'different-password' } })
  fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))
  expect(screen.getByText('Passwords must match.')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toBe('')

  fireEvent.change(confirmation, { target: { value: 'sample-passphrase' } })
  fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))
  expect(screen.getByRole('status').textContent).toContain('Account creation is pending')
})

it('links back to sign-in and provides separate password visibility controls', () => {
  renderRegistration()
  const [passwordToggle, confirmationToggle] = screen.getAllByRole('button', { name: 'Show password' })
  fireEvent.click(confirmationToggle)
  expect(screen.getByLabelText(/confirm password/i).getAttribute('type')).toBe('text')
  expect(passwordToggle.getAttribute('aria-label')).toBe('Show password')
  fireEvent.click(screen.getByRole('link', { name: 'Sign in' }))
  expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeTruthy()
})
