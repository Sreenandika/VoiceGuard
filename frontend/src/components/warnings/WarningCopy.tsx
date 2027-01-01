import { ShieldAlert, TriangleAlert } from 'lucide-react'
import { warningDetails } from '../../services/securityWarnings'
import type { WarningCode } from '../../types/security'
import '../../styles/warnings.css'

export default function WarningCopy({ code }: { code: WarningCode }) {
  const warning = warningDetails[code]
  const Icon = warning.tone === 'high' ? ShieldAlert : TriangleAlert
  return (
    <div className="vg-warning-message">
      <Icon size={20} aria-hidden="true" />
      <div>
        <span>{warning.tone === 'high' ? 'High risk' : 'Caution'}</span>
        <h3>{warning.title}</h3>
        <p>{warning.message}</p>
      </div>
    </div>
  )
}
