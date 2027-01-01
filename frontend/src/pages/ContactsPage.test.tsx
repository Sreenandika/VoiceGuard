import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

it('filters by name and availability together, then resets an empty result', async () => {
  render(<MemoryRouter initialEntries={['/contacts']}><AppRoutes /></MemoryRouter>)
  const search = await screen.findByRole('searchbox', { name: 'Search contacts' })
  const filter = screen.getByRole('combobox', { name: 'Filter contacts' })
  const contactList = () => screen.getByRole('region', { name: 'Contact list' })

  fireEvent.change(search, { target: { value: '  shAh  ' } })
  expect(within(contactList()).getByText('Diya Shah')).toBeTruthy()
  expect(within(contactList()).queryByText('Arjun Menon')).toBeNull()
  fireEvent.change(filter, { target: { value: 'online' } })
  expect(screen.getByRole('heading', { name: 'No contacts found' })).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'Clear search and filters' }))
  expect(within(contactList()).getByText('Arjun Menon')).toBeTruthy()
  fireEvent.change(filter, { target: { value: 'favourites' } })
  expect(within(contactList()).getByText('Diya Shah')).toBeTruthy()
  expect(within(contactList()).queryByText('Zoya Khan')).toBeNull()
  fireEvent.change(filter, { target: { value: 'offline' } })
  expect(within(contactList()).getByText('Diya Shah')).toBeTruthy()
  expect(within(contactList()).queryByText('Arjun Menon')).toBeNull()
})

it('opens contacts from the dashboard and previews a call for the selected person', async () => {
  render(<MemoryRouter initialEntries={['/dashboard']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('link', { name: 'Contacts' }))
  const list = await screen.findByRole('region', { name: 'Contact list' })
  fireEvent.click(within(list).getByRole('button', { name: /Rohan Iyer Offline/ }))

  const details = screen.getByRole('region', { name: 'Contact details' })
  expect(within(details).getByRole('heading', { name: 'Rohan Iyer' })).toBeTruthy()
  fireEvent.click(within(details).getByRole('button', { name: 'Call' }))
  expect(await screen.findByRole('region', { name: 'Outgoing call' })).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Rohan Iyer' })).toBeTruthy()
})
