"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomType = exports.Loading = exports.Disabled = exports.Default = void 0;
const Button_1 = require("./Button");
const meta = {
    title: 'Atoms/Button',
    component: Button_1.Button,
    args: {
        children: 'Submit',
    },
    parameters: {
        layout: 'centered',
    },
};
exports.default = meta;
exports.Default = {};
exports.Disabled = {
    args: {
        disabled: true,
    },
};
exports.Loading = {
    args: {
        loading: true,
    },
};
exports.CustomType = {
    args: {
        type: 'button',
        children: 'Click Me',
    },
};
