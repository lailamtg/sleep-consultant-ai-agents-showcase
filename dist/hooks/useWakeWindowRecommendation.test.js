"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
const react_1 = __importDefault(require("react"));
const react_test_renderer_1 = __importStar(require("react-test-renderer"));
const react_redux_1 = require("react-redux");
const toolkit_1 = require("@reduxjs/toolkit");
const wakeWindowApi_1 = require("./api/wakeWindowApi");
const useWakeWindowRecommendation_1 = require("./useWakeWindowRecommendation");
const createStore = () => (0, toolkit_1.configureStore)({
    reducer: {
        [wakeWindowApi_1.wakeWindowApi.reducerPath]: wakeWindowApi_1.wakeWindowApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(wakeWindowApi_1.wakeWindowApi.middleware),
});
const renderHook = (callback, wrapper) => {
    const result = { current: undefined };
    const TestComponent = () => {
        result.current = callback();
        return null;
    };
    let renderer;
    (0, react_test_renderer_1.act)(() => {
        renderer = react_test_renderer_1.default.create(wrapper ? react_1.default.createElement(wrapper, null, react_1.default.createElement(TestComponent)) : react_1.default.createElement(TestComponent));
    });
    return {
        result: result,
        rerender: () => {
            (0, react_test_renderer_1.act)(() => {
                renderer.update(wrapper ? react_1.default.createElement(wrapper, null, react_1.default.createElement(TestComponent)) : react_1.default.createElement(TestComponent));
            });
        },
        unmount: () => {
            renderer.unmount();
        },
    };
};
const createWrapper = () => {
    const store = createStore();
    const Wrapper = ({ children }) => react_1.default.createElement(react_redux_1.Provider, { store, children });
    return Wrapper;
};
const jsonResponse = (body, init) => {
    var _a;
    return new Response(JSON.stringify(body), Object.assign({ status: (_a = init === null || init === void 0 ? void 0 : init.status) !== null && _a !== void 0 ? _a : 200, headers: { 'Content-Type': 'application/json' } }, init));
};
const flushMicrotasks = () => new Promise((resolve) => setTimeout(resolve, 0));
const waitFor = (predicate_1, ...args_1) => __awaiter(void 0, [predicate_1, ...args_1], void 0, function* (predicate, attempts = 10) {
    for (let i = 0; i < attempts; i += 1) {
        if (predicate()) {
            return;
        }
        yield flushMicrotasks();
    }
    throw new Error('waitFor condition was not met within allotted attempts.');
});
const sampleResponse = {
    recommendedStartTime: '2024-01-01T09:00:00.000Z',
    recommendedEndTime: '2024-01-01T09:30:00.000Z',
    wakeWindowMinMinutes: 120,
    wakeWindowMaxMinutes: 150,
    explanation: 'Sample explanation',
};
const tests = [
    {
        name: 'initial state is idle with no data or error',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const originalFetch = global.fetch;
            global.fetch = () => __awaiter(void 0, void 0, void 0, function* () { return jsonResponse(sampleResponse); });
            const wrapper = createWrapper();
            const hook = renderHook(() => (0, useWakeWindowRecommendation_1.useWakeWindowRecommendation)(), wrapper);
            const state = hook.result.current;
            strict_1.default.equal(state.status, 'idle');
            strict_1.default.equal(state.data, null);
            strict_1.default.equal(state.error, null);
            strict_1.default.equal(state.isLoading, false);
            hook.unmount();
            global.fetch = originalFetch;
        }),
    },
    {
        name: 'submitting valid input triggers mutation and stores data',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            var _a;
            const originalFetch = global.fetch;
            const requests = [];
            global.fetch = (input, init) => __awaiter(void 0, void 0, void 0, function* () {
                requests.push(new Request(input, init));
                return jsonResponse(sampleResponse);
            });
            const wrapper = createWrapper();
            const hook = renderHook(() => (0, useWakeWindowRecommendation_1.useWakeWindowRecommendation)(), wrapper);
            yield (0, react_test_renderer_1.act)(() => __awaiter(void 0, void 0, void 0, function* () {
                yield hook.result.current.submit({ ageMonths: ' 6 ', lastWakeTime: ' 2024-01-01T07:00:00.000Z ' });
                yield flushMicrotasks();
            }));
            yield waitFor(() => hook.result.current.status === 'success');
            strict_1.default.equal(hook.result.current.status, 'success');
            strict_1.default.equal((_a = hook.result.current.data) === null || _a === void 0 ? void 0 : _a.minMinutes, 120);
            strict_1.default.equal(requests.length, 1);
            const parsedBody = yield requests[0].json();
            strict_1.default.deepEqual(parsedBody, { ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' });
            hook.unmount();
            global.fetch = originalFetch;
        }),
    },
    {
        name: 'input validation errors surface without calling API',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const originalFetch = global.fetch;
            let called = false;
            global.fetch = () => __awaiter(void 0, void 0, void 0, function* () {
                called = true;
                return jsonResponse(sampleResponse);
            });
            const wrapper = createWrapper();
            const hook = renderHook(() => (0, useWakeWindowRecommendation_1.useWakeWindowRecommendation)(), wrapper);
            yield (0, react_test_renderer_1.act)(() => __awaiter(void 0, void 0, void 0, function* () {
                try {
                    yield hook.result.current.submit({ ageMonths: 'NaN', lastWakeTime: '' });
                }
                catch (error) {
                    strict_1.default.ok(error instanceof useWakeWindowRecommendation_1.WakeWindowInputError);
                }
                yield flushMicrotasks();
            }));
            strict_1.default.equal(hook.result.current.status, 'error');
            strict_1.default.ok(hook.result.current.error instanceof useWakeWindowRecommendation_1.WakeWindowInputError);
            strict_1.default.equal(called, false);
            hook.unmount();
            global.fetch = originalFetch;
        }),
    },
    {
        name: 'handles server errors by exposing mutation error state',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const originalFetch = global.fetch;
            global.fetch = () => __awaiter(void 0, void 0, void 0, function* () { return jsonResponse({ error: 'unsupported age' }, { status: 422 }); });
            const wrapper = createWrapper();
            const hook = renderHook(() => (0, useWakeWindowRecommendation_1.useWakeWindowRecommendation)(), wrapper);
            yield (0, react_test_renderer_1.act)(() => __awaiter(void 0, void 0, void 0, function* () {
                try {
                    yield hook.result.current.submit({ ageMonths: 30, lastWakeTime: '2024-01-01T07:00:00.000Z' });
                }
                catch (error) {
                    void error;
                }
                yield flushMicrotasks();
            }));
            yield waitFor(() => hook.result.current.status === 'error');
            strict_1.default.equal(hook.result.current.status, 'error');
            hook.unmount();
            global.fetch = originalFetch;
        }),
    },
    {
        name: 'reset clears mutation and input error state',
        fn: () => __awaiter(void 0, void 0, void 0, function* () {
            const originalFetch = global.fetch;
            global.fetch = () => __awaiter(void 0, void 0, void 0, function* () { return jsonResponse(sampleResponse); });
            const wrapper = createWrapper();
            const hook = renderHook(() => (0, useWakeWindowRecommendation_1.useWakeWindowRecommendation)(), wrapper);
            yield (0, react_test_renderer_1.act)(() => __awaiter(void 0, void 0, void 0, function* () {
                yield hook.result.current.submit({ ageMonths: 6, lastWakeTime: '2024-01-01T07:00:00.000Z' });
                yield flushMicrotasks();
            }));
            yield waitFor(() => hook.result.current.status === 'success');
            (0, react_test_renderer_1.act)(() => {
                hook.result.current.reset();
            });
            yield waitFor(() => hook.result.current.status === 'idle');
            const state = hook.result.current;
            strict_1.default.equal(state.data, null);
            strict_1.default.equal(state.error, null);
            strict_1.default.equal(state.status, 'idle');
            hook.unmount();
            global.fetch = originalFetch;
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
    console.log(`All ${tests.length} hook tests passed.`);
});
run();
