"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_redux_1 = require("react-redux");
const store_1 = require("./store");
const StoreProvider = ({ children, store }) => {
    const runtimeStore = (0, react_1.useMemo)(() => { var _a; return (_a = store !== null && store !== void 0 ? store : store_1.appStore) !== null && _a !== void 0 ? _a : (0, store_1.createAppStore)(); }, [store]);
    return (0, jsx_runtime_1.jsx)(react_redux_1.Provider, { store: runtimeStore, children: children });
};
exports.StoreProvider = StoreProvider;
