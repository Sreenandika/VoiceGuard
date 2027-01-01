import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export default function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return <button className={`button button--${variant} ${className}`} type={type} {...props} />
}
