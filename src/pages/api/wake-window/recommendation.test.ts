import assert from 'node:assert/strict'
import { wakeWindowRecommendationHandler, ApiRequestLike, ApiResponseLike } from './recommendation'

interface MockResponse extends ApiResponseLike {
  statusCode: number
  body: unknown
  headers: Record<string, string>
}

const createMockResponse = (): MockResponse => {
  const response: MockResponse = {
    statusCode: 200,
    body: undefined,
    headers: {},
    status(code: number) {
      this.statusCode = code
      return this
    },
    json(payload: unknown) {
      this.body = payload
    },
    setHeader(name: string, value: string) {
      this.headers[name] = value
    },
  }

  return response
}

const createIso = (value: string): string => new Date(value).toISOString()

const runHandler = async (req: ApiRequestLike) => {
  const res = createMockResponse()
  await wakeWindowRecommendationHandler(req, res)
  return res
}

const tests: { name: string; fn: () => Promise<void> }[] = [
  {
    name: 'returns recommendation for valid POST body',
    fn: async () => {
      const res = await runHandler({
        method: 'POST',
        body: { ageMonths: 6, lastWakeTime: createIso('2024-01-01T08:00:00.000Z') },
      })

      assert.equal(res.statusCode, 200)
      assert.equal(res.headers['Content-Type'], 'application/json')
      const payload = res.body as Record<string, unknown>
      assert.equal(payload.recommendedStartTime, '2024-01-01T10:00:00.000Z')
      assert.equal(payload.recommendedEndTime, '2024-01-01T10:30:00.000Z')
      assert.equal(payload.wakeWindowMinMinutes, 120)
      assert.equal(payload.wakeWindowMaxMinutes, 150)
      assert.ok(typeof payload.explanation === 'string')
    },
  },
  {
    name: 'rejects non-POST methods with 405',
    fn: async () => {
      const res = await runHandler({ method: 'GET' })
      assert.equal(res.statusCode, 405)
      assert.equal(res.body && (res.body as { error: string }).error, 'Method Not Allowed')
    },
  },
  {
    name: 'requires JSON object body',
    fn: async () => {
      const res = await runHandler({ method: 'POST' })
      assert.equal(res.statusCode, 400)
      assert.equal(res.body && (res.body as { error: string }).error, 'Request body is required.')
    },
  },
  {
    name: 'validates lastWakeTime presence',
    fn: async () => {
      const res = await runHandler({ method: 'POST', body: { ageMonths: 6, lastWakeTime: '' } })
      assert.equal(res.statusCode, 400)
      assert.equal(res.body && (res.body as { error: string }).error, 'lastWakeTime must be a non-empty ISO string.')
    },
  },
  {
    name: 'parses stringified JSON bodies',
    fn: async () => {
      const body = JSON.stringify({ ageMonths: 3, lastWakeTime: createIso('2024-01-01T07:00:00.000Z') })
      const res = await runHandler({ method: 'POST', body })
      assert.equal(res.statusCode, 200)
    },
  },
  {
    name: 'maps domain INVALID_TIME to 400 with code',
    fn: async () => {
      const res = await runHandler({ method: 'POST', body: { ageMonths: 6, lastWakeTime: 'invalid' } })
      assert.equal(res.statusCode, 400)
      const payload = res.body as { error: string; code: string }
      assert.equal(payload.code, 'INVALID_TIME')
    },
  },
  {
    name: 'maps unsupported age to 422',
    fn: async () => {
      const res = await runHandler({
        method: 'POST',
        body: { ageMonths: 30, lastWakeTime: createIso('2024-01-01T07:00:00.000Z') },
      })
      assert.equal(res.statusCode, 422)
      const payload = res.body as { code: string }
      assert.equal(payload.code, 'UNSUPPORTED_AGE')
    },
  },
]

const run = async () => {
  let failed = 0
  for (const { name, fn } of tests) {
    try {
      await fn()
      console.log(`✅ ${name}`)
    } catch (error) {
      failed += 1
      console.error(`❌ ${name}`)
      console.error(error)
    }
  }

  if (failed > 0) {
    process.exit(1)
  }

  console.log(`All ${tests.length} API tests passed.`)
}

run()

