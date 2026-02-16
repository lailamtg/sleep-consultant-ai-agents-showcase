"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubmitOnly = exports.Disabled = exports.Loading = exports.Default = void 0;
const test_1 = require("@storybook/test");
const FormActions_1 = require("./FormActions");
const meta = {
    title: 'Molecules/FormActions',
    component: FormActions_1.FormActions,
    args: {
        onSubmit: (0, test_1.fn)(),
        onReset: (0, test_1.fn)(),
        submitLabel: 'Get Recommendation',
        resetLabel: 'Reset',
    },
};
exports.default = meta;
exports.Default = {};
exports.Loading = {
    args: {
        loading: true,
    },
};
exports.Disabled = {
    args: {
        disabled: true,
    },
};
exports.SubmitOnly = {
    args: {
        onReset: undefined,
    },
};
