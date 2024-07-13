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
exports.FirebaseTokenSchemaFactory = exports.FirebaseTokenSchema = exports.FirebaseToken = void 0;
const openapi = require("@nestjs/swagger");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const base_entity_1 = require("../base/base.entity");
const user_entity_1 = require("./user.entity");
let FirebaseToken = class FirebaseToken extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => Object }, timestamp: { required: true, type: () => Number }, token: { required: true, type: () => String } };
    }
};
exports.FirebaseToken = FirebaseToken;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.default.Schema.Types.ObjectId,
        ref: user_entity_1.User.name,
    }),
    __metadata("design:type", Object)
], FirebaseToken.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: Number,
    }),
    __metadata("design:type", Number)
], FirebaseToken.prototype, "timestamp", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
    }),
    __metadata("design:type", String)
], FirebaseToken.prototype, "token", void 0);
exports.FirebaseToken = FirebaseToken = __decorate([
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
], FirebaseToken);
exports.FirebaseTokenSchema = mongoose_1.SchemaFactory.createForClass(FirebaseToken);
exports.FirebaseTokenSchema.index({ userId: -1 });
const FirebaseTokenSchemaFactory = () => {
    const main_schema = exports.FirebaseTokenSchema;
    return main_schema;
};
exports.FirebaseTokenSchemaFactory = FirebaseTokenSchemaFactory;
//# sourceMappingURL=firebase-token.entity.js.map