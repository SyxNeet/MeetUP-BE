"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
let AllExceptionsFilter = class AllExceptionsFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const status = exception instanceof common_1.HttpException
            ? exception.getStatus()
            : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        const responseMessage = (type, message, exception = {}) => {
            response.status(status).json({
                statusCode: status,
                path: request.url,
                errorType: type,
                errorMessage: message,
                exception: exception
            });
        };
        if ((0, class_validator_1.isArray)(exception)) {
            responseMessage("ValidationError", "", exception[0]?.constraints);
        }
        else if (exception?.response?.message) {
            responseMessage(exception.response.error, exception.response.message);
        }
        else if (exception?.message?.error) {
            responseMessage("Error", exception.message.error);
        }
        else {
            responseMessage(exception?.name, exception?.message);
        }
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=AllExceptionsFilter.js.map