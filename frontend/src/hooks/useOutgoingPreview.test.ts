import { act, renderHook } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import useOutgoingPreview from './useOutgoingPreview'

it('moves from connecting to ringing and cancels pending transitions on unmount', () => {
  vi.useFakeTimers()
  try {
    const onAnswer = vi.fn()
    const first = renderHook(() => useOutgoingPreview(onAnswer))
    expect(first.result.current.status).toBe('connecting')
    act(() => vi.advanceTimersByTime(1000))
    expect(first.result.current.status).toBe('ringing')
    act(() => first.result.current.simulate('answered'))
    expect(onAnswer).toHaveBeenCalledOnce()
    first.unmount()

    const canceled = renderHook(() => useOutgoingPreview(onAnswer))
    expect(vi.getTimerCount()).toBe(1)
    canceled.unmount()
    expect(vi.getTimerCount()).toBe(0)
  } finally {
    vi.useRealTimers()
  }
})
