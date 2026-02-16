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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const strict_1 = __importDefault(require("node:assert/strict"));
const wakeWindowService_1 = require("./wakeWindowService");
const createMockFetch = (impl) => {
    return () => __awaiter(void 0, void 0, void 0, function* () { return (typeof impl === 'function' ? yield impl() : impl); });
};
const successfulPayload = {
    recommendedStartTime: '2024-01-01T09:00:00.000Z',
    recommendedEndTime: '2024-01-01T09:30:00.000Z',
    wakeWindowMinMinutes: 120,
    wakeWindowMaxMinutes: 150,
    explanation: 'Sample explanation',
};
const tests = [
    {
        name: 'returns recommendation when API responds with 200',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const fetchMock = createMockFetch(() => __awaiter(void 0, void 0, void 0, function* () {
                return ({
                    ok: true,
                    status: 200,
                    json: () => __awaiter(void 0, void 0, void 0, function* () { return successfulPayload; }),
                });
            }));
            const service = (0, wakeWindowService_1.createWakeWindowService)({ fetchImpl: fetchMock, baseUrl: 'https://example.com' });
            const result = yield service.requestWakeWindowRecommendation({ ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' });
            strict_1.default.equal(result.recommendedStartTime, successfulPayload.recommendedStartTime);
            strict_1.default.equal(result.minMinutes, 120);
            strict_1.default.equal(result.maxMinutes, 150);
        }),
    },
    {
        name: 'throws NETWORK_ERROR when fetch rejects',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const fetchMock = () => __awaiter(void 0, void 0, void 0, function* () {
                throw new Error('network down');
            });
            const service = (0, wakeWindowService_1.createWakeWindowService)({ fetchImpl: fetchMock });
            yield strict_1.default.rejects(service.requestWakeWindowRecommendation({ ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' }), (error) => {
                strict_1.default.ok(error instanceof wakeWindowService_1.WakeWindowServiceError);
                strict_1.default.equal(error.info.code, 'NETWORK_ERROR');
                return true;
            });
        }),
    },
    {
        name: 'throws RESPONSE_PARSING_ERROR when json parsing fails',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const fetchMock = createMockFetch(() => __awaiter(void 0, void 0, void 0, function* () {
                return ({
                    ok: true,
                    status: 200,
                    json: () => __awaiter(void 0, void 0, void 0, function* () {
                        throw new Error('boom');
                    }),
                });
            }));
            const service = (0, wakeWindowService_1.createWakeWindowService)({ fetchImpl: fetchMock });
            yield strict_1.default.rejects(service.requestWakeWindowRecommendation({ ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' }), (error) => {
                strict_1.default.ok(error instanceof wakeWindowService_1.WakeWindowServiceError);
                strict_1.default.equal(error.info.code, 'RESPONSE_PARSING_ERROR');
                return true;
            });
        }),
    },
    {
        name: 'throws INVALID_RESPONSE_SHAPE when payload missing fields',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const fetchMock = createMockFetch(() => __awaiter(void 0, void 0, void 0, function* () {
                return ({
                    ok: true,
                    status: 200,
                    json: () => __awaiter(void 0, void 0, void 0, function* () { return ({ invalid: true }); }),
                });
            }));
            const service = (0, wakeWindowService_1.createWakeWindowService)({ fetchImpl: fetchMock });
            yield strict_1.default.rejects(service.requestWakeWindowRecommendation({ ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' }), (error) => {
                strict_1.default.ok(error instanceof wakeWindowService_1.WakeWindowServiceError);
                strict_1.default.equal(error.info.code, 'INVALID_RESPONSE_SHAPE');
                return true;
            });
        }),
    },
    {
        name: 'throws REQUEST_FAILED when API returns error body',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const fetchMock = createMockFetch(() => __awaiter(void 0, void 0, void 0, function* () {
                return ({
                    ok: false,
                    status: 422,
                    json: () => __awaiter(void 0, void 0, void 0, function* () { return ({ error: 'unsupported age', code: 'UNSUPPORTED_AGE' }); }),
                });
            }));
            const service = (0, wakeWindowService_1.createWakeWindowService)({ fetchImpl: fetchMock });
            yield strict_1.default.rejects(service.requestWakeWindowRecommendation({ ageMonths: 30, lastWakeTime: '2024-01-01T07:00:00.000Z' }), (error) => {
                strict_1.default.ok(error instanceof wakeWindowService_1.WakeWindowServiceError);
                strict_1.default.equal(error.info.code, 'REQUEST_FAILED');
                strict_1.default.equal(error.info.status, 422);
                return true;
            });
        }),
    },
];
const run = () => __awaiter(void 0, void 0, void 0, function* () {
    let failed = 0;
    for (const { name, fn } of tests) {
        try {
            yield fn();
            console.log(`✅ ${name}`);
        }
        catch (error) {
            failed += 1;
            console.error(`❌ ${name}`);
            console.error(error);
        }
    }
    if (failed > 0) {
        process.exit(1);
    }
    console.log(`All ${tests.length} service tests passed.`);
});
run();
