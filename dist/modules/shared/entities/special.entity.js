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
exports.SpecialSchemaFactory = exports.SpecialSchema = exports.Special = void 0;
const openapi = require("@nestjs/swagger");
const files_entity_1 = require("../../files/entities/files.entity");
const base_entity_1 = require("../base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
const location_entity_1 = require("./location.entity");
let Special = class Special extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { locationId: { required: true, type: () => Object }, content: { required: true, type: () => Object }, images: { required: true, type: () => require("../../files/entities/files.entity").Files } };
    }
};
exports.Special = Special;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.Schema.Types.ObjectId,
        ref: location_entity_1.Location.name,
    }),
    __metadata("design:type", Object)
], Special.prototype, "locationId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], Special.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], Special.prototype, "images", void 0);
exports.Special = Special = __decorate([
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
], Special);
exports.SpecialSchema = mongoose_1.SchemaFactory.createForClass(Special);
exports.SpecialSchema.index({ locationId: -1 });
const SpecialSchemaFactory = () => {
    const main_schema = exports.SpecialSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.SpecialSchemaFactory = SpecialSchemaFactory;
//# sourceMappingURL=special.entity.js.map