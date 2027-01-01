import { callScenarioLabels } from '../../fixtures/callScenarios'
import type { CallScenario } from '../../fixtures/callScenarios'

export default function CallScenarioControls({ scenario, onChange }: {
  scenario: CallScenario
  onChange: (scenario: CallScenario) => void
}) {
  return (
    <details className="vg-call-dev vg-call-scenarios">
      <summary>Development controls</summary>
      <p>Choose a sample analysis state for this call.</p>
      <label htmlFor="call-scenario">Analysis scenario</label>
      <select id="call-scenario" value={scenario}
        onChange={(event) => onChange(event.currentTarget.value as CallScenario)}>
        {Object.entries(callScenarioLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </details>
  )
}
