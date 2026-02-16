import type { InputHTMLAttributes } from 'react'

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const TextInput = ({ id, ...rest }: TextInputProps) => {
  return <input id={id} type="text" {...rest} />
}

