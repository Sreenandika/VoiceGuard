import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../App'

afterEach(() => {
  cleanup()
  window.history.replaceState(null, '', '/')
  localStorage.clear()
  vi.unstubAllGlobals()
})

it('applies theme across routes and saves only interface preferences', async () => {
  window.history.replaceState(null, '', '/settings')
  render(<App />)
  fireEvent.click(await screen.findByRole('radio', { name: 'Dark mode' }))
  expect(document.documentElement.dataset.theme).toBe('dark')
  fireEvent.click(screen.getByRole('checkbox', { name: 'Call notification sound' }))
  const saved = JSON.parse(localStorage.getItem('voiceguard.interface-preferences') ?? '{}')
  expect(saved).toMatchObject({ theme: 'dark', callSound: false })
  expect(Object.keys(saved).sort()).toEqual(['callSound', 'incomingNotifications', 'securityNotifications', 'showReviewedAlerts', 'theme'].sort())
  expect(screen.getByLabelText('Microphone').hasAttribute('disabled')).toBe(true)

  fireEvent.click(screen.getByRole('link', { name: 'Edit profile' }))
  expect(await screen.findByRole('heading', { name: 'Profile' })).toBeTruthy()
  expect(document.documentElement.dataset.theme).toBe('dark')
  fireEvent.click(screen.getByRole('link', { name: 'Account settings' }))
  fireEvent.click(await screen.findByRole('radio', { name: 'Light mode' }))
  expect(document.documentElement.dataset.theme).toBe('light')
})
