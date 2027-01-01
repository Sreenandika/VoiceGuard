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
