import { useEffect, useState } from 'react'
import { checkBackendHealth } from '../services/health'
import type { BackendStatus } from '../types/health'

export default function useBackendStatus() {
  const [status, setStatus] = useState<BackendStatus>('Checking…')

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 5000)
    let active = true

    void checkBackendHealth(controller.signal)
      .then(() => { if (active) setStatus('Connected') })
      .catch(() => { if (active) setStatus('Unavailable') })
      .finally(() => window.clearTimeout(timeout))

    return () => {
      active = false
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [])

  return status
}
