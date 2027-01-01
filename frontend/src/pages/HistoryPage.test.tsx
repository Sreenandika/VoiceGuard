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
