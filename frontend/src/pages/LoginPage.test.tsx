import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import LoginPage from './LoginPage'

afterEach(cleanup)

function renderLogin() {
  render(<MemoryRouter><LoginPage /></MemoryRouter>)
}

it('rejects empty fields and focuses the first invalid input', async () => {
  renderLogin()
  fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))

  const email = screen.getByRole('textbox', { name: /email address/i })
  expect(email.getAttribute('aria-invalid')).toBe('true')
  expect(screen.getByText('Enter your email address.')).toBeTruthy()
  expect(screen.getByText('Enter your password.')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toBe('')
  await waitFor(() => expect(document.activeElement).toBe(email))
})

it('rejects an invalid email and explains the pending integration after a valid submit', () => {
  renderLogin()
  const email = screen.getByRole('textbox', { name: /email address/i })
  fireEvent.change(email, { target: { value: 'invalid-address' } })
  fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'preview-only' } })
  fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))

  expect(screen.getByText('Enter a valid email address.')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toBe('')
  fireEvent.change(email, { target: { value: 'preview@example.com' } })
  fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))
  expect(screen.queryByText('Enter a valid email address.')).toBeNull()
  expect(screen.getByRole('status').textContent).toContain('Authentication integration is pending.')
})

it('toggles password visibility without changing the entered value', () => {
  renderLogin()
  const password = screen.getByLabelText(/^password$/i) as HTMLInputElement
  fireEvent.change(password, { target: { value: 'preview-only' } })
  fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
  expect(password.type).toBe('text')
  fireEvent.click(screen.getByRole('button', { name: 'Hide password' }))
  expect(password.type).toBe('password')
  expect(password.value).toBe('preview-only')
})

it('explains that password reset and account registration are pending', () => {
  renderLogin()
  fireEvent.click(screen.getByRole('button', { name: /forgot password/i }))
  expect(screen.getByRole('status').textContent).toContain('Password reset is coming soon.')
  fireEvent.click(screen.getByRole('button', { name: /sign up/i }))
  expect(screen.getByRole('status').textContent).toContain('Account registration is coming soon.')
})
