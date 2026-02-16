import { useCallback, useMemo, useState } from 'react'
import { useWakeWindowRecommendationMutation } from './api/wakeWindowApi'
import type { WakeWindowRecommendation, WakeWindowRequest } from '../types/wakeWindow'

export type UseWakeWindowStatus = 'idle' | 'loading' | 'success' | 'error'

export interface WakeWindowSubmissionInput {
  ageMonths: number | string
  lastWakeTime: string
}

export class WakeWindowInputError extends Error {
  constructor(public readonly field: keyof WakeWindowSubmissionInput, message: string) {
    super(message)
    this.name = 'WakeWindowInputError'
  }
}

export interface UseWakeWindowRecommendationOptions {
  mutationHook?: typeof useWakeWindowRecommendationMutation
}

export interface UseWakeWindowRecommendationResult {
  data: WakeWindowRecommendation | null
  error: unknown
  isLoading: boolean
  status: UseWakeWindowStatus
  submit: (input: WakeWindowSubmissionInput) => Promise<void>
  reset: () => void
}

const normalizeInput = (input: WakeWindowSubmissionInput): WakeWindowRequest => {
  const ageValue = typeof input.ageMonths === 'string' ? input.ageMonths.trim() : input.ageMonths
  const parsedAge = typeof ageValue === 'string' ? Number(ageValue) : ageValue

  if (!Number.isFinite(parsedAge)) {
    throw new WakeWindowInputError('ageMonths', 'Age must be provided as a number of months.')
  }

  if (!Number.isInteger(parsedAge)) {
    throw new WakeWindowInputError('ageMonths', 'Age must be a whole number of months.')
  }

  if (parsedAge < 0) {
    throw new WakeWindowInputError('ageMonths', 'Age cannot be negative.')
  }

  const trimmedWakeTime = input.lastWakeTime?.trim()
  if (!trimmedWakeTime) {
    throw new WakeWindowInputError('lastWakeTime', 'Last wake time is required.')
  }

  return {
    ageMonths: parsedAge,
    lastWakeTime: trimmedWakeTime,
  }
}

const mapStatus = (mutationStatus: string | undefined, inputError: WakeWindowInputError | null): UseWakeWindowStatus => {
  if (inputError) {
    return 'error'
  }

  switch (mutationStatus) {
    case 'pending':
      return 'loading'
    case 'fulfilled':
      return 'success'
    case 'rejected':
      return 'error'
    default:
      return 'idle'
  }
}

export const useWakeWindowRecommendation = (
  options: UseWakeWindowRecommendationOptions = {},
): UseWakeWindowRecommendationResult => {
  const mutationHook = useMemo(() => options.mutationHook ?? useWakeWindowRecommendationMutation, [options.mutationHook])
  const [trigger, mutationState] = mutationHook()
  const [inputError, setInputError] = useState<WakeWindowInputError | null>(null)

  const submit = useCallback(
    async (input: WakeWindowSubmissionInput) => {
      setInputError(null)

      let normalized: WakeWindowRequest
      try {
        normalized = normalizeInput(input)
      } catch (error) {
        if (error instanceof WakeWindowInputError) {
          setInputError(error)
        }
        throw error
      }

      await trigger(normalized).unwrap()
    },
    [trigger],
  )

  const reset = useCallback(() => {
    mutationState.reset()
    setInputError(null)
  }, [mutationState])

  const data = (mutationState.data as WakeWindowRecommendation | undefined) ?? null
  const mutationError = mutationState.error ?? null
  const status = mapStatus(mutationState.status, inputError)

  return {
    data,
    error: inputError ?? mutationError,
    isLoading: mutationState.isLoading,
    status,
    submit,
    reset,
  }
}
