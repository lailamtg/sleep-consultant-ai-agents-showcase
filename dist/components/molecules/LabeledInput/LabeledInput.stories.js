"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Disabled = exports.WithError = exports.Default = void 0;
const test_1 = require("@storybook/test");
const LabeledInput_1 = require("./LabeledInput");
const meta = {
    title: 'Molecules/LabeledInput',
    component: LabeledInput_1.LabeledInput,
    args: {
        id: 'age-input',
        label: 'Age (months)',
        value: '6',
        placeholder: 'Enter age in months',
        onChange: (0, test_1.fn)(),
    },
};
exports.default = meta;
exports.Default = {};
exports.WithError = {
    args: {
        error: 'Age must be a whole number',
    },
};
exports.Disabled = {
    args: {
        disabled: true,
    },
};
