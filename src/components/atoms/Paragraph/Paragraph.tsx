import type { HTMLAttributes, ReactNode } from 'react'

export interface ParagraphProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode
}

export const Paragraph = ({ children, ...rest }: ParagraphProps) => {
  return <p {...rest}>{children}</p>
}

