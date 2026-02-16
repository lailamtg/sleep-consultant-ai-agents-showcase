"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormActions = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const atoms_1 = require("../../atoms");
const FormActions = ({ onSubmit, onReset, loading = false, disabled = false, submitLabel = 'Submit', resetLabel = 'Reset', }) => {
    const handleSubmit = (event) => {
        event.preventDefault();
        if (!loading && !disabled) {
            onSubmit();
        }
    };
    const handleReset = (event) => {
        event.preventDefault();
        onReset === null || onReset === void 0 ? void 0 : onReset();
    };
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(atoms_1.Button, { type: "submit", onClick: handleSubmit, loading: loading, disabled: disabled, children: submitLabel }), onReset && ((0, jsx_runtime_1.jsx)(atoms_1.Button, { type: "button", onClick: handleReset, disabled: loading || disabled, children: resetLabel }))] }));
};
exports.FormActions = FormActions;
