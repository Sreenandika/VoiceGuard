import { useState } from 'react'
import type { ComponentProps } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import TextField from './TextField'
import Button from '../common/Button'

export default function PasswordField(props: Omit<ComponentProps<typeof TextField>, 'type'>) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="password-field">
      <TextField {...props} type={visible ? 'text' : 'password'} />
      <Button className="password-toggle" variant="secondary"
        aria-label={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible(!visible)}>
        {visible ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
      </Button>
    </div>
  )
}
