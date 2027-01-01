import { act, renderHook } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import useActiveCallPreview from './useActiveCallPreview'

it('counts elapsed time, resets after ending and clears timers on unmount', () => {
  vi.useFakeTimers()
  try {
    const participant = { id: 'preview', name: 'Preview User', initials: 'PU' }
    const first = renderHook(() => useActiveCallPreview(participant))

    act(() => vi.advanceTimersByTime(3000))
    expect(first.result.current.durationSeconds).toBe(3)
    act(() => first.result.current.end())
    expect(first.result.current.durationSeconds).toBe(0)
    expect(first.result.current.session.status).toBe('ended')
    expect(vi.getTimerCount()).toBe(0)
    first.unmount()

    const next = renderHook(() => useActiveCallPreview(participant))
    expect(next.result.current.durationSeconds).toBe(0)
    expect(vi.getTimerCount()).toBe(1)
    next.unmount()
    expect(vi.getTimerCount()).toBe(0)
  } finally {
    vi.useRealTimers()
  }
})
