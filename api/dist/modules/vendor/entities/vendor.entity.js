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
const mongoose_1 = require("@nestjs/mongoose");
const class_transformer_1 = require("class-transformer");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../../shared/base/base.entity");
const user_entity_1 = require("../../users/entities/user.entity");
let Vendor = class Vendor extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, phone: { required: true, type: () => String, nullable: true }, email: { required: true, type: () => String }, is_active: { required: true, enum: require("../../users/entities/user.entity").EStatus }, author: { required: true, type: () => Object } };
    }
};
exports.Vendor = Vendor;
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        unique: true,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        match: /^([+]\d{2})?\d{10}$/,
        get: (phone_number) => {
            if (!phone_number) {
                return;
            }
            const last_four_digits = phone_number.slice(phone_number.length - 4);
            return `***-***-${last_four_digits}`;
        },
    }),
    __metadata("design:type", String)
], Vendor.prototype, "phone", void 0);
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
        type: String,
        enum: user_entity_1.EStatus,
        default: user_entity_1.EStatus.waitingForApproval,
    }),
    __metadata("design:type", String)
], Vendor.prototype, "is_active", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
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