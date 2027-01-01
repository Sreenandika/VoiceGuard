import { useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import Button from '../components/common/Button'
import TextField from '../components/forms/TextField'
import PasswordField from '../components/forms/PasswordField'

export default function DesignPreview() {
  const [showError, setShowError] = useState(false)

  return (
    <>
      <div className="page-intro">
        <h1>Design preview</h1>
        <p className="muted">Try the shared form controls and keyboard navigation. Use sample values only.</p>
      </div>
      <section className="surface preview-panel" aria-labelledby="controls-heading">
        <h2 id="controls-heading">Form controls</h2>
        <TextField label="Email address" type="email" placeholder="name@example.com"
          error={showError ? 'Enter a valid email address.' : undefined} />
        <PasswordField label="Password" hint="Use the visibility button to show or hide the value." />
        <div className="button-row">
          <Button onClick={() => setShowError(true)}><Check size={18} aria-hidden="true" /> Show error state</Button>
          <Button variant="secondary" onClick={() => setShowError(false)}><RotateCcw size={16} aria-hidden="true" /> Clear error</Button>
        </div>
      </section>
    </>
  )
}
