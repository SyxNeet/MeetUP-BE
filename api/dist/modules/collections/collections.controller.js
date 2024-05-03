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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollectionsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const collections_service_1 = require("./collections.service");
const create_collection_dto_1 = require("./dto/create-collection.dto");
const update_collection_dto_1 = require("./dto/update-collection.dto");
const swagger_1 = require("@nestjs/swagger");
const platform_express_1 = require("@nestjs/platform-express");
const collection_entity_1 = require("./entities/collection.entity");
const jwt_access_token_guard_1 = require("../auth/guards/jwt-access-token.guard");
const swagger_form_data_decorator_1 = require("../../decorators/swagger-form-data.decorator");
let CollectionsController = class CollectionsController {
    constructor(collections_service) {
        this.collections_service = collections_service;
    }
    create(request, image, create_collection_dto) {
        console.log(image);
        return this.collections_service.create({
            ...create_collection_dto,
            user: request.user,
            image: image.originalname,
        });
    }
    findAll(offset, limit, level) {
        if (level && typeof level === 'string') {
            level = [level];
        }
        console.log({ level });
        return this.collections_service.findAll();
    }
    findOne(id) {
        return this.collections_service.findOne(id);
    }
    update(id, update_collection_dto) {
        return this.collections_service.update(id, update_collection_dto);
    }
    remove(id) {
        return this.collections_service.remove(id);
    }
};
exports.CollectionsController = CollectionsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'User create their collection',
    }),
    (0, swagger_1.ApiBearerAuth)('token'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
    (0, swagger_form_data_decorator_1.ApiBodyWithSingleFile)('image', {
        name: {
            type: 'string',
            default: 'Learn Kitchen Vocabulary',
        },
        description: { type: 'string', default: 'Some description' },
        level: {
            type: 'string',
            enum: Object.values(collection_entity_1.COLLECTION_LEVEL),
            default: collection_entity_1.COLLECTION_LEVEL.CHAOS,
        },
        is_public: {
            type: 'boolean',
            default: true,
        },
        image: {
            type: 'string',
            format: 'binary',
        },
    }, ['name', 'level', 'is_public', 'image']),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: require("./entities/collection.entity").Collection }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, create_collection_dto_1.CreateCollectionDto]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_form_data_decorator_1.ApiDocsPagination)('collection'),
    (0, swagger_1.ApiQuery)({
        name: 'level',
        type: 'array',
        examples: {
            one_level_type: {
                value: [collection_entity_1.COLLECTION_LEVEL.HARD],
            },
            two_level_type: {
                value: [collection_entity_1.COLLECTION_LEVEL.EASY, collection_entity_1.COLLECTION_LEVEL.MEDIUM],
            },
        },
        required: false,
    }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)('offset', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('limit', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Query)('level')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Array]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: 'string',
        examples: {
            migration_id_1: {
                value: '644293b09150e9f67d9bb75d',
                description: `Collection Kitchen vocabulary`,
            },
            migration_id_2: {
                value: '6442941027467f9a755ff76d',
                description: `Collection Sport vocabulary`,
            },
        },
    }),
    openapi.ApiResponse({ status: 200, type: require("./entities/collection.entity").Collection }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/collection.entity").Collection }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_collection_dto_1.UpdateCollectionDto]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200, type: Boolean }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CollectionsController.prototype, "remove", null);
exports.CollectionsController = CollectionsController = __decorate([
    (0, common_1.Controller)('collections'),
    (0, swagger_1.ApiTags)('collections'),
    __metadata("design:paramtypes", [collections_service_1.CollectionsService])
], CollectionsController);
//# sourceMappingURL=collections.controller.js.map