"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.I18nMiddleware = void 0;
const common_1 = require("@nestjs/common");
let I18nMiddleware = class I18nMiddleware {
    constructor() { }
    async use(req, res, next) {
        const lang = req.headers['x-lang']?.toString();
        if (lang) {
            next();
        }
        else {
            throw new common_1.BadRequestException('X-Lang by required!');
        }
    }
};
exports.I18nMiddleware = I18nMiddleware;
exports.I18nMiddleware = I18nMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], I18nMiddleware);
//# sourceMappingURL=i18n.middleware.js.map