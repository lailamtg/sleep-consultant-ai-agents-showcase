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
exports.WakeWindowRecommendationPage = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const atoms_1 = require("../components/atoms");
const molecules_1 = require("../components/molecules");
const useWakeWindowRecommendation_1 = require("../hooks/useWakeWindowRecommendation");
const WakeWindowRecommendationPage = () => {
    const [ageMonths, setAgeMonths] = (0, react_1.useState)('');
    const [lastWakeTime, setLastWakeTime] = (0, react_1.useState)('');
    const { data, error, isLoading, status, submit, reset } = (0, useWakeWindowRecommendation_1.useWakeWindowRecommendation)();
    const inputError = error instanceof useWakeWindowRecommendation_1.WakeWindowInputError ? error : null;
    const generalError = error && !inputError ? 'We were unable to fetch a recommendation. Please try again.' : null;
    const ageError = (inputError === null || inputError === void 0 ? void 0 : inputError.field) === 'ageMonths' ? inputError.message : null;
    const wakeError = (inputError === null || inputError === void 0 ? void 0 : inputError.field) === 'lastWakeTime' ? inputError.message : null;
    const hasResult = status === 'success' && data;
    const submitRequest = () => __awaiter(void 0, void 0, void 0, function* () {
        yield submit({ ageMonths, lastWakeTime });
    });
    const handleFormSubmit = (event) => __awaiter(void 0, void 0, void 0, function* () {
        event.preventDefault();
        yield submitRequest();
    });
    const handleReset = () => {
        setAgeMonths('');
        setLastWakeTime('');
        reset();
    };
    return ((0, jsx_runtime_1.jsxs)("section", { children: [(0, jsx_runtime_1.jsx)(atoms_1.Heading, { level: 2, children: "Wake Window Recommendation" }), (0, jsx_runtime_1.jsx)(atoms_1.Paragraph, { children: "Log your child's age and last wake time to get a tailored wake window suggestion." }), (0, jsx_runtime_1.jsxs)("form", { onSubmit: handleFormSubmit, noValidate: true, children: [(0, jsx_runtime_1.jsx)(molecules_1.LabeledInput, { id: "ageMonths", label: "Age (months)", value: ageMonths, onChange: (event) => setAgeMonths(event.target.value), placeholder: "e.g. 6", type: "number", disabled: isLoading, error: ageError }), (0, jsx_runtime_1.jsx)(molecules_1.LabeledInput, { id: "lastWakeTime", label: "Last Wake Time", value: lastWakeTime, onChange: (event) => setLastWakeTime(event.target.value), placeholder: "2024-01-01T07:00:00.000Z", disabled: isLoading, error: wakeError }), generalError && (0, jsx_runtime_1.jsx)(atoms_1.ErrorText, { children: generalError }), (0, jsx_runtime_1.jsx)(molecules_1.FormActions, { onSubmit: submitRequest, onReset: handleReset, loading: isLoading, disabled: isLoading, submitLabel: "Get Recommendation", resetLabel: "Reset" })] }), hasResult && data && ((0, jsx_runtime_1.jsxs)("section", { children: [(0, jsx_runtime_1.jsx)(atoms_1.Heading, { level: 3, children: "Your Recommended Window" }), (0, jsx_runtime_1.jsxs)(atoms_1.Paragraph, { children: ["Start between ", (0, jsx_runtime_1.jsx)("strong", { children: data.recommendedStartTime }), " and ", (0, jsx_runtime_1.jsx)("strong", { children: data.recommendedEndTime }), "."] }), (0, jsx_runtime_1.jsxs)(atoms_1.Paragraph, { children: ["Typical awake time: ", data.minMinutes, "\u2013", data.maxMinutes, " minutes."] }), (0, jsx_runtime_1.jsx)(atoms_1.Paragraph, { children: data.explanation })] }))] }));
};
exports.WakeWindowRecommendationPage = WakeWindowRecommendationPage;
