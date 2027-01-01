import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

it('filters severity and category, reviews an alert and opens its associated call', async () => {
  render(<MemoryRouter initialEntries={['/alerts']}><AppRoutes /></MemoryRouter>)
  fireEvent.change(await screen.findByLabelText('Severity'), { target: { value: 'high' } })
  const detail = within(screen.getByRole('region', { name: 'Alert details' }))
  expect(detail.getByText('High-risk conversation detected')).toBeTruthy()
  fireEvent.change(screen.getByLabelText('Warning category'), { target: { value: 'sensitive_information' } })
  expect(screen.getByRole('heading', { name: 'No matching alerts' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
  fireEvent.change(screen.getByLabelText('Severity'), { target: { value: 'high' } })
  const reopened = within(screen.getByRole('region', { name: 'Alert details' }))
  fireEvent.click(reopened.getByRole('button', { name: 'Mark as reviewed' }))
  expect(reopened.getByRole('button', { name: 'Reviewed' }).hasAttribute('disabled')).toBe(true)
  fireEvent.click(reopened.getByRole('link', { name: 'View call details' }))
  expect(await screen.findByRole('region', { name: 'Call details' })).toBeTruthy()
  expect(screen.getByText('High-risk conversation detected')).toBeTruthy()
})
