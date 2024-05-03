"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestHeaders = void 0;
const common_1 = require("@nestjs/common");
exports.RequestHeaders = (0, common_1.createParamDecorator)(async (property, ctx) => {
    const headers = ctx.switchToHttp().getRequest().headers;
    if (typeof property === 'string' ||
        typeof property === 'number' ||
        typeof property === 'symbol') {
        return headers[property];
    }
    return headers;
});
//# sourceMappingURL=request-headers.decorator.js.map