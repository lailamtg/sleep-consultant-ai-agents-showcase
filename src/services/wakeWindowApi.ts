import type { WakeWindowApiResponse, WakeWindowRecommendation, WakeWindowRequest } from '../types/wakeWindow'

export const mapWakeWindowApiResponse = (payload: WakeWindowApiResponse): WakeWindowRecommendation => ({
  recommendedStartTime: payload.recommendedStartTime,
  recommendedEndTime: payload.recommendedEndTime,
  minMinutes: payload.wakeWindowMinMinutes,
  maxMinutes: payload.wakeWindowMaxMinutes,
  explanation: payload.explanation,
})

export const buildWakeWindowRecommendationQuery = (body: WakeWindowRequest) => ({
  url: '/api/wake-window/recommendation',
  method: 'POST' as const,
  body,
})

export const wakeWindowApiReducerPath = 'wakeWindowApi'

export const wakeWindowApiBaseUrl = typeof window === 'undefined' ? 'http://localhost' : ''
