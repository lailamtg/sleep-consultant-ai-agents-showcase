import type { HTMLAttributes, ReactNode } from 'react'

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6
  children: ReactNode
}

export const Heading = ({ level = 2, children, ...rest }: HeadingProps) => {
  const Tag = `h${level}` as const
  return <Tag {...rest}>{children}</Tag>
}

