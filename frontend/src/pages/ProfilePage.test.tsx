import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import AppRoutes from '../routes/AppRoutes'

afterEach(cleanup)

it('validates and updates the profile throughout the preview, and cancels unsaved edits', async () => {
  render(<MemoryRouter initialEntries={['/profile']}><AppRoutes /></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: 'Edit profile' }))
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: '' } })
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'invalid' } })
  fireEvent.click(screen.getByRole('button', { name: 'Save changes' }))
  expect(screen.getByText('Enter your full name.')).toBeTruthy()
  expect(screen.getByText('Enter a valid email address.')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Cancel changes' }))

  fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }))
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Kavya Rao' } })
  fireEvent.click(screen.getByRole('button', { name: 'Save changes' }))
  expect(screen.getByRole('status').textContent).toContain('updated for this preview session')
  const navigation = within(screen.getByRole('navigation', { name: 'Application navigation' }))
  fireEvent.click(navigation.getByRole('link', { name: 'Dashboard' }))
  expect(await screen.findByRole('heading', { name: 'Welcome, Kavya' })).toBeTruthy()
  expect(screen.getByText('Kavya Rao')).toBeTruthy()
})
