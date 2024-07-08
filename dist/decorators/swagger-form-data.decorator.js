"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiBodyWithSingleFile = exports.ApiDocsPagination = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
function ApiDocsPagination(entity) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiQuery)({
        name: 'offset',
        type: Number,
        examples: {
            '0': {
                value: 0,
                description: 'Start from 0',
            },
            '10': {
                value: 10,
                description: `Skip 10 ${entity}s`,
            },
        },
    }), (0, swagger_1.ApiQuery)({
        name: 'limit',
        type: Number,
        examples: {
            '10': {
                value: 10,
                description: `Get 10 ${entity}s`,
            },
            '50': {
                value: 50,
                description: `Get 50 ${entity}s`,
            },
        },
    }));
}
exports.ApiDocsPagination = ApiDocsPagination;
function ApiBodyWithSingleFile(name = 'file', body_properties, required_properties, local_options) {
    let properties;
    const api_body = {
        schema: {
            type: 'object',
            properties,
            required: required_properties,
        },
    };
    if (!body_properties) {
        api_body.schema = {
            ...api_body.schema,
            properties: {
                [name]: {
                    type: 'string',
                    format: 'binary',
                },
            },
        };
    }
    else {
        api_body.schema = {
            ...api_body.schema,
            properties: {
                ...body_properties,
                [name]: {
                    type: 'string',
                    format: 'binary',
                },
            },
        };
    }
    return (0, common_1.applyDecorators)((0, swagger_1.ApiConsumes)('multipart/form-data'), (0, swagger_1.ApiBody)(api_body), (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)(name, local_options)));
}
exports.ApiBodyWithSingleFile = ApiBodyWithSingleFile;
//# sourceMappingURL=swagger-form-data.decorator.js.map