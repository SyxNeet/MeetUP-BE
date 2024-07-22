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
exports.WalletSchemaFactory = exports.WalletSchema = exports.Wallet = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
const class_transformer_1 = require("class-transformer");
const user_entity_1 = require("./user.entity");
const mongoose_2 = require("mongoose");
let Wallet = class Wallet extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => Object }, type: { required: true, type: () => String }, vpc_TokenNum: { required: true, type: () => String }, vpc_TokenExp: { required: true, type: () => String }, vpc_Card: { required: true, type: () => String }, vpc_CardUid: { required: true, type: () => String }, vpc_CardNum: { required: true, type: () => String }, vpc_ItaBank: { required: true, type: () => String }, data: { required: true, type: () => Object }, status: { required: true, type: () => String }, messager: { required: true, type: () => String } };
    }
};
exports.Wallet = Wallet;
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        type: mongoose.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    (0, class_transformer_1.Type)(() => user_entity_1.User),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", Object)
], Wallet.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], Wallet.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], Wallet.prototype, "vpc_TokenNum", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], Wallet.prototype, "vpc_TokenExp", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Wallet.prototype, "vpc_Card", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Wallet.prototype, "vpc_CardUid", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Wallet.prototype, "vpc_CardNum", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Wallet.prototype, "vpc_ItaBank", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.SchemaTypes.Mixed,
    }),
    __metadata("design:type", Object)
], Wallet.prototype, "data", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        default: "success",
        required: true
    }),
    __metadata("design:type", String)
], Wallet.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], Wallet.prototype, "messager", void 0);
exports.Wallet = Wallet = __decorate([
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
], Wallet);
exports.WalletSchema = mongoose_1.SchemaFactory.createForClass(Wallet);
exports.WalletSchema.index({ userId: -1 });
const WalletSchemaFactory = () => {
    const main_schema = exports.WalletSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.WalletSchemaFactory = WalletSchemaFactory;
//# sourceMappingURL=wallet.entity.js.map