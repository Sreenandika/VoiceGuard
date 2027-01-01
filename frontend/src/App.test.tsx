import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.history.replaceState(null, '', '/')
})

it('opens the development preview and demonstrates accessible form states', async () => {
  window.history.replaceState(null, '', '/design-preview')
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
  expect(screen.getByRole('link', { name: 'Return to system status' }).getAttribute('href')).toBe('/system-status')
})

it('renders VoiceGuard and reports a healthy backend', async () => {
  window.history.replaceState(null, '', '/system-status')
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
  window.history.replaceState(null, '', '/system-status')
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Network error')))
  render(<App />)

  expect(await screen.findByText('Backend: Unavailable')).toBeTruthy()
})

it('shows the landing page and navigates to login and back home', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: /Know who's.*really calling/ })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'See How It Works' }).getAttribute('href')).toBe('#how-it-works')
  expect(screen.queryByRole('link', { name: 'Design preview' })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
  expect(screen.getByRole('button', { name: 'Close' }).getAttribute('aria-expanded')).toBe('true')
  fireEvent.click(screen.getByRole('link', { name: 'Login' }))
  expect(window.location.pathname).toBe('/login')
  expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeTruthy()
  fireEvent.click(screen.getByRole('link', { name: 'Back to Home' }))
  expect(window.location.pathname).toBe('/')
})

it('lets the user mute, end and restart the illustrative call', () => {
  render(<App />)

  expect(screen.getByText('Illustrative demo')).toBeTruthy()
  const microphone = screen.getByRole('button', { name: 'Mute preview microphone' })
  fireEvent.click(microphone)
  expect(microphone.getAttribute('aria-pressed')).toBe('true')
  fireEvent.click(screen.getByRole('button', { name: 'End preview call' }))
  expect(microphone.hasAttribute('disabled')).toBe(true)
  fireEvent.click(screen.getByRole('button', { name: 'Restart preview' }))
  expect(microphone.hasAttribute('disabled')).toBe(false)
  expect(microphone.getAttribute('aria-pressed')).toBe('false')
})
