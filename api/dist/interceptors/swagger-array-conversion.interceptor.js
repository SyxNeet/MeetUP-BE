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
exports.SwaggerArrayConversion = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
let SwaggerArrayConversion = class SwaggerArrayConversion {
    constructor(property_name) {
        this.property_name = property_name;
    }
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const API_DOCS_URL = 'http://localhost:3333/api-docs';
        if (request.headers.referer === API_DOCS_URL &&
            request.body[this.property_name]) {
            if ((0, class_validator_1.isArray)(request.body[this.property_name]) &&
                request.body[this.property_name].length === 1) {
                request.body[this.property_name] =
                    request.body[this.property_name][0].split(',');
            }
        }
        return next.handle();
    }
};
exports.SwaggerArrayConversion = SwaggerArrayConversion;
exports.SwaggerArrayConversion = SwaggerArrayConversion = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [String])
], SwaggerArrayConversion);
//# sourceMappingURL=swagger-array-conversion.interceptor.js.map