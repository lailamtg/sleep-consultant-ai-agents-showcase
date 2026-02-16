import { FormEvent, useState } from 'react'
import { Heading, Paragraph, ErrorText } from '../components/atoms'
import { LabeledInput, FormActions } from '../components/molecules'
import { useWakeWindowRecommendation, WakeWindowInputError } from '../hooks/useWakeWindowRecommendation'

export const WakeWindowRecommendationPage = () => {
  const [ageMonths, setAgeMonths] = useState('')
  const [lastWakeTime, setLastWakeTime] = useState('')
  const { data, error, isLoading, status, submit, reset } = useWakeWindowRecommendation()

  const inputError = error instanceof WakeWindowInputError ? error : null
  const generalError = error && !inputError ? 'We were unable to fetch a recommendation. Please try again.' : null

  const ageError = inputError?.field === 'ageMonths' ? inputError.message : null
  const wakeError = inputError?.field === 'lastWakeTime' ? inputError.message : null

  const hasResult = status === 'success' && data

  const submitRequest = async () => {
    await submit({ ageMonths, lastWakeTime })
  }

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await submitRequest()
  }

  const handleReset = () => {
    setAgeMonths('')
    setLastWakeTime('')
    reset()
  }

  return (
    <section>
      <Heading level={2}>Wake Window Recommendation</Heading>
      <Paragraph>Log your child&apos;s age and last wake time to get a tailored wake window suggestion.</Paragraph>

      <form onSubmit={handleFormSubmit} noValidate>
        <LabeledInput
          id="ageMonths"
          label="Age (months)"
          value={ageMonths}
          onChange={(event) => setAgeMonths(event.target.value)}
          placeholder="e.g. 6"
          type="number"
          disabled={isLoading}
          error={ageError}
        />

        <LabeledInput
          id="lastWakeTime"
          label="Last Wake Time"
          value={lastWakeTime}
          onChange={(event) => setLastWakeTime(event.target.value)}
          placeholder="2024-01-01T07:00:00.000Z"
          disabled={isLoading}
          error={wakeError}
        />

        {generalError && <ErrorText>{generalError}</ErrorText>}

        <FormActions
          onSubmit={submitRequest}
          onReset={handleReset}
          loading={isLoading}
          disabled={isLoading}
          submitLabel="Get Recommendation"
          resetLabel="Reset"
        />
      </form>

      {hasResult && data && (
        <section>
          <Heading level={3}>Your Recommended Window</Heading>
          <Paragraph>
            Start between <strong>{data.recommendedStartTime}</strong> and <strong>{data.recommendedEndTime}</strong>.
          </Paragraph>
          <Paragraph>
            Typical awake time: {data.minMinutes}–{data.maxMinutes} minutes.
          </Paragraph>
          <Paragraph>{data.explanation}</Paragraph>
        </section>
      )}
    </section>
  )
}
