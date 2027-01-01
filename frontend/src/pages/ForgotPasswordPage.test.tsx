import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

it('validates reset email and reports that no email was sent', () => {
  render(<MemoryRouter initialEntries={['/forgot-password']}><AppRoutes /></MemoryRouter>)
  const submit = screen.getByRole('button', { name: 'Send Reset Link' })
  const email = screen.getByRole('textbox', { name: 'Email address' })

  fireEvent.click(submit)
  expect(screen.getByText('Enter your email address.')).toBeTruthy()
  fireEvent.change(email, { target: { value: 'invalid-email' } })
  fireEvent.click(submit)
  expect(screen.getByText('Enter a valid email address.')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toBe('')

  fireEvent.change(email, { target: { value: 'preview@example.com' } })
  fireEvent.click(submit)
  expect(screen.getByRole('status').textContent).toContain('No email was sent.')
})

it('navigates between login and the reset page', () => {
  render(<MemoryRouter initialEntries={['/login']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(screen.getByRole('link', { name: 'Forgot password?' }))
  expect(screen.getByRole('heading', { name: 'Reset your password' })).toBeTruthy()

  fireEvent.click(screen.getByRole('link', { name: 'Back to Login' }))
  expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeTruthy()
})
