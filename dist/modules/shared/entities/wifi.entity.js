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
exports.WifiSchemaFactory = exports.WifiSchema = exports.Wifi = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
const vendor_entity_1 = require("../../vendor/entities/vendor.entity");
const class_transformer_1 = require("class-transformer");
let Wifi = class Wifi extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, vendorId: { required: true, type: () => String } };
    }
};
exports.Wifi = Wifi;
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true
    }),
    __metadata("design:type", String)
], Wifi.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.Schema.Types.ObjectId,
        ref: vendor_entity_1.Vendor.name,
        autopopulate: true,
    }),
    (0, class_transformer_1.Type)(() => vendor_entity_1.Vendor),
    (0, class_transformer_1.Transform)((value) => value.obj.id, { toClassOnly: true }),
    __metadata("design:type", String)
], Wifi.prototype, "vendorId", void 0);
exports.Wifi = Wifi = __decorate([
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
], Wifi);
exports.WifiSchema = mongoose_1.SchemaFactory.createForClass(Wifi);
exports.WifiSchema.index({ name: -1 }, { unique: true });
const WifiSchemaFactory = () => {
    const main_schema = exports.WifiSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.WifiSchemaFactory = WifiSchemaFactory;
//# sourceMappingURL=wifi.entity.js.map