"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = exports.Default = void 0;
const Label_1 = require("./Label");
const meta = {
    title: 'Atoms/Label',
    component: Label_1.Label,
    args: {
        htmlFor: 'input-id',
        children: 'Label text',
    },
};
exports.default = meta;
exports.Default = {};
exports.Required = {
    args: {
        children: 'Age (months) *',
    },
};
