"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WithType = exports.Disabled = exports.Default = void 0;
const TextInput_1 = require("./TextInput");
const meta = {
    title: 'Atoms/TextInput',
    component: TextInput_1.TextInput,
    args: {
        value: 'Sample text',
    },
    parameters: {
        layout: 'centered',
    },
};
exports.default = meta;
exports.Default = {
    args: {
        placeholder: 'Enter value',
    },
};
exports.Disabled = {
    args: {
        disabled: true,
        value: 'Disabled input',
    },
};
exports.WithType = {
    args: {
        type: 'number',
        value: '5',
    },
};
