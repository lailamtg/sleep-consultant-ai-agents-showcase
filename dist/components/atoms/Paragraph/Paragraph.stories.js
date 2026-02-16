"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Muted = exports.Default = void 0;
const Paragraph_1 = require("./Paragraph");
const meta = {
    title: 'Atoms/Paragraph',
    component: Paragraph_1.Paragraph,
    args: {
        children: 'This is supporting copy explaining what data to enter.',
    },
};
exports.default = meta;
exports.Default = {};
exports.Muted = {
    args: {
        style: { opacity: 0.7 },
        children: 'Muted instructional text for secondary emphasis.',
    },
};
