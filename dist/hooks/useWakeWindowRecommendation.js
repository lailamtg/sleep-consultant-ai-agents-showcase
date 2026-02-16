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
exports.useWakeWindowRecommendation = exports.WakeWindowInputError = void 0;
const react_1 = require("react");
const wakeWindowApi_1 = require("./api/wakeWindowApi");
class WakeWindowInputError extends Error {
    constructor(field, message) {
        super(message);
        this.field = field;
        this.name = 'WakeWindowInputError';
    }
}
exports.WakeWindowInputError = WakeWindowInputError;
const normalizeInput = (input) => {
    var _a;
    const ageValue = typeof input.ageMonths === 'string' ? input.ageMonths.trim() : input.ageMonths;
    const parsedAge = typeof ageValue === 'string' ? Number(ageValue) : ageValue;
    if (!Number.isFinite(parsedAge)) {
        throw new WakeWindowInputError('ageMonths', 'Age must be provided as a number of months.');
    }
    if (!Number.isInteger(parsedAge)) {
        throw new WakeWindowInputError('ageMonths', 'Age must be a whole number of months.');
    }
    if (parsedAge < 0) {
        throw new WakeWindowInputError('ageMonths', 'Age cannot be negative.');
    }
    const trimmedWakeTime = (_a = input.lastWakeTime) === null || _a === void 0 ? void 0 : _a.trim();
    if (!trimmedWakeTime) {
        throw new WakeWindowInputError('lastWakeTime', 'Last wake time is required.');
    }
    return {
        ageMonths: parsedAge,
        lastWakeTime: trimmedWakeTime,
    };
};
const mapStatus = (mutationStatus, inputError) => {
    if (inputError) {
        return 'error';
    }
    switch (mutationStatus) {
        case 'pending':
            return 'loading';
        case 'fulfilled':
            return 'success';
        case 'rejected':
            return 'error';
        default:
            return 'idle';
    }
};
const useWakeWindowRecommendation = (options = {}) => {
    var _a, _b;
    const mutationHook = (0, react_1.useMemo)(() => { var _a; return (_a = options.mutationHook) !== null && _a !== void 0 ? _a : wakeWindowApi_1.useWakeWindowRecommendationMutation; }, [options.mutationHook]);
    const [trigger, mutationState] = mutationHook();
    const [inputError, setInputError] = (0, react_1.useState)(null);
    const submit = (0, react_1.useCallback)((input) => __awaiter(void 0, void 0, void 0, function* () {
        setInputError(null);
        let normalized;
        try {
            normalized = normalizeInput(input);
        }
        catch (error) {
            if (error instanceof WakeWindowInputError) {
                setInputError(error);
            }
            throw error;
        }
        yield trigger(normalized).unwrap();
    }), [trigger]);
    const reset = (0, react_1.useCallback)(() => {
        mutationState.reset();
        setInputError(null);
    }, [mutationState]);
    const data = (_a = mutationState.data) !== null && _a !== void 0 ? _a : null;
    const mutationError = (_b = mutationState.error) !== null && _b !== void 0 ? _b : null;
    const status = mapStatus(mutationState.status, inputError);
    return {
        data,
        error: inputError !== null && inputError !== void 0 ? inputError : mutationError,
        isLoading: mutationState.isLoading,
        status,
        submit,
        reset,
    };
};
exports.useWakeWindowRecommendation = useWakeWindowRecommendation;
