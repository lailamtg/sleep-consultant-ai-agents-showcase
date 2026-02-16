import assert from 'node:assert/strict'
import { calculateWakeWindowRecommendation, getWakeWindowRange, WakeWindowDomainError } from './wakeWindow'

type TestCase = {
  name: string
  fn: () => void
}

const createIso = (date: string): string => new Date(date).toISOString()

const boundaryRanges = [
  { age: 0, expected: { minMinutes: 45, maxMinutes: 90 } },
  { age: 2, expected: { minMinutes: 45, maxMinutes: 90 } },
  { age: 3, expected: { minMinutes: 75, maxMinutes: 120 } },
  { age: 5, expected: { minMinutes: 75, maxMinutes: 120 } },
  { age: 6, expected: { minMinutes: 120, maxMinutes: 150 } },
  { age: 8, expected: { minMinutes: 120, maxMinutes: 150 } },
  { age: 24, expected: { minMinutes: 240, maxMinutes: 270 } },
]

const tests: TestCase[] = [
  {
    name: 'returns correct range for in-range age',
    fn: () => {
      const range = getWakeWindowRange(6)
      assert.deepEqual(range, { minMinutes: 120, maxMinutes: 150 })
    },
  },
  {
    name: 'covers table boundary ranges',
    fn: () => {
      boundaryRanges.forEach(({ age, expected }) => {
        const range = getWakeWindowRange(age)
        assert.deepEqual(range, expected)
      })
    },
  },
  {
    name: 'throws for unsupported age',
    fn: () => {
      assert.throws(() => getWakeWindowRange(25), (err) => {
        assert.ok(err instanceof WakeWindowDomainError)
        assert.equal(err.code, 'UNSUPPORTED_AGE')
        return true
      })
    },
  },
  {
    name: 'throws for non-integer age',
    fn: () => {
      assert.throws(() => getWakeWindowRange(4.5 as number), (err) => {
        assert.ok(err instanceof WakeWindowDomainError)
        assert.equal(err.code, 'INVALID_AGE')
        return true
      })
    },
  },
  {
    name: 'throws for invalid ISO time',
    fn: () => {
      assert.throws(
        () =>
          calculateWakeWindowRecommendation({
            ageMonths: 6,
            lastWakeTime: 'not-a-time',
          }),
        (err) => {
          assert.ok(err instanceof WakeWindowDomainError)
          assert.equal(err.code, 'INVALID_TIME')
          return true
        },
      )
    },
  },
  {
    name: 'calculates recommendation with rounding to nearest 5 minutes',
    fn: () => {
      const result = calculateWakeWindowRecommendation({
        ageMonths: 3,
        lastWakeTime: createIso('2024-01-01T08:03:00.000Z'),
      })

      assert.equal(result.recommendedStartTime, '2024-01-01T09:20:00.000Z')
      assert.equal(result.recommendedEndTime, '2024-01-01T10:05:00.000Z')
      assert.equal(result.minMinutes, 75)
      assert.equal(result.maxMinutes, 120)
      assert.ok(result.explanation.includes('3 months'))

      const start = Date.parse(result.recommendedStartTime)
      const end = Date.parse(result.recommendedEndTime)
      assert.ok(start <= end, 'recommendedStartTime must be earlier than or equal to recommendedEndTime')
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

  console.log(`All ${tests.length} tests passed.`)
}

run()
