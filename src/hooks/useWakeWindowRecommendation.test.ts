import assert from 'node:assert/strict'
import React, { PropsWithChildren } from 'react'
import TestRenderer, { act } from 'react-test-renderer'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { wakeWindowApi } from './api/wakeWindowApi'
import { useWakeWindowRecommendation, WakeWindowInputError } from './useWakeWindowRecommendation'

const createStore = () =>
  configureStore({
    reducer: {
      [wakeWindowApi.reducerPath]: wakeWindowApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(wakeWindowApi.middleware),
  })

type RenderHookResult<T> = {
  result: { current: T }
  rerender: () => void
  unmount: () => void
}

const renderHook = <T,>(callback: () => T, wrapper?: React.ComponentType<PropsWithChildren>): RenderHookResult<T> => {
  const result: { current: T | undefined } = { current: undefined }

  const TestComponent = () => {
    result.current = callback()
    return null
  }

  let renderer: TestRenderer.ReactTestRenderer
  act(() => {
    renderer = TestRenderer.create(wrapper ? React.createElement(wrapper, null, React.createElement(TestComponent)) : React.createElement(TestComponent))
  })

  return {
    result: result as { current: T },
    rerender: () => {
      act(() => {
        renderer.update(wrapper ? React.createElement(wrapper, null, React.createElement(TestComponent)) : React.createElement(TestComponent))
      })
    },
    unmount: () => {
      renderer.unmount()
    },
  }
}

const createWrapper = () => {
  const store = createStore()
  const Wrapper = ({ children }: PropsWithChildren) => React.createElement(Provider, { store, children })
  return Wrapper
}

const jsonResponse = (body: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(body), {
    status: init?.status ?? 200,
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })

const flushMicrotasks = () => new Promise((resolve) => setTimeout(resolve, 0))

const waitFor = async (predicate: () => boolean, attempts = 10) => {
  for (let i = 0; i < attempts; i += 1) {
    if (predicate()) {
      return
    }
    await flushMicrotasks()
  }
  throw new Error('waitFor condition was not met within allotted attempts.')
}

const sampleResponse = {
  recommendedStartTime: '2024-01-01T09:00:00.000Z',
  recommendedEndTime: '2024-01-01T09:30:00.000Z',
  wakeWindowMinMinutes: 120,
  wakeWindowMaxMinutes: 150,
  explanation: 'Sample explanation',
}

const tests: { name: string; fn: () => Promise<void> }[] = [
  {
    name: 'initial state is idle with no data or error',
    fn: async () => {
      const originalFetch = global.fetch
      global.fetch = async () => jsonResponse(sampleResponse)
      const wrapper = createWrapper()
      const hook = renderHook(() => useWakeWindowRecommendation(), wrapper)

      const state = hook.result.current
      assert.equal(state.status, 'idle')
      assert.equal(state.data, null)
      assert.equal(state.error, null)
      assert.equal(state.isLoading, false)

      hook.unmount()
      global.fetch = originalFetch
    },
  },
  {
    name: 'submitting valid input triggers mutation and stores data',
    fn: async () => {
      const originalFetch = global.fetch
      const requests: Request[] = []
      global.fetch = async (input, init) => {
        requests.push(new Request(input as RequestInfo, init))
        return jsonResponse(sampleResponse)
      }

      const wrapper = createWrapper()
      const hook = renderHook(() => useWakeWindowRecommendation(), wrapper)

      await act(async () => {
        await hook.result.current.submit({ ageMonths: ' 6 ', lastWakeTime: ' 2024-01-01T07:00:00.000Z ' })
        await flushMicrotasks()
      })

      await waitFor(() => hook.result.current.status === 'success')

      assert.equal(hook.result.current.status, 'success')
      assert.equal(hook.result.current.data?.minMinutes, 120)
      assert.equal(requests.length, 1)

      const parsedBody = await requests[0].json()
      assert.deepEqual(parsedBody, { ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' })

      hook.unmount()
      global.fetch = originalFetch
    },
  },
  {
    name: 'input validation errors surface without calling API',
    fn: async () => {
      const originalFetch = global.fetch
      let called = false
      global.fetch = async () => {
        called = true
        return jsonResponse(sampleResponse)
      }

      const wrapper = createWrapper()
      const hook = renderHook(() => useWakeWindowRecommendation(), wrapper)

      await act(async () => {
        try {
          await hook.result.current.submit({ ageMonths: 'NaN', lastWakeTime: '' })
        } catch (error) {
          assert.ok(error instanceof WakeWindowInputError)
        }
        await flushMicrotasks()
      })

      assert.equal(hook.result.current.status, 'error')
      assert.ok(hook.result.current.error instanceof WakeWindowInputError)
      assert.equal(called, false)

      hook.unmount()
      global.fetch = originalFetch
    },
  },
  {
    name: 'handles server errors by exposing mutation error state',
    fn: async () => {
      const originalFetch = global.fetch
      global.fetch = async () => jsonResponse({ error: 'unsupported age' }, { status: 422 })

      const wrapper = createWrapper()
      const hook = renderHook(() => useWakeWindowRecommendation(), wrapper)

      await act(async () => {
        try {
          await hook.result.current.submit({ ageMonths: 30, lastWakeTime: '2024-01-01T07:00:00.000Z' })
        } catch (error) {
          void error
        }
        await flushMicrotasks()
      })

      await waitFor(() => hook.result.current.status === 'error')

      assert.equal(hook.result.current.status, 'error')

      hook.unmount()
      global.fetch = originalFetch
    },
  },
  {
    name: 'reset clears mutation and input error state',
    fn: async () => {
      const originalFetch = global.fetch
      global.fetch = async () => jsonResponse(sampleResponse)

      const wrapper = createWrapper()
      const hook = renderHook(() => useWakeWindowRecommendation(), wrapper)

      await act(async () => {
        await hook.result.current.submit({ ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' })
        await flushMicrotasks()
      })

      await waitFor(() => hook.result.current.status === 'success')

      act(() => {
        hook.result.current.reset()
      })

      await waitFor(() => hook.result.current.status === 'idle')

      const state = hook.result.current
      assert.equal(state.data, null)
      assert.equal(state.error, null)
      assert.equal(state.status, 'idle')

      hook.unmount()
      global.fetch = originalFetch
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

  console.log(`All ${tests.length} hook tests passed.`)
}

run()
