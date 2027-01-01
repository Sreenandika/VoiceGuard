import { useEffect, useRef } from 'react'

export default function useRecordFocus(selectedId: string | null) {
  const detail = useRef<HTMLElement>(null)
  useEffect(() => {
    if (selectedId && window.matchMedia?.('(max-width: 1020px)').matches) detail.current?.focus()
  }, [selectedId])
  return detail
}
