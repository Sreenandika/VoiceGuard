import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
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

it('opens the dashboard preview and uses the chosen incoming contact', async () => {
  render(<MemoryRouter initialEntries={['/dashboard']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('link', { name: 'Call Preview' }))
  const contact = await screen.findByLabelText('Preview contact')
  fireEvent.change(contact, { target: { value: 'zoya' } })
  fireEvent.click(screen.getByRole('link', { name: 'Incoming call' }))
  expect(await screen.findByRole('heading', { name: 'Zoya Khan' })).toBeTruthy()
  expect(screen.getByText('Incoming voice call')).toBeTruthy()
})

it('switches preview analysis states and triggers each warning category', async () => {
  render(<MemoryRouter initialEntries={['/call-preview/active/meera']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByText('Development controls'))
  const scenario = screen.getByLabelText('Analysis scenario')
  const panel = within(screen.getByRole('complementary', { name: 'VoiceGuard protection' }))
  expect(panel.getAllByText('Waiting for speech')).toHaveLength(2)

  for (const [value, label] of [
    ['analyzing', 'Analyzing incoming audio'],
    ['normal', 'No current risk indicators'],
    ['insufficient', 'Insufficient audio'],
    ['unavailable', 'Analysis unavailable'],
  ]) {
    fireEvent.change(scenario, { target: { value } })
    expect(panel.getAllByText(label)).toHaveLength(2)
    expect(panel.queryByRole('alert')).toBeNull()
  }

  for (const [value, title] of [
    ['synthetic', 'Possible synthetic voice detected'],
    ['otp', 'Sensitive information requested'],
    ['transfer', 'Suspicious financial request'],
    ['account', 'Potential impersonation attempt'],
    ['remote', 'Remote access request detected'],
    ['multiple', 'High-risk conversation detected'],
  ]) {
    fireEvent.change(scenario, { target: { value } })
    expect(panel.getByRole('alert').textContent).toContain(title)
  }
  fireEvent.click(panel.getByRole('button', { name: 'Dismiss warning' }))
  fireEvent.change(scenario, { target: { value: 'normal' } })
  fireEvent.change(scenario, { target: { value: 'multiple' } })
  expect(panel.queryByRole('alert')).toBeNull()

  fireEvent.change(scenario, { target: { value: 'remote' } })
  expect(panel.getByRole('alert').textContent).toContain('Remote access request detected')
})

it('ends the preview from the high-risk action only when clicked', async () => {
  render(<MemoryRouter initialEntries={['/call-preview/active/meera']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByText('Development controls'))
  fireEvent.change(screen.getByLabelText('Analysis scenario'), { target: { value: 'multiple' } })
  expect(screen.getByRole('region', { name: 'Active call' })).toBeTruthy()
  const panel = within(screen.getByRole('complementary', { name: 'VoiceGuard protection' }))
  fireEvent.click(panel.getByRole('button', { name: 'End call' }))
  expect(await screen.findByRole('heading', { name: 'Welcome, Ananya' })).toBeTruthy()
})
