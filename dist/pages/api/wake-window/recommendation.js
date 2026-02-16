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
exports.wakeWindowRecommendationHandler = void 0;
const wakeWindow_1 = require("../../../utils/wakeWindow");
class InvalidPayloadError extends Error {
}
const METHOD_POST = 'POST';
const JSON_MIME = 'application/json';
const ensureJsonHeader = (res) => {
    if (typeof res.setHeader === 'function') {
        res.setHeader('Content-Type', JSON_MIME);
    }
};
const mapDomainToResponse = (recommendation) => ({
    recommendedStartTime: recommendation.recommendedStartTime,
    recommendedEndTime: recommendation.recommendedEndTime,
    wakeWindowMinMinutes: recommendation.minMinutes,
    wakeWindowMaxMinutes: recommendation.maxMinutes,
    explanation: recommendation.explanation,
});
const parseBodyObject = (raw) => {
    if (typeof raw === 'string') {
        try {
            return JSON.parse(raw);
        }
        catch (error) {
            throw new InvalidPayloadError('Body must be valid JSON.');
        }
    }
    if (raw === undefined || raw === null) {
        throw new InvalidPayloadError('Request body is required.');
    }
    if (typeof raw !== 'object') {
        throw new InvalidPayloadError('Request body must be a JSON object.');
    }
    return raw;
};
const normalizeRequestPayload = (raw) => {
    const body = parseBodyObject(raw);
    const { ageMonths, lastWakeTime } = body;
    if (typeof ageMonths !== 'number' || Number.isNaN(ageMonths)) {
        throw new InvalidPayloadError('ageMonths must be a number.');
    }
    if (typeof lastWakeTime !== 'string' || lastWakeTime.trim().length === 0) {
        throw new InvalidPayloadError('lastWakeTime must be a non-empty ISO string.');
    }
    return {
        ageMonths,
        lastWakeTime,
    };
};
const sendError = (res, statusCode, payload) => {
    ensureJsonHeader(res);
    res.status(statusCode).json(payload);
};
const wakeWindowRecommendationHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    if (req.method !== METHOD_POST) {
        ensureJsonHeader(res);
        res.status(405).json({ error: 'Method Not Allowed' });
        return;
    }
    try {
        const requestPayload = normalizeRequestPayload(req.body);
        const recommendation = (0, wakeWindow_1.calculateWakeWindowRecommendation)(requestPayload);
        ensureJsonHeader(res);
        res.status(200).json(mapDomainToResponse(recommendation));
    }
    catch (error) {
        if (error instanceof InvalidPayloadError) {
            sendError(res, 400, { error: error.message });
            return;
        }
        if (error instanceof wakeWindow_1.WakeWindowDomainError) {
            const statusCode = error.code === 'UNSUPPORTED_AGE' ? 422 : 400;
            sendError(res, statusCode, { error: error.message, code: error.code });
            return;
        }
        sendError(res, 500, { error: 'Unexpected server error.' });
    }
});
exports.wakeWindowRecommendationHandler = wakeWindowRecommendationHandler;
