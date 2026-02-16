export interface WakeWindowRequest {
  ageMonths: number
  lastWakeTime: string
}

export interface WakeWindowRange {
  minMinutes: number
  maxMinutes: number
}

export interface WakeWindowRecommendation extends WakeWindowRange {
  recommendedStartTime: string
  recommendedEndTime: string
  explanation: string
}

export interface WakeWindowApiResponse {
  recommendedStartTime: string
  recommendedEndTime: string
  wakeWindowMinMinutes: number
  wakeWindowMaxMinutes: number
  explanation: string
}

export interface WakeWindowApiErrorResponse {
  error: string
  code?: WakeWindowDomainErrorCode | string
}

export type WakeWindowDomainErrorCode =
  | 'INVALID_AGE'
  | 'UNSUPPORTED_AGE'
  | 'INVALID_TIME'

export interface WakeWindowDomainErrorShape {
  code: WakeWindowDomainErrorCode
  message?: string
}

export type WakeWindowServiceErrorCode =
  | 'NETWORK_ERROR'
  | 'REQUEST_FAILED'
  | 'RESPONSE_PARSING_ERROR'
  | 'INVALID_RESPONSE_SHAPE'

export interface WakeWindowServiceErrorShape {
  code: WakeWindowServiceErrorCode
  status?: number
  details?: unknown
}

export interface WakeWindowBracket extends WakeWindowRange {
  minAgeMonths: number
  maxAgeMonths: number
}
