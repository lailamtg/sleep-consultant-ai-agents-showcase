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
const recommendation_1 = require("./recommendation");
const createMockResponse = () => {
    const response = {
        statusCode: 200,
        body: undefined,
        headers: {},
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(payload) {
            this.body = payload;
        },
        setHeader(name, value) {
            this.headers[name] = value;
        },
    };
    return response;
};
const createIso = (value) => new Date(value).toISOString();
const runHandler = (req) => __awaiter(void 0, void 0, void 0, function* () {
    const res = createMockResponse();
    yield (0, recommendation_1.wakeWindowRecommendationHandler)(req, res);
    return res;
});
const tests = [
    {
        name: 'returns recommendation for valid POST body',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const res = yield runHandler({
                method: 'POST',
                body: { ageMonths: 6, lastWakeTime: createIso('2024-01-01T08:00:00.000Z') },
            });
            strict_1.default.equal(res.statusCode, 200);
            strict_1.default.equal(res.headers['Content-Type'], 'application/json');
            const payload = res.body;
            strict_1.default.equal(payload.recommendedStartTime, '2024-01-01T10:00:00.000Z');
            strict_1.default.equal(payload.recommendedEndTime, '2024-01-01T10:30:00.000Z');
            strict_1.default.equal(payload.wakeWindowMinMinutes, 120);
            strict_1.default.equal(payload.wakeWindowMaxMinutes, 150);
            strict_1.default.ok(typeof payload.explanation === 'string');
        }),
    },
    {
        name: 'rejects non-POST methods with 405',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const res = yield runHandler({ method: 'GET' });
            strict_1.default.equal(res.statusCode, 405);
            strict_1.default.equal(res.body && res.body.error, 'Method Not Allowed');
        }),
    },
    {
        name: 'requires JSON object body',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const res = yield runHandler({ method: 'POST' });
            strict_1.default.equal(res.statusCode, 400);
            strict_1.default.equal(res.body && res.body.error, 'Request body is required.');
        }),
    },
    {
        name: 'validates lastWakeTime presence',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const res = yield runHandler({ method: 'POST', body: { ageMonths: 6, lastWakeTime: '' } });
            strict_1.default.equal(res.statusCode, 400);
            strict_1.default.equal(res.body && res.body.error, 'lastWakeTime must be a non-empty ISO string.');
        }),
    },
    {
        name: 'parses stringified JSON bodies',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const body = JSON.stringify({ ageMonths: 3, lastWakeTime: createIso('2024-01-01T07:00:00.000Z') });
            const res = yield runHandler({ method: 'POST', body });
            strict_1.default.equal(res.statusCode, 200);
        }),
    },
    {
        name: 'maps domain INVALID_TIME to 400 with code',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const res = yield runHandler({ method: 'POST', body: { ageMonths: 6, lastWakeTime: 'invalid' } });
            strict_1.default.equal(res.statusCode, 400);
            const payload = res.body;
            strict_1.default.equal(payload.code, 'INVALID_TIME');
        }),
    },
    {
        name: 'maps unsupported age to 422',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const res = yield runHandler({
                method: 'POST',
                body: { ageMonths: 30, lastWakeTime: createIso('2024-01-01T07:00:00.000Z') },
            });
            strict_1.default.equal(res.statusCode, 422);
            const payload = res.body;
            strict_1.default.equal(payload.code, 'UNSUPPORTED_AGE');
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
    console.log(`All ${tests.length} API tests passed.`);
});
run();
