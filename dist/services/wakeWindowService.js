"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWakeWindowService = exports.WakeWindowServiceError = void 0;
class WakeWindowServiceError extends Error {
    constructor(info, message) {
        super(message);
        this.name = 'WakeWindowServiceError';
        this.info = info;
        Object.setPrototypeOf(this, WakeWindowServiceError.prototype);
    }
}
exports.WakeWindowServiceError = WakeWindowServiceError;
const ENDPOINT_PATH = '/api/wake-window/recommendation';
const resolveFetch = (fetchImpl) => {
    if (fetchImpl) {
        return fetchImpl;
    }
    if (typeof globalThis.fetch === 'function') {
        return globalThis.fetch;
    }
    throw new WakeWindowServiceError({ code: 'NETWORK_ERROR' }, 'No fetch implementation provided for wake window service.');
};
const buildEndpoint = (baseUrl) => {
    if (!baseUrl) {
        return ENDPOINT_PATH;
    }
    const sanitizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    return `${sanitizedBase}${ENDPOINT_PATH}`;
};
function assertResponseShape(payload) {
    if (typeof payload !== 'object' ||
        payload === null) {
        throw new WakeWindowServiceError({ code: 'INVALID_RESPONSE_SHAPE', details: payload }, 'Wake window response must be an object.');
    }
    const { recommendedStartTime, recommendedEndTime, wakeWindowMinMinutes, wakeWindowMaxMinutes, explanation } = payload;
    const isString = (value) => typeof value === 'string';
    const isNumber = (value) => typeof value === 'number' && Number.isFinite(value);
    if (!isString(recommendedStartTime) ||
        !isString(recommendedEndTime) ||
        !isNumber(wakeWindowMinMinutes) ||
        !isNumber(wakeWindowMaxMinutes) ||
        !isString(explanation)) {
        throw new WakeWindowServiceError({ code: 'INVALID_RESPONSE_SHAPE', details: payload }, 'Wake window response missing required fields.');
    }
}
const mapResponseToRecommendation = (payload) => ({
    recommendedStartTime: payload.recommendedStartTime,
    recommendedEndTime: payload.recommendedEndTime,
    minMinutes: payload.wakeWindowMinMinutes,
    maxMinutes: payload.wakeWindowMaxMinutes,
    explanation: payload.explanation,
});
const createServiceError = (code, message, details) => {
    return new WakeWindowServiceError(Object.assign({ code }, details), message);
};
const createWakeWindowService = (config = {}) => {
    const fetcher = resolveFetch(config.fetchImpl);
    const endpoint = buildEndpoint(config.baseUrl);
    const requestWakeWindowRecommendation = (payload) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        let response;
        try {
            response = yield fetcher(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });
        }
        catch (error) {
            throw createServiceError('NETWORK_ERROR', 'Failed to reach wake window endpoint.', { details: error });
        }
        let data;
        try {
            data = yield response.json();
        }
        catch (error) {
            throw createServiceError('RESPONSE_PARSING_ERROR', 'Unable to parse wake window response.', {
                status: response.status,
                details: error,
            });
        }
        if (!response.ok) {
            const errorBody = data;
            throw createServiceError('REQUEST_FAILED', (_a = errorBody === null || errorBody === void 0 ? void 0 : errorBody.error) !== null && _a !== void 0 ? _a : 'Wake window request failed.', {
                status: response.status,
                details: errorBody,
            });
        }
        assertResponseShape(data);
        return mapResponseToRecommendation(data);
    });
    return { requestWakeWindowRecommendation };
};
exports.createWakeWindowService = createWakeWindowService;
