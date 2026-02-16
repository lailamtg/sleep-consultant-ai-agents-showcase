"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const strict_1 = __importDefault(require("node:assert/strict"));
const wakeWindowApi_1 = require("./wakeWindowApi");
const sampleResponse = {
    recommendedStartTime: '2024-01-01T09:00:00.000Z',
    recommendedEndTime: '2024-01-01T09:30:00.000Z',
    wakeWindowMinMinutes: 120,
    wakeWindowMaxMinutes: 150,
    explanation: 'Sample explanation',
};
const tests = [
    {
        name: 'maps API response into domain recommendation shape',
        fn: () => {
            const mapped = (0, wakeWindowApi_1.mapWakeWindowApiResponse)(sampleResponse);
            strict_1.default.deepEqual(mapped, {
                recommendedStartTime: sampleResponse.recommendedStartTime,
                recommendedEndTime: sampleResponse.recommendedEndTime,
                minMinutes: 120,
                maxMinutes: 150,
                explanation: sampleResponse.explanation,
            });
        },
    },
    {
        name: 'configures POST request with correct path and body',
        fn: () => {
            const request = { ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' };
            const queryArgs = (0, wakeWindowApi_1.buildWakeWindowRecommendationQuery)(request);
            strict_1.default.equal(queryArgs.url, '/api/wake-window/recommendation');
            strict_1.default.equal(queryArgs.method, 'POST');
            strict_1.default.deepEqual(queryArgs.body, request);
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
    console.log(`All ${tests.length} API slice tests passed.`);
};
run();
