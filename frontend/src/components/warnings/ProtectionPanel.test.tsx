import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import ProtectionPanel from './ProtectionPanel'
import { unavailableProtection, warningDetails } from '../../services/securityWarnings'
import type { SecurityWarningEvent, WarningCode } from '../../types/security'

afterEach(cleanup)

function event(code: WarningCode): SecurityWarningEvent {
  const analysis = { status: 'completed', result_id: null, error: null } as const
  return {
    event_id: code,
    session_id: 'test-session',
    track_id: 'test-track',
    chunk_id: 'test-chunk',
    emitted_at: '2026-01-01T12:00:00Z',
    severity: 'warning',
    warning_codes: [code],
    analysis: { voice: analysis, scam: analysis },
  }
}

it.each(Object.keys(warningDetails) as WarningCode[])('shows the %s warning with its precaution', (code) => {
  render(<ProtectionPanel snapshot={{ ...unavailableProtection, warnings: [event(code)] }} onEnd={() => {}} />)
  expect(screen.getByRole('alert').textContent).toContain(warningDetails[code].title)
  expect(screen.getByRole('alert').textContent).toContain(warningDetails[code].message)
})

it('deduplicates repeated events and keeps a dismissed event hidden', () => {
  const snapshot = { ...unavailableProtection, warnings: [event('synthetic_voice'), event('synthetic_voice')] }
  const { rerender } = render(<ProtectionPanel snapshot={snapshot} onEnd={() => {}} />)
  expect(screen.getAllByRole('alert')).toHaveLength(1)
  fireEvent.click(screen.getByRole('button', { name: 'Dismiss warning' }))
  rerender(<ProtectionPanel snapshot={{ ...snapshot, warnings: [event('synthetic_voice'), event('remote_access')] }}
    onEnd={() => {}} />)
  expect(screen.getAllByRole('alert')).toHaveLength(1)
  expect(screen.getByRole('alert').textContent).toContain('Remote access request detected')
})

it('provides end call on high risk without ending automatically', () => {
  const onEnd = vi.fn()
  render(<ProtectionPanel snapshot={{ ...unavailableProtection, warnings: [event('multiple_risks')] }} onEnd={onEnd} />)
  expect(onEnd).not.toHaveBeenCalled()
  expect(screen.getByText('Multiple risk indicators')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'End call' }))
  expect(onEnd).toHaveBeenCalledOnce()
})
