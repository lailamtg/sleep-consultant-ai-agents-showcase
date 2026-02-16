"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useWakeWindowRecommendationMutation = exports.wakeWindowApi = void 0;
const react_1 = require("@reduxjs/toolkit/query/react");
const wakeWindowApi_1 = require("../../services/wakeWindowApi");
exports.wakeWindowApi = (0, react_1.createApi)({
    reducerPath: wakeWindowApi_1.wakeWindowApiReducerPath,
    baseQuery: (0, react_1.fetchBaseQuery)({ baseUrl: wakeWindowApi_1.wakeWindowApiBaseUrl }),
    endpoints: (builder) => ({
        wakeWindowRecommendation: builder.mutation({
            query: wakeWindowApi_1.buildWakeWindowRecommendationQuery,
            transformResponse: wakeWindowApi_1.mapWakeWindowApiResponse,
        }),
    }),
});
exports.useWakeWindowRecommendationMutation = exports.wakeWindowApi.useWakeWindowRecommendationMutation;
