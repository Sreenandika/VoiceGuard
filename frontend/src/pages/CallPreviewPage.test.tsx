import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

function renderCall() {
  render(<MemoryRouter initialEntries={['/call-preview/incoming/meera']}><AppRoutes /></MemoryRouter>)
}

it('accepts an incoming preview and keeps the selected caller', async () => {
  renderCall()
  expect(await screen.findByRole('heading', { name: 'Meera Nair' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Accept' }))
  expect(await screen.findByText('Simulated call connected')).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Meera Nair' })).toBeTruthy()
})

it('declines an incoming preview and returns to the dashboard', async () => {
  renderCall()
  fireEvent.click(await screen.findByRole('button', { name: 'Decline' }))
  expect(await screen.findByRole('heading', { name: 'Welcome, Ananya' })).toBeTruthy()
})

it('cancels an outgoing call and returns to the dashboard', async () => {
  render(<MemoryRouter initialEntries={['/call-preview/outgoing/arjun']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: 'Cancel call' }))
  expect(await screen.findByRole('heading', { name: 'Welcome, Ananya' })).toBeTruthy()
})

it.each(['declined', 'unanswered'])('shows the %s outcome without starting a call', async (outcome) => {
  render(<MemoryRouter initialEntries={['/call-preview/outgoing/arjun']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: `Simulate ${outcome}` }))
  expect(screen.getByText(`Preview call ${outcome}`)).toBeTruthy()
  expect(screen.queryByText('Simulated call connected')).toBeNull()
})

it('simulates an answer for the selected contact', async () => {
  render(<MemoryRouter initialEntries={['/call-preview/outgoing/diya']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: 'Simulate answered' }))
  expect(await screen.findByText('Simulated call connected')).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Diya Shah' })).toBeTruthy()
})

it('toggles preview audio controls and ends the active call', async () => {
  render(<MemoryRouter initialEntries={['/call-preview/active/meera']}><AppRoutes /></MemoryRouter>)
  const mute = await screen.findByRole('button', { name: 'Mute' })
  const speaker = screen.getByRole('button', { name: 'Speaker' })
  expect(screen.getByLabelText('Call duration').textContent).toBe('00:00')
  fireEvent.click(mute)
  fireEvent.click(speaker)
  expect(mute.getAttribute('aria-pressed')).toBe('true')
  expect(speaker.getAttribute('aria-pressed')).toBe('true')
  fireEvent.click(mute)
  expect(mute.getAttribute('aria-pressed')).toBe('false')

  fireEvent.click(screen.getByRole('button', { name: 'End call' }))
  expect(await screen.findByRole('heading', { name: 'Welcome, Ananya' })).toBeTruthy()
  expect(screen.queryByLabelText('Call duration')).toBeNull()
})
