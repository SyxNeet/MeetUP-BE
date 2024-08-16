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
exports.SettingSchemaFactory = exports.SettingSchema = exports.Setting = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
let Setting = class Setting extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { data: { required: true, type: () => [Object] }, key: { required: true, type: () => String } };
    }
};
exports.Setting = Setting;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Array)
], Setting.prototype, "data", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        unique: true,
        required: true
    }),
    __metadata("design:type", String)
], Setting.prototype, "key", void 0);
exports.Setting = Setting = __decorate([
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
], Setting);
exports.SettingSchema = mongoose_1.SchemaFactory.createForClass(Setting);
exports.SettingSchema.index({ key: -1 });
const SettingSchemaFactory = () => {
    const main_schema = exports.SettingSchema;
    return main_schema;
};
exports.SettingSchemaFactory = SettingSchemaFactory;
//# sourceMappingURL=setting.entity.js.map