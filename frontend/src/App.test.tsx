import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.history.replaceState(null, '', '/')
})

it('opens the development preview and demonstrates accessible form states', async () => {
  window.history.replaceState(null, '', '/preview')
  render(<App />)

  const password = await screen.findByLabelText('Password')
  expect(password.getAttribute('type')).toBe('password')
  fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
  expect(password.getAttribute('type')).toBe('text')
  fireEvent.click(screen.getByRole('button', { name: 'Hide password' }))
  expect(password.getAttribute('type')).toBe('password')

  const email = screen.getByRole('textbox', { name: 'Email address' })
  fireEvent.click(screen.getByRole('button', { name: 'Show error state' }))
  expect(email.getAttribute('aria-invalid')).toBe('true')
  expect(document.getElementById(email.getAttribute('aria-describedby') ?? '')?.textContent)
    .toBe('Enter a valid email address.')
  fireEvent.click(screen.getByRole('button', { name: 'Clear error' }))
  expect(email.hasAttribute('aria-invalid')).toBe(false)
})

it('offers a route back to system status from an unknown URL', () => {
  window.history.replaceState(null, '', '/unknown')
  render(<App />)

  expect(screen.getByRole('heading', { name: 'Page unavailable' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Return to system status' }).getAttribute('href')).toBe('/')
})

it('renders VoiceGuard and reports a healthy backend', async () => {
  const fetchHealth = vi.fn().mockResolvedValue(
    Response.json({ status: 'ok', service: 'VoiceGuard Backend' }),
  )
  vi.stubGlobal('fetch', fetchHealth)
  render(<App />)

  expect(screen.getByRole('heading', { name: 'VoiceGuard' })).toBeTruthy()
  expect(screen.getByText('Frontend: Running')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toBe('Backend: Checking…')
  expect(await screen.findByText('Backend: Connected')).toBeTruthy()
  expect(fetchHealth).toHaveBeenCalledWith(
    expect.stringMatching(/\/health$/),
    expect.objectContaining({ signal: expect.any(AbortSignal) }),
  )
})

it('reports an unavailable backend when the request fails', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Network error')))
  render(<App />)

  expect(await screen.findByText('Backend: Unavailable')).toBeTruthy()
})
