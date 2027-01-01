import { Activity, Monitor, Server } from 'lucide-react'
import useBackendStatus from '../hooks/useBackendStatus'

export default function SystemStatus() {
  const backend = useBackendStatus()
  const tone = backend === 'Connected' ? 'positive' : backend === 'Unavailable' ? 'caution' : 'neutral'

  return (
    <>
      <div className="page-intro">
        <div className="section-icon"><Activity size={22} aria-hidden="true" /></div>
        <h1>VoiceGuard</h1>
        <p className="muted">Check whether the local frontend and backend are ready.</p>
      </div>
      <section className="surface" aria-labelledby="services-heading">
        <h2 id="services-heading">Service status</h2>
        <div className="service-row"><Monitor size={20} aria-hidden="true" /><span>Frontend: Running</span>
          <span className="indicator" data-tone="positive" aria-hidden="true" />
        </div>
        <div className="service-row"><Server size={20} aria-hidden="true" /><span role="status">Backend: {backend}</span>
          <span className="indicator" data-tone={tone} aria-hidden="true" />
        </div>
      </section>
    </>
  )
}
