import { useId } from 'react'
import type { ComponentProps } from 'react'

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'id'> {
  label: string
  hint?: string
  error?: string
}

export default function TextField({ label, hint, error, ...props }: TextFieldProps) {
  const id = useId()
  const message = error ?? hint
  const description = [props['aria-describedby'], message ? `${id}-message` : undefined].filter(Boolean).join(' ')

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input {...props} id={id} aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={description || undefined} />
      {message && <span className={error ? 'field-error' : 'muted'} id={`${id}-message`}>{message}</span>}
    </div>
  )
}
