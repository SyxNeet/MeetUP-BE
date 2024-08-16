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
exports.NoticationTemplateSchemaFactory = exports.NoticationTemplateSchema = exports.NoticationTemplate = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const status_enum_1 = require("../enums/status.enum");
const base_entity_1 = require("../base/base.entity");
const files_entity_1 = require("../../files/entities/files.entity");
let NoticationTemplate = class NoticationTemplate extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, name: { required: true, type: () => Object }, description: { required: true, type: () => Object }, timeSend: { required: true, type: () => Date }, is_full: { required: true, type: () => Boolean }, images: { required: true, type: () => require("../../files/entities/files.entity").Files }, userId: { required: true, type: () => [require("./user.entity").User] }, is_status: { required: true, enum: require("../enums/status.enum").EStatus }, is_now: { required: true, type: () => Boolean } };
    }
};
exports.NoticationTemplate = NoticationTemplate;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.Mixed
    }),
    __metadata("design:type", Object)
], NoticationTemplate.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], NoticationTemplate.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], NoticationTemplate.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Date,
        required: true
    }),
    __metadata("design:type", Date)
], NoticationTemplate.prototype, "timeSend", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true,
        required: true
    }),
    __metadata("design:type", Boolean)
], NoticationTemplate.prototype, "is_full", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], NoticationTemplate.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose_2.default.Schema.Types.ObjectId,
                ref: files_entity_1.Files.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], NoticationTemplate.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: status_enum_1.EStatus,
        default: status_enum_1.EStatus.sendcreate,
    }),
    __metadata("design:type", String)
], NoticationTemplate.prototype, "is_status", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true,
        required: true
    }),
    __metadata("design:type", Boolean)
], NoticationTemplate.prototype, "is_now", void 0);
exports.NoticationTemplate = NoticationTemplate = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: {
            createdAt: 'created_at',
            updatedAt: 'updated_at',
        },
        toJSON: {
            getters: true,
            virtuals: true,
        },
    })
], NoticationTemplate);
exports.NoticationTemplateSchema = mongoose_1.SchemaFactory.createForClass(NoticationTemplate);
const NoticationTemplateSchemaFactory = () => {
    const main_schema = exports.NoticationTemplateSchema;
    return main_schema;
};
exports.NoticationTemplateSchemaFactory = NoticationTemplateSchemaFactory;
//# sourceMappingURL=notication-template.entity.js.map