"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtSettings = void 0;
exports.jwtSettings = {
    secret: process.env.SECRET_KEY ?? 'secretKey',
    secret_refresh: process.env.SECRET_KEY_REFRESH ?? 'secretKey_refresh',
};
//# sourceMappingURL=jwt.config.js.map