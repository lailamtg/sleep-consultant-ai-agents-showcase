"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_1 = __importDefault(require("node:http"));
const recommendation_1 = require("../pages/api/wake-window/recommendation");
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const readBody = (req) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve, reject) => {
        let data = '';
        req.on('data', (chunk) => {
            data += chunk;
        });
        req.on('end', () => resolve(data));
        req.on('error', reject);
    });
});
const sendNotFound = (res) => {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Not Found' }));
};
const createAdapterRes = (res) => {
    const adapter = {
        status: (statusCode) => {
            res.statusCode = statusCode;
            return adapter;
        },
        json: (payload) => {
            if (!res.getHeader('Content-Type')) {
                res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify(payload));
        },
        setHeader: (name, value) => {
            res.setHeader(name, value);
        },
    };
    return adapter;
};
const server = node_http_1.default.createServer((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const url = (_a = req.url) !== null && _a !== void 0 ? _a : '';
    if (url.startsWith('/api/wake-window/recommendation')) {
        const bodyText = yield readBody(req);
        const reqLike = {
            method: req.method,
            headers: req.headers,
            body: bodyText.length > 0 ? bodyText : undefined,
        };
        const resLike = createAdapterRes(res);
        yield (0, recommendation_1.wakeWindowRecommendationHandler)(reqLike, resLike);
        return;
    }
    sendNotFound(res);
}));
server.listen(PORT, () => {
    // Intentionally no logging per MVP constraints.
});
