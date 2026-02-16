"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LabeledInput = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const atoms_1 = require("../../atoms");
const LabeledInput = ({ id, label, value, onChange, placeholder, type = 'text', disabled = false, error, }) => {
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(atoms_1.Label, { htmlFor: id, children: label }), (0, jsx_runtime_1.jsx)(atoms_1.TextInput, { id: id, value: value, onChange: onChange, placeholder: placeholder, type: type, disabled: disabled, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined }), (0, jsx_runtime_1.jsx)(atoms_1.ErrorText, { id: `${id}-error`, children: error })] }));
};
exports.LabeledInput = LabeledInput;
