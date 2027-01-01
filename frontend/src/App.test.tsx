import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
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
