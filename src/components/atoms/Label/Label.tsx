import type { LabelHTMLAttributes, ReactNode } from 'react'

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode
}

export const Label = ({ children, htmlFor, ...rest }: LabelProps) => {
  return (
    <label htmlFor={htmlFor} {...rest}>
      {children}
    </label>
  )
}
