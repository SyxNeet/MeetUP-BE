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
exports.EmailTemplateSchemaFactory = exports.EmailTemplateSchema = exports.EmailTemplate = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const base_entity_1 = require("../base/base.entity");
const status_enum_1 = require("../enums/status.enum");
let EmailTemplate = class EmailTemplate extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => Object }, key: { required: true, type: () => Object }, content: { required: true, type: () => Object }, is_status: { required: true, enum: require("../enums/status.enum").EStatus } };
    }
};
exports.EmailTemplate = EmailTemplate;
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], EmailTemplate.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], EmailTemplate.prototype, "key", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], EmailTemplate.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: status_enum_1.EStatus,
        default: status_enum_1.EStatus.approved,
    }),
    __metadata("design:type", String)
], EmailTemplate.prototype, "is_status", void 0);
exports.EmailTemplate = EmailTemplate = __decorate([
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
], EmailTemplate);
exports.EmailTemplateSchema = mongoose_1.SchemaFactory.createForClass(EmailTemplate);
const EmailTemplateSchemaFactory = () => {
    const main_schema = exports.EmailTemplateSchema;
    return main_schema;
};
exports.EmailTemplateSchemaFactory = EmailTemplateSchemaFactory;
//# sourceMappingURL=email-template.entity.js.map