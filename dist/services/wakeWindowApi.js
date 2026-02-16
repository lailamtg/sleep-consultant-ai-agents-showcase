"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wakeWindowApiBaseUrl = exports.wakeWindowApiReducerPath = exports.buildWakeWindowRecommendationQuery = exports.mapWakeWindowApiResponse = void 0;
const mapWakeWindowApiResponse = (payload) => ({
    recommendedStartTime: payload.recommendedStartTime,
    recommendedEndTime: payload.recommendedEndTime,
    minMinutes: payload.wakeWindowMinMinutes,
    maxMinutes: payload.wakeWindowMaxMinutes,
    explanation: payload.explanation,
});
exports.mapWakeWindowApiResponse = mapWakeWindowApiResponse;
const buildWakeWindowRecommendationQuery = (body) => ({
    url: '/api/wake-window/recommendation',
    method: 'POST',
    body,
});
exports.buildWakeWindowRecommendationQuery = buildWakeWindowRecommendationQuery;
exports.wakeWindowApiReducerPath = 'wakeWindowApi';
exports.wakeWindowApiBaseUrl = typeof window === 'undefined' ? 'http://localhost' : '';
