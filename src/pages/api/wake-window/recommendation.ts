import { calculateWakeWindowRecommendation, WakeWindowDomainError } from '../../../utils/wakeWindow'
import { WakeWindowRecommendation, WakeWindowRequest } from '../../../types/wakeWindow'

export interface ApiRequestLike {
  method?: string
  headers?: Record<string, string | string[] | undefined>
  body?: unknown
}

export interface ApiResponseLike {
  status: (statusCode: number) => ApiResponseLike
  json: (payload: unknown) => void
  setHeader?: (name: string, value: string) => void
}

interface RecommendationResponseBody {
  recommendedStartTime: string
  recommendedEndTime: string
  wakeWindowMinMinutes: number
  wakeWindowMaxMinutes: number
  explanation: string
}

interface ErrorResponseBody {
  error: string
  code?: string
}

class InvalidPayloadError extends Error {}

const METHOD_POST = 'POST'
const JSON_MIME = 'application/json'

const ensureJsonHeader = (res: ApiResponseLike) => {
  if (typeof res.setHeader === 'function') {
    res.setHeader('Content-Type', JSON_MIME)
  }
}

const mapDomainToResponse = (recommendation: WakeWindowRecommendation): RecommendationResponseBody => ({
  recommendedStartTime: recommendation.recommendedStartTime,
  recommendedEndTime: recommendation.recommendedEndTime,
  wakeWindowMinMinutes: recommendation.minMinutes,
  wakeWindowMaxMinutes: recommendation.maxMinutes,
  explanation: recommendation.explanation,
})

const parseBodyObject = (raw: unknown): Record<string, unknown> => {
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw)
    } catch (error) {
      throw new InvalidPayloadError('Body must be valid JSON.')
    }
  }

  if (raw === undefined || raw === null) {
    throw new InvalidPayloadError('Request body is required.')
  }

  if (typeof raw !== 'object') {
    throw new InvalidPayloadError('Request body must be a JSON object.')
  }

  return raw as Record<string, unknown>
}

const normalizeRequestPayload = (raw: unknown): WakeWindowRequest => {
  const body = parseBodyObject(raw)
  const { ageMonths, lastWakeTime } = body

  if (typeof ageMonths !== 'number' || Number.isNaN(ageMonths)) {
    throw new InvalidPayloadError('ageMonths must be a number.')
  }

  if (typeof lastWakeTime !== 'string' || lastWakeTime.trim().length === 0) {
    throw new InvalidPayloadError('lastWakeTime must be a non-empty ISO string.')
  }

  return {
    ageMonths,
    lastWakeTime,
  }
}

const sendError = (res: ApiResponseLike, statusCode: number, payload: ErrorResponseBody) => {
  ensureJsonHeader(res)
  res.status(statusCode).json(payload)
}

export const wakeWindowRecommendationHandler = async (
  req: ApiRequestLike,
  res: ApiResponseLike,
): Promise<void> => {
  if (req.method !== METHOD_POST) {
    ensureJsonHeader(res)
    res.status(405).json({ error: 'Method Not Allowed' })
    return
  }

  try {
    const requestPayload = normalizeRequestPayload(req.body)
    const recommendation = calculateWakeWindowRecommendation(requestPayload)

    ensureJsonHeader(res)
    res.status(200).json(mapDomainToResponse(recommendation))
  } catch (error) {
    if (error instanceof InvalidPayloadError) {
      sendError(res, 400, { error: error.message })
      return
    }

    if (error instanceof WakeWindowDomainError) {
      const statusCode = error.code === 'UNSUPPORTED_AGE' ? 422 : 400
      sendError(res, statusCode, { error: error.message, code: error.code })
      return
    }

    sendError(res, 500, { error: 'Unexpected server error.' })
  }
}

