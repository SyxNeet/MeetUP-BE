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
exports.StorageSchema = exports.Storage = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
let Storage = class Storage extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { domain: { required: true, type: () => String }, tyle: { required: true, type: () => String }, config: { required: true, type: () => Object } };
    }
};
exports.Storage = Storage;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Storage.prototype, "domain", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Storage.prototype, "tyle", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose.SchemaTypes.Mixed }),
    __metadata("design:type", Object)
], Storage.prototype, "config", void 0);
exports.Storage = Storage = __decorate([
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
], Storage);
exports.StorageSchema = mongoose_1.SchemaFactory.createForClass(Storage);
//# sourceMappingURL=storage.entity.js.map