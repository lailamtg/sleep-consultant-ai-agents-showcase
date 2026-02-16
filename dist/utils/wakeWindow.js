"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateWakeWindowRecommendation = exports.getWakeWindowRange = exports.WakeWindowDomainError = void 0;
const ROUNDING_INCREMENT_MINUTES = 5;
const MS_PER_MINUTE = 60000;
const WAKE_WINDOW_TABLE = [
    { minAgeMonths: 0, maxAgeMonths: 2, minMinutes: 45, maxMinutes: 90 },
    { minAgeMonths: 3, maxAgeMonths: 5, minMinutes: 75, maxMinutes: 120 },
    { minAgeMonths: 6, maxAgeMonths: 8, minMinutes: 120, maxMinutes: 150 },
    { minAgeMonths: 9, maxAgeMonths: 11, minMinutes: 150, maxMinutes: 180 },
    { minAgeMonths: 12, maxAgeMonths: 15, minMinutes: 180, maxMinutes: 210 },
    { minAgeMonths: 16, maxAgeMonths: 18, minMinutes: 210, maxMinutes: 240 },
    { minAgeMonths: 19, maxAgeMonths: 24, minMinutes: 240, maxMinutes: 270 },
];
class WakeWindowDomainError extends Error {
    constructor(code, message) {
        super(message);
        this.code = code;
        this.name = 'WakeWindowDomainError';
        Object.setPrototypeOf(this, WakeWindowDomainError.prototype);
    }
}
exports.WakeWindowDomainError = WakeWindowDomainError;
const ensureIntegerAge = (ageMonths) => {
    if (!Number.isFinite(ageMonths)) {
        throw new WakeWindowDomainError('INVALID_AGE', 'Age must be a finite number of months.');
    }
    if (!Number.isInteger(ageMonths)) {
        throw new WakeWindowDomainError('INVALID_AGE', 'Age must be provided as a whole number of months.');
    }
    if (ageMonths < 0) {
        throw new WakeWindowDomainError('INVALID_AGE', 'Age cannot be negative.');
    }
    return ageMonths;
};
const getWakeWindowRange = (ageMonths) => {
    const sanitizedAge = ensureIntegerAge(ageMonths);
    const bracket = WAKE_WINDOW_TABLE.find(({ minAgeMonths, maxAgeMonths }) => sanitizedAge >= minAgeMonths && sanitizedAge <= maxAgeMonths);
    if (!bracket) {
        throw new WakeWindowDomainError('UNSUPPORTED_AGE', 'Age is outside the supported wake window model range.');
    }
    return { minMinutes: bracket.minMinutes, maxMinutes: bracket.maxMinutes };
};
exports.getWakeWindowRange = getWakeWindowRange;
const parseIsoToTimestamp = (isoString) => {
    const timestamp = Date.parse(isoString);
    if (Number.isNaN(timestamp)) {
        throw new WakeWindowDomainError('INVALID_TIME', 'Unable to parse provided wake time.');
    }
    return timestamp;
};
const addMinutes = (timestampMs, minutes) => timestampMs + minutes * MS_PER_MINUTE;
const roundToIncrement = (timestampMs, incrementMinutes) => {
    const incrementMs = incrementMinutes * MS_PER_MINUTE;
    return Math.round(timestampMs / incrementMs) * incrementMs;
};
const toIsoString = (timestampMs) => new Date(timestampMs).toISOString();
const buildExplanation = (ageMonths, range) => `Children around ${ageMonths} months typically manage ${range.minMinutes}-${range.maxMinutes} minutes of awake time. Aim to start the next nap within the recommended window.`;
const calculateWakeWindowRecommendation = (params) => {
    const sanitizedAge = ensureIntegerAge(params.ageMonths);
    const range = (0, exports.getWakeWindowRange)(sanitizedAge);
    const lastWakeTimestamp = parseIsoToTimestamp(params.lastWakeTime);
    const recommendedStartTimestamp = roundToIncrement(addMinutes(lastWakeTimestamp, range.minMinutes), ROUNDING_INCREMENT_MINUTES);
    const recommendedEndTimestamp = roundToIncrement(addMinutes(lastWakeTimestamp, range.maxMinutes), ROUNDING_INCREMENT_MINUTES);
    return Object.assign(Object.assign({}, range), { recommendedStartTime: toIsoString(recommendedStartTimestamp), recommendedEndTime: toIsoString(recommendedEndTimestamp), explanation: buildExplanation(sanitizedAge, range) });
};
exports.calculateWakeWindowRecommendation = calculateWakeWindowRecommendation;
