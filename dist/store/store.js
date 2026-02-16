"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.appStore = exports.createAppStore = void 0;
const toolkit_1 = require("@reduxjs/toolkit");
const query_1 = require("@reduxjs/toolkit/query");
const wakeWindowApi_1 = require("../hooks/api/wakeWindowApi");
const createAppStore = () => {
    const store = (0, toolkit_1.configureStore)({
        reducer: {
            [wakeWindowApi_1.wakeWindowApi.reducerPath]: wakeWindowApi_1.wakeWindowApi.reducer,
        },
        middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(wakeWindowApi_1.wakeWindowApi.middleware),
    });
    (0, query_1.setupListeners)(store.dispatch);
    return store;
};
exports.createAppStore = createAppStore;
exports.appStore = (0, exports.createAppStore)();
