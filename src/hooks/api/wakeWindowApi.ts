import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { WakeWindowRecommendation, WakeWindowRequest } from '../../types/wakeWindow'
import {
  buildWakeWindowRecommendationQuery,
  mapWakeWindowApiResponse,
  wakeWindowApiBaseUrl,
  wakeWindowApiReducerPath,
} from '../../services/wakeWindowApi'

export const wakeWindowApi = createApi({
  reducerPath: wakeWindowApiReducerPath,
  baseQuery: fetchBaseQuery({ baseUrl: wakeWindowApiBaseUrl }),
  endpoints: (builder) => ({
    wakeWindowRecommendation: builder.mutation<WakeWindowRecommendation, WakeWindowRequest>({
      query: buildWakeWindowRecommendationQuery,
      transformResponse: mapWakeWindowApiResponse,
    }),
  }),
})

export const { useWakeWindowRecommendationMutation } = wakeWindowApi

