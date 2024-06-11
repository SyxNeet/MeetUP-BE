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
exports.CurencySchemaFactory = exports.CurencySchema = exports.Curency = exports.ECurency = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var ECurency;
(function (ECurency) {
    ECurency["usd"] = "usd";
    ECurency["vnd"] = "vnd";
    ECurency["cny"] = "cny";
})(ECurency || (exports.ECurency = ECurency = {}));
let Curency = class Curency extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { slug: { required: true, type: () => String }, name: { required: true, type: () => String }, is_default: { required: true, type: () => Boolean }, transfer: { required: true, type: () => Number }, buy: { required: true, type: () => Number }, sell: { required: true, type: () => Number }, icon: { required: true, type: () => String }, symbol: { required: true, type: () => String }, author: { required: true, type: () => Object } };
    }
};
exports.Curency = Curency;
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        enum: ECurency
    }),
    __metadata("design:type", String)
], Curency.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true
    }),
    __metadata("design:type", String)
], Curency.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: false
    }),
    __metadata("design:type", Boolean)
], Curency.prototype, "is_default", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 1
    }),
    __metadata("design:type", Number)
], Curency.prototype, "transfer", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 1
    }),
    __metadata("design:type", Number)
], Curency.prototype, "buy", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        default: 1
    }),
    __metadata("design:type", Number)
], Curency.prototype, "sell", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Curency.prototype, "icon", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true
    }),
    __metadata("design:type", String)
], Curency.prototype, "symbol", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: 'User',
    }),
    __metadata("design:type", Object)
], Curency.prototype, "author", void 0);
exports.Curency = Curency = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Curency);
exports.CurencySchema = mongoose_1.SchemaFactory.createForClass(Curency);
exports.CurencySchema.index({ slug: -1 }, { unique: true });
const CurencySchemaFactory = () => {
    const main_schema = exports.CurencySchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.CurencySchemaFactory = CurencySchemaFactory;
//# sourceMappingURL=curency.entity.js.map