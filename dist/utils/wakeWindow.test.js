"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const strict_1 = __importDefault(require("node:assert/strict"));
const wakeWindow_1 = require("./wakeWindow");
const createIso = (date) => new Date(date).toISOString();
const boundaryRanges = [
    { age: 0, expected: { minMinutes: 45, maxMinutes: 90 } },
    { age: 2, expected: { minMinutes: 45, maxMinutes: 90 } },
    { age: 3, expected: { minMinutes: 75, maxMinutes: 120 } },
    { age: 5, expected: { minMinutes: 75, maxMinutes: 120 } },
    { age: 6, expected: { minMinutes: 120, maxMinutes: 150 } },
    { age: 8, expected: { minMinutes: 120, maxMinutes: 150 } },
    { age: 24, expected: { minMinutes: 240, maxMinutes: 270 } },
];
const tests = [
    {
        name: 'returns correct range for in-range age',
        fn: () => {
            const range = (0, wakeWindow_1.getWakeWindowRange)(6);
            strict_1.default.deepEqual(range, { minMinutes: 120, maxMinutes: 150 });
        },
    },
    {
        name: 'covers table boundary ranges',
        fn: () => {
            boundaryRanges.forEach(({ age, expected }) => {
                const range = (0, wakeWindow_1.getWakeWindowRange)(age);
                strict_1.default.deepEqual(range, expected);
            });
        },
    },
    {
        name: 'throws for unsupported age',
        fn: () => {
            strict_1.default.throws(() => (0, wakeWindow_1.getWakeWindowRange)(25), (err) => {
                strict_1.default.ok(err instanceof wakeWindow_1.WakeWindowDomainError);
                strict_1.default.equal(err.code, 'UNSUPPORTED_AGE');
                return true;
            });
        },
    },
    {
        name: 'throws for non-integer age',
        fn: () => {
            strict_1.default.throws(() => (0, wakeWindow_1.getWakeWindowRange)(4.5), (err) => {
                strict_1.default.ok(err instanceof wakeWindow_1.WakeWindowDomainError);
                strict_1.default.equal(err.code, 'INVALID_AGE');
                return true;
            });
        },
    },
    {
        name: 'throws for invalid ISO time',
        fn: () => {
            strict_1.default.throws(() => (0, wakeWindow_1.calculateWakeWindowRecommendation)({
                ageMonths: 6,
                lastWakeTime: 'not-a-time',
            }), (err) => {
                strict_1.default.ok(err instanceof wakeWindow_1.WakeWindowDomainError);
                strict_1.default.equal(err.code, 'INVALID_TIME');
                return true;
            });
        },
    },
    {
        name: 'calculates recommendation with rounding to nearest 5 minutes',
        fn: () => {
            const result = (0, wakeWindow_1.calculateWakeWindowRecommendation)({
                ageMonths: 3,
                lastWakeTime: createIso('2024-01-01T08:03:00.000Z'),
            });
            strict_1.default.equal(result.recommendedStartTime, '2024-01-01T09:20:00.000Z');
            strict_1.default.equal(result.recommendedEndTime, '2024-01-01T10:05:00.000Z');
            strict_1.default.equal(result.minMinutes, 75);
            strict_1.default.equal(result.maxMinutes, 120);
            strict_1.default.ok(result.explanation.includes('3 months'));
            const start = Date.parse(result.recommendedStartTime);
            const end = Date.parse(result.recommendedEndTime);
            strict_1.default.ok(start <= end, 'recommendedStartTime must be earlier than or equal to recommendedEndTime');
        },
    },
];
const run = () => {
    let failed = 0;
    tests.forEach(({ name, fn }) => {
        try {
            fn();
            console.log(`✅ ${name}`);
        }
        catch (error) {
            failed += 1;
            console.error(`❌ ${name}`);
            console.error(error);
        }
    });
    if (failed > 0) {
        process.exit(1);
    }
    console.log(`All ${tests.length} tests passed.`);
};
run();
