"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomRole = exports.Default = void 0;
const ErrorText_1 = require("./ErrorText");
const meta = {
    title: 'Atoms/ErrorText',
    component: ErrorText_1.ErrorText,
    args: {
        children: 'There was a problem processing your request.',
    },
};
exports.default = meta;
exports.Default = {};
exports.CustomRole = {
    args: {
        children: 'Please enter a valid ISO date.',
        role: 'status',
    },
};
