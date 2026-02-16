import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  loading?: boolean
}

export const Button = ({ children, loading = false, disabled, ...rest }: ButtonProps) => {
  const isDisabled = disabled || loading

  return (
    <button type="button" aria-busy={loading} disabled={isDisabled} {...rest}>
      {loading ? 'Loading…' : children}
    </button>
  )
}

