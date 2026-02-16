import assert from 'node:assert/strict'
import { mapWakeWindowApiResponse, buildWakeWindowRecommendationQuery } from './wakeWindowApi'
import type { WakeWindowRequest } from '../types/wakeWindow'

const sampleResponse = {
  recommendedStartTime: '2024-01-01T09:00:00.000Z',
  recommendedEndTime: '2024-01-01T09:30:00.000Z',
  wakeWindowMinMinutes: 120,
  wakeWindowMaxMinutes: 150,
  explanation: 'Sample explanation',
}

const tests: { name: string; fn: () => void }[] = [
  {
    name: 'maps API response into domain recommendation shape',
    fn: () => {
      const mapped = mapWakeWindowApiResponse(sampleResponse)
      assert.deepEqual(mapped, {
        recommendedStartTime: sampleResponse.recommendedStartTime,
        recommendedEndTime: sampleResponse.recommendedEndTime,
        minMinutes: 120,
        maxMinutes: 150,
        explanation: sampleResponse.explanation,
      })
    },
  },
  {
    name: 'configures POST request with correct path and body',
    fn: () => {
      const request: WakeWindowRequest = { ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' }
      const queryArgs = buildWakeWindowRecommendationQuery(request)

      assert.equal(queryArgs.url, '/api/wake-window/recommendation')
      assert.equal(queryArgs.method, 'POST')
      assert.deepEqual(queryArgs.body, request)
    },
  },
]

const run = () => {
  let failed = 0
  tests.forEach(({ name, fn }) => {
    try {
      fn()
      console.log(`✅ ${name}`)
    } catch (error) {
      failed += 1
      console.error(`❌ ${name}`)
      console.error(error)
    }
  })

  if (failed > 0) {
    process.exit(1)
  }

  console.log(`All ${tests.length} API slice tests passed.`)
}

run()
