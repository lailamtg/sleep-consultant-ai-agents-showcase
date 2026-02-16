import type { HTMLAttributes, ReactNode } from 'react'

export interface ErrorTextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode
}

export const ErrorText = ({ children, ...rest }: ErrorTextProps) => {
  if (!children) {
    return null
  }

  return (
    <p role="alert" {...rest}>
      {children}
    </p>
  )
}

