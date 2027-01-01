import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

it('filters preview calls and opens details with precautions and a call-again link', async () => {
  render(<MemoryRouter initialEntries={['/history']}><AppRoutes /></MemoryRouter>)
  fireEvent.change(await screen.findByRole('searchbox', { name: 'Search calls' }), { target: { value: 'meera' } })
  const details = within(screen.getByRole('region', { name: 'Call details' }))
  expect(details.getByText('Possible synthetic voice detected')).toBeTruthy()
  expect(details.getByRole('link', { name: 'Call Again' }).getAttribute('href')).toBe('/call-preview/outgoing/meera')
  fireEvent.change(screen.getByLabelText('Call type'), { target: { value: 'Missed' } })
  expect(screen.getByRole('heading', { name: 'No matching calls' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
  expect(screen.getByRole('region', { name: 'Call details' })).toBeTruthy()
})

it('groups older calls and filters by date', async () => {
  render(<MemoryRouter initialEntries={['/history']}><AppRoutes /></MemoryRouter>)
  fireEvent.change(await screen.findByLabelText('Date'), { target: { value: 'Earlier' } })
  expect(screen.getByRole('heading', { name: 'Earlier' })).toBeTruthy()
  expect(screen.queryByRole('heading', { name: 'Today' })).toBeNull()
  expect(screen.queryByRole('heading', { name: 'Yesterday' })).toBeNull()
})

it('records an ended incoming preview and retains warnings after changing analysis state', async () => {
  render(<MemoryRouter initialEntries={['/call-preview/incoming/nisha']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: 'Accept' }))
  fireEvent.click(await screen.findByText('Development controls'))
  const scenario = screen.getByLabelText('Analysis scenario')
  fireEvent.change(scenario, { target: { value: 'remote' } })
  fireEvent.change(scenario, { target: { value: 'normal' } })
  fireEvent.click(screen.getByRole('button', { name: 'End call' }))
  fireEvent.click(await screen.findByRole('link', { name: 'Call History' }))

  const details = within(await screen.findByRole('region', { name: 'Call details' }))
  expect(details.getByText('Nisha Patel')).toBeTruthy()
  expect(details.getByText('Incoming')).toBeTruthy()
  expect(details.getByText('Remote access request detected')).toBeTruthy()
  expect(details.getAllByText('No current risk indicators')).toHaveLength(2)
})
