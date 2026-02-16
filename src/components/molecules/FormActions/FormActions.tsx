import { MouseEvent } from 'react'
import { Button } from '../../atoms'

export interface FormActionsProps {
  onSubmit: () => void
  onReset?: () => void
  loading?: boolean
  disabled?: boolean
  submitLabel?: string
  resetLabel?: string
}

export const FormActions = ({
  onSubmit,
  onReset,
  loading = false,
  disabled = false,
  submitLabel = 'Submit',
  resetLabel = 'Reset',
}: FormActionsProps) => {
  const handleSubmit = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    if (!loading && !disabled) {
      onSubmit()
    }
  }

  const handleReset = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    onReset?.()
  }

  return (
    <div>
      <Button type="submit" onClick={handleSubmit} loading={loading} disabled={disabled}>
        {submitLabel}
      </Button>
      {onReset && (
        <Button type="button" onClick={handleReset} disabled={loading || disabled}>
          {resetLabel}
        </Button>
      )}
    </div>
  )
}
