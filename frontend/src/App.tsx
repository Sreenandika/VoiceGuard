import { useEffect, useState } from 'react'

const apiUrl = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '')

export default function App() {
  const [backendStatus, setBackendStatus] = useState('Checking…')

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 5000)
    let mounted = true

    async function checkHealth() {
      try {
        const response = await fetch(`${apiUrl}/health`, {
          signal: controller.signal,
          cache: 'no-store',
        })
        if (!response.ok) throw new Error('Health request failed')

        const health = await response.json()
        if (health?.status !== 'ok' || health?.service !== 'VoiceGuard Backend') {
          throw new Error('Unexpected health response')
        }
        if (mounted) setBackendStatus('Connected')
      } catch {
        if (mounted) setBackendStatus('Unavailable')
      } finally {
        window.clearTimeout(timeout)
      }
    }

    void checkHealth()

    return () => {
      mounted = false
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [])

  return (
    <main className="mx-auto max-w-2xl space-y-4 px-6 py-12 text-slate-900">
      <h1 className="text-3xl font-semibold">VoiceGuard</h1>
      <p>Frontend: Running</p>
      <p role="status">Backend: {backendStatus}</p>
    </main>
  )
}
