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
exports.LocationSchemaFactory = exports.LocationSchema = exports.Location = void 0;
const openapi = require("@nestjs/swagger");
const files_entity_1 = require("../../files/entities/files.entity");
const base_entity_1 = require("../base/base.entity");
const status_enum_1 = require("../enums/status.enum");
const travel_type_entity_1 = require("../../travel-type/entities/travel.type.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
let Location = class Location extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => Object }, images: { required: true, type: () => require("../../files/entities/files.entity").Files }, travelTypeList: { required: true, type: () => [require("../../travel-type/entities/travel.type.entity").TravelType] }, location: { required: true, type: () => Object }, map: { required: true, type: () => Object }, special: { required: true, type: () => Object }, gift: { required: true, type: () => Object }, is_active: { required: true, enum: require("../enums/status.enum").EStatus } };
    }
};
exports.Location = Location;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.Mixed,
        required: true
    }),
    __metadata("design:type", Object)
], Location.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.ObjectId,
        ref: files_entity_1.Files.name,
        autopopulate: true,
    }),
    __metadata("design:type", files_entity_1.Files)
], Location.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                type: mongoose.SchemaTypes.ObjectId,
                ref: travel_type_entity_1.TravelType.name,
                autopopulate: true,
            }
        ]
    }),
    __metadata("design:type", Array)
], Location.prototype, "travelTypeList", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.Mixed
    }),
    __metadata("design:type", Object)
], Location.prototype, "location", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.Mixed
    }),
    __metadata("design:type", Object)
], Location.prototype, "map", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.Mixed
    }),
    __metadata("design:type", Object)
], Location.prototype, "special", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Gift",
    }),
    __metadata("design:type", Object)
], Location.prototype, "gift", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: status_enum_1.EStatus,
        default: status_enum_1.EStatus.approved,
    }),
    __metadata("design:type", String)
], Location.prototype, "is_active", void 0);
exports.Location = Location = __decorate([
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
], Location);
exports.LocationSchema = mongoose_1.SchemaFactory.createForClass(Location);
exports.LocationSchema.index({ location: "2dsphere" });
const LocationSchemaFactory = () => {
    const main_schema = exports.LocationSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.LocationSchemaFactory = LocationSchemaFactory;
//# sourceMappingURL=location.entity.js.map