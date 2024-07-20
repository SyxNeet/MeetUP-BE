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
exports.TravelTypeSchemaFactory = exports.TravelTypeSchema = exports.TravelType = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../../shared/base/base.entity");
const class_transformer_1 = require("class-transformer");
const files_entity_1 = require("../../files/entities/files.entity");
const user_entity_1 = require("../../shared/entities/user.entity");
let TravelType = class TravelType extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, slug: { required: true, type: () => String }, content: { required: true, type: () => String }, description: { required: true, type: () => String }, is_discount: { required: true, type: () => Boolean }, images: { required: true, type: () => require("../../files/entities/files.entity").Files }, author: { required: true, type: () => Object } };
    }
};
exports.TravelType = TravelType;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TravelType.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TravelType.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TravelType.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], TravelType.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Boolean,
        default: true
    }),
    __metadata("design:type", Boolean)
], TravelType.prototype, "is_discount", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], TravelType.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", Object)
], TravelType.prototype, "author", void 0);
exports.TravelType = TravelType = __decorate([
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
], TravelType);
exports.TravelTypeSchema = mongoose_1.SchemaFactory.createForClass(TravelType);
const TravelTypeSchemaFactory = () => {
    const main_schema = exports.TravelTypeSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.TravelTypeSchemaFactory = TravelTypeSchemaFactory;
//# sourceMappingURL=travel.type.entity.js.map