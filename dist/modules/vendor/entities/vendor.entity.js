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
exports.VendorSchemaFactory = exports.VendorSchema = exports.Vendor = void 0;
const openapi = require("@nestjs/swagger");
const files_entity_1 = require("../../files/entities/files.entity");
const base_entity_1 = require("../../shared/base/base.entity");
const user_entity_1 = require("../../shared/entities/user.entity");
const status_enum_1 = require("../../shared/enums/status.enum");
const mongoose_1 = require("@nestjs/mongoose");
const class_transformer_1 = require("class-transformer");
const mongoose_2 = require("mongoose");
let Vendor = class Vendor extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, name: { required: true, type: () => String }, code: { required: true, type: () => String }, phone: { required: true, type: () => String, nullable: true }, whatsapp: { required: true, type: () => String, nullable: true }, website: { required: true, type: () => String }, email: { required: true, type: () => String }, password: { required: true, type: () => String }, representative: { required: true, type: () => String }, companyName: { required: true, type: () => String }, avatar: { required: true, type: () => require("../../files/entities/files.entity").Files }, hotline: { required: true, type: () => Object }, is_verify: { required: true, type: () => String }, is_active: { required: true, enum: require("../../shared/enums/status.enum").EStatus }, author: { required: true, type: () => Object } };
    }
};
exports.Vendor = Vendor;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], Vendor.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        unique: true,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        unique: true,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "code", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        match: /^([+]\d{2})?\d{10}$/,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        match: /^([+]\d{2})?\d{10}$/,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "whatsapp", void 0);
__decorate([
    (0, mongoose_1.Prop)({}),
    __metadata("design:type", String)
], Vendor.prototype, "website", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        unique: true,
        match: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
    }),
    (0, class_transformer_1.Exclude)(),
    __metadata("design:type", String)
], Vendor.prototype, "password", void 0);
__decorate([
    (0, mongoose_1.Prop)({}),
    __metadata("design:type", String)
], Vendor.prototype, "representative", void 0);
__decorate([
    (0, mongoose_1.Prop)({}),
    __metadata("design:type", String)
], Vendor.prototype, "companyName", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], Vendor.prototype, "avatar", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], Vendor.prototype, "hotline", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        default: "verifying"
    }),
    __metadata("design:type", String)
], Vendor.prototype, "is_verify", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: status_enum_1.EStatus,
        default: status_enum_1.EStatus.approved,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "is_active", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: 'User',
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", Object)
], Vendor.prototype, "author", void 0);
exports.Vendor = Vendor = __decorate([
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
], Vendor);
exports.VendorSchema = mongoose_1.SchemaFactory.createForClass(Vendor);
const VendorSchemaFactory = () => {
    const main_schema = exports.VendorSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.VendorSchemaFactory = VendorSchemaFactory;
//# sourceMappingURL=vendor.entity.js.map