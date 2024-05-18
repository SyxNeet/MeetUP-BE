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
exports.FilesSchemaFactory = exports.FilesSchema = exports.Files = void 0;
const openapi = require("@nestjs/swagger");
const base_entity_1 = require("../../shared/base/base.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose = require("mongoose");
const storage_entity_1 = require("./storage.entity");
let Files = class Files extends base_entity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { storage: { required: true, type: () => Object }, path: { required: true, type: () => Object }, info: { required: true, type: () => Object }, type: { required: true, type: () => String }, size: { required: true, type: () => Number }, name: { required: true, type: () => String }, alt: { required: true, type: () => String } };
    }
};
exports.Files = Files;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose.Schema.Types.ObjectId,
        ref: storage_entity_1.Storage.name,
        required: true,
        autopopulate: true,
    }),
    __metadata("design:type", Object)
], Files.prototype, "storage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose.SchemaTypes.Mixed }),
    __metadata("design:type", Object)
], Files.prototype, "path", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose.SchemaTypes.Mixed }),
    __metadata("design:type", Object)
], Files.prototype, "info", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose.SchemaTypes.Mixed }),
    __metadata("design:type", String)
], Files.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose.SchemaTypes.Mixed }),
    __metadata("design:type", Number)
], Files.prototype, "size", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose.SchemaTypes.Mixed }),
    __metadata("design:type", String)
], Files.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Files.prototype, "alt", void 0);
exports.Files = Files = __decorate([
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
], Files);
exports.FilesSchema = mongoose_1.SchemaFactory.createForClass(Files);
const FilesSchemaFactory = () => {
    const main_schema = exports.FilesSchema;
    main_schema.pre('findOneAndDelete', async function (next) {
        const user = await this.model.findOne(this.getFilter());
        return next();
    });
    return main_schema;
};
exports.FilesSchemaFactory = FilesSchemaFactory;
//# sourceMappingURL=files.entity.js.map