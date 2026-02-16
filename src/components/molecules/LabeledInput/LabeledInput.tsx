import type { ChangeEventHandler } from 'react'
import { ErrorText, Label, TextInput } from '../../atoms'

export interface LabeledInputProps {
  id: string
  label: string
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
  placeholder?: string
  type?: string
  disabled?: boolean
  error?: string | null
}

export const LabeledInput = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  disabled = false,
  error,
}: LabeledInputProps) => {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <TextInput
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  )
}

