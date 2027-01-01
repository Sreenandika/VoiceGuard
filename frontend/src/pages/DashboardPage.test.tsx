import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

it('opens the development dashboard from login without authentication', async () => {
  render(<MemoryRouter initialEntries={['/login']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(screen.getByRole('link', { name: 'Preview Dashboard' }))
  expect(await screen.findByRole('heading', { name: 'Welcome, Ananya' })).toBeTruthy()
  expect(screen.getByText('Analysis unavailable')).toBeTruthy()
  expect(screen.getByText('Examples for this preview')).toBeTruthy()
  expect(screen.getByLabelText('Call History, coming soon').getAttribute('aria-disabled')).toBe('true')

  fireEvent.click(screen.getByRole('link', { name: 'Log out of preview' }))
  expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeTruthy()
})

it('finds a preview contact and keeps the call action in preview mode', async () => {
  render(<MemoryRouter initialEntries={['/dashboard']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: 'Start a Call' }))
  const search = screen.getByRole('searchbox', { name: 'Search contacts' })
  expect(document.activeElement).toBe(search)

  fireEvent.change(search, { target: { value: 'zoya' } })
  fireEvent.change(search, { target: { value: 'no matching person' } })
  expect(screen.getByText('No contacts match your search.')).toBeTruthy()
  fireEvent.change(search, { target: { value: 'zoya' } })
  fireEvent.click(screen.getByRole('button', { name: 'Zoya Khan' }))
  expect(await screen.findByRole('heading', { name: 'Zoya Khan' })).toBeTruthy()
  expect(screen.getByRole('region', { name: 'Outgoing call' })).toBeTruthy()
})
